import { cache } from "react";
import { gql } from "graphql-request";
import { cms, graphqlEndpoint } from "../lib/cms";
import type { BoardMember } from "../hooks/useWPBoardMembers";
import type { TeamMember } from "../hooks/useWPTeamMembers";
import type { CMSDonation } from "../hooks/useWPDonation";
import type { CMSContactForm } from "../hooks/useWPContactPage";
import type { CMSSiteSettings } from "../hooks/useWPSiteSettings";
import { STATIC_BOARD_MEMBERS } from "./boardFallback";
import type { CmsData } from "./CmsProvider";

const STATIC_DONATION: CMSDonation = {
  donationTitle: "Choose Your Gift",
  customAmountLabel: "Custom Amount",
  customAmountMin: 1,
  customAmountMax: 100000,
  giftSummaryLabel: "Your gift today",
  continueButtonText: "Continue",
  mostPopularBadgeText: "Most Popular",
  donationAmounts: [25, 50, 100, 250, 500, 1000],
  tiers: [
    {
      name: "Friend of the Park",
      amount: 100,
      billingPeriod: "from $100/year",
      benefits: ["Park newsletter", "10% discount on non-equestrian events", "Name in annual report"],
      featured: false,
    },
    {
      name: "Steward of the Park",
      amount: 500,
      billingPeriod: "from $500/year",
      benefits: ["All Friend benefits", "2 complimentary event tickets", "Behind-the-scenes tour", "Recognition on website"],
      featured: true,
    },
    {
      name: "Patron of the Park",
      amount: 5000,
      billingPeriod: "from $5,000/year",
      benefits: ["All Steward benefits", "VIP hospitality tent access", "4 reserved seats per event", "Named scholarship opportunity", "Board meeting invitation"],
      featured: false,
    },
  ],
};

const STATIC_CONTACT_FORM: CMSContactForm = {
  formId: null,
  formTitle: "How Can We Help?",
  formEyebrow: "Send a Message",
  formDescription: "",
  recipientEmail: "info@carolinahorsepark.com",
  submitButtonText: "Send Message",
  successMessage: "Thank you — we'll be in touch shortly.",
};

const STATIC_SITE_SETTINGS: CMSSiteSettings = {
  siteTitle: "Carolina Horse Park",
  tagline: "Equestrian Excellence in the Sandhills",
  faviconUrl: "/favicon.png",
};

const GET_BOARD_MEMBERS = gql`
  query GetBoardMembers {
    boardMembers(first: 50) {
      nodes {
        title
        featuredImage { node { sourceUrl(size: LARGE) } }
        boardMemberDetails { position imagePosition bio committees displayOrder }
      }
    }
  }
`;

const GET_TEAM_MEMBERS = gql`
  query GetTeamMembers {
    teamMembers(first: 100) {
      nodes {
        id
        title
        featuredImage { node { sourceUrl(size: LARGE) } }
        teamMemberDetails { role department displayOrder email jobDescription }
      }
    }
  }
`;

const GET_DONATION = gql`
  query GetDonation {
    donations(first: 1) {
      nodes {
        donationSettings {
          donationTitle customAmountLabel customAmountMin customAmountMaximum
          giftSummaryLabel continueButtonText mostPopularBadgeText
          donationAmount1 donationAmount2 donationAmount3 donationAmount4 donationAmount5 donationAmount6
          tier1Name tier1Amount tier1BillingPeriod tier1Benefits
          tier2Name tier2Amount tier2BillingPeriod tier2MostPopular tier2Benefits
          tier3Name tier3Amount tier3BillingPeriod tier3Benefits
        }
      }
    }
  }
`;

const GET_CONTACT_FORM = gql`
  query GetContactForm {
    forms(first: 1) {
      nodes {
        databaseId
        formSettings {
          formTitle formEyebrow formDescription recipientEmail submitButtonText successMessage
        }
      }
    }
  }
`;

const GET_GENERAL_SETTINGS = gql`
  query GetGeneralSettings {
    generalSettings { title description }
  }
`;

const staticByName = new Map(STATIC_BOARD_MEMBERS.map((member) => [member.name.toLowerCase(), member]));

function normaliseBoard(node: any): BoardMember & { _order: number } {
  const details = node.boardMemberDetails ?? {};
  const cmsName = (node.title ?? "").trim();
  const cmsImg = node.featuredImage?.node?.sourceUrl ?? "";
  const staticEntry = staticByName.get(cmsName.toLowerCase());
  const cmsCommittees: string[] =
    typeof details.committees === "string" && details.committees.trim()
      ? details.committees.split("\n").map((item: string) => item.trim()).filter(Boolean)
      : [];

  return {
    name: cmsName || staticEntry?.name || "",
    title: details.position || staticEntry?.title || "",
    img: cmsImg || staticEntry?.img || "",
    imgPosition: details.imagePosition || staticEntry?.imgPosition || "center 15%",
    bio: details.bio || staticEntry?.bio || "",
    committees: cmsCommittees.length ? cmsCommittees : (staticEntry?.committees ?? []),
    _order: typeof details.displayOrder === "number" ? details.displayOrder : 999,
  };
}

function normaliseGroup(value: unknown): TeamMember["group"] {
  const departments = (Array.isArray(value) ? value : [value])
    .map((department) => String(department ?? "").trim().toLowerCase())
    .filter(Boolean);
  if (departments.includes("leadership")) return "leadership";
  if (departments.includes("competition-personnel") || departments.includes("competition")) return "competition";
  if (departments.includes("staff") || departments.includes("park-staff")) return "staff";
  return null;
}

function placeholderForGender(gender: string) {
  const value = gender.trim().toLowerCase();
  if (value === "woman" || value === "women" || value === "female") return "/team-placeholder-woman.svg";
  if (value === "man" || value === "men" || value === "male") return "/team-placeholder-man.svg";
  return "/team-placeholder-person.svg";
}

function normaliseTeam(node: any): TeamMember & { _order: number } {
  const cmsName = (node.title ?? "").trim();
  const details = node.teamMemberDetails ?? {};
  const gender = String(details.gender ?? "").trim();
  const cmsImg = String(node.featuredImage?.node?.sourceUrl ?? "").trim();
  const numericOrder = Number(details.displayOrder);
  return {
    id: String(node.id ?? cmsName),
    name: cmsName,
    role: String(details.role ?? "").trim(),
    img: cmsImg || placeholderForGender(gender),
    jobDescription: String(details.jobDescription ?? "").trim(),
    email: String(details.email ?? "").trim(),
    gender,
    group: normaliseGroup(details.department),
    _order: Number.isFinite(numericOrder) ? numericOrder : 999,
  };
}

function parseBenefits(raw: unknown, fallback: string[]): string[] {
  if (typeof raw !== "string" || !raw.trim()) return fallback;
  const lines = raw.split("\n").map((item) => item.trim()).filter(Boolean);
  return lines.length > 0 ? lines : fallback;
}

function parseAmounts(settings: Record<string, unknown>): number[] {
  const keys = ["donationAmount1", "donationAmount2", "donationAmount3", "donationAmount4", "donationAmount5", "donationAmount6"] as const;
  const amounts = keys.map((key) => Number(settings[key])).filter((amount) => amount > 0);
  return amounts.length > 0 ? amounts : STATIC_DONATION.donationAmounts;
}

function normaliseDonation(settings: Record<string, unknown>): CMSDonation {
  return {
    donationTitle: String(settings.donationTitle || STATIC_DONATION.donationTitle),
    customAmountLabel: String(settings.customAmountLabel || STATIC_DONATION.customAmountLabel),
    customAmountMin: Number(settings.customAmountMin) || STATIC_DONATION.customAmountMin,
    customAmountMax: Number(settings.customAmountMaximum) || STATIC_DONATION.customAmountMax,
    giftSummaryLabel: String(settings.giftSummaryLabel || STATIC_DONATION.giftSummaryLabel),
    continueButtonText: String(settings.continueButtonText || STATIC_DONATION.continueButtonText),
    mostPopularBadgeText: String(settings.mostPopularBadgeText || STATIC_DONATION.mostPopularBadgeText),
    donationAmounts: parseAmounts(settings),
    tiers: [
      {
        name: String(settings.tier1Name || STATIC_DONATION.tiers[0].name),
        amount: Number(settings.tier1Amount) || STATIC_DONATION.tiers[0].amount,
        billingPeriod: String(settings.tier1BillingPeriod || STATIC_DONATION.tiers[0].billingPeriod),
        benefits: parseBenefits(settings.tier1Benefits, STATIC_DONATION.tiers[0].benefits),
        featured: false,
      },
      {
        name: String(settings.tier2Name || STATIC_DONATION.tiers[1].name),
        amount: Number(settings.tier2Amount) || STATIC_DONATION.tiers[1].amount,
        billingPeriod: String(settings.tier2BillingPeriod || STATIC_DONATION.tiers[1].billingPeriod),
        benefits: parseBenefits(settings.tier2Benefits, STATIC_DONATION.tiers[1].benefits),
        featured: settings.tier2MostPopular !== undefined ? Boolean(settings.tier2MostPopular) : true,
      },
      {
        name: String(settings.tier3Name || STATIC_DONATION.tiers[2].name),
        amount: Number(settings.tier3Amount) || STATIC_DONATION.tiers[2].amount,
        billingPeriod: String(settings.tier3BillingPeriod || STATIC_DONATION.tiers[2].billingPeriod),
        benefits: parseBenefits(settings.tier3Benefits, STATIC_DONATION.tiers[2].benefits),
        featured: false,
      },
    ],
  };
}

async function fetchBoardMembers(): Promise<BoardMember[]> {
  const data = await cms.request<{ boardMembers: { nodes: unknown[] } }>(GET_BOARD_MEMBERS);
  const nodes = data?.boardMembers?.nodes ?? [];
  if (nodes.length === 0) return STATIC_BOARD_MEMBERS;
  return nodes
    .map(normaliseBoard)
    .sort((a, b) => a._order - b._order)
    .map(({ _order: _, ...member }) => member as BoardMember);
}

async function fetchTeamMembers(): Promise<TeamMember[]> {
  const data = await cms.request<{ teamMembers: { nodes: unknown[] } }>(GET_TEAM_MEMBERS);
  const nodes = data?.teamMembers?.nodes ?? [];
  return nodes
    .map(normaliseTeam)
    .sort((a, b) => a._order - b._order || a.name.localeCompare(b.name))
    .map(({ _order: _, ...member }) => member as TeamMember);
}

async function fetchDonation(): Promise<CMSDonation> {
  const data = await cms.request<{ donations: { nodes: Array<{ donationSettings: Record<string, unknown> }> } }>(GET_DONATION);
  const settings = data?.donations?.nodes?.[0]?.donationSettings;
  return settings ? normaliseDonation(settings) : STATIC_DONATION;
}

async function fetchContactForm(): Promise<CMSContactForm> {
  const data = await cms.request<{ forms: { nodes: Array<{ databaseId?: number; formSettings?: Record<string, string> }> } }>(GET_CONTACT_FORM);
  const node = data?.forms?.nodes?.[0];
  const settings = node?.formSettings;
  if (!settings) return STATIC_CONTACT_FORM;
  return {
    formId: node?.databaseId ?? STATIC_CONTACT_FORM.formId,
    formTitle: settings.formTitle || STATIC_CONTACT_FORM.formTitle,
    formEyebrow: settings.formEyebrow || STATIC_CONTACT_FORM.formEyebrow,
    formDescription: settings.formDescription || STATIC_CONTACT_FORM.formDescription,
    recipientEmail: settings.recipientEmail || STATIC_CONTACT_FORM.recipientEmail,
    submitButtonText: settings.submitButtonText || STATIC_CONTACT_FORM.submitButtonText,
    successMessage: settings.successMessage || STATIC_CONTACT_FORM.successMessage,
  };
}

async function fetchSiteSettings(): Promise<CMSSiteSettings> {
  const restBase = graphqlEndpoint().replace(/\/graphql\/?$/, "");
  const [graphqlData, faviconUrl] = await Promise.all([
    cms.request<{ generalSettings: { title?: string; description?: string } }>(GET_GENERAL_SETTINGS).catch(() => null),
    fetch(`${restBase}/wp-json/`, { signal: AbortSignal.timeout(5000) })
      .then(async (response) => {
        if (!response.ok) return null;
        const data = await response.json() as { site_icon_url?: string };
        return data.site_icon_url || null;
      })
      .catch(() => null),
  ]);
  const settings = graphqlData?.generalSettings;
  return {
    siteTitle: settings?.title?.trim() || STATIC_SITE_SETTINGS.siteTitle,
    tagline: settings?.description?.trim() || STATIC_SITE_SETTINGS.tagline,
    faviconUrl,
  };
}

export const loadSiteCms = cache(async (): Promise<CmsData> => {
  const [boardMembers, teamMembers, donation, contactForm, siteSettings] = await Promise.all([
    fetchBoardMembers().catch(() => STATIC_BOARD_MEMBERS),
    fetchTeamMembers().catch(() => []),
    fetchDonation().catch(() => STATIC_DONATION),
    fetchContactForm().catch(() => STATIC_CONTACT_FORM),
    fetchSiteSettings().catch(() => STATIC_SITE_SETTINGS),
  ]);

  return { boardMembers, teamMembers, donation, contactForm, siteSettings };
});
