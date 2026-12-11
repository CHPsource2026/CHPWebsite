import { useEffect, useState } from "react";
import { gql } from "graphql-request";
import { cms } from "../lib/cms";

// ── Types ─────────────────────────────────────────────────────────────────────

export interface CMSSiteSettings {
  siteTitle: string;
  tagline: string;
  faviconUrl: string | null;
}

// ── Static fallback ────────────────────────────────────────────────────────────

export const STATIC_SITE_SETTINGS: CMSSiteSettings = {
  siteTitle: "Carolina Horse Park",
  tagline:   "Equestrian Excellence in the Sandhills",
  faviconUrl: "/favicon.png",
};

// ── Queries ────────────────────────────────────────────────────────────────────

const GET_GENERAL_SETTINGS = gql`
  query GetGeneralSettings {
    generalSettings {
      title
      description
    }
  }
`;

// ── WP REST API base (derived from GraphQL endpoint) ─────────────────────────

function getWpRestBase(): string {
  const graphqlUrl = import.meta.env.VITE_GRAPHQL_ENDPOINT ?? "https://cms.carolinahorsepark.com/graphql";
  // Strip the /graphql path to get the WP base URL
  return graphqlUrl.replace(/\/graphql\/?$/, "");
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

// ── Hook ──────────────────────────────────────────────────────────────────────

export function useWPSiteSettings() {
  const [settings, setSettings] = useState<CMSSiteSettings>(STATIC_SITE_SETTINGS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (import.meta.env.DEV) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    Promise.all([
      cms.request<{ generalSettings: { title?: string; description?: string } }>(GET_GENERAL_SETTINGS)
        .catch(() => null),
      fetchFaviconUrl(),
    ]).then(([graphqlData, faviconUrl]) => {
      if (cancelled) return;

      const s = graphqlData?.generalSettings;
      setSettings({
        siteTitle:  (s?.title?.trim()       || STATIC_SITE_SETTINGS.siteTitle),
        tagline:    (s?.description?.trim() || STATIC_SITE_SETTINGS.tagline),
        faviconUrl: faviconUrl,
      });
      setLoading(false);
    });

    return () => { cancelled = true; };
  }, []);

  return { settings, loading };
}
