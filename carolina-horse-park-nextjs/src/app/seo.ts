import {
  competitorEvents,
  getEventBySlug,
  listedCompetitorEvents,
  type CompetitorEvent,
  type EventSpectatorOffer,
} from "./data/eventsData";
import {
  competitorFaqs,
  contactFaqs,
  pageFaqAnswer,
  visitFaqs,
  volunteerFaqs,
  type PageFaq,
  type VisitFaq,
} from "./data/faqs";

export const SITE_ORIGIN = "https://carolinahorsepark.com";

export const SHARE_IMAGE = `${SITE_ORIGIN}/assets/carolina-horse-park-facilities-map.jpg`;

export const DEFAULT_DESCRIPTION =
  "Carolina Horse Park is a 501(c)(3) equestrian venue on 317 acres in Raeford, North Carolina, hosting competitions, community events, and visits.";

export type PageSeo = {
  title: string;
  description: string;
  noindex?: boolean;
};

const SITE = "Carolina Horse Park";

function titled(page: string): string {
  return `${page} | ${SITE}`;
}

const PAGES: Record<string, PageSeo> = {
  "/": {
    title: `${SITE} | Equestrian Events in Raeford, NC`,
    description: DEFAULT_DESCRIPTION,
  },
  "/events": {
    title: titled("Events"),
    description: "Upcoming competitions and community events at Carolina Horse Park in Raeford, North Carolina.",
  },
  "/events/carolina-international": {
    title: titled("Carolina International"),
    description: "March 18–21, 2027 · FEI CCI4* & HT · Carolina Horse Park",
  },
  "/events/war-horse": {
    title: titled("War Horse Event Series"),
    description: "Presented by Foundation Equine Clinic & Matching Anonymous Donor | Our Premier Schooling Show",
  },
  "/events/sedgefield": {
    title: titled("Sedgefield at the Park"),
    description: "Your Guide to Sedgefield at the Park – Enter, Compete, Connect!",
  },
  "/events/satp-haunted-classic": {
    title: titled("SATP Haunted Classic"),
    description: "Come in Costume – Compete in Style – Celebrate Fall!",
  },
  "/events/recognized-eventing": {
    title: titled("Recognized Eventing"),
    description: "Recognized horse trials and related eventing competitions at Carolina Horse Park.",
  },
  "/events/driving-events": {
    title: titled("Driving Events"),
    description: "Combined driving and related programs at Carolina Horse Park.",
  },
  "/events/non-equestrian": {
    title: titled("Non-Equestrian Events"),
    description: "From falconry encounters to chili cook-offs and dog agility — Carolina Horse Park is a community destination year-round.",
  },
  "/competitors": {
    title: titled("Competitors"),
    description: "Your Guide to Competing at the Park – Enter, Stable, Succeed!",
  },
  "/visit": {
    title: titled("Plan Your Visit"),
    description: "World-class equestrian sport on 317 protected acres in the North Carolina Sandhills — free to attend and open to everyone.",
  },
  "/visit/faq": {
    title: titled("Visitor FAQ"),
    description: "Answers before visiting, competing, volunteering, or hosting an event at Carolina Horse Park.",
  },
  "/visit/grounds": {
    title: titled("Grounds and Weddings"),
    description: "Weddings, outdoor sports, and community gatherings on 317 acres at Carolina Horse Park.",
  },
  "/visit/directions-lodging": {
    title: titled("Directions and Lodging"),
    description: "Directions to 2814 Montrose Road, Raeford, North Carolina, and places to stay nearby.",
  },
  "/visit/interactive-facilities-map": {
    title: titled("Facilities Map"),
    description: "Map of the grounds at Carolina Horse Park in Raeford, North Carolina.",
  },
  "/support": {
    title: titled("Support the Park"),
    description: "Your Guide to Supporting the Park – Give, Sponsor, Volunteer!",
  },
  "/support/corporate-sponsorship": {
    title: titled("Corporate Sponsorship"),
    description: "Sponsorship packages across events, digital channels, and signage at Carolina Horse Park.",
  },
  "/support/donor": {
    title: titled("Donate"),
    description: "Tax-deductible gifts to Carolina Horse Park Foundation for sport, scholarships, and the land.",
  },
  "/support/painted-ponies": {
    title: titled("Painted Ponies"),
    description: "The painted-pony art walk and auction benefiting Carolina Horse Park.",
  },
  "/support/volunteer": {
    title: titled("Volunteer"),
    description: "Powering world-class equestrian sport through community",
  },
  "/support/buy-a-brick": {
    title: titled("Buy a Brick"),
    description: "Commemorative brick gifts at Carolina Horse Park.",
  },
  "/support/artists": {
    title: titled("Artists"),
    description: "Where Passion Meets the Canvas — Support the Artists Who Bring Carolina Horse Park to Life",
  },
  "/about": {
    title: titled("About"),
    description: "The Carolina Horse Park Foundation, the protected land, and the equestrian venue in Raeford.",
  },
  "/about/foundation-impact": {
    title: titled("Foundation Impact"),
    description: "Scholarships, conservation, and community results of Carolina Horse Park Foundation.",
  },
  "/about/board-of-directors": {
    title: titled("Board of Directors"),
    description: "Leadership dedicated to equestrian excellence, responsible governance, and the future of Carolina Horse Park.",
  },
  "/about/team": {
    title: titled("Our Team"),
    description: "Staff at Carolina Horse Park.",
  },
  "/about/mission-vision": {
    title: titled("Mission and Vision"),
    description: "The mission and vision of Carolina Horse Park Foundation.",
  },
  "/about/careers": {
    title: titled("Careers"),
    description: "Build Something That Lasts — Join the Carolina Horse Park Team",
  },
  "/about/land-conservation": {
    title: titled("Land Conservation"),
    description: "Conservation and restoration of the longleaf pine landscape at Carolina Horse Park.",
  },
  "/about/news-media": {
    title: titled("News and Media"),
    description: "Stories from the Park — and from the publications that cover our community",
  },
  "/vendors": {
    title: titled("Vendor Information"),
    description: "How to apply as a vendor at Carolina Horse Park events.",
  },
  "/contact": {
    title: titled("Contact"),
    description: "Contact Carolina Horse Park at 2814 Montrose Road, Raeford, NC, or info@carolinahorsepark.com.",
  },
  "/sponsor-preview/linder-tt": {
    title: titled("Sponsor Preview"),
    description: "Unpublished sponsor concept for Carolina Horse Park.",
    noindex: true,
  },
};

export const PUBLIC_PATHS = Object.keys(PAGES).filter((path) => path !== "/");

export function canonicalPath(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith("/")) return pathname.slice(0, -1);
  return pathname || "/";
}

export function canonicalUrl(pathname: string): string {
  const path = canonicalPath(pathname);
  return path === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`;
}

function clip(text: string): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= 160) return clean;
  const cut = clean.slice(0, 157);
  const space = cut.lastIndexOf(" ");
  return `${(space > 80 ? cut.slice(0, space) : cut).trimEnd()}…`;
}

export function resolvePageSeo(pathname: string): PageSeo {
  const path = canonicalPath(pathname);
  const page = PAGES[path];
  if (page) return page;

  const slug = path.startsWith("/events/") ? path.slice("/events/".length) : "";
  const event = slug && !slug.includes("/") ? getEventBySlug(slug) : undefined;
  if (event) {
    return {
      title: titled(event.name),
      description: clip(event.description),
    };
  }

  return {
    title: SITE,
    description: DEFAULT_DESCRIPTION,
  };
}

function isoDate(label?: string): string | undefined {
  if (!label) return undefined;
  const parsed = new Date(`${label} 12:00:00`);
  if (Number.isNaN(parsed.getTime())) return undefined;
  const month = String(parsed.getMonth() + 1).padStart(2, "0");
  const day = String(parsed.getDate()).padStart(2, "0");
  return `${parsed.getFullYear()}-${month}-${day}`;
}

function todayIsoDate(): string {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${today.getFullYear()}-${month}-${day}`;
}

function offerAvailability(event: CompetitorEvent, endDate?: string): string {
  if (event.cancelled || (endDate && endDate < todayIsoDate())) {
    return "https://schema.org/SoldOut";
  }
  return "https://schema.org/InStock";
}

function spectatorOffers(event: CompetitorEvent, urlPath?: string): EventSpectatorOffer[] {
  if (event.spectatorOffers?.length) return event.spectatorOffers;
  return [{ price: 0, url: canonicalUrl(urlPath ?? `/events/${event.slug}`) }];
}

function eventOffers(event: CompetitorEvent, endDate?: string, urlPath?: string): Record<string, unknown>[] {
  const availability = offerAvailability(event, endDate);
  const fallbackUrl = canonicalUrl(urlPath ?? `/events/${event.slug}`);
  return spectatorOffers(event, urlPath).map((offer) => ({
    "@type": "Offer",
    ...(offer.name ? { name: offer.name } : {}),
    price: offer.price,
    priceCurrency: "USD",
    availability,
    url: offer.url ?? fallbackUrl,
  }));
}

function eventJsonLd(event: CompetitorEvent, urlPath?: string): Record<string, unknown> {
  const startDate = isoDate(event.startDate) ?? isoDate(event.date);
  const endDate = isoDate(event.endDate) ?? startDate;
  const venue = event.venue;
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.name,
    description: event.description,
    startDate,
    endDate,
    eventStatus: event.cancelled ? "https://schema.org/EventCancelled" : "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    url: canonicalUrl(urlPath ?? `/events/${event.slug}`),
    image: SHARE_IMAGE,
    location: {
      "@type": "Place",
      name: venue?.name ?? "Carolina Horse Park",
      address: {
        "@type": "PostalAddress",
        streetAddress: venue?.address ?? "2814 Montrose Road",
        addressLocality: venue?.city ?? "Raeford",
        addressRegion: venue?.state ?? "NC",
        postalCode: venue?.zip ?? "28376",
        addressCountry: "US",
      },
    },
    organizer: {
      "@type": "Organization",
      name: event.organizer?.name ?? "Carolina Horse Park Foundation",
      url: SITE_ORIGIN,
    },
    offers: eventOffers(event, endDate, urlPath),
  };
}

const VENUE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": ["SportsActivityLocation", "NGO"],
  name: "Carolina Horse Park",
  url: `${SITE_ORIGIN}/`,
  image: SHARE_IMAGE,
  telephone: "+1-910-875-2074",
  email: "info@carolinahorsepark.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "2814 Montrose Road",
    addressLocality: "Raeford",
    addressRegion: "NC",
    postalCode: "28376",
    addressCountry: "US",
  },
};

function faqEntities(faqs: Array<VisitFaq | PageFaq>): Record<string, unknown>[] {
  return faqs.map((faq) => {
    const question = "question" in faq ? faq.question : faq.q;
    const answer = "answer" in faq ? faq.answer : pageFaqAnswer(faq);
    return {
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    };
  });
}

function faqJsonLd(pathname: string, faqs: Array<VisitFaq | PageFaq>): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url: canonicalUrl(pathname),
    mainEntity: faqEntities(faqs),
  };
}

const FAQ_JSON_LD: Record<string, Array<VisitFaq | PageFaq>> = {
  "/visit": visitFaqs,
  "/visit/faq": visitFaqs,
  "/contact": contactFaqs,
  "/competitors": competitorFaqs,
  "/support/volunteer": volunteerFaqs,
};

const SERIES_EVENT_SLUG: Record<string, string> = {
  "/events/carolina-international": "carolina-international-2027",
};

const SERIES_EVENT_FILTERS: Record<string, (event: CompetitorEvent) => boolean> = {
  "/events/war-horse": (event) => event.series === "War Horse Event Series",
  "/events/sedgefield": (event) => event.series === "Sedgefield at the Park",
  "/events/recognized-eventing": (event) => event.series === "Recognized Eventing",
  "/events/non-equestrian": (event) => event.category === "Non-Equestrian",
};

const VENUE_PLACE = {
  "@type": "Place",
  name: "Carolina Horse Park",
  address: {
    "@type": "PostalAddress",
    streetAddress: "2814 Montrose Road",
    addressLocality: "Raeford",
    addressRegion: "NC",
    postalCode: "28376",
    addressCountry: "US",
  },
};

function drivingCompetitionJsonLd(): Record<string, unknown> {
  const url = canonicalUrl("/events/driving-events");
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "2027 Carolina Horse Park Combined Driving Competition",
    description:
      "The April 30–May 2, 2027, Carolina Horse Park CT/CDE will be recognized by both the American Driving Society (ADS) and United States Equestrian Federation (USEF).",
    startDate: "2027-04-30",
    endDate: "2027-05-02",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    url,
    image: SHARE_IMAGE,
    location: VENUE_PLACE,
    organizer: {
      "@type": "Organization",
      name: "Carolina Horse Park Foundation",
      url: SITE_ORIGIN,
    },
    offers: [
      {
        "@type": "Offer",
        price: 0,
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url,
      },
    ],
  };
}

function seriesJsonLd(path: string): Record<string, unknown> | Record<string, unknown>[] | null {
  const dedicatedSlug = SERIES_EVENT_SLUG[path];
  if (dedicatedSlug) {
    const event = getEventBySlug(dedicatedSlug);
    return event ? eventJsonLd(event, path) : null;
  }

  if (path === "/events/driving-events") return drivingCompetitionJsonLd();

  const filter = SERIES_EVENT_FILTERS[path];
  if (!filter) return null;
  const events = listedCompetitorEvents.filter(filter);
  if (!events.length) return null;
  if (events.length === 1) return eventJsonLd(events[0], path);
  return events.map((event) => eventJsonLd(event));
}

export type JsonLd = Record<string, unknown> | Record<string, unknown>[];

export function jsonLdForPath(pathname: string): JsonLd | null {
  const path = canonicalPath(pathname);
  if (path === "/") return VENUE_JSON_LD;
  const faqs = FAQ_JSON_LD[path];
  if (faqs) return faqJsonLd(path, faqs);
  const series = seriesJsonLd(path);
  if (series) return series;
  const slug = path.startsWith("/events/") ? path.slice("/events/".length) : "";
  if (!slug || slug.includes("/")) return null;
  const event = getEventBySlug(slug);
  return event ? eventJsonLd(event) : null;
}

export function sitemapPaths(): string[] {
  const eventPaths = competitorEvents
    .map((event) => `/events/${event.slug}`)
    .filter((path) => !(path in PAGES));
  return ["/", ...PUBLIC_PATHS.filter((path) => path !== "/sponsor-preview/linder-tt"), ...eventPaths];
}
