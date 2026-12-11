import { useEffect, useState } from "react";
import { gql } from "graphql-request";
import { cms } from "../lib/cms";

// ── Types ─────────────────────────────────────────────────────────────────────

export interface CMSTier {
  name: string;
  amount: number;
  billingPeriod: string;
  benefits: string[];
  featured: boolean;
}

export interface CMSDonation {
  donationTitle: string;
  customAmountLabel: string;
  customAmountMin: number;
  customAmountMax: number;
  giftSummaryLabel: string;
  continueButtonText: string;
  mostPopularBadgeText: string;
  donationAmounts: number[];
  tiers: CMSTier[];
}

// ── Static fallback — matches current hard-coded UI values ────────────────────

export const STATIC_DONATION: CMSDonation = {
  donationTitle:        "Choose Your Gift",
  customAmountLabel:    "Custom Amount",
  customAmountMin:      1,
  customAmountMax:      100000,
  giftSummaryLabel:     "Your gift today",
  continueButtonText:   "Continue",
  mostPopularBadgeText: "Most Popular",
  donationAmounts:      [25, 50, 100, 250, 500, 1000],
  tiers: [
    {
      name:          "Friend of the Park",
      amount:        100,
      billingPeriod: "from $100/year",
      benefits:      ["Park newsletter", "10% discount on non-equestrian events", "Name in annual report"],
      featured:      false,
    },
    {
      name:          "Steward of the Park",
      amount:        500,
      billingPeriod: "from $500/year",
      benefits:      ["All Friend benefits", "2 complimentary event tickets", "Behind-the-scenes tour", "Recognition on website"],
      featured:      true,
    },
    {
      name:          "Patron of the Park",
      amount:        5000,
      billingPeriod: "from $5,000/year",
      benefits:      ["All Steward benefits", "VIP hospitality tent access", "4 reserved seats per event", "Named scholarship opportunity", "Board meeting invitation"],
      featured:      false,
    },
  ],
};

// ── Query ─────────────────────────────────────────────────────────────────────

const GET_DONATION = gql`
  query GetDonation {
    donations(first: 1) {
      nodes {
        donationSettings {
          donationTitle
          customAmountLabel
          customAmountMin
          customAmountMaximum
          giftSummaryLabel
          continueButtonText
          mostPopularBadgeText
          donationAmount1
          donationAmount2
          donationAmount3
          donationAmount4
          donationAmount5
          donationAmount6
          tier1Name
          tier1Amount
          tier1BillingPeriod
          tier1Benefits
          tier2Name
          tier2Amount
          tier2BillingPeriod
          tier2MostPopular
          tier2Benefits
          tier3Name
          tier3Amount
          tier3BillingPeriod
          tier3Benefits
        }
      }
    }
  }
`;

// ── Helpers ───────────────────────────────────────────────────────────────────

function parseBenefits(raw: unknown, fallback: string[]): string[] {
  if (typeof raw !== "string" || !raw.trim()) return fallback;
  const lines = raw.split("\n").map((s) => s.trim()).filter(Boolean);
  return lines.length > 0 ? lines : fallback;
}

function parseAmounts(s: Record<string, unknown>): number[] {
  const keys = [
    "donationAmount1", "donationAmount2", "donationAmount3",
    "donationAmount4", "donationAmount5", "donationAmount6",
  ] as const;
  const amounts = keys.map((k) => Number(s[k])).filter((n) => n > 0);
  return amounts.length > 0 ? amounts : STATIC_DONATION.donationAmounts;
}

function normalise(s: Record<string, unknown>): CMSDonation {
  return {
    donationTitle:        String(s.donationTitle        || STATIC_DONATION.donationTitle),
    customAmountLabel:    String(s.customAmountLabel    || STATIC_DONATION.customAmountLabel),
    customAmountMin:      Number(s.customAmountMin)      || STATIC_DONATION.customAmountMin,
    customAmountMax:      Number(s.customAmountMaximum)  || STATIC_DONATION.customAmountMax,
    giftSummaryLabel:     String(s.giftSummaryLabel     || STATIC_DONATION.giftSummaryLabel),
    continueButtonText:   String(s.continueButtonText   || STATIC_DONATION.continueButtonText),
    mostPopularBadgeText: String(s.mostPopularBadgeText || STATIC_DONATION.mostPopularBadgeText),
    donationAmounts:      parseAmounts(s),
    tiers: [
      {
        name:          String(s.tier1Name          || STATIC_DONATION.tiers[0].name),
        amount:        Number(s.tier1Amount)         || STATIC_DONATION.tiers[0].amount,
        billingPeriod: String(s.tier1BillingPeriod  || STATIC_DONATION.tiers[0].billingPeriod),
        benefits:      parseBenefits(s.tier1Benefits,  STATIC_DONATION.tiers[0].benefits),
        featured:      false,
      },
      {
        name:          String(s.tier2Name          || STATIC_DONATION.tiers[1].name),
        amount:        Number(s.tier2Amount)         || STATIC_DONATION.tiers[1].amount,
        billingPeriod: String(s.tier2BillingPeriod  || STATIC_DONATION.tiers[1].billingPeriod),
        benefits:      parseBenefits(s.tier2Benefits,  STATIC_DONATION.tiers[1].benefits),
        featured:      s.tier2MostPopular !== undefined ? Boolean(s.tier2MostPopular) : true,
      },
      {
        name:          String(s.tier3Name          || STATIC_DONATION.tiers[2].name),
        amount:        Number(s.tier3Amount)         || STATIC_DONATION.tiers[2].amount,
        billingPeriod: String(s.tier3BillingPeriod  || STATIC_DONATION.tiers[2].billingPeriod),
        benefits:      parseBenefits(s.tier3Benefits,  STATIC_DONATION.tiers[2].benefits),
        featured:      false,
      },
    ],
  };
}

// ── Hook ──────────────────────────────────────────────────────────────────────

export function useWPDonation() {
  const [donation, setDonation] = useState<CMSDonation>(STATIC_DONATION);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // CMS blocks cross-origin requests from non-production origins (CORS).
    // In dev/preview the static fallback is already set; skip the fetch.
    if (import.meta.env.DEV) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    cms
      .request<{ donations: { nodes: Array<{ donationSettings: Record<string, unknown> }> } }>(GET_DONATION)
      .then((data) => {
        if (cancelled) return;
        const s = data?.donations?.nodes?.[0]?.donationSettings;
        if (s) setDonation(normalise(s));
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        console.warn("[CMS] Donation fetch failed — using static fallback.", err?.message);
        setLoading(false);
      });

    return () => { cancelled = true; };
  }, []);

  return { donation, loading };
}
