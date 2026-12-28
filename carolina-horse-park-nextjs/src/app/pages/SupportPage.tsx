"use client";

import React from "react";
import { motion } from "motion/react";
import { Heart, Gift, Star, ChevronRight, ArrowRight, Mail } from "lucide-react";
import { Link } from "../compat/navigation";
import { SubPageHero } from "../components/SubPageHero";
import { PageIntroBlock } from "../components/PageIntroBlock";
import { HomepageGiftSections } from "../components/DonorPortal";

const imgHeroBg    = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Leah-Thiel-Painted-Pony-scaled.webp";
const imgSedgefield = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/FriendsoftheParkPage-ReplacementforSedgefieldimage.webp";

const ACCENT = "#583820";
const BG = "#f0ece0";
const HEADING = "#1a2b1f";
const BODY = "rgba(26,43,31,0.78)";
const CARD = "#ffffff";
const BORDER = `${ACCENT}30`;
const GOLD = "#c9a84c";
const GOLD_LIGHT = "#d4b567";
const GOLD_DARK = "#b5922e";

const btnPrimary: React.CSSProperties = {
  background: GOLD,
  color: HEADING,
  fontFamily: "'Outfit', sans-serif",
  fontSize: "12px",
  fontWeight: 700,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  borderRadius: "6px",
  border: "none",
  cursor: "pointer",
  textDecoration: "none",
};

function onHover(e: React.MouseEvent<HTMLElement>, isPrimary: boolean) {
  e.currentTarget.style.background = isPrimary ? GOLD_LIGHT : GOLD;
  e.currentTarget.style.color = HEADING;
  e.currentTarget.style.borderColor = isPrimary ? GOLD_LIGHT : GOLD;
}
function onLeave(e: React.MouseEvent<HTMLElement>, isPrimary: boolean) {
  e.currentTarget.style.background = isPrimary ? GOLD : "transparent";
  e.currentTarget.style.color = isPrimary ? HEADING : GOLD;
  e.currentTarget.style.borderColor = GOLD;
}
function onActive(e: React.MouseEvent<HTMLElement>) {
  e.currentTarget.style.background = GOLD_DARK;
  e.currentTarget.style.color = HEADING;
  e.currentTarget.style.borderColor = GOLD_DARK;
}


const ways = [
  { icon: <Heart size={22} color={ACCENT} />, title: "Make a Donation",      desc: "Tax-deductible gifts of any size fund youth scholarships, land conservation, and facility improvements.", cta: "Donate Now",    href: "/support/donor" },
  { icon: <Star size={22} color={ACCENT} />,  title: "Corporate Sponsorship", desc: "Partner packages offering brand visibility across events, digital channels, and signage reaching 12,000+ annual visitors.", cta: "View Packages", href: "/support/corporate-sponsorship" },
  { icon: <Gift size={22} color={ACCENT} />,  title: "Volunteer",             desc: "Join 200+ volunteers who make our events possible — from jump crew and parking to scorekeeping and hospitality.", cta: "Get Involved", href: "/support/volunteer" },
];

export function SupportPage() {
  return (
    <div style={{ background: BG }}>
      <SubPageHero
        label="Support the Park"
        title="Invest in Equestrian Excellence"
        subtitle="As a 501(c)(3) nonprofit, every gift stays in the Sandhills region — sustaining world-class sport, youth scholarships, and 317 acres of conservation land."
        accentColor={ACCENT}
        bgImage={imgHeroBg}
        bgImagePosition="center 40%"
        breadcrumb="Support"
        hideBreadcrumb
      />
      <PageIntroBlock
        crumbs={[{ label: "Support" }]}
        tagline="Your Guide to Supporting the Park – Give, Sponsor, Volunteer!"
        accentColor={ACCENT}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-16 py-8 md:py-10">
        {/* Three ways to help */}
        <h2 className="mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", fontWeight: 700, color: HEADING }}>Ways to Give Back</h2>
        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          {ways.map((w, i) => (
            <motion.div
              key={w.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-start p-4 md:p-5"
              style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "8px", borderTop: `3px solid ${ACCENT}` }}
            >
              <div className="mb-2 flex items-center gap-3">
                <div aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center" style={{ background: `${ACCENT}12`, borderRadius: "6px" }}>
                  {w.icon}
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 600, color: HEADING }}>{w.title}</h3>
              </div>
              <p className="mb-3" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: HEADING, lineHeight: 1.6 }}>{w.desc}</p>
              {w.href ? (
                <Link
                  to={w.href}
                  className="mt-auto inline-flex min-h-11 items-center gap-2 px-4 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1a2b1f]"
                  style={{ ...btnPrimary, fontSize: "14px" }}
                  onMouseEnter={(e) => onHover(e, true)}
                  onMouseLeave={(e) => onLeave(e, true)}
                  onMouseDown={(e) => onActive(e)}
                >
                  {w.cta} <ChevronRight size={14} />
                </Link>
              ) : (
                <button
                  className="mt-auto inline-flex min-h-11 items-center gap-2 px-4 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1a2b1f]"
                  style={{ ...btnPrimary, fontSize: "14px" }}
                  onMouseEnter={(e) => onHover(e, true)}
                  onMouseLeave={(e) => onLeave(e, true)}
                  onMouseDown={(e) => onActive(e)}
                >
                  {w.cta} <ChevronRight size={14} />
                </button>
              )}
            </motion.div>
          ))}
        </div>

      </div>

      {/* Friends · Patron — dark green background matching Donor page */}
      <div style={{ background: "#0c1810" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-8 md:py-10">
          <h2 className="mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", fontWeight: 700, color: "#f0ece0" }}>Membership &amp; Giving Programs</h2>
          <HomepageGiftSections hideSteward />
        </div>
      </div>

      <section aria-label="Park impact" className="mx-auto max-w-7xl px-6 py-8 md:px-16 md:py-10">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { value: "$200M+", label: "Economic Impact Since 1998" },
            { value: "56",    label: "Scholars & Local Artists Supported Annually" },
            { value: "317",   label: "Acres Preserved" },
          ].map((s) => (
            <div key={s.label} className="p-5 text-center" style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "8px" }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "30px", fontWeight: 700, color: ACCENT, lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: BODY, marginTop: "6px", textTransform: "uppercase", letterSpacing: "0.08em" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Event Sponsorship ────────────────────────────────────────────── */}
      <section className="py-8 md:py-10" style={{ background: "#1a0d08" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <motion.div className="mb-6 md:mb-8" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "rgba(201,168,76,0.78)", letterSpacing: "0.26em", textTransform: "uppercase" }}>Event Sponsorship</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.1, marginTop: "10px", marginBottom: "16px" }}>
              Sponsor a Signature Event
            </h2>
            <div style={{ width: "48px", height: "2px", borderRadius: "2px", background: "#c9a84c", marginBottom: "20px" }} />
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: "rgba(240,236,224,0.82)", lineHeight: 1.8, maxWidth: "680px" }}>
              Put your brand at the center of competition. Event sponsorships offer deep, focused visibility with competitors, families, and spectators over a concentrated multi-day window — often more impactful than year-round placement alone.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 mb-6 md:mb-8">
            {[
              {
                photo: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/08/Anna-mihalick.LL6Q2275.jpg",
                name: "War Horse Event Series",
                dates: "Multiple dates · Spring & Fall",
                desc: "One of the Southeast's most popular horse trial series, drawing entry fields of 200–350 horses across Beginner Novice through Intermediate. Multiple weekends per year means sustained brand exposure across the full competitive season.",
                highlights: ["200–350 horses per event", "Multi-weekend series", "Regional & national competitor base", "On-course & venue signage"],
                href: "https://www.carolinahorsepark.com/events/war-horse",
              },
              {
                photo: imgSedgefield,
                imgPos: "center calc(35% + 20px)",
                name: "Sedgefield at the Park",
                dates: "Spring · Summer · Fall · November",
                desc: "A beloved local fixture running 11x annually across the A and C levels. Sedgefield attracts a loyal, returning competitor base from across the Carolinas and Virginia — with strong family and spectator attendance at every outing.",
                highlights: ["11 Annual Events", "A & C level divisions", "Strong regional following", "Cross-country course visibility"],
                href: "https://www.carolinahorsepark.com/events/sedgefield",
              },
              {
                photo: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/08/Sydney.CI6P0104.jpg",
                name: "Treehouse Event Series",
                dates: "Spring · Summer · Fall",
                desc: "Premier annual recognized horse trials offer a premium event experience with a concentrated, immersive experience — ideal for brands seeking high-value multi-event engagement opportunities 3x per year.",
                highlights: ["Premier Annual Event Series", "Top regional competitors", "Strong spectator turnout", "Premium event-day activation"],
                href: "https://www.carolinahorsepark.com/events/recognized-eventing",
              },
            ].map((ev, i) => (
              <motion.div key={ev.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: i * 0.1 }} viewport={{ once: true }}
                className="overflow-hidden flex flex-col"
                style={{ background: "#1a100a", border: "1px solid rgba(201,168,76,0.12)", borderRadius: "10px" }}>
                {/* Photo */}
                <div style={{ height: "180px", overflow: "hidden", position: "relative" }}>
                  <img src={ev.photo} alt={ev.name} className="w-full h-full object-cover" style={{ objectPosition: (ev as any).imgPos ?? "center 35%" }} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(26,16,10,0.85) 0%, transparent 55%)" }} />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "rgba(201,168,76,0.92)", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "8px" }}>{ev.dates}</div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 700, color: "#f0ece0", marginBottom: "10px" }}>{ev.name}</h3>
                  <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13.5px", color: "rgba(240,236,224,0.82)", lineHeight: 1.75, marginBottom: "16px" }}>{ev.desc}</p>
                  <div className="flex flex-col gap-2 mb-6">
                    {ev.highlights.map((h) => (
                      <div key={h} className="flex items-center gap-2">
                        <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#c9a84c", flexShrink: 0 }} />
                        <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "rgba(240,236,224,0.82)" }}>{h}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-auto">
                    <a href={ev.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 transition-all duration-150"
                      style={{ ...btnPrimary }}
                      onMouseEnter={(e) => onHover(e, true)}
                      onMouseLeave={(e) => onLeave(e, true)}
                      onMouseDown={(e) => onActive(e)}>
                      View Event <ArrowRight size={12} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA strip */}
          <motion.div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
            initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
            <div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", fontWeight: 700, color: "#f0ece0", marginBottom: "4px" }}>Interested in sponsoring a specific event?</div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "rgba(240,236,224,0.82)" }}>Our team will put together a custom package tailored to your brand goals and the event audience.</div>
            </div>
            <a href="mailto:shannonh@carolinahorsepark.com"
              className="inline-flex items-center gap-2 flex-shrink-0 px-6 py-3 transition-all duration-150"
              style={{ ...btnPrimary, whiteSpace: "nowrap" }}
              onMouseEnter={(e) => onHover(e, true)}
              onMouseLeave={(e) => onLeave(e, true)}
              onMouseDown={(e) => onActive(e)}>
              <Mail size={13} /> Get in Touch
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
