import { competitorEvents, getEventBySlug } from "./data/eventsData";
import { PUBLIC_PATHS } from "./seo";

const SERIES_PATHS = new Set([
  "/events/sedgefield",
  "/events/satp-haunted-classic",
  "/events/carolina-international",
  "/events/war-horse",
  "/events/recognized-eventing",
  "/events/driving-events",
  "/events/non-equestrian",
]);

export function pathFromSlug(slug?: string[]) {
  if (!slug || slug.length === 0) return "/";
  return `/${slug.join("/")}`;
}

export function isKnownPath(pathname: string) {
  if (pathname === "/") return true;
  if (PUBLIC_PATHS.includes(pathname) || pathname === "/sponsor-preview/linder-tt") return true;
  if (SERIES_PATHS.has(pathname)) return true;
  const eventSlug = pathname.startsWith("/events/") ? pathname.slice("/events/".length) : "";
  return Boolean(eventSlug && !eventSlug.includes("/") && getEventBySlug(eventSlug));
}

export function eventSlugs() {
  return competitorEvents.map((event) => event.slug);
}
