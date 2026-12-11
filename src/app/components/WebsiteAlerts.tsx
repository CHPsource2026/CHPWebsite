"use client";

import { useEffect, useState } from "react";
import { Megaphone, X, ArrowUpRight } from "lucide-react";
import {
  fetchWebsiteAlerts, getAlertLink, getVisibleAlerts, readDismissedAlerts, saveDismissedAlerts,
  type WebsiteAlert,
} from "../data/websiteAlerts";

export function WebsiteAlertCard({ alert, onDismiss }: { alert: WebsiteAlert; onDismiss: () => void }) {
  const href = getAlertLink(alert.hyperlink);
  return (
    <article aria-label={alert.title} className="relative min-w-0 rounded-xl border p-5 sm:p-6 shadow-2xl" style={{ background: "#0c1810", borderColor: "#c9a84c", color: "#f0ece0" }}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-h-11 items-center gap-2" style={{ color: "#c9a84c" }}>
          <Megaphone size={20} aria-hidden="true" className="shrink-0" />
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "14px" }}>Park announcement</span>
        </div>
        <button type="button" onClick={onDismiss} aria-label={`Dismiss ${alert.title}`}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-transparent hover:border-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          style={{ color: "#f0ece0", background: "transparent", cursor: "pointer" }}>
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      <h2 className="mt-2 [overflow-wrap:anywhere]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", fontWeight: 700, lineHeight: 1.2 }}>{alert.title}</h2>
      <p className="mt-3 whitespace-pre-wrap [overflow-wrap:anywhere]" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", lineHeight: 1.65 }}>{alert.description}</p>
      {href && (
        <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Learn more about ${alert.title} (opens in a new tab)`}
          className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          style={{ color: "#c9a84c", fontFamily: "'Outfit', sans-serif", fontSize: "16px", fontWeight: 600 }}>
          Learn more <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      )}
    </article>
  );
}

export function WebsiteAlerts() {
  const [alerts, setAlerts] = useState<WebsiteAlert[]>([]);
  const [dismissed, setDismissed] = useState(readDismissedAlerts);
  const [now, setNow] = useState(Date.now);

  useEffect(() => {
    let disposed = false;
    let pending = false;
    let controller: AbortController | undefined;
    let requestTimeout: ReturnType<typeof setTimeout> | undefined;

    async function refresh() {
      setNow(Date.now());
      if (pending) return;
      pending = true;
      controller = new AbortController();
      requestTimeout = setTimeout(() => controller?.abort(), 10_000);
      try {
        const activeAlerts = await fetchWebsiteAlerts(controller.signal);
        if (!disposed) {
          setAlerts(activeAlerts);
          setNow(Date.now());
        }
      } catch {
        // Fail closed: never present placeholders or stale records as live CRM alerts.
        if (!disposed) setAlerts([]);
      } finally {
        clearTimeout(requestTimeout);
        pending = false;
      }
    }

    void refresh();
    const interval = setInterval(() => void refresh(), 60_000);
    const onVisible = () => { if (document.visibilityState === "visible") void refresh(); };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      disposed = true;
      clearInterval(interval);
      clearTimeout(requestTimeout);
      controller?.abort();
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  useEffect(() => {
    // Expire at the actual deadline, not at the next 60-second network refresh.
    const boundaries = alerts.flatMap(alert => [Date.parse(alert.publishStart), Date.parse(alert.publishEnd)])
      .filter(time => time > now);
    if (!boundaries.length) return;
    const timer = setTimeout(() => setNow(Date.now()), Math.min(Math.max(1, Math.min(...boundaries) - Date.now()), 2_147_483_647));
    return () => clearTimeout(timer);
  }, [alerts, now]);

  const visibleAlerts = getVisibleAlerts(alerts, dismissed, now);
  if (!visibleAlerts.length) return null;

  function dismiss(id: string) {
    const next = new Set(dismissed);
    next.add(id);
    saveDismissedAlerts(next);
    setDismissed(next);
  }

  return (
    <aside aria-label="Park announcements" aria-live="polite" aria-relevant="additions text"
      className="fixed bottom-4 left-4 right-4 z-[55] max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain sm:bottom-6 sm:left-auto sm:right-6 sm:w-[28rem] sm:max-w-[calc(100vw-3rem)]">
      <div className="flex min-w-0 flex-col gap-3 p-1">
        {visibleAlerts.map(alert => <WebsiteAlertCard key={alert.id} alert={alert} onDismiss={() => dismiss(alert.id)} />)}
      </div>
    </aside>
  );
}
