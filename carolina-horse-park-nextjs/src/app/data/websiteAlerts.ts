// Intentionally public, browser-safe CRM anon key supplied by the CRM team.
// This is not a service-role credential or this website's Supabase configuration.
export const CRM_ALERTS_ENDPOINT = "https://amuocekowqfylgirqvqs.supabase.co/functions/v1/make-server-33979d71/public/website-alerts/active";
export const CRM_SUPABASE_PUBLIC_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFtdW9jZWtvd3FmeWxnaXJxdnFzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0MTQ5NjgsImV4cCI6MjA4Nzk5MDk2OH0.VoeO7vxOQ-EiCTkZMEn4Sk9hwq9aL2a_e7ide9YB9Ws";

export interface WebsiteAlert {
  id: string;
  title: string;
  description: string;
  hyperlink: string;
  publishStart: string;
  publishEnd: string;
}

export function parseWebsiteAlerts(payload: unknown): WebsiteAlert[] {
  if (!payload || typeof payload !== "object" || !("success" in payload) || payload.success !== true ||
      !("alerts" in payload) || !Array.isArray(payload.alerts)) {
    throw new Error("Invalid CRM website alerts response");
  }
  const ids = new Set<string>();
  return payload.alerts.filter((item): item is WebsiteAlert => {
    if (!item || typeof item !== "object" ||
        typeof item.id !== "string" || !item.id.trim() || ids.has(item.id) ||
        typeof item.title !== "string" || !item.title.trim() ||
        typeof item.description !== "string" || typeof item.hyperlink !== "string" ||
        typeof item.publishStart !== "string" || typeof item.publishEnd !== "string") return false;
    const start = Date.parse(item.publishStart);
    const end = Date.parse(item.publishEnd);
    if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return false;
    ids.add(item.id);
    return true;
  });
}

export function getAlertLink(hyperlink: string): string | undefined {
  try {
    const url = new URL(hyperlink.trim());
    return (url.protocol === "https:" || url.protocol === "http:") && !url.username && !url.password
      ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export function getVisibleAlerts(alerts: WebsiteAlert[], dismissed: ReadonlySet<string>, now: number): WebsiteAlert[] {
  // Preserve the API's newest-publish-start-first order.
  return alerts.filter(alert => !dismissed.has(alert.id) &&
    Date.parse(alert.publishStart) <= now && now < Date.parse(alert.publishEnd));
}

export async function fetchWebsiteAlerts(signal: AbortSignal): Promise<WebsiteAlert[]> {
  const response = await fetch(CRM_ALERTS_ENDPOINT, {
    headers: {
      Authorization: `Bearer ${CRM_SUPABASE_PUBLIC_ANON_KEY}`,
    },
    signal,
  });
  if (!response.ok) throw new Error(`CRM website alerts unavailable (${response.status})`);
  return parseWebsiteAlerts(await response.json());
}

const DISMISSED_KEY = "chp:crm-alerts:dismissed:v1";
let memoryDismissals = new Set<string>();

export function readDismissedAlerts(): Set<string> {
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(DISMISSED_KEY) ?? "[]");
    if (Array.isArray(saved)) {
      memoryDismissals = new Set([...memoryDismissals, ...saved.filter((id): id is string => typeof id === "string")]);
    }
  } catch {
    // Storage may be unavailable in privacy modes; dismissal still works in memory.
  }
  return new Set(memoryDismissals);
}

export function saveDismissedAlerts(ids: Set<string>): void {
  memoryDismissals = new Set(ids);
  try {
    sessionStorage.setItem(DISMISSED_KEY, JSON.stringify([...ids]));
  } catch {
    // Never let unavailable browser storage break the site.
  }
}
