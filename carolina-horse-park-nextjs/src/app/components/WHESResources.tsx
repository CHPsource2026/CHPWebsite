"use client";

import React from "react";
import { ExternalLink } from "lucide-react";

export type ResourceLinkProps = {
  label: string;
  href: string | null;
  Icon: React.ComponentType<{ size?: number; color?: string }>;
  live?: boolean;
  accent: string;
  heading: string;
  body: string;
  card: string;
  border: string;
};

export function ResourceLink({ label, href, Icon, live, accent, heading: _heading, border: _border }: ResourceLinkProps) {
  const disabled = !href;

  if (disabled) {
    return (
      <div
        className="flex items-center gap-3 px-4 py-3"
        style={{ background: "rgba(26,43,31,0.18)", border: "1px dashed rgba(26,43,31,0.35)", borderRadius: "8px", cursor: "default" }}
      >
        <Icon size={14} color="rgba(26,43,31,0.78)" />
        <div className="flex-1 min-w-0">
          <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, color: "rgba(26,43,31,0.75)", lineHeight: 1.3 }}>{label}</div>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "rgba(26,43,31,0.78)", letterSpacing: "0.1em", marginTop: "2px", textTransform: "uppercase" }}>Coming Soon</div>
        </div>
      </div>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
      <div
        className="flex items-center gap-3 px-4 py-3 transition-all duration-150"
        style={{
          background: live ? accent : "#1a2b1f",
          border: `1px solid ${live ? accent : "transparent"}`,
          borderRadius: "8px",
          cursor: "pointer",
          boxShadow: live ? `0 4px 20px ${accent}50` : "0 2px 8px rgba(26,43,31,0.25)",
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLElement).style.background = live ? "#3a6347" : accent;
          (e.currentTarget as HTMLElement).style.boxShadow = `0 6px 20px ${accent}55`;
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLElement).style.background = live ? accent : "#1a2b1f";
          (e.currentTarget as HTMLElement).style.boxShadow = live ? `0 4px 20px ${accent}50` : "0 2px 8px rgba(26,43,31,0.25)";
        }}
      >
        <Icon size={14} color="#ffffff" />
        <div className="flex-1 min-w-0">
          <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, color: "#ffffff", lineHeight: 1.3 }}>{label}</div>
          {live && <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "rgba(255,255,255,0.82)", letterSpacing: "0.1em", marginTop: "2px" }}>● Live</div>}
        </div>
        <ExternalLink size={11} color="rgba(255,255,255,0.45)" style={{ flexShrink: 0 }} />
      </div>
    </a>
  );
}

export function ResourceGroup({ title, eyebrow, children, gridCols = "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5" }: { title: string; eyebrow: string; children: React.ReactNode; gridCols?: string }) {
  const HEADING = "#1a2b1f";
  return (
    <div>
      <div className="flex items-baseline gap-3 mb-3">
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "rgba(26,43,31,0.78)", letterSpacing: "0.2em", textTransform: "uppercase" }}>{eyebrow}</span>
        <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 700, color: HEADING }}>{title}</span>
      </div>
      <div className={`grid ${gridCols} gap-3`}>
        {children}
      </div>
    </div>
  );
}
