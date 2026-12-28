"use client";

import { Link } from "../compat/navigation";
import { ChevronRight } from "lucide-react";

interface Crumb {
  label: string;
  href?: string;
}

interface PageIntroBlockProps {
  crumbs: Crumb[];
  tagline: string;
  accentColor: string;
  theme?: "dark" | "light";
}

export function PageIntroBlock({ crumbs, tagline, accentColor, theme = "light" }: PageIntroBlockProps) {
  const headingColor = theme === "dark" ? "var(--cream)" : "#1a2b1f";
  const mutedColor   = theme === "dark" ? "rgba(240,235,224,0.82)" : "rgba(26,43,31,0.78)";

  return (
    <div className="max-w-7xl mx-auto px-8 md:px-16 pt-(--section-space) pb-2">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-4 flex-wrap">
        <Link
          to="/"
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "12px",
            color: mutedColor,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            textDecoration: "none",
          }}
        >
          Home
        </Link>
        {crumbs.map((crumb, i) => (
          <span key={i} className="flex items-center gap-2">
            <ChevronRight size={10} style={{ color: mutedColor, flexShrink: 0 }} />
            {crumb.href ? (
              <Link
                to={crumb.href}
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "12px",
                  color: i === crumbs.length - 1 ? accentColor : mutedColor,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                }}
              >
                {crumb.label}
              </Link>
            ) : (
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "12px",
                  color: i === crumbs.length - 1 ? accentColor : mutedColor,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                }}
              >
                {crumb.label}
              </span>
            )}
          </span>
        ))}
      </div>

      {/* Tagline */}
      <p
        style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: "30px",
          fontWeight: 600,
          color: headingColor,
          lineHeight: 1.3,
          maxWidth: "820px",
        }}
      >
        {tagline}
      </p>

      {/* Color bar */}
      <div
        className="mt-5 w-full rounded-sm"
        style={{ height: "7px", background: accentColor }}
      />
    </div>
  );
}
