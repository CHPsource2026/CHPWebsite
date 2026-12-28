"use client";

import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { Link } from "../compat/navigation";
import { ArrowRight, Mail } from "lucide-react";
import { SubPageHero } from "../components/SubPageHero";
import { SponsorsSection } from "../components/SponsorsAndFooter";
// Get Involved slideshow images
const imgComp1 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/654474555_1526734579457396_4968297098872332862_n.webp";
const imgComp2 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/655141057_18536602399068973_3429602904694748738_n.webp";
const imgComp3 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/656714677_1528298085967712_3362841953239691716_n.webp";
const imgComp4 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/CarolinaInternational-087333-1.webp";
const imgComm1 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/IMG_7568-scaled-1.webp";
const imgComm2 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/20250314-code.CarolinaInternationalatCarolinaHorseParkon2025-03-14.094093.webp";
const imgComm3 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot_2026-06-04_at_3.45.57_PM.webp";
const imgComm4 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot_2026-06-04_at_3.40.31_PM-1.webp";
const imgEdu1 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/IMG_9449-scaled.webp";
const imgEdu2 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/IMG_9251-scaled.webp";
const imgEdu3 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/644952253_1656872225544690_8769460171745565370_n.webp";
const imgEdu4 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/645630558_1656872235544689_3377348907523050721_n.webp";
const imgSupport1 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/717496943_3370115903165523_776624194655176805_n.webp";
const imgSupport2 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/A090D549-7274-494B-B145-82063C06A89C.webp";
const imgSupport3 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/LongleafPineHorseTrials-009337.webp";
const imgSupport4 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/484170602_1365208271377755_2350388624152430368_n-1.webp";

// ── Design tokens ──────────────────────────────────────────────────────────────
const IVORY   = "#f0ece0";
const IVORY2  = "#e8e4d6";
const DARK    = "#071209";
const HEADING = "#1a2b1f";
const BODY    = "rgba(26,43,31,0.78)";
const MUTED   = "rgba(26,43,31,0.78)";
const ACCENT  = "#4a7c59";
const GOLD    = "#c9a84c";
const BORDER  = "rgba(26,43,31,0.09)";

// ── Helpers ───────────────────────────────────────────────────────────────────
function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", letterSpacing: "0.26em", textTransform: "uppercase", color: light ? `rgba(174,207,138,0.75)` : MUTED }}>
      {children}
    </span>
  );
}

function SectionRule({ light = false }: { light?: boolean }) {
  return <div style={{ width: "48px", height: "2px", borderRadius: "2px", background: light ? "rgba(174,207,138,0.55)" : ACCENT, marginTop: "14px", marginBottom: "28px" }} />;
}

// ── Page ──────────────────────────────────────────────────────────────────────
function SlideshowBg({ images, imgPos }: { images: string[]; imgPos: string }) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    if (images.length <= 1) return;
    const id = setInterval(() => setIdx(i => (i + 1) % images.length), 5000);
    return () => clearInterval(id);
  }, [images.length]);
  return (
    <>
      {images.map((src, i) => (
        <img key={i} src={src} alt="" style={{
          position: "absolute", inset: 0, width: "100%", height: "100%",
          objectFit: "cover", objectPosition: imgPos,
          opacity: i === idx ? 1 : 0,
          transition: "opacity 1.8s ease-in-out",
          willChange: "opacity",
        }} />
      ))}
    </>
  );
}

export function NonEquestrianPage() {
  return (
    <div style={{ background: IVORY }}>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <SubPageHero
        label="Beyond the Arena"
        title="There's Something for Everyone at the Park"
        subtitle="From falconry encounters to chili cook-offs and dog agility — Carolina Horse Park is a community destination year-round."
        accentColor={ACCENT}
        breadcrumb="Non-Equestrian & Community"
        hideBreadcrumb
      />

      {/* ── 02 · More Community Events ───────────────────────────────────── */}
      <section style={{ background: IVORY, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">

          <motion.div className="mb-14"
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }} viewport={{ once: true }}>
            <Eyebrow>Coming Up</Eyebrow>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1, marginTop: "12px" }}>
              More Community Events
            </h2>
            <SectionRule />
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "17px", color: BODY, lineHeight: 1.85, maxWidth: "600px" }}>
              Beyond horses, the park plays host to dog sports, coursing trials, community gatherings, and more throughout the year.
            </p>
          </motion.div>

          <div className="flex flex-col gap-4">
            {[
              {
                date: "February 26–28, 2027",
                title: "Moore County Kennel Club CAT & Fast CAT",
                desc: "Three days of coursing fun — two CATs and two FCATs each day. Watch dogs demonstrate their speed and instinct in a safe, structured course setting open to spectators.",
                tags: ["Dog Sports", "3 Days"],
                featured: false,
              },
            ].map((ev, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }} viewport={{ once: true }}
                className="flex flex-col sm:flex-row items-start gap-6 p-6"
                style={{ background: ev.featured ? `${ACCENT}08` : "#fff", border: `1px solid ${ev.featured ? `${ACCENT}30` : BORDER}`, borderRadius: "10px" }}>
                <div style={{ flexShrink: 0, minWidth: "140px" }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.14em", textTransform: "uppercase", lineHeight: 1.5 }}>{ev.date}</div>
                </div>
                <div className="flex-1">
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "19px", fontWeight: 700, color: HEADING, marginBottom: "8px" }}>{ev.title}</h3>
                  <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: BODY, lineHeight: 1.75 }}>{ev.desc}</p>
                  <div className="flex gap-2 mt-3 flex-wrap">
                    {ev.tags.map((t) => (
                      <span key={t} style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", letterSpacing: "0.15em", textTransform: "uppercase", color: ACCENT, background: `${ACCENT}10`, border: `1px solid ${ACCENT}25`, padding: "3px 9px", borderRadius: "4px" }}>{t}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 03 · Educational Programs ────────────────────────────────────── */}
      <section style={{ background: DARK, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }} viewport={{ once: true }}>
              <Eyebrow light>Programs</Eyebrow>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.1, marginTop: "12px" }}>
                Educational Programs
              </h2>
              <div style={{ width: "48px", height: "2px", borderRadius: "2px", background: "rgba(174,207,138,0.55)", marginTop: "14px", marginBottom: "28px" }} />
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: "rgba(240,236,224,0.75)", lineHeight: 1.85, marginBottom: "24px" }}>
                Carolina Horse Park hosts more than 2,000 students annually through guided field trips, nature hikes, and hands-on programs designed to connect young people with the natural world and the traditions of equestrian sport.
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: "rgba(240,236,224,0.75)", lineHeight: 1.85, marginBottom: "32px" }}>
                From falconry demonstrations to ecological tours of our 317 protected acres, every program is designed to inspire curiosity and foster a lifelong relationship with nature and animals.
              </p>
              <a href="mailto:info@carolinahorsepark.com"
                className="inline-flex items-center gap-2"
                style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700, color: HEADING, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", background: GOLD, padding: "14px 28px", borderRadius: "6px" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#d4b567"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = GOLD; }}>
                <Mail size={13} /> Book a Program
              </a>
            </motion.div>

            <motion.div className="grid grid-cols-2 gap-4"
              initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }} viewport={{ once: true }}>
              {[
                { icon: "🦅", title: "Birds of Prey", sub: "Falconry & raptor ecology" },
                { icon: "🌿", title: "Nature Hikes", sub: "317 protected acres" },
                { icon: "🐎", title: "Equestrian Culture", sub: "History & tradition" },
                { icon: "🏫", title: "School Field Trips", sub: "2,000+ students annually" },
              ].map((p, i) => (
                <div key={i} className="p-6 flex flex-col gap-3"
                  style={{ background: "rgba(74,124,89,0.1)", border: "1px solid rgba(74,124,89,0.22)", borderRadius: "10px" }}>
                  <div style={{ fontSize: "28px" }}>{p.icon}</div>
                  <div>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 600, color: "#f0ece0", lineHeight: 1.3 }}>{p.title}</div>
                    <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: "rgba(240,236,224,0.82)", marginTop: "4px" }}>{p.sub}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 04 · Get Involved ────────────────────────────────────────────── */}
      <section style={{ background: IVORY2, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">

          <motion.div className="mb-10"
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }} viewport={{ once: true }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.22em", textTransform: "uppercase", opacity: 0.8 }}>Join Our Community</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1, marginTop: "8px" }}>Get Involved</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "For Competitors",             sub: "Enter, compete & win",        images: [imgComp1, imgComp2, imgComp3, imgComp4],       href: "/competitors", imgPos: "center 40%" },
              { label: "Non-Equestrian & Community",  sub: "Events for everyone",          images: [imgComm1, imgComm2, imgComm3, imgComm4],       href: "/events",      imgPos: "center 40%" },
              { label: "Educational Programs",        sub: "Learn & develop your skills",  images: [imgEdu1, imgEdu2, imgEdu3, imgEdu4],           href: "/events",      imgPos: "center 35%" },
              { label: "Support our Mission",         sub: "Volunteer, sponsor & give",    images: [imgSupport1, imgSupport2, imgSupport3, imgSupport4], href: "/support", imgPos: "center 35%" },
            ].map(({ label, sub, images, href, imgPos }) => (
              <Link key={label} to={href} style={{ textDecoration: "none" }}>
                <motion.div
                  className="relative overflow-hidden"
                  style={{ borderRadius: "12px", height: "220px", cursor: "pointer" }}
                  whileHover="hover"
                  initial="rest"
                >
                  <SlideshowBg images={images} imgPos={imgPos} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,10,9,0.88) 0%, rgba(8,10,9,0.45) 50%, rgba(8,10,9,0.15) 100%)" }} />
                  <motion.div
                    variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
                    transition={{ duration: 0.25 }}
                    style={{ position: "absolute", inset: 0, background: `linear-gradient(to top, ${ACCENT}99 0%, transparent 60%)` }}
                  />
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "18px 20px" }}>
                    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "rgba(255,255,255,0.82)", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "5px" }}>{sub}</div>
                    <div className="flex items-end justify-between gap-2">
                      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(15px, 1.6vw, 18px)", fontWeight: 700, color: "#ffffff", lineHeight: 1.2 }}>{label}</div>
                      <motion.div
                        variants={{ rest: { opacity: 0, x: -4 }, hover: { opacity: 1, x: 0 } }}
                        transition={{ duration: 0.2 }}
                        style={{ flexShrink: 0 }}
                      >
                        <ArrowRight size={16} color="#ffffff" />
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 05 · Sponsors ────────────────────────────────────────────────── */}
      <SponsorsSection />

    </div>
  );
}
