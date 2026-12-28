"use client";

import { useEffect } from "react";
import { useLocation, Link } from "../compat/navigation";
import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { SubPageHero } from "../components/SubPageHero";
import { SponsorsSection } from "../components/SponsorsAndFooter";
import { DonorPortal } from "../components/DonorPortal";
const imgYouthScholarship = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/240707-CHP-WHES-7612.webp";
const imgLandConservation = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/IMG_8949-1-scaled.webp";
const imgCommunityEducation = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/DonatePageReplacementfor-CloudsinCommunityEducation.webp";

// ── Tokens (dark forest palette matching homepage DonorPortal) ─────────────────
const BG      = "#0c1810";
const BG2     = "#091407";
const CARD    = "#142019";
const GOLD    = "#c9a84c";
const CREAM   = "#f0ece0";
const MUTED   = "rgba(240,235,224,0.78)";
const BORDER  = "rgba(201,168,76,0.15)";

// ── Data ───────────────────────────────────────────────────────────────────────

const impactPrograms = [
  {
    title: "Youth Scholarship Program",
    body: "Since 2003, we've awarded scholarships to young riders demonstrating financial need and equestrian commitment. Your gift directly funds the next generation of equestrian athletes in the Sandhills.",
    img: imgYouthScholarship,
  },
  {
    title: "Land Conservation",
    body: "Our 317 acres in the Sandhills region are protected in perpetuity. Donor funds maintain trails, footing, and natural habitats for wildlife and horses alike.",
    img: imgLandConservation,
  },
  {
    title: "Community Education",
    body: "Annual school programs, guided hikes, and conservation workshops reach thousands of students annually through partnerships with NC Wildlife Resources Commission.",
    img: imgCommunityEducation,
    imgPosition: "center calc(0% - 100px)",
    imgTransform: "scale(1.05)",
  },
  {
    title: "Facility Development & Maintenance",
    body: "Your gifts fund arena upgrades, cross-country course improvements, and infrastructure that keep Carolina Horse Park at the top of the USEA and USEF circuit.",
    img: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Maintenance.jpg",
  },
];




// ── Page ───────────────────────────────────────────────────────────────────────
export function DonorPage() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    }
  }, [location.hash]);

  return (
    <div style={{ background: BG }}>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <SubPageHero
        label="Support the Park"
        title="Invest in the Lasting Legacy of Equine Sports in the Sandhills"
        subtitle="As a 501(c)(3) nonprofit, Carolina Horse Park relies on the generosity of donors like you to preserve equestrian heritage, fund scholarships, and sustain world-class competition."
        accentColor="#c9a84c"
        bgColor={BG2}
        breadcrumb="Donor Page"
      />

      {/* ── Gift Programs ─────────────────────────────────────────────────── */}
      <DonorPortal homepageLayout hideSteward />

      {/* ── Buy A Brick ──────────────────────────────────────────────────── */}
      <section style={{ paddingBottom: "var(--section-space)" }} className="px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }} viewport={{ once: true }}
            style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${BORDER}`, borderRadius: "10px", padding: "clamp(28px,4vw,48px)" }}
          >
            <div className="grid md:grid-cols-2 gap-10 items-start">
              <div>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: MUTED, letterSpacing: "0.26em", textTransform: "uppercase" }}>
                  Lasting Tribute Program
                </span>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.5rem, 2.5vw, 2.1rem)", fontWeight: 700, color: CREAM, lineHeight: 1.1, marginTop: "10px" }}>
                  Buy A Brick
                </h3>
                <div style={{ width: "48px", height: "2px", background: GOLD, borderRadius: "2px", margin: "14px 0 20px" }} />
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: MUTED, lineHeight: 1.85, marginBottom: "16px" }}>
                  Leave Your Mark at the Carolina Horse Park. The Buy A Brick Program is a special way to become a lasting part of the Carolina Horse Park.
                </p>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: MUTED, lineHeight: 1.85, marginBottom: "16px" }}>
                  Personalize a brick to honor a favorite horse, dog, rider, trainer, volunteer or loved one, celebrate a milestone, or simply show your support for the Park.
                </p>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: MUTED, lineHeight: 1.85 }}>
                  Your brick will become part of the walkways surrounding the James P. Baker Show Pavilion — creating a lasting tribute while supporting the future of the Carolina Horse Park.
                </p>
                <div style={{ marginTop: "24px", borderRadius: "8px", overflow: "hidden", border: `1px solid ${BORDER}` }}>
                  <img
                    src="https://cms.carolinahorsepark.com/wp-content/uploads/2026/10/Screenshot-2026-02-13-at-10.03.20-PM.webp"
                    alt="Carolina Horse Park brick walkway"
                    style={{ width: "100%", height: "200px", objectFit: "cover", objectPosition: "center center", display: "block" }}
                  />
                </div>
              </div>
              <div className="flex flex-col gap-4">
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
                    className="p-5"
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
                  className="inline-flex items-center justify-center gap-2 py-3.5"
                  style={{ background: GOLD, color: "#1a2b1f", fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: "6px", textDecoration: "none" }}
                >
                  Order a Brick
                </a>
                <Link
                  to="/support/buy-a-brick"
                  style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: MUTED, textDecoration: "none", letterSpacing: "0.06em", textAlign: "center", padding: "8px" }}
                >
                  Learn more about the Buy A Brick Program →
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Our Impact ───────────────────────────────────────────────────── */}
      <section style={{ padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <motion.div className="mb-12" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: MUTED, letterSpacing: "0.26em", textTransform: "uppercase" }}>Our Impact</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 2.8vw, 2.4rem)", fontWeight: 700, color: CREAM, lineHeight: 1.1, marginTop: "10px" }}>
              Where Your Gift Goes
            </h2>
            <div style={{ width: "48px", height: "2px", background: GOLD, borderRadius: "2px", marginTop: "14px" }} />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {impactPrograms.map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: i * 0.08 }} viewport={{ once: true }}
                className="overflow-hidden"
                style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "10px" }}>
                <div style={{ height: "216px", overflow: "hidden" }}>
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover" style={{ opacity: 0.85, objectPosition: (item as any).imgPosition ?? "center center", transform: (item as any).imgTransform ?? undefined }} />
                </div>
                <div className="p-6">
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", fontWeight: 600, color: CREAM, marginBottom: "8px" }}>{item.title}</div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: MUTED, lineHeight: 1.75 }}>{item.body}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* ── Sponsors & Footer ────────────────────────────────────────────── */}
      <SponsorsSection />
    </div>
  );
}
