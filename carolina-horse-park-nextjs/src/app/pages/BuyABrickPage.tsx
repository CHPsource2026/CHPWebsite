"use client";

import { motion } from "motion/react";
import { CheckCircle2, Mail, ExternalLink } from "lucide-react";
import { SubPageHero } from "../components/SubPageHero";
import { SponsorsSection } from "../components/SponsorsAndFooter";

const BG    = "#0c1810";
const BG2   = "#091407";
const CARD  = "#142019";
const GOLD  = "#c9a84c";
const CREAM = "#f0ece0";
const MUTED = "rgba(240,235,224,0.78)";
const BORDER = "rgba(201,168,76,0.15)";

const honorIdeas = [
  "Celebrate a special horse or dog",
  "Recognize a rider",
  "Thank a trainer or volunteer",
  "Honor a loved one",
  "Commemorate a milestone",
  "Show your support for the Carolina Horse Park",
];

export function BuyABrickPage() {
  return (
    <div style={{ background: BG }}>

      <SubPageHero
        label="Support the Park"
        title="Buy A Brick"
        subtitle="Leave a lasting mark at the Carolina Horse Park — a permanent tribute in the walkways surrounding the James P. Baker Show Pavilion."
        accentColor="#c9a84c"
        bgColor={BG2}
        bgImage="https://cms.carolinahorsepark.com/wp-content/uploads/2026/10/Screenshot-2026-02-13-at-10.03.20-PM.webp"
        bgImagePosition="center center"
        breadcrumb="Buy A Brick"
      />

      {/* ── Intro ─────────────────────────────────────────────────────── */}
      <section style={{ padding: "var(--section-space) 0 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${BORDER}`, borderRadius: "10px", padding: "clamp(28px,4vw,48px)" }}>
          <div className="grid md:grid-cols-2 gap-12 items-start">

            {/* Left: main description */}
            <motion.div
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65 }} viewport={{ once: true }}
            >
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: MUTED, letterSpacing: "0.26em", textTransform: "uppercase" }}>
                Lasting Tribute Program
              </span>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 2.8vw, 2.4rem)", fontWeight: 700, color: CREAM, lineHeight: 1.1, marginTop: "10px" }}>
                Leave Your Mark at the Carolina Horse Park
              </h2>
              <div style={{ width: "48px", height: "2px", background: GOLD, borderRadius: "2px", margin: "16px 0 24px" }} />

              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: MUTED, lineHeight: 1.85, marginBottom: "20px" }}>
                The Carolina Horse Park is excited about our Buy A Brick Program, a special opportunity to leave a lasting mark at the Park.
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: MUTED, lineHeight: 1.85, marginBottom: "20px" }}>
                Personalized bricks will help beautify the walkways surrounding the James P. Baker Show Pavilion while giving donors, competitors, sponsors, volunteers, and friends of the Park a meaningful way to honor the people, horses and loved ones who have made a difference in their lives.
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: MUTED, lineHeight: 1.85 }}>
                Every brick purchased is more than a lasting tribute — it is an investment in the future of the Park. Support from programs like Buy A Brick help us maintain and improve our facilities while providing a safe, welcoming environment for our entire community.
              </p>
              <div style={{ marginTop: "28px", borderRadius: "8px", overflow: "hidden", border: `1px solid ${BORDER}` }}>
                <img
                  src="https://cms.carolinahorsepark.com/wp-content/uploads/2026/10/Screenshot-2026-02-13-at-10.03.20-PM.webp"
                  alt="Carolina Horse Park brick walkway"
                  style={{ width: "100%", height: "220px", objectFit: "cover", objectPosition: "center center", display: "block" }}
                />
              </div>
            </motion.div>

            {/* Right: honor ideas + CTA */}
            <motion.div
              initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }} viewport={{ once: true }}
              className="flex flex-col gap-6"
            >
              {/* Honor ideas card */}
              <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "10px", padding: "32px" }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: MUTED, letterSpacing: "0.22em", textTransform: "uppercase", marginBottom: "16px" }}>
                  Ways to Personalize Your Brick
                </div>
                <div className="flex flex-col gap-3">
                  {honorIdeas.map((idea) => (
                    <div key={idea} className="flex items-start gap-3">
                      <CheckCircle2 size={14} color={GOLD} style={{ flexShrink: 0, marginTop: "2px" }} />
                      <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: CREAM, lineHeight: 1.55 }}>
                        {idea}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Brick size options */}
              <div className="flex flex-col gap-3">
                {[
                  {
                    name: "Small Brick",
                    size: '4" × 8"',
                    color: "#b87333",
                    bg: "rgba(184,115,51,0.10)",
                    border: "rgba(184,115,51,0.35)",
                    specs: ["3 lines of text", "20 characters per line", "Includes spaces"],
                  },
                  {
                    name: "Large Brick",
                    size: '8" × 8"',
                    color: "#c9a84c",
                    bg: "rgba(201,168,76,0.12)",
                    border: "rgba(201,168,76,0.45)",
                    specs: ["6 lines of text", "20 characters per line", "Includes spaces"],
                  },
                ].map((brick, i) => (
                  <motion.div
                    key={brick.name}
                    initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.09 }} viewport={{ once: true }}
                    className="p-6"
                    style={{ background: brick.bg, border: `1px solid ${brick.border}`, borderRadius: "10px", borderLeft: `3px solid ${brick.color}` }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", fontWeight: 700, color: brick.color }}>{brick.name}</span>
                      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "13px", fontWeight: 700, color: brick.color, letterSpacing: "0.05em" }}>{brick.size}</span>
                    </div>
                    <div className="flex flex-col gap-2">
                      {brick.specs.map((s) => (
                        <div key={s} className="flex items-start gap-2">
                          <CheckCircle2 size={13} color={brick.color} style={{ flexShrink: 0, marginTop: "2px" }} />
                          <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: CREAM, lineHeight: 1.55 }}>{s}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
                <a
                  href="https://polarengraving.com/carolinahorsepark"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-4"
                  style={{ background: GOLD, color: "#1a2b1f", fontFamily: "'Outfit', sans-serif", fontSize: "14px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", borderRadius: "6px", textDecoration: "none" }}
                >
                  Order Your Brick <ExternalLink size={14} />
                </a>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: MUTED, letterSpacing: "0.1em", textAlign: "center" }}>
                  polarengraving.com/carolinahorsepark
                </div>
              </div>
            </motion.div>
          </div>
          </div>
        </div>
      </section>

      {/* ── Closing statement ─────────────────────────────────────────── */}
      <section style={{ padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }} viewport={{ once: true }}
            style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "10px", padding: "clamp(28px,4vw,48px)" }}
          >
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.4rem, 2.2vw, 2rem)", fontWeight: 700, color: CREAM, lineHeight: 1.2, marginBottom: "16px" }}>
                  Leave your mark. Honor someone special. Be part of the Carolina Horse Park for years to come.
                </h3>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: MUTED, lineHeight: 1.85 }}>
                  Thank you for your support!
                </p>
              </div>
              <div style={{ background: "rgba(201,168,76,0.06)", border: `1px solid rgba(201,168,76,0.2)`, borderRadius: "8px", padding: "28px" }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: MUTED, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "12px" }}>
                  Questions?
                </div>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: MUTED, lineHeight: 1.75, marginBottom: "20px" }}>
                  If you have any questions about the Buy A Brick Program, please contact us directly.
                </p>
                <a
                  href="mailto:shannonh@CarolinaHorsePark.com"
                  className="inline-flex items-center gap-2"
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontSize: "14px",
                    fontWeight: 600,
                    color: GOLD,
                    textDecoration: "none",
                  }}
                >
                  <Mail size={16} color={GOLD} />
                  shannonh@CarolinaHorsePark.com
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <SponsorsSection />
    </div>
  );
}
