"use client";

import { motion } from "motion/react";
import { MapPin, ArrowRight, Car, Users, ShoppingBag, Coffee, Phone, Mail, Clock } from "lucide-react";
import { Link } from "../compat/navigation";
import { SubPageHero } from "../components/SubPageHero";
import { SponsorsSection } from "../components/SponsorsAndFooter";
import { VisitFaqSection } from "../components/VisitFaq";
const lodgingLogo1 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2025-06-11-at-3.30.36_PM.webp";
const lodgingLogo2 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2025-06-20-at-1.42.08_PM.webp";
const lodgingLogo3 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2025-06-11-at-3.29.05_PM.webp";
const lodgingLogo4 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2025-06-11-at-3.35.50_PM.webp";
const lodgingLogo5 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Idlewild-Farm-Stays.webp";
const lodgingLogo6 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2025-06-11-at-3.28.12_PM.webp";
const imgHeroBg = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-06-04-at-4.50.10-PM.webp";
const imgAction = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/500411059_18478785838068973_1998526646611955983_n.webp";
const imgCrowd = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Awards_Team.webp";
const imgGrounds = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/485349019_1369820984249817_3469700155996527397_n-1.webp";
const imgEventing = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/IMG_8949-1-scaled.webp";
const imgCompetitors = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/SG1_8007-Edit.webp";
const imgCommunity = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Boyde.CS1A3029.webp";
const imgWHES = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/482201211_1362448638320385_5759899900217159361_n.webp";
const imgWhereToStay = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/a5149952379bf77237a05cf579167a8f61fc9e85-1.webp";
const imgSandhills = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/sayer_larose-0044.webp";

// ── Design tokens ─────────────────────────────────────────────────────────────
const IVORY   = "#f0ece0";
const IVORY2  = "#e8e4d6";
const FOREST  = "#1E0404";          // deep burgundy — Visit page identity
const FOREST2 = "#1a2b1f";          // body text / headings (unchanged site-wide)
const ACCENT  = "#8b3a3a";          // warm burgundy accent — hero tint, top bar
const SAGE    = "#c9a84c";          // gold — used for all accents on this page
const GOLD    = "#c9a84c";
const BODY    = "rgba(26,43,31,0.78)";
const MUTED   = "rgba(26,43,31,0.78)";
// Overlay tints derived solely from #1E0404
const OV_DARK   = "rgba(30,4,4,0.92)";
const OV_MED    = "rgba(30,4,4,0.72)";
const OV_XLIGHT = "rgba(30,4,4,0.15)";

const lodgingPartners = [
  { name: "Hampton by Hilton",          img: lodgingLogo1 },
  { name: "TownePlace Suites Marriott", img: lodgingLogo2 },
  { name: "Carolina Pine Inn",          img: lodgingLogo3 },
  { name: "MTRV Rentals",               img: lodgingLogo4 },
  { name: "Idlewild Farm Stays",        img: lodgingLogo5 },
  { name: "Microtel by Wyndham",        img: lodgingLogo6 },
];


// ── Helpers ───────────────────────────────────────────────────────────────────
function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span style={{
      fontFamily: "'Space Mono', monospace", fontSize: "12px", letterSpacing: "0.26em",
      textTransform: "uppercase", color: light ? "rgba(240,236,224,0.55)" : MUTED,
    }}>
      {children}
    </span>
  );
}

function SectionRule({ light = false }: { light?: boolean }) {
  return (
    <div style={{
      width: "48px", height: "2px", borderRadius: "2px",
      background: light ? "rgba(240,236,224,0.4)" : GOLD, marginTop: "16px", marginBottom: "28px",
    }} />
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export function VisitPage() {
  return (
    <div style={{ background: IVORY }}>
      <SubPageHero
        label="Plan Your Visit"
        title="Come Experience the Park"
        subtitle="World-class equestrian sport on 317 protected acres in the heart of the North Carolina Sandhills — free to attend and open to everyone."
        accentColor={ACCENT}
        bgColor={FOREST}
        bgImage={imgHeroBg}
        bgImagePosition="center 40%"
        breadcrumb="Visit"
        hideBreadcrumb
      />

      {/* ── At a Glance ─────────────────────────────────────────────────── */}
      <style>{`
        @media (max-width: 767px) {
          .visit-stat-item { border-left: none !important; border-top: none !important; }
          .visit-stat-item:nth-child(even) { border-left: 1px solid rgba(201,168,76,0.18) !important; }
          .visit-stat-item:nth-child(3),
          .visit-stat-item:nth-child(4)    { border-top: 1px solid rgba(201,168,76,0.18) !important; }
        }
      `}</style>
      <section style={{ background: FOREST, padding: "0" }}>
        {/* Top gold rule */}
        <div style={{ height: "1px", background: `linear-gradient(to right, transparent, ${GOLD}55, transparent)` }} />

        <div className="max-w-7xl mx-auto px-6 md:px-16">

          {/* Eyebrow row */}
          <motion.div
            className="flex items-center gap-5 pt-10 pb-8"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }} viewport={{ once: true }}>
            <div style={{ flex: 1, height: "1px", background: `rgba(201,168,76,0.2)` }} />
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: GOLD, letterSpacing: "0.35em", textTransform: "uppercase", whiteSpace: "nowrap" }}>
              At a Glance
            </span>
            <div style={{ flex: 1, height: "1px", background: `rgba(201,168,76,0.2)` }} />
          </motion.div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 pb-10">
            {[
              { value: "Est. 1998", label: "Founded in Raeford, NC" },
              { value: "317",       label: "Protected Acres" },
              { value: "192",       label: "Permanent Stalls" },
              { value: "42+",       label: "Annual Events" },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }} viewport={{ once: true }}
                className="visit-stat-item flex flex-col items-center text-center py-8 px-4 md:px-10"
                style={{ borderLeft: i > 0 ? `1px solid rgba(201,168,76,0.18)` : "none" }}
              >
                <div style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(2rem, 3.2vw, 3rem)",
                  fontWeight: 700,
                  color: IVORY,
                  lineHeight: 1,
                  letterSpacing: "-0.01em",
                }}>
                  {s.value}
                </div>
                <div style={{
                  width: "24px", height: "1px",
                  background: `rgba(201,168,76,0.4)`,
                  margin: "14px auto 12px",
                }}/>
                <div style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "12px",
                  color: `rgba(174,207,138,0.65)`,
                  textTransform: "uppercase",
                  letterSpacing: "0.2em",
                  lineHeight: 1.6,
                }}>
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom gold rule */}
        <div style={{ height: "1px", background: `linear-gradient(to right, transparent, ${GOLD}55, transparent)` }} />
      </section>

      {/* ── 01 · Editorial Arrival ─────────────────────────────────────── */}
      <section style={{ background: IVORY }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">

          {/* Editorial two-column */}
          <div className="grid md:grid-cols-12 gap-12 md:gap-20 items-center py-(--section-space)">
            <motion.div className="md:col-span-5"
              initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}>
              <Eyebrow>Raeford, North Carolina</Eyebrow>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.9rem, 3.2vw, 2.8rem)", fontWeight: 700, color: FOREST, lineHeight: 1.1, marginTop: "14px" }}>
                A Destination Unlike<br />Any Other
              </h2>
              <SectionRule />
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.9, marginBottom: "20px" }}>
                Nestled in the longleaf pine forests of the North Carolina Sandhills, Carolina Horse Park is a 317-acre equestrian estate where world-class competition meets Southern hospitality. Whether you're here to compete, spectate, or simply explore, the Park offers an experience unlike anything else on the East Coast.
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.9 }}>
                As a 501(c)(3) nonprofit, every event and program supports our mission to preserve this remarkable landscape and serve the equestrian community for generations to come.
              </p>
              <Link to="/events" style={{ textDecoration: "none" }}>
                <motion.button
                  whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-3 mt-10"
                  style={{ background: GOLD, color: FOREST, border: "none", borderRadius: "6px", padding: "13px 28px", fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#d4b567"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = GOLD; }}
                >
                  View Upcoming Events <ArrowRight size={14} />
                </motion.button>
              </Link>
            </motion.div>

            <motion.div className="md:col-span-7 relative"
              initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}>
              {/* Main photo */}
              <div className="overflow-hidden" style={{ borderRadius: "4px", aspectRatio: "16/10" }}>
                <img src={imgAction} alt="Competition at Carolina Horse Park"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  style={{ objectPosition: "center 35%" }} />
              </div>
              {/* Floating pull quote card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }} viewport={{ once: true }}
                className="absolute -bottom-8 -left-6 hidden md:block"
                style={{ background: FOREST, borderRadius: "4px", padding: "24px 28px", maxWidth: "300px", boxShadow: "0 32px 64px rgba(30,4,4,0.35)" }}
              >
                <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", fontStyle: "italic", color: IVORY, lineHeight: 1.7, marginBottom: "12px" }}>
                  "One of the best-run venues on the East Coast."
                </p>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: `${SAGE}80`, letterSpacing: "0.16em", textTransform: "uppercase" }}>USEF 'A' Competitor</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 02 · Three Pillars ─────────────────────────────────────────── */}
      <section style={{ background: FOREST, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <motion.div className="mb-(--section-space)"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }} viewport={{ once: true }}>
            <Eyebrow light>What awaits you</Eyebrow>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 2.8vw, 2.5rem)", fontWeight: 700, color: IVORY, lineHeight: 1.15, marginTop: "14px" }}>
              The Park Experience
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                img: imgCompetitors, label: "The Sport",
                title: "World-Class Competition",
                body: "From USEF National 'A' Hunter/Jumper shows to USEA-recognized horse trials and NCDCTA dressage, watch elite riders and horses perform at the highest levels.",
                pos: "center 35%",
              },
              {
                img: imgCrowd, label: "The Community",
                title: "Southern Hospitality",
                body: "Stroll vendor rows, gather under white tents, sample local food and drink, and connect with the vibrant equestrian community that calls the Sandhills home.",
                pos: "center 40%",
              },
              {
                img: imgEventing, label: "The Landscape",
                title: "317 Protected Acres",
                body: "Cross-country courses wind through longleaf pine forests and rolling terrain. Even between events, the Park is a living landscape of remarkable beauty.",
                pos: "center 30%",
              },
            ].map((p, i) => (
              <motion.div key={p.label}
                initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}
                className="relative overflow-hidden group"
                style={{ borderRadius: "4px", minHeight: "520px", cursor: "default" }}
              >
                <img src={p.img} alt={p.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ objectPosition: p.pos }} />
                <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to top, ${OV_DARK} 0%, ${OV_MED} 50%, ${OV_XLIGHT} 100%)` }} />
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <div className="mb-3 inline-block px-2 py-1" style={{ background: `${SAGE}20`, border: `1px solid ${SAGE}40`, borderRadius: "3px", width: "fit-content" }}>
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: SAGE, letterSpacing: "0.22em", textTransform: "uppercase" }}>{p.label}</span>
                  </div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.4rem, 2vw, 1.8rem)", fontWeight: 700, color: IVORY, lineHeight: 1.2, marginBottom: "12px" }}>{p.title}</h3>
                  <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "rgba(240,236,224,0.82)", lineHeight: 1.75 }}>{p.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 03 · Spectator Guide ──────────────────────────────────────────── */}
      <section style={{ background: IVORY, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid md:grid-cols-12 gap-12 md:gap-16 items-center">

            {/* Photo — 7/12 */}
            <motion.div className="md:col-span-7"
              initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}>
              <div className="relative overflow-hidden" style={{ borderRadius: "4px", aspectRatio: "4/3" }}>
                <img src={imgCommunity} alt="Spectators at Carolina Horse Park"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: "center 30%" }} />
                {/* Inset badge */}
                <div className="absolute top-6 left-6 px-4 py-2" style={{ background: FOREST, borderRadius: "3px" }}>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: SAGE, letterSpacing: "0.2em", textTransform: "uppercase" }}>Free Admission · Most Events</span>
                </div>
              </div>
            </motion.div>

            {/* Content — 5/12 */}
            <motion.div className="md:col-span-5"
              initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}>
              <Eyebrow>Spectator Guide</Eyebrow>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 2.5vw, 2.4rem)", fontWeight: 700, color: FOREST, lineHeight: 1.1, marginTop: "14px" }}>
                A Day at the Park
              </h2>
              <SectionRule />
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, lineHeight: 1.85, marginBottom: "32px" }}>
                Whether you're an equestrian enthusiast or visiting for the first time, Carolina Horse Park is a welcoming, family-friendly destination. Most competitions offer free spectator admission — simply arrive, explore, and enjoy.
              </p>

              {[
                { icon: <Users size={16} />, label: "Family & Pets Welcome", detail: "Dogs on leash welcome. Children's activities at major events." },
                { icon: <Coffee size={16} />, label: "Food & Beverages", detail: "On-site food vendors and beverage stations at all events. Carolina Club VIP tent at major events." },
                { icon: <ShoppingBag size={16} />, label: "Shopping & Vendors", detail: "Browse tack shops, equestrian apparel, saddle fitters, and artisan goods." },
                { icon: <Car size={16} />, label: "Free Parking", detail: "Ample free parking on-site. Accessible spaces available near all arenas." },
              ].map((item, i) => (
                <motion.div key={item.label}
                  initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }} viewport={{ once: true }}
                  className="flex gap-4 pb-5 mb-5"
                  style={{ borderBottom: i < 3 ? `1px solid ${FOREST2}10` : "none" }}>
                  <div className="flex-shrink-0 w-9 h-9 flex items-center justify-center mt-0.5"
                    style={{ background: `${GOLD}15`, border: `1px solid ${GOLD}30`, borderRadius: "4px", color: GOLD }}>
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", fontWeight: 600, color: FOREST2, marginBottom: "3px" }}>{item.label}</div>
                    <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, lineHeight: 1.65 }}>{item.detail}</div>
                  </div>
                </motion.div>
              ))}

              <div className="mt-6 p-5" style={{ background: `${GOLD}0d`, border: `1px solid ${GOLD}30`, borderRadius: "6px", borderLeft: `3px solid ${GOLD}` }}>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, lineHeight: 1.7 }}>
                  <strong style={{ color: FOREST2 }}>Pro tip:</strong> Cross-country courses are best viewed from the hillside. Bring comfortable walking shoes, chairs, blankets, and sunscreen for outdoor events.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 04 · Getting Here ──────────────────────────────────────────── */}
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

      {/* ── 05 · The Grounds ──────────────────────────────────────────────── */}
      <section style={{ background: IVORY2, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid md:grid-cols-2 gap-6">

            {/* Left tall panel */}
            <motion.div
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}
              className="relative overflow-hidden" style={{ borderRadius: "4px", minHeight: "600px" }}>
              <img src={imgGrounds} alt="Carolina Horse Park Grounds"
                className="w-full h-full object-cover absolute inset-0"
                style={{ objectPosition: "center 40%" }} />
              <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to top, ${OV_DARK} 0%, transparent 55%)` }} />
              <div className="absolute bottom-8 left-8 right-8">
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: `${SAGE}80`, letterSpacing: "0.22em", textTransform: "uppercase", marginBottom: "10px" }}>The Venue</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.4rem, 2vw, 2rem)", fontWeight: 700, color: IVORY, lineHeight: 1.25, marginBottom: "10px" }}>
                  192 Permanent Stalls.<br />World-Class Footing.
                </h3>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "rgba(240,236,224,0.82)", lineHeight: 1.7 }}>
                  Your horse's safety, health, and comfort are our priority. Facilities are maintained to the highest standards for every event.
                </p>
              </div>
            </motion.div>

            {/* Right: stacked panels */}
            <div className="flex flex-col gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 }} viewport={{ once: true }}
                className="relative overflow-hidden" style={{ borderRadius: "4px", flex: 1, minHeight: "280px" }}>
                <img src={imgWHES} alt="Cross-country course"
                  className="w-full h-full object-cover absolute inset-0"
                  style={{ objectPosition: "center 30%" }} />
                <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to top, ${OV_MED} 0%, transparent 60%)` }} />
                <div className="absolute bottom-6 left-6 right-6">
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: `${SAGE}80`, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "6px" }}>The Course</div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 600, color: IVORY }}>Cross-Country · Show Jumping · Dressage</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16 }} viewport={{ once: true }}
                className="p-8" style={{ background: FOREST, borderRadius: "4px", flex: "0 0 auto" }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: `${SAGE}70`, letterSpacing: "0.22em", textTransform: "uppercase", marginBottom: "12px" }}>On the Grounds</div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    "Multiple Competition Arenas",
                    "Grand Prix Field",
                    "Vendor & Hospitality Tents",
                    "RV Hook-ups Available",
                    "Accessible Viewing Areas",
                    "Ample Free Parking",
                  ].map((feat) => (
                    <div key={feat} className="flex items-center gap-2">
                      <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: SAGE, flexShrink: 0 }} />
                      <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "rgba(240,236,224,0.82)" }}>{feat}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 06 · Where to Stay ─────────────────────────────────────────── */}
      <section style={{ background: IVORY, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid md:grid-cols-12 gap-12 mb-(--section-space) items-end">
            <div className="md:col-span-7">
              <Eyebrow>Nearby Accommodations</Eyebrow>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 2.8vw, 2.5rem)", fontWeight: 700, color: FOREST, lineHeight: 1.1, marginTop: "14px" }}>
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
              { name: "Pinehurst Resort",                  dist: "~25 min",  note: "World-famous golf resort & spa. Historic elegance.",     tier: "Luxury" },
              { name: "Pine Needles Lodge & Golf Club",    dist: "~20 min",  note: "Award-winning Sandhills retreat.",                       tier: "Luxury" },
              { name: "Hampton Inn — Aberdeen/Pinehurst",  dist: "~18 min",  note: "Clean, comfortable, and convenient.",                    tier: "Mid-Range" },
              { name: "Courtyard by Marriott — Fayetteville", dist: "~22 min", note: "Modern amenities near I-95.",                         tier: "Mid-Range" },
            ].map((l, i) => (
              <motion.div key={l.name}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: i * 0.07 }} viewport={{ once: true }}
                className="p-6"
                style={{ background: "#fff", border: `1px solid ${FOREST2}10`, borderRadius: "6px", boxShadow: "0 2px 16px rgba(26,43,31,0.05)" }}>
                <div className="flex items-center justify-between mb-4">
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: l.tier === "Luxury" ? GOLD : BODY, letterSpacing: "0.16em", textTransform: "uppercase", background: l.tier === "Luxury" ? `${GOLD}15` : `${FOREST2}08`, padding: "3px 8px", borderRadius: "3px" }}>{l.tier}</span>
                  <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 600, color: FOREST2 }}>{l.dist}</span>
                </div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 600, color: FOREST2, lineHeight: 1.3, marginBottom: "8px" }}>{l.name}</div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, lineHeight: 1.6 }}>{l.note}</div>
              </motion.div>
            ))}
          </div>

          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: MUTED, marginTop: "20px", textAlign: "center" }}>
            Drive times are approximate from the Park. Additional lodging options available in Fayetteville, Lumberton, and Sanford.
          </p>
        </div>
      </section>

      {/* ── 07 · The Sandhills ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ minHeight: "480px" }}>
        <img
          src={imgSandhills}
          alt="The Sandhills countryside"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: "center 70%" }}
        />
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to right, ${OV_DARK} 0%, ${OV_MED} 55%, ${OV_XLIGHT} 100%)` }} />
        <div className="relative max-w-7xl mx-auto px-6 md:px-16 py-24 flex items-center" style={{ minHeight: "480px" }}>
          <motion.div style={{ maxWidth: "580px" }}
            initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}>
            <Eyebrow light>The Region</Eyebrow>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 2.8vw, 2.5rem)", fontWeight: 700, color: IVORY, lineHeight: 1.15, marginTop: "14px" }}>
              Discover the Sandhills
            </h2>
            <div style={{ width: "48px", height: "2px", background: SAGE, borderRadius: "2px", margin: "20px 0 28px" }} />
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: "rgba(240,236,224,0.75)", lineHeight: 1.85, marginBottom: "24px" }}>
              Extend your visit and explore one of the most distinctive regions in the American South. Pinehurst is home to some of the world's most celebrated golf courses. Aberdeen and Southern Pines offer boutique dining, local art galleries, and historic charm — all within 30 minutes of the Park.
            </p>
            <div className="flex flex-wrap gap-3">
              {["Pinehurst Resort", "Village of Pinehurst", "Aberdeen", "Southern Pines", "Uwharrie National Forest"].map((place) => (
                <span key={place} style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: "rgba(240,236,224,0.82)", border: `1px solid rgba(174,207,138,0.25)`, borderRadius: "20px", padding: "5px 14px" }}>{place}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 06b · Lodging Partners ─────────────────────────────────────── */}
      <section style={{ background: IVORY, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }} viewport={{ once: true }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: GOLD, letterSpacing: "0.26em", textTransform: "uppercase", display: "block", marginBottom: "14px" }}>
              Our Valued
            </span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.9rem, 3.5vw, 2.75rem)", fontWeight: 700, color: FOREST, lineHeight: 1.1, marginBottom: "20px" }}>
              Lodging Accommodation Partners
            </h2>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, lineHeight: 1.8, maxWidth: "520px", margin: "0 auto" }}>
              We're grateful to our lodging partners for providing exceptional comfort and hospitality to our visitors.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
            {lodgingPartners.map((partner, i) => (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.07, ease: "easeOut" }} viewport={{ once: true }}
                className="flex items-center justify-center"
                style={{ background: "#fff", border: "1px solid rgba(26,43,31,0.09)", borderRadius: "10px", padding: "28px 32px", height: "160px", boxShadow: "0 2px 16px rgba(26,43,31,0.05)", transition: "box-shadow 0.3s ease, border-color 0.3s ease" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = `0 8px 32px ${GOLD}30`; (e.currentTarget as HTMLDivElement).style.borderColor = `${GOLD}55`; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = "0 2px 16px rgba(26,43,31,0.05)"; (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(26,43,31,0.09)"; }}
              >
                <img src={partner.img} alt={partner.name}
                  style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "center", userSelect: "none", pointerEvents: "none" }} />
              </motion.div>
            ))}
          </div>

          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, textAlign: "center", fontStyle: "italic", letterSpacing: "0.02em" }}>
            Thank you for being a part of our community.
          </p>
        </div>
      </section>

      {/* ── 08 · Frequently Asked Questions ─────────────────────────────── */}
      <VisitFaqSection />

      {/* ── 08 · Plan Your Visit CTA ────────────────────────────────────── */}
      <section style={{ background: FOREST, padding: "var(--section-space) 0" }}>
        <div className="max-w-4xl mx-auto px-6 md:px-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }} viewport={{ once: true }}>
            <Eyebrow light>Ready to Visit?</Eyebrow>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.9rem, 3.2vw, 2.8rem)", fontWeight: 700, color: IVORY, lineHeight: 1.1, marginTop: "16px", marginBottom: "20px" }}>
              Plan Your Perfect Day
            </h2>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: "rgba(240,236,224,0.82)", lineHeight: 1.8, maxWidth: "560px", margin: "0 auto 40px" }}>
              Browse the full events calendar to find your next visit. Most events are free to attend — just show up, explore the grounds, and experience the magic of Carolina Horse Park.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/events" style={{ textDecoration: "none" }}>
                <motion.button
                  whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}
                  style={{ background: GOLD, color: FOREST, fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "16px 40px", borderRadius: "6px", border: "none", cursor: "pointer" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#d4b567"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = GOLD; }}>
                  View Events Calendar
                </motion.button>
              </Link>
              <Link to="/contact" style={{ textDecoration: "none" }}>
                <motion.button
                  whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}
                  style={{ background: GOLD, color: FOREST, fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "16px 40px", borderRadius: "6px", border: "none", cursor: "pointer" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#d4b567"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = GOLD; }}>
                  Contact the Park
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 09 · Park Sponsors ──────────────────────────────────────────── */}
      <SponsorsSection />
    </div>
  );
}
