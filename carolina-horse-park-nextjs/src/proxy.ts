import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isKnownPath } from "./app/routeMatch";

const PRODUCTION_HOSTS = new Set(["carolinahorsepark.com", "www.carolinahorsepark.com"]);

const GONE_PREFIXES = [
  "/tag",
  "/category",
  "/author",
  "/feed",
  "/organizer",
  "/venue",
  "/series",
  "/images",
  "/system",
  "/imports",
  "/wp-",
];

const GONE_EXACT = new Set([
  "/daryl",
  "/jessica",
  "/event/drive-",
]);

const GONE_STARTS = [
  "/gift-from-the-",
  "/gift-from-the-estate-",
  "/79-carolina-horse-park-",
  "/a-blank-slate-with-big-possibilities-support",
];

type RedirectRule = { test: (path: string) => boolean; to: string };

const REDIRECTS: RedirectRule[] = [
  { test: (path) => path === "/index.php", to: "/" },
  { test: (path) => /^\/event\/.*(painted-ponies|paint-the-park)/i.test(path), to: "/support/painted-ponies" },
  { test: (path) => /^\/event\/.*birds-of-prey/i.test(path), to: "/events/birds-of-prey" },
  { test: (path) => /^\/event\/.*harvest-moon/i.test(path), to: "/events/harvest-moon" },
  { test: (path) => /^\/event\/.*autumn-leaves/i.test(path), to: "/events/autumn-leaves-dressage" },
  { test: (path) => /^\/event\/.*dressage-at-the-park/i.test(path), to: "/events/dressage-at-the-park" },
  { test: (path) => /^\/event\/.*haunted/i.test(path), to: "/events/satp-haunted-classic" },
  { test: (path) => /^\/event\/.*trooper/i.test(path), to: "/events/trooper-trot" },
  { test: (path) => /^\/event\/.*(southern-pines|sopines)/i.test(path), to: "/events/southern-pines-horse-trials-2027" },
  { test: (path) => /^\/event\/.*(war-horse|whes)/i.test(path), to: "/events/war-horse" },
  { test: (path) => /^\/event\/.*sedgefield/i.test(path), to: "/events/sedgefield" },
  { test: (path) => /^\/event\/.*carolina-international/i.test(path), to: "/events/carolina-international" },
  { test: (path) => /^\/event\/.*cci/i.test(path), to: "/events/carolina-international" },
  { test: (path) => /^\/event\/.*(drive|driving)/i.test(path), to: "/events/driving-events" },
  { test: (path) => /^\/event\/.*(hunter|jumper|nchja|sandhills|triangle-farms)/i.test(path), to: "/events/sedgefield" },
  { test: (path) => /^\/event\/.*(dog-|agility|kennel)/i.test(path), to: "/events/non-equestrian" },
  { test: (path) => /^\/event\/.*(eventing|treehouse|five-points|longleaf|long-leaf|pipe-opener|cross-country)/i.test(path), to: "/events/recognized-eventing" },
  { test: (path) => /^\/event\/.*dressage/i.test(path), to: "/events" },
  { test: (path) => path === "/event" || path.startsWith("/event/"), to: "/events" },
  { test: (path) => /^\/events\/(list|month|summary|today|page)(\/|$)/i.test(path), to: "/events" },
  { test: (path) => path.startsWith("/events/category/dressage"), to: "/events" },
  { test: (path) => path.startsWith("/events/category/driving"), to: "/events/driving-events" },
  { test: (path) => /^\/events\/category\/(hunter-jumper|hunter|jumper)(\/|$)/i.test(path), to: "/events/sedgefield" },
  { test: (path) => /^\/events\/category\/(eventing|combined-training|recognized-eventing|unrecognized-eventing)/i.test(path), to: "/events/recognized-eventing" },
  { test: (path) => path.startsWith("/events/category/non-equestrian"), to: "/events/non-equestrian" },
  { test: (path) => path.startsWith("/events/category/volunteer"), to: "/support/volunteer" },
  { test: (path) => path.startsWith("/events/category/fundraising"), to: "/support" },
  { test: (path) => path.startsWith("/events/category/"), to: "/events" },
  { test: (path) => /^\/events\/(82-schooling|cbes)/i.test(path), to: "/events/war-horse" },
  { test: (path) => path.startsWith("/events/85-hunter"), to: "/events/sedgefield" },
  { test: (path) => /^\/events\/(86-eventing|eventing\/)/i.test(path), to: "/events/recognized-eventing" },
  { test: (path) => path.startsWith("/events/driving-schooling-day"), to: "/events/driving-events" },
  { test: (path) => /^\/events\/(stoneybrook|87-community|99-clinics)/i.test(path), to: "/events" },
  { test: (path) => path.startsWith("/events/carolina-international/"), to: "/events/carolina-international" },
  { test: (path) => path === "/calendar" || path === "/dressage" || path === "/stoneybrook", to: "/events" },
  { test: (path) => /^\/eventing\/.+\/volunteer/i.test(path), to: "/support/volunteer" },
  { test: (path) => path === "/eventing" || path.startsWith("/eventing/"), to: "/events/recognized-eventing" },
  { test: (path) => path === "/hunter-jumper" || path === "/sedgefield-at-the-park", to: "/events/sedgefield" },
  { test: (path) => path === "/driving", to: "/events/driving-events" },
  { test: (path) => ["/recognized-eventing", "/treehouse-event-series", "/recognized-eventing-courses-maps"].includes(path), to: "/events/recognized-eventing" },
  { test: (path) => path === "/war-horse-event-series" || path === "/whes-courses-and-maps", to: "/events/war-horse" },
  { test: (path) => path === "/carolina-international-cci-ht", to: "/events/carolina-international" },
  { test: (path) => path === "/carolina-international-sponsorships", to: "/support/corporate-sponsorship" },
  { test: (path) => path === "/competitor-information" || path === "/carolina-international-competitor-information", to: "/competitors" },
  { test: (path) => path === "/vendor-information", to: "/vendors" },
  { test: (path) => ["/volunteer", "/volunteer-positions", "/get-involved"].includes(path), to: "/support/volunteer" },
  { test: (path) => path === "/painted-ponies" || path === "/painted-ponies-art-walk-auction", to: "/support/painted-ponies" },
  { test: (path) => ["/friends-of-the-park", "/support/friends", "/carolina-club"].includes(path), to: "/support" },
  { test: (path) => path === "/sponsorship-opportunities" || path === "/sponsors-donors", to: "/support/corporate-sponsorship" },
  { test: (path) => path === "/why-supporting-carolina-horse-park-matters", to: "/support" },
  { test: (path) => path === "/board-of-directors" || path === "/about/committees", to: "/about/board-of-directors" },
  { test: (path) => path === "/our-team", to: "/about/team" },
  { test: (path) => path === "/news-media", to: "/about/news-media" },
  { test: (path) => path === "/contact-us", to: "/contact" },
  { test: (path) => path === "/about-us", to: "/about" },
  { test: (path) => path === "/our-venue", to: "/visit/grounds" },
  { test: (path) => path === "/visit-the-park" || path === "/accessibility-statement", to: "/visit" },
  { test: (path) => path === "/education-conservation", to: "/about/land-conservation" },
  { test: (path) => path === "/non-equestrian-programs-events", to: "/events/non-equestrian" },
  { test: (path) => path === "/social-media-links", to: "/" },
  {
    test: (path) =>
      [
        "/carolina-international-cci-horse-trials-returns-in-2026-with-enhanced-layout-expanded-hospitality-and-a-world-class-experience-that-feels-like-home",
        "/will-coleman-and-diabolo-take-dressage-lead-in-cdp-stables-cci4-s-at-setters-run-farm-carolina-international",
        "/drive-fore-the-park-a-new-way-to-support-carolina-horse-park",
        "/the-land-before-carolina-horse-park",
        "/building-the-park-from-the-ground-up",
        "/the-beginning-a-vision-takes-shape",
        "/a-blank-slate-with-big-possibilities-supporting-the-future",
        "/looking-ahead-to-the-srf-carolina-international",
        "/boyd-martin-takes-command-of-cdp-eventing-stables-cci4-s-at-setters-run-farm-carolina-international-cci-h-t",
        "/what-to-expect-at-the-five-points-horse-trials",
        "/carolina-horse-park-sees-record-350-horse-registrations-at-sept-treehouse-event-series",
        "/chp-chronicles-summer-2025",
        "/official-statement-biosecurity-enhancements-april-22-2026",
        "/pre-planning-for-the-five-points-horse-trials",
        "/foundations-building-carolina-horse-park",
        "/gift-from-the-estate-of-faith-caldwell",
        "/the-legacy-of-faith-caldwell",
        "/pipe-opener-i-ii-what-to-expect-of-the-ct-schooling-day-format",
        "/california-girl-tamie-smith-takes-three-carolina-titles-at-setters-run-farm-carolina-international-cci-h-t",
        "/five-points-horse-trials-adds-usea-classic-series-divisions",
        "/carolina-horse-park-welcomes-helen-murray-as-director-of-programs-and-committee-development",
      ].includes(path),
    to: "/about/news-media",
  },
];

function hostname(request: NextRequest) {
  return (request.headers.get("host") ?? "").split(":")[0].toLowerCase();
}

function isProductionHost(host: string) {
  return PRODUCTION_HOSTS.has(host);
}

function gone(pathname: string) {
  if (GONE_EXACT.has(pathname)) return true;
  if (GONE_STARTS.some((prefix) => pathname.startsWith(prefix))) return true;
  return GONE_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`) || pathname.startsWith(prefix));
}

export function proxy(request: NextRequest) {
  const host = hostname(request);
  const url = request.nextUrl.clone();
  let pathname = url.pathname;

  if (pathname.length > 1 && pathname.endsWith("/")) {
    url.pathname = pathname.slice(0, -1);
    return NextResponse.redirect(url, 301);
  }

  if (host === "www.carolinahorsepark.com") {
    url.hostname = "carolinahorsepark.com";
    url.protocol = "https";
    return NextResponse.redirect(url, 301);
  }

  if (pathname === "/robots.txt" && !isProductionHost(host)) {
    return new NextResponse("User-agent: *\nDisallow: /\n", {
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }

  if (gone(pathname)) {
    return new NextResponse("Gone", { status: 410 });
  }

  const redirect = REDIRECTS.find((rule) => rule.test(pathname));
  if (redirect) {
    url.pathname = redirect.to;
    url.search = "";
    return NextResponse.redirect(url, 301);
  }

  if (pathname !== "/_not-found" && !isKnownPath(pathname)) {
    url.pathname = "/_not-found";
    url.search = "";
    const notFoundResponse = NextResponse.rewrite(url, { status: 404 });
    if (!isProductionHost(host)) {
      notFoundResponse.headers.set("X-Robots-Tag", "noindex, nofollow");
    }
    return notFoundResponse;
  }

  const response = NextResponse.next();
  if (!isProductionHost(host)) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|favicon.png|assets/|downloads/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|docx|txt|xml)$).*)"],
};
