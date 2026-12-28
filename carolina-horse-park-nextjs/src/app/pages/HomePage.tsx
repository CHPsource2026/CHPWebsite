"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { HeroSection } from "../components/HeroSection";
import { EventCalendar } from "../components/EventCalendar";
import { DonorPortal } from "../components/DonorPortal";
import { AboutSection, SponsorsSection } from "../components/SponsorsAndFooter";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
const legacyPhoto = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/untitled-3249_Topaz_Gigapixel_2x_scale.webp";
const competitionPhoto = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/485404783_1371835394048376_7856288884755226051_n.webp";
const communityPhoto = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/500411059_18478785838068973_1998526646611955983_n.webp";
const stewardshipPhoto = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/482237174_1365299521368630_794251326262252660_n.webp";
const legacyBuildingPhoto = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/484977105_1370095347555714_7175782897452981655_n.webp";
const educationalPhoto = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/2024-11-10CHP-WHESFullShoot-4379.webp";
const newsDeskPhoto = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/A090D549-7274-494B-B145-82063C06A89C.webp";

// Temporary homepage promo. Set to false to take the section down.
const showNewsDesk = true;

function SectionDivider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-6 max-w-7xl mx-auto px-6 md:px-16 py-2">
      <div className="flex-1 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(201,168,76,0.3))" }} />
      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "rgba(201,168,76,0.92)", letterSpacing: "0.2em", textTransform: "uppercase", flexShrink: 0 }}>
        {label}
      </span>
      <div className="flex-1 h-px" style={{ background: "linear-gradient(to left, transparent, rgba(201,168,76,0.3))" }} />
    </div>
  );
}

// ── Get Involved — 4-card community section ───────────────────────────────────
function GetInvolvedSection() {
  const BG   = "#0c1810";
  const GOLD = "#c9a84c";
  const cards = [
    {
      eyebrow: "Enter, Compete & Win",
      title: "For Competitors",
      img: competitionPhoto,
      imgPos: "center 30%",
      href: "/competitors",
      showArrow: true,
    },
    {
      eyebrow: "Events for Everyone",
      title: "Non-Equestrian & Community",
      img: communityPhoto,
      imgPos: "center 40%",
      href: "/events/non-equestrian",
      showArrow: false,
    },
    {
      eyebrow: "Learn & Develop Your Skills",
      title: "Educational Programs",
      img: educationalPhoto,
      imgPos: "center 50%",
      href: "/about",
      showArrow: false,
    },
    {
      eyebrow: "Volunteer, Sponsor & Give",
      title: "Support our Mission",
      img: legacyBuildingPhoto,
      imgPos: "center 30%",
      href: "/support",
      showArrow: false,
    },
  ];

  return (
    <section className="py-(--section-space) px-6 md:px-16" style={{ background: BG }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
        >
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: GOLD, letterSpacing: "0.2em", textTransform: "uppercase" }}>
            Join Our Community
          </span>
          <h2
            className="mt-3"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.1 }}
          >
            Get Involved
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {cards.map((card, i) => (
            <motion.a
              key={card.title}
              href={card.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="group relative overflow-hidden block"
              style={{ borderRadius: "10px", height: "300px", textDecoration: "none" }}
            >
              <img
                src={card.img}
                alt={card.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                style={{ objectPosition: card.imgPos }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(12,24,16,0.88) 0%, rgba(12,24,16,0.35) 55%, rgba(12,24,16,0.1) 100%)",
                }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: GOLD, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "6px", opacity: 0.85 }}>
                  {card.eyebrow}
                </p>
                <div className="flex items-end justify-between gap-2">
                  <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 700, color: "#f0ece0", lineHeight: 1.2 }}>
                    {card.title}
                  </p>
                  {card.showArrow && (
                    <ArrowRight size={18} color="#f0ece0" className="flex-shrink-0 mb-0.5 opacity-80" />
                  )}
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function NewsDeskSection() {
  const GOLD = "#c9a84c";
  return (
    <section className="px-6 md:px-16 pb-(--section-space)" aria-labelledby="news-desk-heading">
      <div className="max-w-7xl mx-auto">
        <a
          href="/about/news-media"
          className="grid items-center gap-8 overflow-hidden md:grid-cols-[minmax(200px,280px)_1fr] md:gap-12"
          style={{
            textDecoration: "none",
            background: "rgba(240,236,224,0.04)",
            border: "1px solid rgba(201,168,76,0.28)",
            borderRadius: "10px",
          }}
        >
          <img
            src={newsDeskPhoto}
            alt="A woman stands beside a horse and its mounted rider outside a barn."
            className="h-full max-h-[460px] w-full object-contain md:max-h-none"
            style={{ background: "#e8e4d6" }}
          />
          <div className="px-6 pb-8 md:px-2 md:py-10 md:pr-12">
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: GOLD, letterSpacing: "0.2em", textTransform: "uppercase" }}>
              December 17, 2026
            </span>
            <h2
              id="news-desk-heading"
              className="mt-3"
              style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.1 }}
            >
              From the News Desk
            </h2>
            <p className="mt-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.25rem, 2vw, 1.6rem)", fontWeight: 600, color: "#f0ece0", lineHeight: 1.3 }}>
              Carolina Horse Park Unveils Faith Caldwell Memorial Dedication plus Announcement of 2027 Charitable Partners
            </p>
            <p className="mt-4 max-w-2xl" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: "rgba(240,236,224,0.82)", lineHeight: 1.7 }}>
              The Carolina Horse Park Foundation announced a landmark milestone in its mission of stewardship and community impact honoring the late equestrian visionary Faith Caldwell alongside seven new official Charitable Partners for 2027.
            </p>
            <span className="mt-6 inline-flex items-center gap-2" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: GOLD }}>
              Read the latest <ArrowRight size={15} />
            </span>
          </div>
        </a>
      </div>
    </section>
  );
}

// ── Top "Our Legacy" — banner image + pillar cards only ───────────────────────
function OurLegacyTopSection() {
  const pillars = [
    { img: competitionPhoto, pos: "center 30%", label: "Sport", title: "Nationally Recognized Competition", body: "From USEF 'A'-rated Hunter/Jumper shows to USEA-recognized horse trials, Carolina Horse Park hosts elite competition across every major equestrian discipline." },
    { img: communityPhoto, pos: "center 40%", label: "Community", title: "A Place for Everyone", body: "Beyond competition, the park is a community hub — welcoming spectators, school field trips, volunteers, and families. Free admission to most events." },
    { img: stewardshipPhoto, pos: "center 60%", label: "Land", title: "Stewardship in the Sandhills", body: "Our 317 acres in the North Carolina Sandhills are managed with conservation at the core — sustainable footing, wildlife habitat, and land stewardship for generations." },
  ];
  const BG = "#dcdbc0"; const HEADING = "#1a2b1f"; const BODY = "rgba(26,43,31,0.78)"; const GOLD = "#c9a84c"; const CARD = "rgba(255,255,255,0.55)"; const BORDER = "rgba(201,168,76,0.3)";
  return (
    <section id="our-legacy" className="py-(--section-space) px-6 md:px-16" style={{ background: BG }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}
          className="mb-14 overflow-hidden"
          style={{ borderRadius: "10px", border: "1px solid rgba(201,168,76,0.25)", boxShadow: "0 8px 40px rgba(26,43,31,0.14)" }}>
          <ImageWithFallback
            src={legacyPhoto}
            alt="The Carolina Horse Park clock tower at golden hour"
            style={{ width: "calc(100% + 28px)", marginRight: "-28px", height: "clamp(220px, 32vw, 420px)", objectFit: "cover", objectPosition: "left 55%", display: "block" }}
          />
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((p, i) => (
            <motion.div key={p.label} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.1 }} viewport={{ once: true }} className="overflow-hidden" style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "8px" }}>
              <div className="relative h-52 overflow-hidden">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" style={{ objectPosition: p.pos }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(26,43,31,0.45) 0%, transparent 60%)" }} />
                <div className="absolute bottom-3 left-4 px-2 py-0.5" style={{ background: GOLD, fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "#fff", letterSpacing: "0.12em", textTransform: "uppercase", borderRadius: "4px" }}>{p.label}</div>
              </div>
              <div className="p-6">
                <h3 className="mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "19px", fontWeight: 600, color: HEADING, lineHeight: 1.3 }}>{p.title}</h3>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: BODY, lineHeight: 1.7 }}>{p.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <a href="/about" style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "14px 32px", background: HEADING, color: BG, fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: "6px", textDecoration: "none" }}>
            Read Our Full Story
          </a>
        </div>
      </div>
    </section>
  );
}

// ── Second "Our Legacy" — intro, stats & building image ───────────────────────
function OurLegacyFullSection() {
  const BG = "#dcdbc0"; const HEADING = "#1a2b1f"; const BODY = "rgba(26,43,31,0.78)"; const GOLD = "#c9a84c"; const STAT_BG = "rgba(255,255,255,0.4)"; const BORDER = "rgba(201,168,76,0.3)";
  return (
    <section id="our-legacy-2" className="py-(--section-space) px-6 md:px-16" style={{ background: BG }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-stretch mb-16">
          <div className="flex flex-col">
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: GOLD, letterSpacing: "0.2em", textTransform: "uppercase" }}>Est. 1998 · Raeford, North Carolina</span>
            <h2 className="mt-3 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1 }}>Our Legacy</h2>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "17px", color: BODY, lineHeight: 1.8 }}>Founded by equestrian enthusiasts in 1998, Carolina Horse Park has grown into one of the premier venues in the southeastern United States — delivering on a mission to create a sustainable legacy for horses, our community, and the land.</p>
            <div className="mt-8 p-5" style={{ borderLeft: `3px solid ${GOLD}`, background: STAT_BG, borderRadius: "0 6px 6px 0" }}>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", fontStyle: "italic", color: HEADING, lineHeight: 1.7 }}>"A world-class destination that celebrates horses, sport, community engagement, and land conservation."</p>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: BODY, letterSpacing: "0.1em" }}>— CHP Vision Statement</span>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-8">
              {[{ value: "1998", label: "Year Founded" }, { value: "192", label: "Permanent Stalls" }, { value: "317", label: "Acres" }, { value: "501(c)(3)", label: "Nonprofit" }].map((s) => (
                <div key={s.label} className="p-5 text-center" style={{ background: STAT_BG, border: `1px solid ${BORDER}`, borderRadius: "8px" }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", fontWeight: 700, color: GOLD, lineHeight: 1 }}>{s.value}</div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: BODY, marginTop: "6px", textTransform: "uppercase", letterSpacing: "0.08em" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}
            className="overflow-hidden"
            style={{ borderRadius: "10px", border: `1px solid ${BORDER}`, boxShadow: "0 8px 32px rgba(26,43,31,0.12)", minHeight: "400px" }}>
            <ImageWithFallback
              src={legacyBuildingPhoto}
              alt="Carolina Horse Park main building"
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 30%", display: "block" }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  const scrollToEvents = () => {
    const el = document.querySelector("#events");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <HeroSection onScrollDown={scrollToEvents} />
      <div id="events-wrapper"><EventCalendar compact accentColor="var(--gold)" /></div>
      {showNewsDesk && <NewsDeskSection />}

      <OurLegacyTopSection />
      <GetInvolvedSection />
      <SectionDivider label="Support the Park" />
      <DonorPortal homepageLayout hideSteward />
      <SectionDivider label="Our Legacy" />
      <OurLegacyFullSection />
      <SectionDivider label="Our Story" />
      <AboutSection />
      <SponsorsSection />
    </>
  );
}
