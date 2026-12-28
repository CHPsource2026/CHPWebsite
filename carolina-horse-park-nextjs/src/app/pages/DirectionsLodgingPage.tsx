"use client";

import { motion } from "motion/react";
import { MapPin, ArrowRight, Car, Phone, Mail, Clock } from "lucide-react";
import { SubPageHero } from "../components/SubPageHero";
import { SponsorsSection } from "../components/SponsorsAndFooter";
const lodgingLogo1 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2025-06-11-at-3.30.36_PM.webp";
const lodgingLogo2 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2025-06-20-at-1.42.08_PM.webp";
const lodgingLogo3 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2025-06-11-at-3.29.05_PM.webp";
const lodgingLogo4 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2025-06-11-at-3.35.50_PM.webp";
const lodgingLogo5 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Idlewild-Farm-Stays.webp";
const lodgingLogo6 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2025-06-11-at-3.28.12_PM.webp";
const imgHeroBg = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Picture1-scaled.webp";
const imgWhereToStay = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/a5149952379bf77237a05cf579167a8f61fc9e85-1.webp";

// ── Design tokens ─────────────────────────────────────────────────────────────
const IVORY   = "#f0ece0";
const IVORY2  = "#e8e4d6";
const FOREST  = "#1E0404";
const FOREST2 = "#1a2b1f";
const SAGE    = "#c9a84c";
const GOLD    = "#c9a84c";
const BODY    = "rgba(26,43,31,0.78)";
const MUTED   = "rgba(26,43,31,0.78)";

const lodgingPartners = [
  { name: "Hampton by Hilton",          img: lodgingLogo1, href: "https://www.hilton.com/en/hotels/snpnchx-hampton-suites-southern-pines-pinehurst/" },
  { name: "TownePlace Suites Marriott", img: lodgingLogo2, href: "https://www.marriott.com/faysp" },
  { name: "Carolina Pine Inn",          img: lodgingLogo3, href: "https://www.carolinapineinn.com/book-now" },
  { name: "MTRV Rentals",               img: lodgingLogo4, href: "https://mtrvrentals.com/book-here" },
  { name: "Idlewild Farm Stays",        img: lodgingLogo5, href: "https://www.idlewildfarmstays.com/" },
  { name: "Microtel by Wyndham",        img: lodgingLogo6, href: "https://www.wyndhamhotels.com/hotels/southern-pines-north-carolina?brand_id=MT" },
];

const Eyebrow = ({ children, light }: { children: React.ReactNode; light?: boolean }) => (
  <span style={{
    fontFamily: "'Space Mono', monospace",
    fontSize: "12px",
    letterSpacing: "0.26em",
    textTransform: "uppercase" as const,
    color: light ? `${SAGE}cc` : GOLD,
    display: "block",
  }}>{children}</span>
);

const SectionRule = () => (
  <div style={{ width: "48px", height: "2px", background: GOLD, borderRadius: "2px", marginTop: "16px", marginBottom: "28px" }} />
);

export default function DirectionsLodgingPage() {
  return (
    <div style={{ fontFamily: "'Outfit', sans-serif" }}>
      <SubPageHero
        label="Plan Your Visit"
        title="Directions & Lodging"
        subtitle="Everything you need to get here and make the most of your stay in the Sandhills."
        accentColor="#8b3a3a"
        bgImage={imgHeroBg}
        bgImagePosition="center 40%"
        breadcrumb="Visit"
        minHeight="420px"
      />

      {/* ── Getting Here ─────────────────────────────────────────────────── */}
      <section style={{ background: FOREST, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid lg:grid-cols-2 gap-16 items-start">

            {/* Left: directions */}
            <motion.div
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}>
              <Eyebrow light>Directions</Eyebrow>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 2.8vw, 2.5rem)", fontWeight: 700, color: IVORY, lineHeight: 1.1, marginTop: "14px" }}>
                Getting Here
              </h2>
              <div style={{ width: "48px", height: "2px", background: SAGE, borderRadius: "2px", marginTop: "16px", marginBottom: "32px" }} />

              {/* Address block */}
              <div className="flex items-start gap-4 mb-10">
                <div style={{ width: "42px", height: "42px", display: "flex", alignItems: "center", justifyContent: "center", background: `${SAGE}18`, border: `1px solid ${SAGE}35`, borderRadius: "6px", flexShrink: 0, color: SAGE }}>
                  <MapPin size={18} />
                </div>
                <div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 600, color: IVORY, marginBottom: "4px" }}>2814 Montrose Road</div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: "rgba(240,236,224,0.82)" }}>Raeford, NC 28376</div>
                  <a
                    href="https://www.google.com/maps/place/Carolina+Horse+Park+Foundation/@35.015723,-79.376194,14z/data=!4m6!3m5!1s0x89ab34a6649ce185:0xf710dac8520d49a3!8m2!3d35.0157096!4d-79.3680272!16s%2Fg%2F1v76_jlx?hl=en-US&entry=ttu"
                    target="_blank" rel="noopener noreferrer"
                    style={{ display: "inline-flex", alignItems: "center", gap: "6px", marginTop: "12px", fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 600, color: SAGE, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none" }}
                  >
                    Open in Google Maps <ArrowRight size={12} />
                  </a>
                </div>
              </div>

              {/* Distance table */}
              <div style={{ background: "rgba(240,236,224,0.04)", border: `1px solid ${SAGE}18`, borderRadius: "8px", overflow: "hidden", marginBottom: "32px" }}>
                {[
                  { from: "Fayetteville",  via: "US-401 West",    time: "~20 min" },
                  { from: "Pinehurst",     via: "US-1 South",     time: "~30 min" },
                  { from: "Raleigh",       via: "US-1 South",     time: "~1h 30m" },
                  { from: "Charlotte",     via: "US-74 East",     time: "~1h 45m" },
                  { from: "Wilmington",    via: "I-40 West",      time: "~2h 00m" },
                ].map((d, i, arr) => (
                  <div key={d.from} className="grid grid-cols-3 px-5 py-4"
                    style={{ borderBottom: i < arr.length - 1 ? `1px solid rgba(174,207,138,0.08)` : "none" }}>
                    <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: IVORY }}>{d.from}</span>
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: `${SAGE}60`, letterSpacing: "0.06em", display: "flex", alignItems: "center" }}>{d.via}</span>
                    <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", color: SAGE, textAlign: "right" }}>{d.time}</span>
                  </div>
                ))}
              </div>

              {/* Trailer note */}
              <div className="flex items-start gap-4 p-5" style={{ background: `${GOLD}0f`, border: `1px solid ${GOLD}30`, borderRadius: "6px", borderLeft: `3px solid ${GOLD}` }}>
                <Car size={18} style={{ color: GOLD, flexShrink: 0, marginTop: "2px" }} />
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "rgba(240,236,224,0.75)", lineHeight: 1.7 }}>
                  <strong style={{ color: IVORY }}>Horse trailers &amp; RVs:</strong> Please use the <strong style={{ color: GOLD }}>Calloway Road entrance</strong> — not Montrose Road. Signage will guide you from the turn-off.
                </p>
              </div>

              {/* Contact row */}
              <div className="flex flex-wrap gap-6 mt-10">
                {[
                  { icon: <Phone size={14} />, text: "(910) 875-2074", href: "tel:+19108752074" },
                  { icon: <Mail size={14} />,  text: "info@carolinahorsepark.com", href: "mailto:info@carolinahorsepark.com" },
                  { icon: <Clock size={14} />, text: "Mon–Fri  9 AM – 5 PM", href: undefined },
                ].map((c) => (
                  <div key={c.text} className="flex items-center gap-2">
                    <span style={{ color: `${SAGE}70` }}>{c.icon}</span>
                    {c.href ? (
                      <a href={c.href} style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "rgba(240,236,224,0.82)", textDecoration: "none" }}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = SAGE; }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(240,236,224,0.65)"; }}
                      >{c.text}</a>
                    ) : (
                      <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "rgba(240,236,224,0.82)" }}>{c.text}</span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: map */}
            <motion.div
              initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}
              className="overflow-hidden"
              style={{ borderRadius: "6px", border: `1px solid ${SAGE}22`, boxShadow: "0 32px 80px rgba(0,0,0,0.45)", position: "sticky", top: "96px" }}>
              <iframe
                title="Carolina Horse Park Map"
                src="https://maps.google.com/maps?q=Carolina+Horse+Park+Foundation,+2814+Montrose+Rd,+Raeford,+NC+28376&z=14&output=embed"
                width="100%" height="520" style={{ border: 0, display: "block" }}
                allowFullScreen loading="lazy"
              />
              <div className="flex items-center justify-between px-5 py-4" style={{ background: "rgba(240,236,224,0.04)", borderTop: `1px solid ${SAGE}15` }}>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: `${SAGE}70`, letterSpacing: "0.18em", textTransform: "uppercase" }}>
                  Carolina Horse Park · Raeford, NC
                </span>
                <a
                  href="https://www.google.com/maps/place/Carolina+Horse+Park+Foundation/@35.015723,-79.376194,14z/data=!4m6!3m5!1s0x89ab34a6649ce185:0xf710dac8520d49a3!8m2!3d35.0157096!4d-79.3680272!16s%2Fg%2F1v76_jlx?hl=en-US&entry=ttu"
                  target="_blank" rel="noopener noreferrer"
                  style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: SAGE, textDecoration: "none", display: "flex", alignItems: "center", gap: "5px" }}
                >
                  Get Directions <ArrowRight size={11} />
                </a>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── Where to Stay ────────────────────────────────────────────────── */}
      <section style={{ background: IVORY2, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid md:grid-cols-12 gap-12 mb-16 items-end">
            <div className="md:col-span-7">
              <Eyebrow>Nearby Accommodations</Eyebrow>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 2.8vw, 2.5rem)", fontWeight: 700, color: FOREST2, lineHeight: 1.1, marginTop: "14px" }}>
                Where to Stay
              </h2>
              <SectionRule />
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, lineHeight: 1.85 }}>
                The Park sits at the crossroads of the Sandhills region — Pinehurst, Aberdeen, and Southern Pines are minutes away, offering world-class golf resorts, charming inns, and modern hotels. Fayetteville is a short drive east for additional options.
              </p>
            </div>
            <div className="md:col-span-5 hidden md:block">
              <div className="overflow-hidden" style={{ borderRadius: "4px", height: "180px" }}>
                <img
                  src={imgWhereToStay}
                  alt="Sandhills countryside accommodation"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: "center 50%" }}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { name: "Pinehurst Resort",                  dist: "~25 min",  note: "World-famous golf resort & spa. Historic elegance.",     tier: "Luxury", href: "https://www.pinehurst.com/" },
              { name: "Pine Needles Lodge & Golf Club",    dist: "~20 min",  note: "Award-winning Sandhills retreat.",                       tier: "Luxury", href: "https://bookings.pineneedleslodge.com/search-rates" },
              { name: "Hampton Inn — Aberdeen/Pinehurst",  dist: "~18 min",  note: "Clean, comfortable, and convenient.",                    tier: "Mid-Range", href: "https://www.hilton.com/en/hotels/snpnchx-hampton-suites-southern-pines-pinehurst/" },
              { name: "Courtyard by Marriott — Fayetteville", dist: "~22 min", note: "Modern amenities near I-95.",                         tier: "Mid-Range", href: "https://www.marriott.com/faych" },
            ].map((l, i) => (
              <motion.a key={l.name}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${l.name} website`}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: i * 0.07 }} viewport={{ once: true }}
                className="p-6"
                style={{ display: "block", background: "#fff", border: `1px solid ${FOREST2}10`, borderRadius: "6px", boxShadow: "0 2px 16px rgba(26,43,31,0.05)", textDecoration: "none", transition: "box-shadow 0.25s ease, border-color 0.25s ease, transform 0.25s ease" }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 10px 28px ${GOLD}28`; e.currentTarget.style.borderColor = `${GOLD}60`; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "0 2px 16px rgba(26,43,31,0.05)"; e.currentTarget.style.borderColor = `${FOREST2}10`; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: l.tier === "Luxury" ? GOLD : BODY, letterSpacing: "0.16em", textTransform: "uppercase", background: l.tier === "Luxury" ? `${GOLD}15` : `${FOREST2}08`, padding: "3px 8px", borderRadius: "3px" }}>{l.tier}</span>
                  <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 600, color: FOREST2 }}>{l.dist}</span>
                </div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 600, color: FOREST2, lineHeight: 1.3, marginBottom: "8px" }}>{l.name}</div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, lineHeight: 1.6 }}>{l.note}</div>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", marginTop: "14px", fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700, color: GOLD, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                  Reservations &amp; details <ArrowRight size={11} />
                </span>
              </motion.a>
            ))}
          </div>

          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: MUTED, marginTop: "20px", textAlign: "center" }}>
            Drive times are approximate from the Park. Additional lodging options available in Fayetteville, Lumberton, and Sanford.
          </p>
        </div>
      </section>

      {/* ── Lodging Partners ─────────────────────────────────────────────── */}
      <section style={{ background: IVORY2, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }} viewport={{ once: true }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: GOLD, letterSpacing: "0.26em", textTransform: "uppercase", display: "block", marginBottom: "14px" }}>
              Our Valued
            </span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.9rem, 3.5vw, 2.75rem)", fontWeight: 700, color: FOREST2, lineHeight: 1.1, marginBottom: "20px" }}>
              Lodging Accommodation Partners
            </h2>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, lineHeight: 1.8, maxWidth: "520px", margin: "0 auto" }}>
              {"We're grateful to our lodging partners for providing exceptional comfort and hospitality to our visitors."}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
            {lodgingPartners.map((partner, i) => (
              <motion.a
                key={partner.name}
                href={partner.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View reservations and details for ${partner.name}`}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.07, ease: "easeOut" }} viewport={{ once: true }}
                className="flex flex-col items-center justify-center gap-3"
                style={{ background: "#fff", border: "1px solid rgba(26,43,31,0.09)", borderRadius: "10px", padding: "20px 32px", height: "160px", boxShadow: "0 2px 16px rgba(26,43,31,0.05)", textDecoration: "none", transition: "box-shadow 0.3s ease, border-color 0.3s ease, transform 0.3s ease" }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 8px 32px ${GOLD}30`; e.currentTarget.style.borderColor = `${GOLD}55`; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "0 2px 16px rgba(26,43,31,0.05)"; e.currentTarget.style.borderColor = "rgba(26,43,31,0.09)"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <img src={partner.img} alt={partner.name}
                  style={{ width: "100%", height: "90px", objectFit: "contain", objectPosition: "center", userSelect: "none", pointerEvents: "none" }} />
                <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700, color: GOLD, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                  Reservations &amp; details <ArrowRight size={10} />
                </span>
              </motion.a>
            ))}
          </div>

          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, textAlign: "center", fontStyle: "italic", letterSpacing: "0.02em" }}>
            Thank you for being a part of our community.
          </p>
        </div>
      </section>

      <SponsorsSection />
    </div>
  );
}
