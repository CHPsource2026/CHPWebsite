"use client";

import { useEffect, useState } from "react";
import { gql } from "graphql-request";
import { cms, graphqlEndpoint } from "../lib/cms";
import { useCmsData } from "../cms/CmsProvider";

export interface CMSSiteSettings {
  siteTitle: string;
  tagline: string;
  faviconUrl: string | null;
}

export const STATIC_SITE_SETTINGS: CMSSiteSettings = {
  siteTitle: "Carolina Horse Park",
  tagline:   "Equestrian Excellence in the Sandhills",
  faviconUrl: "/favicon.png",
};

const GET_GENERAL_SETTINGS = gql`
  query GetGeneralSettings {
    generalSettings {
      title
      description
    }
  }
`;

function getWpRestBase(): string {
  return graphqlEndpoint().replace(/\/graphql\/?$/, "");
}

async function fetchFaviconUrl(): Promise<string | null> {
  try {
    const base = getWpRestBase();
    const res = await fetch(`${base}/wp-json/`, { signal: AbortSignal.timeout(5000) });
    if (!res.ok) return null;
    const data = await res.json() as { site_icon_url?: string };
    return data.site_icon_url && data.site_icon_url.length > 0 ? data.site_icon_url : null;
  } catch {
    return null;
  }
}

export async function fetchSiteSettings(): Promise<CMSSiteSettings> {
  const [graphqlData, faviconUrl] = await Promise.all([
    cms.request<{ generalSettings: { title?: string; description?: string } }>(GET_GENERAL_SETTINGS).catch(() => null),
    fetchFaviconUrl(),
  ]);
  const s = graphqlData?.generalSettings;
  return {
    siteTitle:  (s?.title?.trim()       || STATIC_SITE_SETTINGS.siteTitle),
    tagline:    (s?.description?.trim() || STATIC_SITE_SETTINGS.tagline),
    faviconUrl: faviconUrl,
  };
}

export function useWPSiteSettings() {
  const cmsData = useCmsData();
  return {
    settings: cmsData?.siteSettings ?? STATIC_SITE_SETTINGS,
    loading: false,
  };
}
