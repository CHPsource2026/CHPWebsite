"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { ExternalLink, Trophy, Calendar } from "lucide-react";
import { Link } from "../compat/navigation";

const ACCENT = "#4a7c59";
const GOLD  = "#c9a84c";
const BG = "#f0ece0";
const HEADING = "#1a2b1f";

const HERO_IMAGES = [
  { src: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/655379598_18536602354068973_5102434288487039300_n.webp", pos: "center top" },
  { src: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/654474555_1526734579457396_4968297098872332862_n-1.webp", pos: "center 20%" },
  { src: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Emma.CIS_6231.webp", pos: "center 20%" },
  { src: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/08/aCIE62732.jpg", pos: "center 20%" },
];

function SlideshowHero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % HERO_IMAGES.length);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative w-full overflow-hidden" style={{ paddingTop: "72px", minHeight: "480px", background: "#080a09" }}>
      {/* Slideshow images — stack all, cross-fade via opacity */}
      {HERO_IMAGES.map((img, i) => (
        <div
          key={img.src}
          className="absolute inset-0"
          style={{ transition: "opacity 1.2s ease", opacity: i === current ? 1 : 0 }}
        >
          <img src={img.src} alt="" aria-hidden="true" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: img.pos }} />
        </div>
      ))}

      {/* Dark overlay for legibility */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(0,0,0,0.68) 0%, rgba(0,0,0,0.38) 60%, rgba(0,0,0,0.18) 100%)" }} />
      {/* Accent tint */}
      <div className="absolute inset-0" style={{ background: ACCENT, opacity: 0.14 }} />
      {/* Top border */}
      <div className="absolute top-0 inset-x-0 h-1" style={{ background: ACCENT }} />
      {/* Left glow */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2" style={{ width: "40%", height: "200%", background: `radial-gradient(ellipse at left center, ${ACCENT}38 0%, transparent 70%)`, pointerEvents: "none" }} />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-8 md:px-16 py-14 flex flex-col justify-end" style={{ minHeight: "408px" }}>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <div className="inline-flex items-center gap-2 mb-4 px-3 py-1" style={{ background: `${ACCENT}22`, border: `1px solid ${ACCENT}55`, borderRadius: "4px" }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "#ffffff", letterSpacing: "0.2em", textTransform: "uppercase" }}>
              USEA Recognized Eventing
            </span>
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 700, color: "#f0ebe0", lineHeight: 1.05, textShadow: "0 2px 20px rgba(0,0,0,0.4)" }}>
            Recognized Eventing
          </h1>
          <p className="mt-3" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: "rgba(240,235,224,0.82)", maxWidth: "520px", lineHeight: 1.6 }}>
            Carolina Horse Park proudly hosts four premier USEA recognized events — plus the Carolina International — bringing world-class eventing to the North Carolina Sandhills.
          </p>
        </motion.div>

        {/* Dot indicators */}
        <div className="flex gap-2 mt-8">
          {HERO_IMAGES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              style={{ width: i === current ? "24px" : "8px", height: "8px", borderRadius: "4px", background: i === current ? "#fff" : "rgba(255,255,255,0.35)", border: "none", padding: 0, cursor: "pointer", transition: "all 0.35s ease" }}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
const BODY = "rgba(26,43,31,0.78)";
const CARD = "#ffffff";
const BORDER = `${ACCENT}35`;

const events = [
  {
    name: "Southern Pines Horse Trials",
    month: "March",
    icon: <Trophy size={20} color={ACCENT} />,
  },
  {
    name: "The National Divisions of the Carolina International CCI & Horse Trials",
    month: "March",
    icon: <Trophy size={20} color={ACCENT} />,
    link: { label: "Carolina International", href: "https://carolinahorsepark.com/events/carolina-international" },
  },
  {
    name: "Longleaf Pines Horse Trials",
    month: "April",
    icon: <Trophy size={20} color={ACCENT} />,
  },
  {
    name: "Five Points Horse Trials",
    month: "August",
    icon: <Trophy size={20} color={ACCENT} />,
    note: "Treehouse Event Series year-end awards will be presented at the Five Points Horse Trials.",
  },
];

const sponsors = [
  {
    name: "Friendship Veterinary Imaging Center",
    logo: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/08/Friendship-Veterinary-Imaging.png",
    image: "https://friendshipimaging.com/wp-content/uploads/2025/01/FVICML-Ultrasound2.png.webp",
    href: "https://friendshipimaging.com/",
    imagePosition: "center center",
  },
  {
    name: "Breezeway Sporthorse and Diagnostic Center",
    logo: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/08/Breezeway-Sporthorse-Diagnostic.png",
    image: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/117703260_1306276156246045_3792211516534338129_n.jpg",
    href: "https://www.facebook.com/breezewaysporthorsevet/",
    imagePosition: "center center",
  },
];

export function RecognizedEventingPage() {
  return (
    <div style={{ background: BG }}>
      <SlideshowHero />

      {/* Breadcrumb */}
      <div style={{ background: BG, borderBottom: `1px solid ${BORDER}` }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-3 flex items-center gap-2" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY }}>
          <Link to="/events" style={{ color: ACCENT, textDecoration: "none" }}>Events</Link>
          <span>/</span>
          <span style={{ color: HEADING }}>Recognized Eventing</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 py-(--section-space)">

        {/* Intro + events */}
        <div className="mb-(--section-space)">
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase" }}>
            Treehouse Event Series · Carolina Horse Park
          </span>
          <h2 className="mt-3 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700, color: HEADING, lineHeight: 1.15 }}>
            Four Premier USEA Recognized Events
          </h2>
          <p className="mb-10 max-w-3xl" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85 }}>
            Carolina Horse Park proudly hosts four premier USEA recognized events, each part of the Treehouse Event Series held right here at the Park in Raeford, NC. Add to that, of course, the{" "}
            <Link to="/events/carolina-international" style={{ color: ACCENT, textDecoration: "underline" }}>
              Carolina International
            </Link>{" "}
            (USEA/USEF National Divisions) — making CHP one of the Southeast's most active eventing destinations.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {events.map((ev, i) => (
              <motion.div
                key={ev.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-7"
                style={{ background: CARD, border: `1px solid ${BORDER}`, borderTop: `3px solid ${ACCENT}`, borderRadius: "8px", boxShadow: "0 2px 14px rgba(26,43,31,0.06)" }}
              >
                <div className="w-10 h-10 flex items-center justify-center mb-5" style={{ background: `${ACCENT}15`, borderRadius: "6px" }}>
                  {ev.icon}
                </div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 700, color: HEADING, marginBottom: "8px", lineHeight: 1.25 }}>
                  {ev.name}
                </div>
                {(ev as any).link && (
                  <a href={(ev as any).link.href} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: ACCENT, textDecoration: "underline", display: "block", marginBottom: "8px" }}>
                    {(ev as any).link.label}
                  </a>
                )}
                <div className="flex items-center gap-2">
                  <Calendar size={12} color={ACCENT} />
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.1em", textTransform: "uppercase" }}>{ev.month}</span>
                </div>
                {ev.note && (
                  <p className="mt-3 text-sm leading-relaxed" style={{ fontFamily: "'Outfit', sans-serif", color: HEADING }}>{ev.note}</p>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Winners */}
        <div className="mb-(--section-space)">
          <div className="p-10 md:p-14" style={{ background: HEADING, borderRadius: "10px" }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase", opacity: 0.8 }}>
              2026 Season
            </span>
            <h2 className="mt-3 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.2 }}>
              2026 Treehouse Series Winners
            </h2>
            <p className="mb-10" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "18px", color: "rgba(240,236,224,0.75)", lineHeight: 1.5 }}>
              Congratulations! 🎉🥂
            </p>

            {/* Overall awards row */}
            <div className="grid sm:grid-cols-2 gap-5 mb-5">
              {[
                { category: "Low Score Horse of the Year", horse: "Karino", score: "21.2", rider: "Ariel Grald", owner: "Setters Run Farm" },
                { category: "High Point Horse of the Year", horse: "Levon", score: null, rider: "Alex Martini", owner: "Diane Snow" },
              ].map((award, i) => (
                <motion.div key={award.category} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.08 }} viewport={{ once: true }}
                  style={{ background: "rgba(174,207,138,0.08)", border: "1px solid rgba(174,207,138,0.2)", borderRadius: "8px", padding: "24px 28px" }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "13px", fontWeight: 700, color: ACCENT, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "12px" }}>{award.category}</div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", fontWeight: 700, color: "#f0ece0", lineHeight: 1.2, marginBottom: "4px" }}>
                    {award.horse}{award.score && <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.9rem", color: GOLD, marginLeft: "10px" }}>{award.score}</span>}
                  </div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "rgba(240,236,224,0.82)", marginTop: "8px" }}>Rider: <span style={{ color: "rgba(240,236,224,0.85)" }}>{award.rider}</span></div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "rgba(240,236,224,0.82)" }}>Owner: <span style={{ color: "rgba(240,236,224,0.85)" }}>{award.owner}</span></div>
                </motion.div>
              ))}
            </div>

            {/* Amateur category podiums */}
            <div className="grid sm:grid-cols-3 gap-5">
              {[
                {
                  category: "Junior Amateur",
                  places: [
                    { place: "1st", rider: "Morgan Peeples", horse: "Cisko A" },
                    { place: "2nd", rider: "Victoria Hosier", horse: "Alley Angel" },
                    { place: "3rd", rider: "Violet O'Tuel", horse: "Rosie The Riveter" },
                  ],
                },
                {
                  category: "Adult Amateur",
                  places: [
                    { place: "1st", rider: "Frances Hope", horse: "Lost At Sea" },
                    { place: "2nd", rider: "Evan Harris", horse: "RREF Rubin" },
                    { place: "3rd", rider: "Brooke Kahl", horse: "Nata Montada SCF" },
                  ],
                },
                {
                  category: "Master Amateur",
                  places: [
                    { place: "1st", rider: "Phyllis Hardgrove", horse: "Cooley Castle" },
                    { place: "2nd", rider: "Rachel Jurgens", horse: "Heck" },
                    { place: "3rd", rider: "Amanda Curtis", horse: "Theforgettenone" },
                  ],
                },
              ].map((cat, i) => (
                <motion.div key={cat.category} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.16 + i * 0.08 }} viewport={{ once: true }}
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(240,236,224,0.1)", borderRadius: "8px", padding: "24px 28px" }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "13px", fontWeight: 700, color: ACCENT, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "16px" }}>{cat.category}</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {cat.places.map((p) => (
                      <div key={p.place} style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: GOLD, minWidth: "28px", paddingTop: "2px" }}>{p.place}</span>
                        <div>
                          <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", fontWeight: 600, color: "#f0ece0", lineHeight: 1.3 }}>{p.rider}</div>
                          <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: "rgba(240,236,224,0.82)", fontStyle: "italic" }}>{p.horse}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Sponsors */}
        <div className="mb-(--section-space)">
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase" }}>
            Series Sponsors
          </span>
          <h2 className="mt-2 mb-8" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.5rem, 2.5vw, 2rem)", fontWeight: 700, color: HEADING }}>
            Thank You to Our Sponsors
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {sponsors.map((sp, i) => (
              <motion.a
                key={sp.name}
                href={sp.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col overflow-hidden group"
                style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "8px", boxShadow: "0 2px 14px rgba(26,43,31,0.05)", textDecoration: "none" }}
              >
                {/* Supporting image */}
                <div className="overflow-hidden" style={{ height: "220px" }}>
                  <img
                    src={sp.image}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                    style={{ objectFit: "cover", objectPosition: sp.imagePosition }}
                  />
                </div>
                {/* Logo + name */}
                <div className="flex flex-col items-center justify-center gap-4 p-8">
                  <div style={{ width: "100%", height: "175px", overflow: "hidden" }}>
                    <img
                      src={sp.logo}
                      alt={sp.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", mixBlendMode: "multiply" }}
                    />
                  </div>
                  <div className="flex items-center gap-1.5" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: ACCENT, fontWeight: 600, letterSpacing: "0.04em" }}>
                    Visit Site <ExternalLink size={12} />
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default RecognizedEventingPage;
