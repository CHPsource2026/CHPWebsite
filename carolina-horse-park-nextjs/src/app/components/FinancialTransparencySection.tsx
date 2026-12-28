"use client";

import { motion } from "motion/react";

const ACCENT = "#aecf8a";
const DARK = "#0d1f10";

const REPORTS = [
  { year: "2024", href: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Carolina-Horse-Park-Foundation-2024-Final-990-Public-Inspection-Copy.pdf" },
  { year: "2023", href: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Carolina-Horse-Park-Foundation-2023-Final-990-Public-Disclosure-Copy.pdf" },
  { year: "2022", href: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Carolina-Horse-Park-Foundation-2022-Final-990.pdf" },
  { year: "2021", href: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/2021-Tax-Return-Documents-CAROLINA-HORSE-PARK-FO-990.pdf" },
];

function ReportRow({ year, href, isLast }: { year: string; href: string; isLast: boolean }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial={false}
      whileHover="hovered"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        padding: "16px 18px",
        border: "none",
        borderBottom: isLast ? "none" : `1px solid ${ACCENT}12`,
        borderRadius: "8px",
        cursor: "pointer",
        position: "relative",
        overflow: "hidden",
        background: "transparent",
        textDecoration: "none",
      }}
    >
      <motion.span
        variants={{ hovered: { scaleX: 1, opacity: 1 }, rest: { scaleX: 0, opacity: 0 } }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "absolute",
          inset: 0,
          background: `${ACCENT}12`,
          borderRadius: "8px",
          transformOrigin: "left",
          scaleX: 0,
          pointerEvents: "none",
        }}
      />

      <div style={{ display: "flex", alignItems: "baseline", gap: "14px", position: "relative" }}>
        <motion.span
          variants={{
            hovered: { color: ACCENT, scale: 1.04 },
            rest: { color: "rgba(240,236,224,0.9)", scale: 1 },
          }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 2.5vw, 2.4rem)", fontWeight: 700, lineHeight: 1, display: "inline-block", transformOrigin: "left center" }}
        >
          {year}
        </motion.span>
        <motion.span
          variants={{
            hovered: { color: `${ACCENT}99`, x: 2 },
            rest: { color: "rgba(240,236,224,0.82)", x: 0 },
          }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", letterSpacing: "0.15em", textTransform: "uppercase" }}
        >
          Form 990
        </motion.span>
      </div>

      <motion.div
        variants={{ hovered: { x: 6 }, rest: { x: 0 } }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        style={{ display: "flex", alignItems: "center", gap: "6px", position: "relative" }}
      >
        <motion.span
          variants={{
            hovered: { color: ACCENT, opacity: 1 },
            rest: { color: "rgba(240,236,224,0.82)", opacity: 0.7 },
          }}
          transition={{ duration: 0.3 }}
          style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", letterSpacing: "0.15em", textTransform: "uppercase" }}
        >
          View Report
        </motion.span>
        <motion.span
          variants={{
            hovered: { color: ACCENT, x: 4 },
            rest: { color: "rgba(240,236,224,0.82)", x: 0 },
          }}
          transition={{ type: "spring", stiffness: 400, damping: 18 }}
          style={{ fontSize: "14px", display: "inline-block" }}
        >
          →
        </motion.span>
      </motion.div>
    </motion.a>
  );
}

export function FinancialTransparencySection() {
  return (
    <section id="governance" style={{ background: DARK, position: "relative", overflow: "hidden", padding: "var(--section-space) 0" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(circle at 70% 50%, ${ACCENT}08 0%, transparent 60%)`, pointerEvents: "none" }} />

      <div className="relative max-w-7xl mx-auto px-6 md:px-16">
        <div className="grid md:grid-cols-5 gap-12 md:gap-20 items-start">
          <div className="md:col-span-2">
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.25em", textTransform: "uppercase" }}>Transparency</span>
            <h2 className="mt-4 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.05 }}>
              Financial<br />Transparency
            </h2>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: "rgba(240,236,224,0.82)", lineHeight: 1.85, marginBottom: "28px" }}>
              As a 501(c)(3) charitable nonprofit, Carolina Horse Park is committed to financial transparency. Public Form 990 filings are available for review.
            </p>
            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", fontStyle: "italic", color: `${ACCENT}cc`, lineHeight: 1.7 }}>
              "Transparency helps us remain accountable to the community we serve."
            </p>

            <div className="mt-10 hidden md:block">
              <svg width="120" height="96" viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="20" y="14" width="64" height="80" rx="4" fill="none" stroke={`${ACCENT}25`} strokeWidth="1.5"/>
                <rect x="28" y="8" width="64" height="80" rx="4" fill="none" stroke={`${ACCENT}40`} strokeWidth="1.5"/>
                <rect x="36" y="2" width="64" height="80" rx="4" fill={`${ACCENT}0a`} stroke={`${ACCENT}70`} strokeWidth="1.5"/>
                <line x1="48" y1="22" x2="88" y2="22" stroke={`${ACCENT}50`} strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="48" y1="34" x2="88" y2="34" stroke={`${ACCENT}35`} strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="48" y1="46" x2="76" y2="46" stroke={`${ACCENT}35`} strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="48" y1="58" x2="88" y2="58" stroke={`${ACCENT}25`} strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="48" y1="70" x2="72" y2="70" stroke={`${ACCENT}25`} strokeWidth="1.5" strokeLinecap="round"/>
                <circle cx="84" cy="64" r="10" fill="none" stroke={`${ACCENT}55`} strokeWidth="1.5"/>
                <circle cx="84" cy="64" r="6" fill="none" stroke={`${ACCENT}35`} strokeWidth="1"/>
              </svg>
            </div>
          </div>

          <div className="md:col-span-3">
            <div style={{ background: "rgba(240,236,224,0.04)", border: `1px solid ${ACCENT}20`, borderRadius: "12px", padding: "32px" }}>
              <div style={{ borderBottom: `1px solid ${ACCENT}18`, paddingBottom: "18px", marginBottom: "20px" }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "6px" }}>Public Records</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 700, color: "#f0ece0" }}>Public Financial Reports</div>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "rgba(240,236,224,0.82)", marginTop: "8px", lineHeight: 1.6 }}>
                  Review Carolina Horse Park's publicly available Form 990 filings.
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                {REPORTS.map(({ year, href }, index) => (
                  <ReportRow key={year} year={year} href={href} isLast={index === REPORTS.length - 1} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
