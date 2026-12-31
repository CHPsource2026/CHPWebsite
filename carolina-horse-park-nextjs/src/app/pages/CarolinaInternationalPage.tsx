"use client";

import React, { useState, useCallback, useEffect } from "react";
import { toast, Toaster } from "sonner";
import { motion, AnimatePresence } from "motion/react";
import {
  Phone, Mail, Truck, Home, ExternalLink, ChevronLeft, ChevronRight, Shield,
} from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { PageIntroBlock } from "../components/PageIntroBlock";

// Real event photos
const imgClockTower    = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/untitled-3249_Topaz_Gigapixel_2x_scale-1.webp";
const imgClubBar       = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/CarolinaInternational-096421-Copy1.webp";
const imgClubAtmos     = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/20250314-code.CarolinaInternationalatCarolinaHorseParkon2025-03-14.094093-1.webp";
const imgCarolinaClub  = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/CAROLINA-CLUB.webp";
const imgStar          = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/star.webp";

const ACCENT  = "#4a7c59";
const BG      = "#f0ece0";
const BG2     = "#e8e4d6";
const DARK    = "#0d1f10";
const HEADING = "#1a2b1f";
const BODY    = "rgba(26,43,31,0.78)";
const CARD    = "#ffffff";
const BORDER  = `${ACCENT}35`;
const GOLD    = "#c9a84c";
const GOLD_LIGHT = "#dab95c";

const GOLD_DARK = "#b5922e";

const btnPrimary: React.CSSProperties = {
  background: GOLD,
  color: DARK,
  fontFamily: "'Outfit', sans-serif",
  fontSize: "12px",
  fontWeight: 700,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  borderRadius: "6px",
  textDecoration: "none",
  border: "none",
  cursor: "pointer",
};

const btnSecondary: React.CSSProperties = {
  background: "transparent",
  color: GOLD,
  fontFamily: "'Outfit', sans-serif",
  fontSize: "12px",
  fontWeight: 700,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  borderRadius: "6px",
  textDecoration: "none",
  border: `1px solid ${GOLD}`,
  cursor: "pointer",
};

function applyBtnHover(el: HTMLElement, isPrimary: boolean) {
  el.style.background = isPrimary ? GOLD_LIGHT : GOLD;
  el.style.color = DARK;
  el.style.borderColor = isPrimary ? GOLD_LIGHT : GOLD;
}
function applyBtnLeave(el: HTMLElement, isPrimary: boolean) {
  el.style.background = isPrimary ? GOLD : "transparent";
  el.style.color = isPrimary ? DARK : GOLD;
  el.style.borderColor = GOLD;
}
function applyBtnActive(el: HTMLElement) {
  el.style.background = GOLD_DARK;
  el.style.color = DARK;
  el.style.borderColor = GOLD_DARK;
}


function SectionHeading({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <div className="mb-10">
      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: DARK, letterSpacing: "0.2em", textTransform: "uppercase" }}>{eyebrow}</span>
      <h2 className="mt-2 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1 }}>{title}</h2>
      {body && <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85, maxWidth: "640px" }}>{body}</p>}
    </div>
  );
}

const contacts = [
  { role: "Event Organizer",          name: "Max Corcoran",        phone: "(540) 295-4326", email: "maxcorcoran@msn.com" },
  { role: "Event Secretary",          name: "Rick Dunkerton",      phone: "(601) 498-3330", email: "rdunkerton@gmail.com" },
  { role: "Volunteer Coordinator",    name: "Dee Charbonnet",      phone: "(925) 548-6554", email: "volunteers@carolinahorsepark.com" },
  { role: "Media – Eventing Nation",  name: "Sally Spickard",      phone: "(619) 886-2668", email: "sally@eventingnation.com" },
];

const healthRequirements = [
  { title: "Coggins Test",              desc: "Negative result dated within 12 months of arrival." },
  { title: "Vaccination Records",       desc: "Current EHV-1/EHV-4 and Equine Influenza per USEF protocol." },
  { title: "Health Certificate (CVI)",  desc: "Required for out-of-state horses, dated within 30 days of arrival." },
];

const prominentEventTiles = [
  {
    title: "The Marketplace",
    desc: "Browse top equestrian brands, art, and local vendors on the grounds.",
    img: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-09-28-at-1.55.36-PM.webp",
    imgAlt: "The Marketplace at the Carolina International",
    imgPos: "center 40%",
    btnLabel: "Vendor Application Form",
    btnHref: "https://pci.jotform.com/form/262384435407156",
  },
  {
    title: "Official Competition Program Advertising",
    desc: "Available in print and digitally throughout 2027.",
    img: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Gemini_Generated_Image_j4itvij4itvij4it.webp",
    imgAlt: "Official Competition Program at the Carolina International",
    imgPos: "center 30%",
    btnLabel: "Advertising Inquiry Form",
    btnHref: "https://pci.jotform.com/form/262384209243153",
  },
  {
    title: "Sponsorship Opportunities",
    desc: "Partner with the Carolina International to reach thousands of competitors, families, and equestrian fans across a premier three-day event.",
    img: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/CorporateSponsorshipCargillReplacement.webp",
    imgAlt: "Sponsorship opportunities at the Carolina International",
    imgPos: "center 40%",
    btnLabel: "View Sponsorship Options",
    btnHref: "__coming_soon__",
  },
];

const spectatorHighlights = [
  {
    title: "The Better & Better / J. Michael Plumb Award",
    desc: "Celebrating Horsemanship, Partnership & Potential",
    details: [
      "Presented annually at the Carolina International CCI & Horse Trial",
      "Inaugural Award | March 18–21, 2027",
      "Available for 3* and 4* Eventers",
    ],
    img: "/assets/j-michael-plumb-award.jpg",
    imgAlt: "A rider and gray horse clearing a timber cross-country fence",
    imgPos: "center",
    containImage: true,
    btnLabel: "Read the Award Announcement",
    btnHref: "/about/news-media#plumb-award",
  },
  { title: "FEI Awards Ceremony", desc: "Celebrate the Champions of our CCI*1, CCI2*, *CCI3* and CCI4* divisions. FEI Awards Ceremony sponsored by First Citizens Bank.", img: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Awards.webp", imgAlt: "Awards Ceremony at the Carolina International CCI4*", imgPos: "center 30%" },
  { title: "Cross Country & Show Jump Sponsorships", desc: "Support the Carolina International through Cross Country and Show Jump sponsorship opportunities.", img: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/IMG_3988-2.webp", imgAlt: "Cross Country and Show Jump sponsorships at the Carolina International", imgPos: "center 50%", btnLabel: "View Sponsorship Opportunities", btnHref: "https://pci.jotform.com/form/262384385948170" },
  { title: "Explore Our Grounds", desc: "Grounds map and schedule available to download — plan your full weekend.",         img: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/20250314-DanaCookeridingFEQuattroinCCI4-SCarolinaInternationalatCarolinaHorsePark.16.jpg", imgAlt: "Rider competing at the Carolina International CCI4*", imgPos: "center 30%", btnLabel: "Interactive Facilities Map", btnHref: "/visit/interactive-facilities-map" },
  { title: "Up-Close Action",     desc: "Dressage, Show Jumping & Cross Country from spectator-friendly vantage points.",  img: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Upclose-Action.webp",                                                              imgAlt: "Horse and rider jumping at the Carolina International",  imgPos: "center 20%" },
  { title: "Get Media Credentials", desc: "Apply for media credentials to cover the Carolina International. Application coming soon!", img: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-09-28-at-1.55.51-PM.webp", imgAlt: "Media camera operator at the Carolina International", imgPos: "center 50%" },
];

const galleryImages = [
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/08/LL6Q0126.jpg",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/CarolinaInternational-087333.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/aSP5B3911.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Brooke.Kahl_.aSP6B2593.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/08/Sydney.CI6P0104.jpg",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/SP6B3157.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Sara_Schulman.aCIS_6622.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Morgan_Hiller.aLP6B4320.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Emma.CIS_6231.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/CI6B2340-1.jpg",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-09-01-at-2.50.53-AM-scaled.png",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/08/aCIE62732.jpg",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/08/Alex-M.Fiona_.CI6Q3327.jpg",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/07/imgi_89_IMG_8783-scaled-1.jpg",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/655141057_18536602399068973_3429602904694748738_n.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/485367816_1370715404160375_1074729170253846497_n.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/20250314-KatherineColemanridingESIBalticBreezeinCCI4-SCarolinaInternationalatCarolinaHorseParkon2025-03-14.14-26.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/656714677_1528298085967712_3362841953239691716_n.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/482201211_1362448638320385_5759899900217159361_n.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/20250314-code.CarolinaInternationalatCarolinaHorseParkon2025-03-14.094155-1.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/20250314-DanaCookeridingFEQuattroinCCI4-SCarolinaInternationalatCarolinaHorsePark.16.webp",
];

// Object positions tuned per photo (subject framing)
const galleryObjPos = [
  "center 30%", "center 25%", "center 20%", "center 35%",
  "center 20%", "center 30%", "center 40%", "center 25%",
  "center 35%", "center 20%", "center 50%", "center 30%",
  "center 15%", "center 40%", "center 30%", "center 25%",
  "center 20%", "center 35%", "center 30%", "center 25%",
  "center 30%",
];

function GallerySection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const prev = useCallback(() => {
    setDirection(-1);
    setActiveSlide((current) => (current - 1 + galleryImages.length) % galleryImages.length);
  }, []);

  const next = useCallback(() => {
    setDirection(1);
    setActiveSlide((current) => (current + 1) % galleryImages.length);
  }, []);

  const selectSlide = (index: number) => {
    if (index === activeSlide) return;
    setDirection(index > activeSlide ? 1 : -1);
    setActiveSlide(index);
  };

  return (
    <section className="pt-8 pb-(--section-space)" style={{ background: "#0a1a0e" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.24em", textTransform: "uppercase" }}>
            CCI4*-L · CCI4*-S · CCI3*-L
          </span>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.8rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.1, marginTop: "10px" }}>
            Photo Slideshow
          </h2>
          <div style={{ width: "48px", height: "2px", background: ACCENT, borderRadius: "2px", marginTop: "14px" }} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true }}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Carolina International photo slideshow"
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") prev();
            if (event.key === "ArrowRight") next();
          }}
          className="outline-none"
        >
          <div
            className="relative overflow-hidden"
            style={{ height: "clamp(320px, 56vw, 680px)", borderRadius: "14px", background: "#142019", border: `1px solid ${ACCENT}35`, boxShadow: "0 24px 70px rgba(0,0,0,0.32)" }}
          >
            <AnimatePresence initial={false} mode="wait" custom={direction}>
              <motion.img
                key={activeSlide}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 32 : -32, scale: 1.02 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: direction > 0 ? -24 : 24, scale: 0.99 }}
                transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                src={galleryImages[activeSlide]}
                alt={`Carolina International event photo ${activeSlide + 1} of ${galleryImages.length}`}
                className="absolute inset-0 w-full h-full"
                style={{ objectFit: "cover", objectPosition: galleryObjPos[activeSlide] ?? "center center", display: "block" }}
              />
            </AnimatePresence>

            <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(5,12,7,0.7) 0%, transparent 34%)", pointerEvents: "none" }} />

            <button
              type="button"
              onClick={prev}
              aria-label="Previous photo"
              className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center transition-all duration-200"
              style={{ width: "48px", height: "48px", borderRadius: "50%", background: "rgba(5,12,7,0.68)", color: "#fff", border: "1px solid rgba(255,255,255,0.28)", backdropFilter: "blur(8px)", cursor: "pointer" }}
            >
              <ChevronLeft size={22} />
            </button>

            <button
              type="button"
              onClick={next}
              aria-label="Next photo"
              className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center transition-all duration-200"
              style={{ width: "48px", height: "48px", borderRadius: "50%", background: "rgba(5,12,7,0.68)", color: "#fff", border: "1px solid rgba(255,255,255,0.28)", backdropFilter: "blur(8px)", cursor: "pointer" }}
            >
              <ChevronRight size={22} />
            </button>

            <div className="absolute left-5 md:left-7 bottom-5 md:bottom-6" style={{ pointerEvents: "none" }}>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: GOLD, letterSpacing: "0.18em", textTransform: "uppercase", display: "block", marginBottom: "5px" }}>
                Carolina International
              </span>
              <span aria-live="polite" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "rgba(255,255,255,0.78)" }}>
                Photo {activeSlide + 1} of {galleryImages.length}
              </span>
            </div>
          </div>

          <div
            className="mt-4 flex gap-3 overflow-x-auto pb-2"
            role="tablist"
            aria-label="Choose a slideshow photo"
            style={{ scrollbarWidth: "thin", scrollbarColor: `${ACCENT} #142019` }}
          >
            {galleryImages.map((src, index) => (
              <button
                key={src + index}
                type="button"
                role="tab"
                aria-selected={activeSlide === index}
                aria-label={`Show photo ${index + 1}`}
                onClick={() => selectSlide(index)}
                className="relative flex-shrink-0 overflow-hidden transition-all duration-200"
                style={{ width: "104px", height: "70px", padding: 0, borderRadius: "7px", border: activeSlide === index ? `2px solid ${GOLD}` : "2px solid transparent", background: "#142019", opacity: activeSlide === index ? 1 : 0.58, cursor: "pointer" }}
              >
                <img
                  src={src}
                  alt=""
                  aria-hidden="true"
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: galleryObjPos[index] ?? "center center", display: "block" }}
                />
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const clubSaleStart = Date.parse("2026-12-08T00:00:00-05:00");
const clubSaleEnd = Date.parse("2026-12-11T00:00:00-05:00");
const isClubSaleActive = (now: number) => now >= clubSaleStart && now < clubSaleEnd;

export function CarolinaInternationalPage() {
  const [clubSaleActive, setClubSaleActive] = useState(() => isClubSaleActive(Date.now()));

  useEffect(() => {
    let timer: number | undefined;
    const updatePrice = () => {
      window.clearTimeout(timer);
      const now = Date.now();
      setClubSaleActive(isClubSaleActive(now));
      const next = now < clubSaleStart ? clubSaleStart : clubSaleEnd;
      if (now < next) {
        timer = window.setTimeout(updatePrice, Math.min(next - now, 2_147_483_647));
      }
    };
    updatePrice();
    document.addEventListener("visibilitychange", updatePrice);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", updatePrice);
    };
  }, []);
  return (
    <div style={{ background: BG }}>
      <Toaster position="bottom-center" richColors />

      {/* ── Hero ── */}
      <div className="relative w-full overflow-hidden" style={{ paddingTop: "72px", minHeight: "480px" }}>
        {/* Fallback image — visible before/if video loads */}
        <div className="absolute inset-0">
          <ImageWithFallback
            src={imgClockTower}
            alt="Carolina Horse Park clock tower at golden hour"
            className="w-full h-full object-cover"
            style={{ objectPosition: "center 40%" }}
          />
        </div>
        {/* Vimeo background video */}
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <iframe
            src="https://player.vimeo.com/video/1219917662?background=1&autoplay=1&loop=1&muted=1&byline=0&title=0&controls=0"
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: "100vw",
              height: "56.25vw",
              minHeight: "100%",
              minWidth: "177.78vh",
              transform: "translate(-50%, -50%)",
              border: "none",
              pointerEvents: "none",
            }}
            allow="autoplay; fullscreen; picture-in-picture"
            title=""
          />
        </div>
        {/* Gradient overlays */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(8,10,9,0.82) 0%, rgba(8,10,9,0.50) 55%, rgba(8,10,9,0.15) 100%)", pointerEvents: "none" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(8,10,9,0.6) 0%, transparent 50%)", pointerEvents: "none" }} />
        {/* Gold top bar */}
        <div className="absolute top-0 inset-x-0 h-1" style={{ background: ACCENT, pointerEvents: "none" }} />
        {/* Accent glow */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2" style={{ width: "40%", height: "200%", background: `radial-gradient(ellipse at left center, ${ACCENT}30 0%, transparent 70%)`, pointerEvents: "none" }} />

        {/* CCI4 logo — top-right, desktop only */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="absolute block"
          style={{ right: "clamp(16px, 8vw, 120px)", top: "calc(72px + 20px)", pointerEvents: "none" }}
        >
          <img
            src="https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Carolina_Logo_White.webp"
            alt="Carolina International logo"
            style={{ width: "clamp(110px, 14vw, 220px)", objectFit: "contain" }}
          />
        </motion.div>

        {/* Content — aligned to match the max-w-7xl page container used by all sections below */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 py-16 md:py-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} style={{ maxWidth: "640px" }}>
            <div className="inline-flex items-center gap-2 mb-5 px-3 py-1.5" style={{ background: `${ACCENT}22`, border: `1px solid ${ACCENT}55`, borderRadius: "6px" }}>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase" }}>CCI4* & HT</span>
            </div>
            <h1 className="mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.2rem, 5vw, 4rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.05 }}>
              2027 Carolina International<br />
              CCI4<img src={imgStar} alt="*" style={{ display: "inline-block", width: "0.6em", height: "0.6em", verticalAlign: "super", position: "relative", top: "20px", objectFit: "contain", marginLeft: "0.04em" }} /> &amp; HT
            </h1>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "clamp(14px, 1.8vw, 18px)", color: "rgba(240,236,224,0.82)", lineHeight: 1.7, maxWidth: "580px" }}>
              March 18–21, 2027 · Carolina Horse Park, Raeford NC · One of the most prestigious events on the equestrian calendar
            </p>
          </motion.div>
        </div>
      </div>

      <PageIntroBlock
        crumbs={[{ label: "Events", href: "/events" }, { label: "Carolina International" }]}
        tagline="March 18–21, 2027 · FEI CCI4* & HT · Carolina Horse Park"
        accentColor={ACCENT}
      />

      {/* Quick-links — sit directly under the color bar */}
      <div style={{ background: BG }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-5 flex flex-wrap gap-3">
          {[
            { label: "Competitor Information", msg: "Competitor information will be available closer to the event." },
            { label: "Live Scoring",           msg: "Live scoring will be available during the event." },
          ].map((l) => (
            <button key={l.label}
              className="inline-flex items-center gap-2 px-5 py-2.5 transition-all duration-200"
              style={{ ...btnSecondary }}
              onMouseEnter={(e) => applyBtnHover(e.currentTarget, false)}
              onMouseLeave={(e) => applyBtnLeave(e.currentTarget, false)}
              onMouseDown={(e) => applyBtnActive(e.currentTarget)}
              onClick={() => toast("Coming Soon", { description: l.msg })}>
              {l.label} <ExternalLink size={11} />
            </button>
          ))}
          <a
            href="https://cms.carolinahorsepark.com/wp-content/uploads/2026/12/Carolina-International-Sponsorships-2.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 transition-all duration-200"
            style={{ ...btnSecondary, textDecoration: "none" }}
            onMouseEnter={(e) => applyBtnHover(e.currentTarget as HTMLElement, false)}
            onMouseLeave={(e) => applyBtnLeave(e.currentTarget as HTMLElement, false)}
            onMouseDown={(e) => applyBtnActive(e.currentTarget as HTMLElement)}>
            Sponsorship Opportunities <ExternalLink size={11} />
          </a>
        </div>
      </div>

      {/* ── Intro ── */}
      <section className="pt-(--section-space) pb-8" style={{ background: BG }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: DARK, letterSpacing: "0.2em", textTransform: "uppercase" }}>The Premier Event</span>
            <h2 className="mt-3 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1 }}>
              Where World Class Eventing Meets the Sandhills.
            </h2>
            <p className="mb-5" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85 }}>
              The 2027 Carolina International CCI4* & HT is one of the most prestigious and highly anticipated events on the equestrian calendar, drawing elite riders from around the world to compete across three disciplines — Dressage, Show Jumping, and Cross Country.
            </p>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85 }}>
              Held annually each March at the Carolina Horse Park in Raeford, North Carolina, the 2027 competition takes place March 18–21 and offers world-class eventing from the CCI1* through CCI4* level alongside national competition for training through advanced levels.
            </p>
          </div>
          <div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="overflow-hidden" style={{ borderRadius: "8px", height: "210px" }}>
                <ImageWithFallback
                  src="https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/20250314-LeslieLambridingBanjoinCCI4-SCarolinaInternationalatCarolinaHorsePark.2.webp"
                  alt="Leslie Lamb riding Banjo in the CCI4* at Carolina International"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="overflow-hidden" style={{ borderRadius: "8px", height: "210px" }}>
                <ImageWithFallback
                  src="/assets/carolina-international-water-jump.webp"
                  alt="A rider in a red helmet and a horse clearing a cross-country water jump"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: "60% center" }}
                />
              </div>
            </div>
            <div className="h-[200px] overflow-hidden" style={{ borderRadius: "8px" }}>
              <ImageWithFallback
                src="https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/CarolinaInternational-087333.webp"
                alt="Two riders walking the course at the Carolina International"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>


      {/* ── Video ── */}

      {/* ══════════════════════════════════════════
          01 — SPECTATOR INFORMATION (moved above competitor)
      ══════════════════════════════════════════ */}
      <section className="py-8" style={{ background: BG2 }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <SectionHeading
            eyebrow="For Spectators"
            title="Event Information"
            body="Come experience world-class Eventing live. Whether it's your first horse trial or your hundredth, there's something for everyone."
          />

          {/* Prominent event tiles */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
            {prominentEventTiles.map((h, i) => (
              <motion.div key={h.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.07 }} viewport={{ once: true }}
                className="overflow-hidden flex flex-col" style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "10px" }}>
                <div style={{ height: "230px", overflow: "hidden", flexShrink: 0 }}>
                  <ImageWithFallback
                    src={h.img}
                    alt={h.imgAlt}
                    className="w-full h-full object-cover"
                    style={{ objectPosition: h.imgPos }}
                  />
                </div>
                <div className="p-5 flex flex-col justify-between flex-1">
                  <div>
                    <div className="mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 700, color: HEADING }}>{h.title}</div>
                    <p className="mb-4" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, lineHeight: 1.7 }}>{h.desc}</p>
                  </div>
                  {h.btnHref === "__coming_soon__" ? (
                    <div className="flex flex-col gap-2">
                      <a
                        href="https://cms.carolinahorsepark.com/wp-content/uploads/2026/12/CHP-Brand-Partnerships-2.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 self-start transition-all duration-200"
                        style={{ ...btnPrimary, padding: "10px 20px", fontSize: "13px", textDecoration: "none" }}
                        onMouseEnter={(e) => applyBtnHover(e.currentTarget as HTMLElement, true)}
                        onMouseLeave={(e) => applyBtnLeave(e.currentTarget as HTMLElement, true)}
                        onMouseDown={(e) => applyBtnActive(e.currentTarget as HTMLElement)}>
                        CHP Brand Sponsorships <ExternalLink size={11} />
                      </a>
                      <a
                        href="https://cms.carolinahorsepark.com/wp-content/uploads/2026/12/Carolina-International-Sponsorships-2.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 self-start transition-all duration-200"
                        style={{ ...btnPrimary, padding: "10px 20px", fontSize: "13px", textDecoration: "none" }}
                        onMouseEnter={(e) => applyBtnHover(e.currentTarget as HTMLElement, true)}
                        onMouseLeave={(e) => applyBtnLeave(e.currentTarget as HTMLElement, true)}
                        onMouseDown={(e) => applyBtnActive(e.currentTarget as HTMLElement)}>
                        2027 CI Sponsorship Opportunities <ExternalLink size={11} />
                      </a>
                    </div>
                  ) : (
                    <a
                      href={h.btnHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 self-start transition-all duration-200"
                      style={{ ...btnPrimary, padding: "10px 20px", fontSize: "13px", textDecoration: "none" }}
                      onMouseEnter={(e) => applyBtnHover(e.currentTarget as HTMLElement, true)}
                      onMouseLeave={(e) => applyBtnLeave(e.currentTarget as HTMLElement, true)}
                      onMouseDown={(e) => applyBtnActive(e.currentTarget as HTMLElement)}>
                      {h.btnLabel} <ExternalLink size={11} />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Activity highlights grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
            {spectatorHighlights.map((h, i) => (
              <motion.div key={h.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.07 }} viewport={{ once: true }}
                className="overflow-hidden flex flex-col" style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "10px" }}>
                <div style={{ height: "210px", overflow: "hidden", flexShrink: 0, background: h.containImage ? "#0d1f10" : undefined }}>
                  <ImageWithFallback
                    src={h.img}
                    alt={h.imgAlt}
                    className={`w-full h-full ${h.containImage ? "object-contain" : "object-cover"}`}
                    style={{ objectPosition: h.imgPos }}
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 700, color: HEADING }}>{h.title}</div>
                  <p className={h.details ? "mb-2 font-semibold" : h.btnHref ? "mb-4" : ""} style={{ fontFamily: "'Outfit', sans-serif", fontSize: h.details ? "14px" : "13px", color: h.details ? HEADING : BODY, lineHeight: 1.7 }}>{h.desc}</p>
                  {h.details && (
                    <div className={`space-y-1 text-sm leading-relaxed${h.btnHref ? " mb-4" : ""}`} style={{ fontFamily: "'Outfit', sans-serif", color: HEADING }}>
                      {h.details.map(detail => <p key={detail}>{detail}</p>)}
                    </div>
                  )}
                  {h.btnHref && (
                    <a
                      href={h.btnHref}
                      target={h.btnHref.startsWith("/") ? undefined : "_blank"}
                      rel={h.btnHref.startsWith("/") ? undefined : "noopener noreferrer"}
                      className="inline-flex min-h-11 max-w-full items-center gap-2 self-start mt-auto focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1a2b1f] motion-safe:transition-colors"
                      style={{ ...btnPrimary, padding: "10px 20px", fontSize: "14px" }}
                      onMouseEnter={(e) => applyBtnHover(e.currentTarget as HTMLElement, true)}
                      onMouseLeave={(e) => applyBtnLeave(e.currentTarget as HTMLElement, true)}
                      onMouseDown={(e) => applyBtnActive(e.currentTarget as HTMLElement)}>
                      {h.btnLabel} {h.btnHref.startsWith("/") ? <ChevronRight size={14} className="shrink-0" aria-hidden="true" /> : <ExternalLink size={11} className="shrink-0" aria-hidden="true" />}
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Carolina Club VIP */}
          <div className="relative overflow-hidden" style={{ borderRadius: "14px" }}>
            {/* Background photo */}
            <div className="absolute inset-0">
              <ImageWithFallback
                src={imgClubBar}
                alt="The CDP Stables Carolina Club bar and hospitality tent"
                className="w-full h-full object-cover"
                style={{ objectPosition: "center 30%" }}
              />
            </div>
            {/* Dark overlay */}
            <div className="absolute inset-0" style={{ background: "rgba(8,10,9,0.94)" }} />

            {/* Carolina Club logo — upper right */}
            <div className="absolute hidden md:block" style={{ top: "20px", right: "30px", pointerEvents: "none", zIndex: 10 }}>
              <img
                src={imgCarolinaClub}
                alt="The Carolina Club"
                style={{ width: "180px", objectFit: "contain", display: "block", filter: "brightness(0) invert(1)" }}
              />
            </div>

            <div className="relative grid md:grid-cols-2 gap-0">
              {/* Left — VIP info */}
              <div className="p-10 md:p-12" style={{ borderRight: `1px solid ${ACCENT}20` }}>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.25em", textTransform: "uppercase" }}>Exclusive Experience</span>
                <h3 className="mt-3 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.1 }}>
                  The Carolina Club
                </h3>
                <p className="mb-7" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: "rgba(240,236,224,0.82)", lineHeight: 1.85 }}>
                  Enjoy southern hospitality, prime ringside viewing, and VIP perks throughout the weekend. The Carolina Club offers the finest way to experience the Carolina International.
                </p>
                <div className="flex flex-col gap-4">
                  {[
                    { day: "Thursday Daily 8am to 4pm", desc: "Large party tent at FEI Dressage.\nReserved tables available." },
                    { day: "Friday Daily 8am to 4pm", desc: "Large party tent at FEI Show Jumping.\nReserved tables available." },
                    { day: "Saturday – Daily 8am to 4pm", desc: "Large party tent at FEI Show Jumping.\nReserved tables available." },
                    { day: "Saturday 4–6pm",      desc: "FEI Awards & Competitor Party – Celebrate the week's champions!" },
                    { day: "Artist in Residence", desc: "Larissa Lycholai creates a custom painting throughout the event; artwork on display and available for purchase." },
                  ].map((item) => (
                    <div key={item.day} className="flex gap-4">
                      <div className="flex-shrink-0 w-1 rounded-full" style={{ background: ACCENT, minHeight: "16px" }} />
                      <div>
                        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "3px" }}>{item.day}</div>
                        <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "rgba(240,236,224,0.82)", lineHeight: 1.65, margin: 0, whiteSpace: "pre-line" }}>{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right — pricing + atmosphere photo */}
              <div className="p-10 md:p-12 flex flex-col justify-between">
                <div>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.25em", textTransform: "uppercase" }}>Membership Options</span>
                  <h4 className="mt-3 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 700, color: "#f0ece0" }}>Carolina Club Tickets</h4>

                  {/* Atmosphere photo */}
                  <div className="mb-6 overflow-hidden" style={{ borderRadius: "8px", height: "140px" }}>
                    <ImageWithFallback
                      src={imgClubAtmos}
                      alt="Carolina Club volunteers and guests enjoying the VIP tent"
                      className="w-full h-full object-cover"
                      style={{ objectPosition: "center 20%" }}
                    />
                  </div>

                  <div className="flex flex-col gap-4 mb-8">
                    {[
                      { tier: "Carolina Club Member Pass", price: clubSaleActive ? "$325" : "$350", desc: "Full weekend VIP access — all meals, open bar, ringside viewing." },
                      { tier: "Carolina Club Member with Reserved Table for 8", price: "$2500", desc: "A reserved table for your group — the ultimate Carolina International experience." },
                    ].map((t) => (
                      <div key={t.tier} className="p-5" style={{ background: "rgba(240,236,224,0.05)", border: `1px solid ${ACCENT}30`, borderRadius: "10px" }}>
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", fontWeight: 600, color: "#f0ece0" }}>{t.tier}</div>
                          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700, color: ACCENT, lineHeight: 1, flexShrink: 0 }}>{t.price}</div>
                        </div>
                        <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: "rgba(240,236,224,0.82)", lineHeight: 1.6, margin: 0 }}>{t.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-4">
                  <button
                    className="inline-flex items-center gap-2 px-6 py-3 transition-all duration-200"
                    style={{ ...btnPrimary }}
                    onMouseEnter={(e) => applyBtnHover(e.currentTarget, true)}
                    onMouseLeave={(e) => applyBtnLeave(e.currentTarget, true)}
                    onMouseDown={(e) => applyBtnActive(e.currentTarget)}
                    onClick={() => window.open("https://pci.jotform.com/form/262384991325162", "_blank")}>
                    Purchase Carolina Club Tickets <ExternalLink size={11} />
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════
          02 — COMPETITOR INFORMATION (moved below spectator)
      ══════════════════════════════════════════ */}
      <section className="py-8" style={{ background: BG }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <SectionHeading
            eyebrow="For Competitors"
            title="Competitor Information"
            body="Everything you need to prepare your horse and yourself for competition at the 2027 Carolina International CCI4* & HT."
          />

          {/* Horse Health Requirements */}
          <div className="mb-12">
            <h3 className="mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700, color: HEADING }}>Horse Health Requirements</h3>
            <div className="grid md:grid-cols-3 gap-4 mb-8">
              {healthRequirements.map((req, i) => (
                <motion.div key={req.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.08 }} viewport={{ once: true }}
                  className="p-6" style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "10px", borderTop: `3px solid ${ACCENT}` }}>
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center" style={{ background: `${ACCENT}15`, borderRadius: "8px" }}>
                      <Shield size={16} color={ACCENT} aria-hidden="true" />
                    </div>
                    <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 700, color: HEADING }}>{req.title}</h4>
                  </div>
                  <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, lineHeight: 1.7 }}>{req.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* Horse and rider photos */}
            <div className="grid grid-cols-2 items-start gap-3 md:grid-cols-[4fr_9fr_4fr_9fr] md:gap-4">
              {[
                { src: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/CI6B2340.webp", alt: "Rider in a navy coat on a chestnut horse at the Carolina International", portrait: true },
                { src: "/assets/carolina-international-show-jump.webp", alt: "Rider in a red coat clearing a show jump on a dark horse", portrait: false },
                { src: "/assets/carolina-international-water-run.webp", alt: "Horse and rider splashing through water on the cross-country course", portrait: true },
                { src: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Sara_Schulman.aCIS_6622.webp", alt: "Horse and rider clearing a wooden fence on the Carolina International cross-country course", portrait: false },
              ].map(({ src, alt, portrait }) => (
                <div key={src} className={`w-full overflow-hidden rounded-lg ${portrait ? "aspect-[2/3]" : "order-last aspect-[3/2] md:order-none"}`}>
                  <ImageWithFallback src={src} alt={alt} className="h-full w-full object-contain" />
                </div>
              ))}
            </div>
          </div>

          {/* Stabling + RV */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="p-7" style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "10px" }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 flex items-center justify-center" style={{ background: `${ACCENT}15`, borderRadius: "8px" }}>
                  <Home size={16} color={ACCENT} />
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "19px", fontWeight: 700, color: HEADING, margin: 0 }}>Stabling</h3>
              </div>
              <p className="mb-4" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: BODY, lineHeight: 1.8 }}>
                Carolina Horse Park offers <strong style={{ color: HEADING }}>192 permanent stalls</strong> with ventilation and sturdy construction. Wash racks, water access, and spacious grounds are available close to competition arenas and cross-country courses.
                {" "}We are proud to offer FEI Stabling options in addition to our permanent stabling.
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, lineHeight: 1.7 }}>
                Stabling Manager: <strong style={{ color: HEADING }}>Rachel Livermore</strong>
              </p>
            </div>
            <div className="p-7" style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "10px" }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 flex items-center justify-center" style={{ background: `${ACCENT}15`, borderRadius: "8px" }}>
                  <Truck size={16} color={ACCENT} />
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "19px", fontWeight: 700, color: HEADING, margin: 0 }}>RV & Camper Sites</h3>
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                {[
                  "On-site at Carolina Horse Park",
                  "$65 per night — water & electric hookups",
                  "30-amp outlets; converter required for 50-amp",
                  "Some sites share water — bring a water splitter",
                  "Reservations made through the show secretary",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <ChevronRight size={14} color={ACCENT} style={{ flexShrink: 0, marginTop: "3px" }} />
                    <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: BODY, lineHeight: 1.6 }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Key Contacts */}
          <div>
            <h3 className="mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700, color: HEADING }}>Key Contacts</h3>
            <div className="overflow-hidden" style={{ border: `1px solid ${BORDER}`, borderRadius: "10px" }}>
              {contacts.map((c, i) => (
                <div key={c.name} className="grid md:grid-cols-3 gap-4 items-center px-6 py-4"
                  style={{ background: i % 2 === 0 ? CARD : `${ACCENT}06`, borderBottom: i < contacts.length - 1 ? `1px solid ${BORDER}` : "none" }}>
                  <div>
                    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "3px" }}>{c.role}</div>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 600, color: HEADING }}>{c.name}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone size={13} color={ACCENT} />
                    {c.phone === "—" ? (
                      <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY }}>—</span>
                    ) : (
                      <a href={`tel:+${c.phone.replace(/\D/g, "")}`} style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, textDecoration: "none" }}
                        onMouseEnter={(e) => { e.currentTarget.style.color = GOLD; }}
                        onMouseLeave={(e) => { e.currentTarget.style.color = BODY; }}>{c.phone}</a>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail size={13} color={ACCENT} />
                    <a href={`mailto:${c.email}`} style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: GOLD, textDecoration: "none" }}
                      onMouseEnter={(e) => { e.currentTarget.style.textDecoration = "underline"; e.currentTarget.style.color = GOLD_LIGHT; }}
                      onMouseLeave={(e) => { e.currentTarget.style.textDecoration = "none"; e.currentTarget.style.color = GOLD; }}>
                      {c.email}
                    </a>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                className="inline-flex items-center gap-2 px-5 py-2.5 transition-all duration-200"
                style={{ ...btnPrimary }}
                onMouseEnter={(e) => applyBtnHover(e.currentTarget, true)}
                onMouseLeave={(e) => applyBtnLeave(e.currentTarget, true)}
                onMouseDown={(e) => applyBtnActive(e.currentTarget)}
                onClick={() => toast("Coming Soon", { description: "Competitor information will be available closer to the event." })}>
                Full Competitor Information <ExternalLink size={11} />
              </button>
              <button
                className="inline-flex items-center gap-2 px-5 py-2.5 transition-all duration-200"
                style={{ ...btnSecondary }}
                onMouseEnter={(e) => applyBtnHover(e.currentTarget, false)}
                onMouseLeave={(e) => applyBtnLeave(e.currentTarget, false)}
                onMouseDown={(e) => applyBtnActive(e.currentTarget)}
                onClick={() => toast("Coming Soon", { description: "Live scoring will be available during the event." })}>
                Live Scoring <ExternalLink size={11} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          03 — SPONSORSHIP INFORMATION
      ══════════════════════════════════════════ */}
      <section className="pt-8 pb-6" style={{ background: DARK, position: "relative", overflow: "hidden" }}>
        <div className="absolute inset-0" style={{ backgroundImage: `radial-gradient(circle at 30% 60%, ${ACCENT}08 0%, transparent 55%)`, pointerEvents: "none" }} />
        <div className="relative max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase" }}>Partner With Us</span>
              <h2 className="mt-3 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.1 }}>
                Sponsorship Information
              </h2>
              <p className="mb-6" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: "rgba(240,236,224,0.82)", lineHeight: 1.85 }}>
                The 2027 Carolina International CCI4* & HT offers an unparalleled opportunity to connect your brand with an engaged, passionate equestrian community — thousands of spectators, competitors, and media from across the country and around the world.
              </p>

              {/* Setters' Run Farm sign photo */}
              <div className="overflow-hidden" style={{ borderRadius: "10px", height: "260px" }}>
                <ImageWithFallback
                  src="https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/CarolinaInternational-096421-Copy1.webp"
                  alt="Two attendees pose in front of the Setters' Run Farm Carolina International sign"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: "center 40%" }}
                />
              </div>

            </div>

            {/* Contact cards */}
            <div className="flex flex-col gap-4">
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "4px" }}>
                Sponsorship Contacts
              </div>
              {[
                { name: "Shannon Habenicht", phone: "704-779-6502", email: "ShannonH@carolinahorsepark.com", role: "Vendors & Sponsorships" },
              ].map((c) => (
                <div key={c.name} className="p-6" style={{ background: "rgba(240,236,224,0.04)", border: `1px solid ${ACCENT}25`, borderRadius: "10px" }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "6px" }}>{c.role}</div>
                  <div className="mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 700, color: "#f0ece0" }}>{c.name}</div>
                  <div className="flex flex-col gap-3">
                    <a href={`tel:${c.phone}`} className="flex items-center gap-3 transition-opacity duration-150"
                      style={{ textDecoration: "none" }}
                      onMouseEnter={(e) => { e.currentTarget.style.opacity = "0.75"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; }}>
                      <div className="w-8 h-8 flex items-center justify-center flex-shrink-0" style={{ background: `${ACCENT}15`, borderRadius: "6px" }}>
                        <Phone size={13} color={ACCENT} />
                      </div>
                      <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "rgba(240,236,224,0.82)" }}>{c.phone}</span>
                    </a>
                    <a href={`mailto:${c.email}`} className="flex items-center gap-3 transition-opacity duration-150"
                      style={{ textDecoration: "none" }}
                      onMouseEnter={(e) => { e.currentTarget.style.opacity = "0.75"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; }}>
                      <div className="w-8 h-8 flex items-center justify-center flex-shrink-0" style={{ background: `${ACCENT}15`, borderRadius: "6px" }}>
                        <Mail size={13} color={ACCENT} />
                      </div>
                      <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: ACCENT }}>{c.email}</span>
                    </a>
                  </div>
                </div>
              ))}

              <div className="mt-2 p-6" style={{ background: `${ACCENT}0a`, border: `1px solid ${ACCENT}20`, borderRadius: "10px" }}>
                <div className="mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 700, color: "#f0ece0" }}>Connect With Our Community</div>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
                  {[
                    "Thousands of passionate equestrian spectators",
                    "Elite international & national competitors",
                    "Media coverage via Eventing Nation & Livestream Action",
                    "Custom sponsorship packages",
                    "The Marketplace retail opportunities available",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <ChevronRight size={13} color={ACCENT} style={{ flexShrink: 0, marginTop: "4px" }} />
                      <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "rgba(240,236,224,0.82)", lineHeight: 1.5 }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "CHP Brand Sponsorships", href: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/12/CHP-Brand-Partnerships-2.pdf" },
                  { label: "2027 CI Sponsorship Opportunities", href: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/12/Carolina-International-Sponsorships-2.pdf" },
                ].map(({ label, href }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 max-w-full items-center gap-2 px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-safe:transition-colors"
                    style={{ ...btnPrimary, fontSize: "14px", letterSpacing: "0.03em" }}
                    onMouseEnter={(e) => applyBtnHover(e.currentTarget, true)}
                    onMouseLeave={(e) => applyBtnLeave(e.currentTarget, true)}
                    onMouseDown={(e) => applyBtnActive(e.currentTarget)}>
                    {label} <ExternalLink size={11} className="shrink-0" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          REACH & MEDIA METRICS
      ══════════════════════════════════════════ */}
      <section className="pt-6 pb-8" style={{ background: DARK, position: "relative", overflow: "hidden" }}>
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: `radial-gradient(ellipse at 70% 50%, ${ACCENT}10 0%, transparent 60%)` }} />
        <div className="relative max-w-7xl mx-auto px-6 md:px-16">
          <div className="text-center mb-10">
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.22em", textTransform: "uppercase" }}>Our Reach</span>
            <h2 className="mt-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 2.8vw, 2.2rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.1 }}>
              The Audience You'll Connect With
            </h2>
          </div>
          {/* Demographics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
            {[
              { value: "$215k+", label: "Avg. Competitor Household Income", sub: "vs. national avg ~$60k–$83k" },
              { value: "3–5 Days", label: "Average On-Site Dwell Time", sub: "competitors, grooms & support teams" },
              { value: "$460k+", label: "Median Home Value, Primary Visitor Base", sub: "Pinehurst / Southern Pines corridor" },
              { value: "40+", label: "Weeks of Activity Per Year", sub: "192 permanent stalls, $3.5M annual revenue" },
            ].map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.08 }} viewport={{ once: true }}
                className="text-center p-6" style={{ background: "rgba(255,255,255,0.06)", border: `1px solid ${GOLD}40`, borderTop: `3px solid ${GOLD}`, borderRadius: "10px" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.4rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1 }}>{stat.value}</div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, color: GOLD, lineHeight: 1.45, marginTop: "10px" }}>{stat.label}</div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: "rgba(240,236,224,0.82)", marginTop: "7px", lineHeight: 1.55 }}>{stat.sub}</div>
              </motion.div>
            ))}
          </div>

          {/* Media reach */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "45,000", label: "Annual Visits", desc: "~2.7 visitors per competitor, across 42 competition weeks" },
              { value: "21,000", label: "Social Media Followers", desc: "Our influencers have a reach to millions!" },
              { value: "6,600", label: "Email Newsletter Subscribers", desc: "Direct inbox access to our most engaged community members" },
              { value: "72,000", label: "Website Visits", desc: "Interactive brand engagement" },
            ].map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.08 }} viewport={{ once: true }}
                className="text-center p-6" style={{ background: "rgba(255,255,255,0.06)", border: `1px solid ${ACCENT}50`, borderTop: `3px solid ${ACCENT}`, borderRadius: "10px" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.4rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1 }}>{stat.value}</div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, color: ACCENT, lineHeight: 1.45, marginTop: "10px" }}>{stat.label}</div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: "rgba(240,236,224,0.82)", marginTop: "7px", lineHeight: 1.55 }}>{stat.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CarolinaInternationalSponsors />

      {/* ── Photo Gallery ──────────────────────────────────────────────────── */}
      <GallerySection />


    </div>
  );
}

const carolinaInternationalSponsors: ReadonlyArray<{ name: string; logo: string }> = [];

function CarolinaInternationalSponsors() {
  return (
    <section aria-labelledby="carolina-international-sponsors" className="py-8 md:py-10" style={{ background: BG }}>
      <div className="mx-auto max-w-7xl px-6 text-center md:px-16">
        <div aria-hidden="true" className="mx-auto mb-4 h-0.5 w-10" style={{ background: GOLD }} />
        <h2 id="carolina-international-sponsors" className="text-2xl font-bold md:text-4xl" style={{ fontFamily: "'Playfair Display', serif", color: HEADING }}>
          2027 Carolina International Sponsors
        </h2>
        {carolinaInternationalSponsors.length > 0 ? (
          <ul className="mt-6 grid list-none grid-cols-1 gap-3 p-0 min-[360px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {carolinaInternationalSponsors.map(({ name, logo }) => (
              <li key={name} className="min-w-0 rounded-lg border bg-white px-4 py-4" style={{ borderColor: BORDER }}>
                <ImageWithFallback src={logo} alt="" loading="lazy" className="h-20 w-full object-contain" />
                <span className="mt-2 block text-sm font-semibold" style={{ fontFamily: "'Outfit', sans-serif", color: HEADING }}>{name}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-base" style={{ fontFamily: "'Outfit', sans-serif", color: HEADING }}>
            Sponsor logos will be posted here.
          </p>
        )}
      </div>
    </section>
  );
}
