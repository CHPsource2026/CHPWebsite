import { useEffect } from "react";
import { useLocation } from "react-router";
import { useWPSiteSettings } from "../hooks/useWPSiteSettings";

// ── Route → page title map ────────────────────────────────────────────────────

const PAGE_TITLES: Record<string, string> = {
  "/":                               "",
  "/events":                         "Events",
  "/events/carolina-international":  "Carolina International",
  "/events/war-horse":               "War Horse Event Series",
  "/events/sedgefield":              "Sedgefield International",
  "/events/non-equestrian":          "Non-Equestrian Events",
  "/competitors":                    "Competitors",
  "/visit":                          "Plan Your Visit",
  "/support":                        "Support the Park",
  "/support/corporate-sponsorship":  "Corporate Sponsorship",
  "/support/donor":                  "Donate",
  "/support/painted-ponies":         "Painted Ponies",
  "/support/volunteer":              "Volunteer",
  "/about":                          "About",
  "/about/foundation-impact":        "Foundation Impact",
  "/about/team":                     "Our Team",
  "/about/news-media":               "News & Media",
  "/vendors":                        "Vendor Information",
  "/contact":                        "Contact",
};

function resolvePageTitle(pathname: string): string {
  // Exact match first
  if (pathname in PAGE_TITLES) return PAGE_TITLES[pathname];
  // Dynamic event slug: /events/:slug
  if (pathname.startsWith("/events/")) return "Event";
  return "";
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function setFavicon(url: string) {
  // Remove any existing favicon links
  document.querySelectorAll('link[rel="icon"], link[rel="shortcut icon"]').forEach((el) => el.remove());

  const link = document.createElement("link");
  link.rel = "icon";
  link.type = url.endsWith(".png") ? "image/png" : url.endsWith(".svg") ? "image/svg+xml" : "image/x-icon";
  link.href = url;
  document.head.appendChild(link);

  // Also set apple-touch-icon
  document.querySelectorAll('link[rel="apple-touch-icon"]').forEach((el) => el.remove());
  const apple = document.createElement("link");
  apple.rel = "apple-touch-icon";
  apple.href = url;
  document.head.appendChild(apple);
}

function setMetaDescription(content: string) {
  let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "description";
    document.head.appendChild(meta);
  }
  meta.content = content;
}

function setOgMeta(property: string, content: string) {
  let meta = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute("property", property);
    document.head.appendChild(meta);
  }
  meta.content = content;
}

// ── Component ─────────────────────────────────────────────────────────────────

export function SiteHead() {
  const { settings } = useWPSiteSettings();
  const location = useLocation();

  // Update document.title on every navigation
  useEffect(() => {
    const page = resolvePageTitle(location.pathname);
    document.title = page ? `${page} | ${settings.siteTitle}` : settings.siteTitle;
  }, [location.pathname, settings.siteTitle]);

  // Apply favicon + meta once settings load
  useEffect(() => {
    if (settings.faviconUrl) {
      setFavicon(settings.faviconUrl);
    }
  }, [settings.faviconUrl]);

  // Apply description / OG tags once settings load
  useEffect(() => {
    if (settings.tagline) {
      setMetaDescription(settings.tagline);
      setOgMeta("og:description", settings.tagline);
    }
    if (settings.siteTitle) {
      setOgMeta("og:site_name", settings.siteTitle);
    }
  }, [settings.tagline, settings.siteTitle]);

  // Renders nothing — side-effects only
  return null;
}
