"use client";

import { useEffect } from "react";
import { useLocation } from "../compat/navigation";
import { useWPSiteSettings } from "../hooks/useWPSiteSettings";
import { SHARE_IMAGE, canonicalUrl, jsonLdForPath, resolvePageSeo } from "../seo";

function setFavicon(url: string) {
  document.querySelectorAll('link[rel="icon"], link[rel="shortcut icon"]').forEach((el) => el.remove());

  const link = document.createElement("link");
  link.rel = "icon";
  link.type = url.endsWith(".png") ? "image/png" : url.endsWith(".svg") ? "image/svg+xml" : "image/x-icon";
  link.href = url;
  document.head.appendChild(link);

  document.querySelectorAll('link[rel="apple-touch-icon"]').forEach((el) => el.remove());
  const apple = document.createElement("link");
  apple.rel = "apple-touch-icon";
  apple.href = url;
  document.head.appendChild(apple);
}

function setMeta(name: string, content: string) {
  let meta = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = name;
    document.head.appendChild(meta);
  }
  meta.content = content;
}

function removeMeta(name: string) {
  document.querySelector(`meta[name="${name}"]`)?.remove();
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

function setCanonical(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.rel = "canonical";
    document.head.appendChild(link);
  }
  link.href = href;
}

function setJsonLd(data: Record<string, unknown> | null) {
  const existing = document.getElementById("chp-jsonld");
  if (!data) {
    existing?.remove();
    return;
  }
  const script = existing ?? document.createElement("script");
  script.id = "chp-jsonld";
  script.setAttribute("type", "application/ld+json");
  script.textContent = JSON.stringify(data);
  if (!existing) document.head.appendChild(script);
}

export function SiteHead() {
  const { settings } = useWPSiteSettings();
  const location = useLocation();

  useEffect(() => {
    if (settings.faviconUrl) setFavicon(settings.faviconUrl);
  }, [settings.faviconUrl]);

  useEffect(() => {
    const page = resolvePageSeo(location.pathname);
    const url = canonicalUrl(location.pathname);
    document.title = page.title;
    setMeta("description", page.description);
    setCanonical(url);
    setOgMeta("og:title", page.title);
    setOgMeta("og:description", page.description);
    setOgMeta("og:url", url);
    setOgMeta("og:image", SHARE_IMAGE);
    setOgMeta("og:type", "website");
    setOgMeta("og:site_name", settings.siteTitle || "Carolina Horse Park");
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:image", SHARE_IMAGE);
    if (page.noindex) setMeta("robots", "noindex, nofollow");
    else removeMeta("robots");
    setJsonLd(jsonLdForPath(location.pathname));
  }, [location.pathname, settings.siteTitle]);

  return null;
}
