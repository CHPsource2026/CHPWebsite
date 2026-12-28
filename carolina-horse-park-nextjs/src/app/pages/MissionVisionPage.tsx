"use client";

import { motion } from "motion/react";
import { Link } from "../compat/navigation";
import { SubPageHero } from "../components/SubPageHero";
import { SponsorsSection } from "../components/SponsorsAndFooter";

const imgHeroBg = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Firefly_Improve-the-resolution-and-quality-of-this-image-588429-scaled.webp";

const ACCENT  = "#aecf8a";
const BG      = "#f0ece0";
const DARK    = "#0d1f10";
const HEADING = "#1a2b1f";
const BODY    = "rgba(26,43,31,0.78)";
const ACCENT2 = "#688EB4";
const EYEBROW = "#0D1F10";
const BORDER  = `${ACCENT}40`;

const pillars = [
  {
    icon: "🏇",
    label: "Sport",
    title: "Excellence in Equestrian Sport",
    body: "Every competition hosted at Carolina Horse Park reflects our commitment to delivering world-class sport — from nationally recognized hunter/jumper shows to FEI-rated eventing. We set the standard for venue quality, safety, and athlete experience.",
  },
  {
    icon: "🌿",
    label: "Stewardship",
    title: "Land Conservation",
    body: "Our 317 protected acres in the Sandhills of North Carolina are managed with environmental stewardship at the core. Sustainable footing, longleaf pine restoration, and habitat preservation ensure these grounds thrive for generations to come.",
  },
  {
    icon: "🤝",
    label: "Community",
    title: "Community Engagement",
    body: "Carolina Horse Park is more than a venue — it is a gathering place. From youth scholarships and school field trips to 200+ volunteers and community fundraisers, we invest in the people and families who make this region home.",
  },
];

export function MissionVisionPage() {
  return (
    <div style={{ background: BG }}>

      {/* ── Hero ── */}
      <SubPageHero
        label="About · Mission & Vision"
        title="What Drives Us"
        subtitle="The Mission and Vision that guide everything we do at Carolina Horse Park"
        accentColor={ACCENT}
        bgImage={imgHeroBg}
        bgImagePosition="center calc(45% - 400px)"
        breadcrumb="About / Mission & Vision"
        hideBreadcrumb
      />

      {/* ── Mission & Vision panels ── */}
      <section className="relative overflow-hidden" style={{ background: DARK }}>
        <div className="absolute inset-0" style={{ backgroundImage: `radial-gradient(ellipse at 20% 50%, ${ACCENT}12 0%, transparent 55%), radial-gradient(ellipse at 80% 50%, ${ACCENT2}08 0%, transparent 50%)`, pointerEvents: "none" }} />

        <div className="relative max-w-7xl mx-auto px-6 md:px-16 py-(--section-space)">

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}
            className="flex items-center gap-6 mb-(--section-space)">
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.3em", textTransform: "uppercase", flexShrink: 0 }}>What Drives Us</span>
            <div className="flex-1 h-px" style={{ background: `linear-gradient(to right, ${ACCENT}40, transparent)` }} />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-0">

            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}
              className="pr-0 md:pr-16 pb-(--section-space) md:pb-0"
            >
              <div aria-hidden style={{ fontFamily: "'Playfair Display', serif", fontSize: "120px", lineHeight: 0.8, color: `${ACCENT}18`, marginBottom: "24px", userSelect: "none" }}>"</div>

              <div className="mb-6 flex items-center gap-3">
                <div style={{ width: "28px", height: "2px", background: ACCENT, borderRadius: "2px" }} />
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.25em", textTransform: "uppercase" }}>Our Mission</span>
              </div>

              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.3rem, 2.2vw, 1.75rem)", fontStyle: "italic", color: "#f0ece0", lineHeight: 1.65, marginBottom: "32px" }}>
                "Deliver an exceptional experience for equestrian sport, creating a sustainable legacy for horses, our community, and the land."
              </p>

              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "rgba(240,236,224,0.82)", lineHeight: 1.8, maxWidth: "440px" }}>
                Every competition, clinic, and community event at Carolina Horse Park is guided by this commitment — to excellence in sport, stewardship of the land, and meaningful engagement with the people we serve.
              </p>
            </motion.div>

            {/* Vertical rule — desktop */}
            <div className="hidden md:block absolute left-1/2 top-28 bottom-28" style={{ width: "1px", background: `linear-gradient(to bottom, transparent, ${ACCENT}30 30%, ${ACCENT}30 70%, transparent)`, transform: "translateX(-50%)" }} />

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}
              className="pt-(--section-space) md:pt-0 md:pl-16"
            >
              <div aria-hidden style={{ fontFamily: "'Playfair Display', serif", fontSize: "120px", lineHeight: 0.8, color: `${ACCENT2}18`, marginBottom: "24px", userSelect: "none" }}>"</div>

              <div className="mb-6 flex items-center gap-3">
                <div style={{ width: "28px", height: "2px", background: ACCENT2, borderRadius: "2px" }} />
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT2, letterSpacing: "0.25em", textTransform: "uppercase" }}>Our Vision</span>
              </div>

              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.3rem, 2.2vw, 1.75rem)", fontStyle: "italic", color: "#f0ece0", lineHeight: 1.65, marginBottom: "32px" }}>
                "A world-class destination that celebrates horses, sport, community engagement, and land conservation."
              </p>

              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "rgba(240,236,224,0.82)", lineHeight: 1.8, maxWidth: "440px" }}>
                Carolina Horse Park stands today as both a vibrant equestrian destination and a lasting investment in the land, the sport, and the community it was built to serve.
              </p>
            </motion.div>

          </div>

          <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}
            className="mt-(--section-space)" style={{ height: "1px", background: `linear-gradient(to right, ${ACCENT}50, ${ACCENT2}40, transparent)`, transformOrigin: "left" }} />

        </div>
      </section>

      {/* ── Three Pillars ── */}
      <section style={{ background: BG, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="max-w-2xl mb-14">
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: EYEBROW, letterSpacing: "0.2em", textTransform: "uppercase" }}>How We Live It</span>
            <h2 className="mt-3 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1 }}>Mission in Practice</h2>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.8 }}>
              Our mission and vision are not aspirational statements — they shape every decision we make about how we run events, care for the land, and invest in the community.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {pillars.map((p, i) => (
              <motion.div
                key={p.label}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.1 }} viewport={{ once: true }}
                className="p-8"
                style={{ background: "#fff", border: `1px solid ${BORDER}`, borderTop: `3px solid ${ACCENT}`, borderRadius: "10px" }}
              >
                <div className="text-3xl mb-4">{p.icon}</div>
                <div className="mb-3">
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: EYEBROW, letterSpacing: "0.18em", textTransform: "uppercase" }}>{p.label}</span>
                  <h3 className="mt-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 700, color: HEADING, lineHeight: 1.25 }}>{p.title}</h3>
                </div>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: BODY, lineHeight: 1.8 }}>{p.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Founding Context ── */}
      <section style={{ background: "#e8e4d6", padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: EYEBROW, letterSpacing: "0.2em", textTransform: "uppercase" }}>Est. 1998 · Raeford, North Carolina</span>
              <h2 className="mt-3 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1 }}>Rooted in Purpose</h2>
              <p className="mb-5" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85 }}>
                Founded in 1998 by a group of equestrian enthusiasts who shared a passion for horses, open space, and community, Carolina Horse Park was built on the belief that a great equestrian venue must also be a great neighbor.
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85 }}>
                As a 501(c)(3) charitable nonprofit corporation, our mission and vision carry legal weight — every dollar we earn is reinvested into the land, the sport, and the programs that make this place worth caring about.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              {[
                { value: "1998", label: "Year Founded" },
                { value: "192", label: "Permanent Stalls" },
                { value: "317", label: "Protected Acres" },
                { value: "501(c)(3)", label: "Nonprofit Status" },
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-5 p-5" style={{ background: `${ACCENT}12`, border: `1px solid ${BORDER}`, borderRadius: "8px" }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", fontWeight: 700, color: EYEBROW, lineHeight: 1, minWidth: "80px" }}>{s.value}</div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: BODY }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA row ── */}
      <section style={{ background: DARK, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.4rem, 2.5vw, 2rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.2 }}>
              Be Part of What We Stand For
            </h3>
            <p className="mt-2" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: "rgba(240,236,224,0.82)", lineHeight: 1.6 }}>
              Support the mission through a donation, volunteer your time, or attend one of our events.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 flex-shrink-0">
            <Link to="/support/donor"
              style={{ display: "inline-block", background: ACCENT, color: DARK, fontFamily: "'Outfit', sans-serif", fontSize: "14px", fontWeight: 700, letterSpacing: "0.06em", padding: "13px 28px", borderRadius: "6px", textDecoration: "none" }}>
              Donate →
            </Link>
            <Link to="/about"
              style={{ display: "inline-block", background: "transparent", color: "#f0ece0", fontFamily: "'Outfit', sans-serif", fontSize: "14px", fontWeight: 600, letterSpacing: "0.06em", padding: "13px 28px", borderRadius: "6px", border: `1px solid rgba(240,236,224,0.25)`, textDecoration: "none" }}>
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>

      <SponsorsSection />

    </div>
  );
}
