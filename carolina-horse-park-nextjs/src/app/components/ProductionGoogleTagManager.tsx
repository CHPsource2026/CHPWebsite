"use client";

import { useEffect } from "react";

const GTM_ID = "GTM-KDN5VDQ4";
const PRODUCTION_HOSTNAMES = new Set([
  "carolinahorsepark.com",
  "www.carolinahorsepark.com",
]);

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

export function ProductionGoogleTagManager() {
  useEffect(() => {
    if (!PRODUCTION_HOSTNAMES.has(window.location.hostname)) return;

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());

    if (document.getElementById("google-tag-manager")) return;

    const script = document.createElement("script");
    script.id = "google-tag-manager";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
    document.head.appendChild(script);
  }, []);

  return null;
}
