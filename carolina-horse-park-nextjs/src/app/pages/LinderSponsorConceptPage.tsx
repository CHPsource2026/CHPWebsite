import React, { useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast, Toaster } from "sonner";
import {
  Phone, Mail, Truck, Home, ExternalLink, ChevronRight, Shield,
  ArrowRight, MapPin, Star, X,
} from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { PageIntroBlock } from "../components/PageIntroBlock";

// ─── CI brand tokens ───────────────────────────────────────────────────────────
const ACCENT      = "#4a7c59";
const BG          = "#f0ece0";
const BG2         = "#e8e4d6";
const DARK        = "#0d1f10";
const HEADING     = "#1a2b1f";
const BODY        = "rgba(26,43,31,0.65)";
const CARD        = "#ffffff";
const BORDER      = `${ACCENT}35`;
const GOLD        = "#c9a84c";
const GOLD_LIGHT  = "#dab95c";
const GOLD_DARK   = "#b5922e";

// ─── Linder / Kubota brand tokens ─────────────────────────────────────────────
const K_ORANGE    = "#E05808";
const K_ORANGE2   = "#F26C1E";
const K_DARK      = "#181818";
const K_GRAY      = "#2C2C2C";

// ─── Image assets ─────────────────────────────────────────────────────────────
const LINDER_LOGO   = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRy8FLAtFsJsIcc3Da9-0hNhliLdjhQ8Pp2DiGdSgyIgiOBiGAoknxk2Qw&s=10";
const TRACTOR_IMG   = "https://www.lindertt.com/_next/image?url=%2Fassets%2Fmanufacturers%2F3dd89eae-80c6-4d0d-af83-87f0557ef443%2Fequipment%2F9b37b58c-06d8-41a2-a44e-a2151adf5354%2FsBCbrt2z8yHTHboXhC8D.jpg&w=2048&q=80";
const LINDER_SCR1   = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-06-29-at-12.08.06-PM.png";
const LINDER_SCR2   = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-06-29-at-12.09.32-PM.png";

// CI images
const CI_HERO        = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/08/Sydney.CI6P0104.jpg";
const CI_INTRO_L     = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/20250314-LeslieLambridingBanjoinCCI4-SCarolinaInternationalatCarolinaHorsePark.2.webp";
const CI_INTRO_R     = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/20250314-code.CarolinaInternationalatCarolinaHorseParkon2025-03-14.094155.webp";
const CI_INTRO_B     = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/CarolinaInternational-087333.webp";
const CI_COURSE1     = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/CarolinaInternational-087333-2.webp";
const CI_COURSE2     = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/20250314-code.CarolinaInternationalatCarolinaHorseParkon2025-03-14.094155-1.webp";
const CI_SIGN        = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/CarolinaInternational-096421-Copy1.webp";
const CI_CLUB_BAR    = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/20250314-code.CarolinaInternationalatCarolinaHorseParkon2025-03-14.094093-1.jpg";
const CI_LOGO_WHITE  = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Carolina_Logo_White.png";
const CI_CAROLINA_CLUB = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/CAROLINA-CLUB.png";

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
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/20250314-KatherineColemanridingESIBalticBreezeinCCI4-SCarolinaInternationalatCarolinaHorsePark.2025-03-14.14-26.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/656714677_1528298085967712_3362841953239691716_n.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/482201211_1362448638320385_5759899900217159361_n.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/20250314-code.CarolinaInternationalatCarolinaHorseParkon2025-03-14.094155-1.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/20250314-DanaCookeridingFEQuattroinCCI4-SCarolinaInternationalatCarolinaHorsePark.16.webp",
];
const galleryHeights = [190, 155, 200, 165, 165, 215, 130, 185, 140, 200, 120, 170, 220, 135, 175, 155, 195, 125];
const galleryObjPos = [
  "center 30%", "center 25%", "center 20%", "center 35%",
  "center 20%", "center 30%", "center 40%", "center 25%",
  "center 35%", "center 20%", "center 50%", "center 30%",
  "center 15%", "center 40%", "center 30%", "center 25%",
  "center 20%", "center 35%",
];

const spectatorHighlights = [
  { title: "Kid's Zone",          desc: "Family-friendly activities and entertainment for young equestrian fans.", img: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/20250315-KidsZone.SettersRunCarolinaInternationalatCarolinaHorsePark.webp", imgPos: "center 30%" },
  { title: "Vendor Village",      desc: "Browse top equestrian brands, art, and local vendors on the grounds.",   img: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-09-01-at-2.51.jpg",    imgPos: "center 40%" },
  { title: "Awards Ceremony",     desc: "Celebrate the champions of the CCI4* and HT divisions.",                  img: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-09-01-at-2.50.jpg",    imgPos: "center 30%" },
  { title: "Live Streaming",      desc: "Watch via Horse & Country TV — live commentary and full coverage.",        img: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Equireel_operator.webp",                imgPos: "center 50%" },
  { title: "Explore Our Grounds", desc: "Grounds map and schedule available to download — plan your full weekend.", img: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/20250314-DanaCookeridingFEQuattroinCCI4-SCarolinaInternationalatCarolinaHorsePark.16.jpg", imgPos: "center 30%" },
  { title: "Up-Close Action",     desc: "Dressage, Show Jumping & Cross Country from spectator-friendly vantage points.", img: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/485367816_1370715404160375_1074729170253846497_n.webp", imgPos: "center 20%" },
];

const contacts = [
  { role: "Event Organizer",         name: "Max Corcoran",   phone: "(540) 295-4326", email: "maxcorcoran@msn.com" },
  { role: "Event Secretary",         name: "Rick Dunkerton", phone: "(601) 498-3330", email: "rdunkerton@gmail.com" },
  { role: "Volunteer Coordinator",   name: "Dee Charbonnet", phone: "(925) 548-6554", email: "volunteers@carolinahorsepark.com" },
  { role: "Media – Eventing Nation", name: "Sally Spickard", phone: "(619) 886-2668", email: "sally@eventingnation.com" },
];

const healthRequirements = [
  { title: "Coggins Test",             desc: "Negative result dated within 12 months of arrival." },
  { title: "Vaccination Records",      desc: "Current EHV-1/EHV-4 and Equine Influenza per USEF protocol." },
  { title: "Health Certificate (CVI)", desc: "Required for out-of-state horses, dated within 30 days of arrival." },
];

// ─── Shared button helpers ─────────────────────────────────────────────────────
const btnPrimary: React.CSSProperties = {
  background: GOLD, color: DARK,
  fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700,
  letterSpacing: "0.12em", textTransform: "uppercase", borderRadius: "6px",
  textDecoration: "none", border: "none", cursor: "pointer",
};
const btnSecondary: React.CSSProperties = {
  background: "transparent", color: GOLD,
  fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700,
  letterSpacing: "0.12em", textTransform: "uppercase", borderRadius: "6px",
  textDecoration: "none", border: `1px solid ${GOLD}`, cursor: "pointer",
};
function applyBtnHover(el: HTMLElement, isPrimary: boolean) {
  el.style.background = isPrimary ? GOLD_LIGHT : GOLD;
  el.style.color = DARK; el.style.borderColor = isPrimary ? GOLD_LIGHT : GOLD;
}
function applyBtnLeave(el: HTMLElement, isPrimary: boolean) {
  el.style.background = isPrimary ? GOLD : "transparent";
  el.style.color = isPrimary ? DARK : GOLD; el.style.borderColor = GOLD;
}
function applyBtnActive(el: HTMLElement) {
  el.style.background = GOLD_DARK; el.style.color = DARK; el.style.borderColor = GOLD_DARK;
}

// ─── Linder logo lockup — white pill so logo renders on any background ─────────
function LinderLogoLockup({ height = 24, showLabel = false }: { height?: number; showLabel?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <div style={{ background: "#fff", borderRadius: "5px", padding: "4px 8px", display: "inline-flex", alignItems: "center", flexShrink: 0 }}>
        <img src={LINDER_LOGO} alt="Linder Turf & Tractor" style={{ height, objectFit: "contain" }} />
      </div>
      {showLabel && (
        <div>
          <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "9px", fontWeight: 700, color: K_ORANGE, letterSpacing: "0.18em", textTransform: "uppercase", lineHeight: 1 }}>Official Equipment Partner</div>
          <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "13px", fontWeight: 800, color: "#fff", letterSpacing: "0.02em", lineHeight: 1.2 }}>Linder Turf & Tractor</div>
        </div>
      )}
    </div>
  );
}

// ─── Sponsor takeover header (no orange border) ────────────────────────────────
function SponsorHeader() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;
  return (
    <div
      className="relative w-full flex items-center justify-between px-5 md:px-10 py-2.5 gap-4"
      style={{ background: K_DARK }}
    >
      <div className="flex items-center gap-4 min-w-0">
        <div className="flex-shrink-0 px-2 py-0.5 flex items-center" style={{ background: K_ORANGE, borderRadius: "4px" }}>
          <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "10px", fontWeight: 900, color: "#fff", letterSpacing: "0.14em", textTransform: "uppercase" }}>Presenting Sponsor</span>
        </div>
        <LinderLogoLockup height={22} />
        <span className="hidden md:inline" style={{ fontFamily: "'Barlow', sans-serif", fontSize: "12px", color: "rgba(255,255,255,0.4)", letterSpacing: "0.04em" }}>
          Official Equipment Partner · 2027 Carolina International
        </span>
      </div>
      <div className="flex items-center gap-3 flex-shrink-0">
        <a
          href="#linder-ad"
          className="hidden sm:flex items-center gap-1.5 px-4 py-1.5 transition-all duration-200"
          style={{ background: K_ORANGE, borderRadius: "4px", fontFamily: "'Barlow Condensed', sans-serif", fontSize: "11px", fontWeight: 700, color: "#fff", letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none" }}
          onMouseEnter={e => (e.currentTarget.style.background = K_ORANGE2)}
          onMouseLeave={e => (e.currentTarget.style.background = K_ORANGE)}
        >
          Test Drive at the CI <ArrowRight size={12} />
        </a>
        <button onClick={() => setDismissed(true)} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.35)", padding: "4px" }}>
          <X size={14} />
        </button>
      </div>
      <div className="absolute bottom-0 right-2" style={{ fontFamily: "'Space Mono', monospace", fontSize: "8px", color: "rgba(255,255,255,0.15)", letterSpacing: "0.08em" }}>CONCEPT PREVIEW</div>
    </div>
  );
}

// ─── Section heading ───────────────────────────────────────────────────────────
function SectionHeading({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <div className="mb-10">
      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: DARK, letterSpacing: "0.2em", textTransform: "uppercase" }}>{eyebrow}</span>
      <h2 className="mt-2 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1 }}>{title}</h2>
      {body && <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85, maxWidth: "640px" }}>{body}</p>}
    </div>
  );
}

// ─── Photo Gallery ─────────────────────────────────────────────────────────────
function GallerySection() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const prev = useCallback(() => setLightbox(i => i !== null ? (i - 1 + galleryImages.length) % galleryImages.length : null), []);
  const next = useCallback(() => setLightbox(i => i !== null ? (i + 1) % galleryImages.length : null), []);

  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (lightbox === null) return;
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [lightbox, prev, next]);

  return (
    <>
      <section style={{ background: "#0a1a0e", padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <motion.div className="mb-12" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: ACCENT, letterSpacing: "0.24em", textTransform: "uppercase" }}>CCI4*-L · CCI4*-S · CCI3*-L</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.8rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.1, marginTop: "10px" }}>Photo Gallery</h2>
            <div style={{ width: "48px", height: "2px", background: ACCENT, borderRadius: "2px", marginTop: "14px" }} />
          </motion.div>
          <div style={{ columns: "5 150px", columnGap: "8px" }}>
            {galleryImages.map((src, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: (i % 5) * 0.06 }} viewport={{ once: true }}
                style={{ breakInside: "avoid", display: "block", marginBottom: "8px", borderRadius: "10px", overflow: "hidden", height: `${galleryHeights[i] ?? 170}px`, position: "relative", cursor: "pointer", background: "#142019" }}
                onClick={() => setLightbox(i)}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <img src={src} alt={`Carolina International photo ${i + 1}`}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: galleryObjPos[i] ?? "center 30%", display: "block",
                    transition: "transform 0.55s cubic-bezier(0.25, 0.46, 0.45, 0.94)", transform: hoveredIdx === i ? "scale(1.07)" : "scale(1)" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(5,12,7,0.55) 0%, rgba(5,12,7,0.1) 60%, transparent 100%)", opacity: hoveredIdx === i ? 1 : 0, transition: "opacity 0.35s ease" }} />
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", opacity: hoveredIdx === i ? 1 : 0, transition: "opacity 0.3s ease" }}>
                  <div style={{ width: "42px", height: "42px", borderRadius: "50%", background: "rgba(201,168,76,0.92)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1a2b1f" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>
                  </div>
                </div>
                <div style={{ position: "absolute", inset: 0, borderRadius: "10px", border: `2px solid ${GOLD}`, opacity: hoveredIdx === i ? 0.6 : 0, transition: "opacity 0.35s ease", pointerEvents: "none" }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex items-center justify-center"
            style={{ background: "rgba(5,12,7,0.96)", backdropFilter: "blur(12px)" }}
            onClick={() => setLightbox(null)}
          >
            <button onClick={() => setLightbox(null)} className="absolute top-5 right-5 flex items-center justify-center"
              style={{ width: "40px", height: "40px", borderRadius: "50%", background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)", cursor: "pointer" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            <button onClick={e => { e.stopPropagation(); prev(); }} className="absolute left-4 flex items-center justify-center"
              style={{ width: "48px", height: "48px", borderRadius: "50%", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", cursor: "pointer" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg>
            </button>
            <motion.img key={lightbox} src={galleryImages[lightbox]} alt=""
              initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.25 }}
              onClick={e => e.stopPropagation()}
              style={{ maxWidth: "90vw", maxHeight: "88vh", objectFit: "contain", borderRadius: "10px", boxShadow: "0 32px 80px rgba(0,0,0,0.7)" }} />
            <button onClick={e => { e.stopPropagation(); next(); }} className="absolute right-4 flex items-center justify-center"
              style={{ width: "48px", height: "48px", borderRadius: "50%", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", cursor: "pointer" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><polyline points="9 18 15 12 9 6"/></svg>
            </button>
            <div className="absolute bottom-5" style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: "rgba(255,255,255,0.45)", letterSpacing: "0.12em" }}>
              {lightbox + 1} / {galleryImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── Linder TT Advertisement ───────────────────────────────────────────────────
function LinderAd() {
  const models = [
    { name: "L60 Series", category: "Compact Tractor",  hp: "45.0–60.5 HP" },
    { name: "MX Series",  category: "Mid-Size Tractor", hp: "66.0–102.6 HP" },
    { name: "M Series",   category: "Utility Tractor",  hp: "85.5–135.0 HP" },
  ];

  return (
    <section id="linder-ad" className="relative overflow-hidden" style={{ background: K_DARK }}>
      {/* Concept label */}
      <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1" style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "4px" }}>
        <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: K_ORANGE }} />
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px", color: "rgba(255,255,255,0.35)", letterSpacing: "0.12em" }}>SPONSORED CONTENT · LINDER TURF & TRACTOR</span>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-16 py-16 md:py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left — copy */}
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.65 }} viewport={{ once: true }}>
            <div className="flex items-center gap-4 mb-8">
              <LinderLogoLockup height={28} showLabel={true} />
            </div>

            <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(2.4rem, 5.5vw, 4.2rem)", fontWeight: 900, color: "#fff", lineHeight: 0.95, letterSpacing: "-0.01em", textTransform: "uppercase", marginBottom: "20px" }}>
              Test Drive Your<br />
              <span style={{ color: K_ORANGE }}>Next Kubota</span><br />
              at the CI.
            </h2>

            <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "15px", color: "rgba(255,255,255,0.6)", lineHeight: 1.75, maxWidth: "440px", marginBottom: "28px" }}>
              Stop by the Linder Turf & Tractor exhibit in the 2027 Carolina International vendor village. See the full Kubota lineup, talk to our equipment specialists, and get behind the wheel — because the right tractor starts with the right experience.
            </p>

            <div className="flex gap-8 mb-10">
              {[
                { val: "20+",  label: "Years Serving\nthe Southeast" },
                { val: "#1",   label: "Selling Tractor\nBrand in the USA" },
                { val: "0%",   label: "Financing\nAvailable" },
              ].map(s => (
                <div key={s.label}>
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(1.6rem, 3vw, 2.4rem)", fontWeight: 900, color: K_ORANGE, lineHeight: 1 }}>{s.val}</div>
                  <div style={{ fontFamily: "'Barlow', sans-serif", fontSize: "10px", color: "rgba(255,255,255,0.38)", lineHeight: 1.4, marginTop: "4px", whiteSpace: "pre-line" }}>{s.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <a href="https://www.lindertt.com" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 transition-all duration-200"
                style={{ background: K_ORANGE, borderRadius: "6px", fontFamily: "'Barlow Condensed', sans-serif", fontSize: "13px", fontWeight: 800, color: "#fff", letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none" }}
                onMouseEnter={e => { e.currentTarget.style.background = K_ORANGE2; }}
                onMouseLeave={e => { e.currentTarget.style.background = K_ORANGE; }}>
                Explore Inventory <ExternalLink size={13} />
              </a>
              <button
                className="inline-flex items-center gap-2 px-7 py-3.5 transition-all duration-200"
                style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.22)", borderRadius: "6px", fontFamily: "'Barlow Condensed', sans-serif", fontSize: "13px", fontWeight: 700, color: "rgba(255,255,255,0.7)", letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = K_ORANGE; e.currentTarget.style.color = K_ORANGE; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.22)"; e.currentTarget.style.color = "rgba(255,255,255,0.7)"; }}>
                <MapPin size={13} /> Find a Location
              </button>
            </div>
          </motion.div>

          {/* Right — visuals */}
          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.1 }} viewport={{ once: true }} className="relative">
            <div className="relative overflow-hidden" style={{ borderRadius: "12px", background: "#222" }}>
              <img src={TRACTOR_IMG} alt="Kubota tractor" className="w-full object-cover" style={{ height: "320px", objectPosition: "center 40%" }} />
              <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${K_ORANGE}18 0%, transparent 60%)`, pointerEvents: "none" }} />
              <div className="absolute inset-x-0 bottom-0" style={{ height: "40%", background: "linear-gradient(to top, rgba(24,24,24,0.9) 0%, transparent 100%)", pointerEvents: "none" }} />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <div>
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "10px", color: K_ORANGE, letterSpacing: "0.18em", textTransform: "uppercase" }}>Kubota · Linder TT</div>
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "20px", fontWeight: 800, color: "#fff" }}>Premium Equipment</div>
                </div>
                <div className="px-3 py-1.5" style={{ background: K_ORANGE, borderRadius: "5px" }}>
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "11px", fontWeight: 800, color: "#fff", letterSpacing: "0.1em" }}>See Us at the CI</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-3">
              <div style={{ borderRadius: "8px", overflow: "hidden", height: "110px", background: "#222", border: `1px solid ${K_ORANGE}28` }}>
                <img src={LINDER_SCR1} alt="Linder Turf & Tractor" className="w-full h-full object-cover" style={{ objectPosition: "top" }} />
              </div>
              <div style={{ borderRadius: "8px", overflow: "hidden", height: "110px", background: "#222", border: `1px solid ${K_ORANGE}28` }}>
                <img src={LINDER_SCR2} alt="Linder inventory" className="w-full h-full object-cover" style={{ objectPosition: "top" }} />
              </div>
            </div>

            <div className="mt-3 flex items-center gap-3 px-5 py-3.5" style={{ background: "rgba(224,88,8,0.1)", border: `1px solid ${K_ORANGE}30`, borderRadius: "8px" }}>
              <Phone size={16} color={K_ORANGE} />
              <div>
                <div style={{ fontFamily: "'Barlow', sans-serif", fontSize: "11px", color: "rgba(255,255,255,0.38)", letterSpacing: "0.06em" }}>Call Your Local Linder TT Dealer</div>
                <a href="tel:+19103288020" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "17px", fontWeight: 700, color: "#fff", letterSpacing: "0.04em", textDecoration: "none" }}>(910) 328-8020</a>
              </div>
              <div className="ml-auto flex items-center gap-1" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "11px", color: K_ORANGE, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>
                Raeford, NC <ChevronRight size={13} />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Model strip */}
        <div className="mt-14 pt-10" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <div className="mb-6 flex items-center justify-between">
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "11px", fontWeight: 700, color: "rgba(255,255,255,0.3)", letterSpacing: "0.22em", textTransform: "uppercase" }}>Featured Kubota Equipment</span>
            <div className="flex items-center gap-1">
              {[0,1,2,3,4].map(i => <Star key={i} size={13} fill={K_ORANGE} color={K_ORANGE} />)}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {models.map((m, i) => (
              <motion.div key={m.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.08 }} viewport={{ once: true }}
                className="group overflow-hidden transition-all duration-300"
                style={{ background: K_GRAY, borderRadius: "10px", border: "1px solid rgba(255,255,255,0.07)", cursor: "pointer" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = `${K_ORANGE}55`; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; }}>
                <div style={{ height: "160px", overflow: "hidden", background: "#1a1a1a" }}>
                  <img src={TRACTOR_IMG} alt={m.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" style={{ objectPosition: "center 40%" }} />
                </div>
                <div className="p-5">
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "10px", fontWeight: 700, color: K_ORANGE, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "4px" }}>{m.category}</div>
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "20px", fontWeight: 800, color: "#fff", letterSpacing: "0.01em" }}>{m.name}</div>
                  <div style={{ fontFamily: "'Barlow', sans-serif", fontSize: "12px", color: "rgba(255,255,255,0.38)", marginTop: "4px" }}>{m.hp}</div>
                  <div className="mt-4 flex items-center gap-1.5" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "11px", fontWeight: 700, color: K_ORANGE, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                    Learn More <ChevronRight size={13} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="h-1" style={{ background: `linear-gradient(to right, ${K_ORANGE} 0%, ${K_ORANGE2} 100%)` }} />
    </section>
  );
}

// ─── Main page ─────────────────────────────────────────────────────────────────
export function LinderSponsorConceptPage() {
  return (
    <div style={{ background: BG }}>
      <Toaster position="bottom-center" richColors />

      <SponsorHeader />

      {/* ── Hero ── */}
      <div className="relative w-full overflow-hidden" style={{ paddingTop: "72px", minHeight: "480px" }}>
        <div className="absolute inset-0">
          <img src={CI_HERO} alt="Carolina Horse Park" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: "center 30%" }} />
        </div>
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <iframe
            src="https://player.vimeo.com/video/1219917662?background=1&autoplay=1&loop=1&muted=1&byline=0&title=0&controls=0"
            style={{ position: "absolute", top: "50%", left: "50%", width: "100vw", height: "56.25vw", minHeight: "100%", minWidth: "177.78vh", transform: "translate(-50%, -50%)", border: "none", pointerEvents: "none" }}
            allow="autoplay; fullscreen; picture-in-picture"
            title=""
          />
        </div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(8,10,9,0.82) 0%, rgba(8,10,9,0.50) 55%, rgba(8,10,9,0.15) 100%)", pointerEvents: "none" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(8,10,9,0.6) 0%, transparent 50%)", pointerEvents: "none" }} />
        <div className="absolute top-0 inset-x-0 h-1" style={{ background: ACCENT, pointerEvents: "none" }} />
        <div className="absolute left-0 top-1/2 -translate-y-1/2" style={{ width: "40%", height: "200%", background: `radial-gradient(ellipse at left center, ${ACCENT}30 0%, transparent 70%)`, pointerEvents: "none" }} />

        {/* CCI4 logo */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
          className="absolute hidden md:block" style={{ right: "clamp(32px, 8vw, 120px)", top: "calc(72px + 20px)", pointerEvents: "none" }}>
          <img src={CI_LOGO_WHITE} alt="Carolina International logo" style={{ width: "clamp(140px, 14vw, 220px)", objectFit: "contain" }} />
        </motion.div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 py-16 md:py-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} style={{ maxWidth: "640px" }}>
            <div className="inline-flex items-center gap-2 mb-5 px-3 py-1.5" style={{ background: `${ACCENT}22`, border: `1px solid ${ACCENT}55`, borderRadius: "6px" }}>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase" }}>CCI4* & HT</span>
            </div>
            <h1 className="mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.2rem, 5vw, 4rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.05 }}>
              2027 Carolina International<br />CCI4* &amp; HT
            </h1>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "clamp(14px, 1.8vw, 18px)", color: "rgba(240,236,224,0.72)", lineHeight: 1.7, maxWidth: "580px" }}>
              March 19–21, 2027 · Carolina Horse Park, Raeford NC · One of the most prestigious events on the equestrian calendar
            </p>
          </motion.div>
        </div>

        {/* Sponsor badge */}
        <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.5 }}
          className="absolute bottom-6 right-6 md:right-12 flex items-center gap-3 px-4 py-2.5"
          style={{ background: "rgba(24,24,24,0.85)", border: `1px solid ${K_ORANGE}45`, borderRadius: "8px", backdropFilter: "blur(8px)" }}>
          <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "9px", fontWeight: 700, color: K_ORANGE, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "3px" }}>Presented by</div>
          <LinderLogoLockup height={20} />
        </motion.div>
      </div>

      <PageIntroBlock
        crumbs={[{ label: "Events", href: "/events" }, { label: "Carolina International" }]}
        tagline="March 19–21, 2027 · FEI CCI4* & HT · Carolina Horse Park"
        accentColor={ACCENT}
      />

      {/* Quick-links */}
      <div style={{ background: BG }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-5 flex flex-wrap gap-3">
          {[
            { label: "Competitor Information",    msg: "Competitor information will be available closer to the event." },
            { label: "Live Scoring",              msg: "Live scoring will be available during the event." },
            { label: "Sponsorship Opportunities", msg: "Sponsorship packages for the 2027 event will be announced soon." },
          ].map(l => (
            <button key={l.label}
              className="inline-flex items-center gap-2 px-5 py-2.5 transition-all duration-200"
              style={{ ...btnSecondary }}
              onMouseEnter={e => applyBtnHover(e.currentTarget, false)}
              onMouseLeave={e => applyBtnLeave(e.currentTarget, false)}
              onMouseDown={e => applyBtnActive(e.currentTarget)}
              onClick={() => toast("Coming Soon", { description: l.msg })}>
              {l.label} <ExternalLink size={11} />
            </button>
          ))}
        </div>
      </div>

      {/* ── Intro ── */}
      <section className="py-(--section-space)" style={{ background: BG }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: DARK, letterSpacing: "0.2em", textTransform: "uppercase" }}>The Premier Event</span>
            <h2 className="mt-3 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1 }}>
              Where Elite Eventing Meets the Sandhills
            </h2>
            <p className="mb-5" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85 }}>
              The 2027 Carolina International CCI4* & HT is one of the most prestigious and highly anticipated events on the equestrian calendar, drawing elite riders from around the world to compete across three disciplines — Dressage, Show Jumping, and Cross Country.
            </p>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85 }}>
              Held annually each March at the Carolina Horse Park in Raeford, North Carolina, the 2027 edition takes place March 19–21 and offers world-class competition at the CCI4* level alongside Horse Trials divisions for competitors at every stage of their career.
            </p>
          </div>
          <div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="overflow-hidden" style={{ borderRadius: "8px", height: "210px" }}>
                <ImageWithFallback src={CI_INTRO_L} alt="Leslie Lamb riding Banjo in the CCI4*" className="w-full h-full object-cover" />
              </div>
              <div className="overflow-hidden" style={{ borderRadius: "8px", height: "210px" }}>
                <ImageWithFallback src={CI_INTRO_R} alt="Riders walking the course" className="w-full h-full object-cover" style={{ objectPosition: "center 30%" }} />
              </div>
            </div>
            <div className="overflow-hidden" style={{ borderRadius: "8px", height: "170px" }}>
              <ImageWithFallback src={CI_INTRO_B} alt="Competition action at the Carolina International" className="w-full h-full object-cover" style={{ objectPosition: "center 30%" }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── Spectator Information ── */}
      <section className="py-(--section-space)" style={{ background: BG2 }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <SectionHeading eyebrow="For Spectators" title="Spectator Information" body="Come experience world-class Eventing live. Whether it's your first horse trial or your hundredth, there's something for everyone." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
            {spectatorHighlights.map((h, i) => (
              <motion.div key={h.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.07 }} viewport={{ once: true }}
                className="overflow-hidden" style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "10px" }}>
                <div style={{ height: "210px", overflow: "hidden" }}>
                  <ImageWithFallback src={h.img} alt={h.title} className="w-full h-full object-cover" style={{ objectPosition: h.imgPos }} />
                </div>
                <div className="p-5">
                  <div className="mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 700, color: HEADING }}>{h.title}</div>
                  <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, lineHeight: 1.7 }}>{h.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Carolina Club */}
          <div className="relative overflow-hidden" style={{ borderRadius: "14px" }}>
            <div className="absolute inset-0">
              <ImageWithFallback src={CI_CLUB_BAR} alt="The Carolina Club" className="w-full h-full object-cover" style={{ objectPosition: "center 30%" }} />
            </div>
            <div className="absolute inset-0" style={{ background: "rgba(8,10,9,0.94)" }} />
            <div className="absolute hidden md:block" style={{ top: "20px", right: "30px", pointerEvents: "none", zIndex: 10 }}>
              <img src={CI_CAROLINA_CLUB} alt="The Carolina Club" style={{ width: "180px", objectFit: "contain", filter: "brightness(0) invert(1)" }} />
            </div>
            <div className="relative grid md:grid-cols-2 gap-0">
              <div className="p-10 md:p-12" style={{ borderRight: `1px solid ${ACCENT}20` }}>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: `${ACCENT}90`, letterSpacing: "0.25em", textTransform: "uppercase" }}>Exclusive Experience</span>
                <h3 className="mt-3 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.1 }}>The Carolina Club</h3>
                <p className="mb-7" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: "rgba(240,236,224,0.65)", lineHeight: 1.85 }}>
                  Enjoy southern hospitality, prime ringside viewing, and VIP perks throughout the weekend. The Carolina Club offers the finest way to experience the Carolina International.
                </p>
                <div className="flex flex-col gap-4">
                  {[
                    { day: "Thursday & Friday", desc: "Ringside priority viewing at FEI Dressage and Show Jumping with closed-circuit TV and live-stream commentary." },
                    { day: "Saturday",           desc: "VIP tent near Cross Country start with closed-circuit commentary and reserved tables available." },
                    { day: "Daily 8am–4pm",      desc: "Continental breakfast, luncheon buffet, and open bar throughout the day." },
                    { day: "Saturday 4–6pm",     desc: "FEI Awards & Competitor Party — charcuterie and open bar celebrating the week's champions." },
                    { day: "Artist in Residence",desc: "Larissa Lycholai creates a custom painting throughout the event; artwork on display and available for purchase." },
                  ].map(item => (
                    <div key={item.day} className="flex gap-4">
                      <div className="flex-shrink-0 w-1 rounded-full" style={{ background: ACCENT, minHeight: "16px" }} />
                      <div>
                        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: ACCENT, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "3px" }}>{item.day}</div>
                        <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "rgba(240,236,224,0.6)", lineHeight: 1.65, margin: 0 }}>{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-10 md:p-12 flex flex-col justify-between">
                <div>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: `${ACCENT}90`, letterSpacing: "0.25em", textTransform: "uppercase" }}>Membership Options</span>
                  <h4 className="mt-3 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 700, color: "#f0ece0" }}>Carolina Club Tickets</h4>
                  <div className="flex flex-col gap-4 mb-8">
                    {[
                      { tier: "Carolina Club Member", price: "Contact us", desc: "Full weekend VIP access — all meals, open bar, ringside viewing." },
                      { tier: "Reserved Table for 8", price: "Contact us", desc: "A reserved table for your group — the ultimate Carolina International experience." },
                    ].map(t => (
                      <div key={t.tier} className="p-5" style={{ background: "rgba(240,236,224,0.05)", border: `1px solid ${ACCENT}30`, borderRadius: "10px" }}>
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", fontWeight: 600, color: "#f0ece0" }}>{t.tier}</div>
                          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700, color: ACCENT, lineHeight: 1, flexShrink: 0 }}>{t.price}</div>
                        </div>
                        <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: "rgba(240,236,224,0.5)", lineHeight: 1.6, margin: 0 }}>{t.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <button className="inline-flex items-center gap-2 px-6 py-3 transition-all duration-200" style={{ ...btnPrimary }}
                    onMouseEnter={e => applyBtnHover(e.currentTarget, true)} onMouseLeave={e => applyBtnLeave(e.currentTarget, true)} onMouseDown={e => applyBtnActive(e.currentTarget)}
                    onClick={() => toast("Coming Soon", { description: "Carolina Club ticket sales will open closer to the 2027 event." })}>
                    Purchase Carolina Club Tickets <ExternalLink size={11} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ LINDER TT ADVERTISEMENT ══════════ */}
      <LinderAd />

      {/* ── Competitor Information ── */}
      <section className="py-(--section-space)" style={{ background: BG }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <SectionHeading eyebrow="For Competitors" title="Competitor Information" body="Everything you need to prepare your horse and yourself for competition at the 2027 Carolina International CCI4* & HT." />

          <div className="mb-12">
            <h3 className="mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700, color: HEADING }}>Horse Health Requirements</h3>
            <div className="grid md:grid-cols-3 gap-4 mb-8">
              {healthRequirements.map((req, i) => (
                <motion.div key={req.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.08 }} viewport={{ once: true }}
                  className="p-6" style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "10px", borderTop: `3px solid ${ACCENT}` }}>
                  <div className="w-9 h-9 flex items-center justify-center mb-4" style={{ background: `${ACCENT}15`, borderRadius: "8px" }}>
                    <Shield size={16} color={ACCENT} />
                  </div>
                  <div className="mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 700, color: HEADING }}>{req.title}</div>
                  <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, lineHeight: 1.7 }}>{req.desc}</p>
                </motion.div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden" style={{ borderRadius: "8px", height: "220px" }}>
                <ImageWithFallback src={CI_COURSE1} alt="Riders walking the show jumping course" className="w-full h-full object-cover" style={{ objectPosition: "center 30%" }} />
              </div>
              <div className="overflow-hidden" style={{ borderRadius: "8px", height: "220px" }}>
                <ImageWithFallback src={CI_COURSE2} alt="Course walk at Carolina International" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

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
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, lineHeight: 1.7 }}>
                Stabling Manager: <strong style={{ color: HEADING }}>To Be Announced.</strong>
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
                {["On-site at Carolina Horse Park", "$50 per night — water & electric hookups", "30-amp outlets; converter required for 50-amp", "Some sites share water — bring a water splitter", "Reservations made through the show secretary"].map(item => (
                  <li key={item} className="flex items-start gap-3">
                    <ChevronRight size={14} color={ACCENT} style={{ flexShrink: 0, marginTop: "3px" }} />
                    <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: BODY, lineHeight: 1.6 }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h3 className="mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700, color: HEADING }}>Key Contacts</h3>
            <div className="overflow-hidden" style={{ border: `1px solid ${BORDER}`, borderRadius: "10px" }}>
              {contacts.map((c, i) => (
                <div key={c.name} className="grid md:grid-cols-3 gap-4 items-center px-6 py-4"
                  style={{ background: i % 2 === 0 ? CARD : `${ACCENT}06`, borderBottom: i < contacts.length - 1 ? `1px solid ${BORDER}` : "none" }}>
                  <div>
                    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: ACCENT, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "3px" }}>{c.role}</div>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 600, color: HEADING }}>{c.name}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone size={13} color={ACCENT} />
                    <a href={`tel:${c.phone.replace(/\D/g, "")}`} style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, textDecoration: "none" }}
                      onMouseEnter={e => { e.currentTarget.style.color = GOLD; }} onMouseLeave={e => { e.currentTarget.style.color = BODY; }}>{c.phone}</a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail size={13} color={ACCENT} />
                    <a href={`mailto:${c.email}`} style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: GOLD, textDecoration: "none" }}
                      onMouseEnter={e => { e.currentTarget.style.textDecoration = "underline"; e.currentTarget.style.color = GOLD_LIGHT; }}
                      onMouseLeave={e => { e.currentTarget.style.textDecoration = "none"; e.currentTarget.style.color = GOLD; }}>
                      {c.email}
                    </a>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <button className="inline-flex items-center gap-2 px-5 py-2.5 transition-all duration-200" style={{ ...btnPrimary }}
                onMouseEnter={e => applyBtnHover(e.currentTarget, true)} onMouseLeave={e => applyBtnLeave(e.currentTarget, true)} onMouseDown={e => applyBtnActive(e.currentTarget)}
                onClick={() => toast("Coming Soon", { description: "Competitor information will be available closer to the event." })}>
                Full Competitor Information <ExternalLink size={11} />
              </button>
              <button className="inline-flex items-center gap-2 px-5 py-2.5 transition-all duration-200" style={{ ...btnSecondary }}
                onMouseEnter={e => applyBtnHover(e.currentTarget, false)} onMouseLeave={e => applyBtnLeave(e.currentTarget, false)} onMouseDown={e => applyBtnActive(e.currentTarget)}
                onClick={() => toast("Coming Soon", { description: "Live scoring will be available during the event." })}>
                Live Scoring <ExternalLink size={11} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Sponsorship ── */}
      <section className="py-(--section-space)" style={{ background: DARK, position: "relative", overflow: "hidden" }}>
        <div className="absolute inset-0" style={{ backgroundImage: `radial-gradient(circle at 30% 60%, ${ACCENT}08 0%, transparent 55%)`, pointerEvents: "none" }} />
        <div className="relative max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase" }}>Partner With Us</span>
              <h2 className="mt-3 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.1 }}>
                Sponsorship Information
              </h2>
              <p className="mb-6" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: "rgba(240,236,224,0.65)", lineHeight: 1.85 }}>
                The 2027 Carolina International CCI4* & HT offers an unparalleled opportunity to connect your brand with an engaged, passionate equestrian community — thousands of spectators, competitors, and media from across the country and around the world.
              </p>
              <div className="mb-8 overflow-hidden" style={{ borderRadius: "10px", height: "260px" }}>
                <ImageWithFallback src={CI_SIGN} alt="Setters' Run Farm Carolina International sponsor sign" className="w-full h-full object-cover" style={{ objectPosition: "center 40%" }} />
              </div>
              <button className="inline-flex items-center gap-2 px-6 py-3 transition-all duration-200" style={{ ...btnPrimary }}
                onMouseEnter={e => applyBtnHover(e.currentTarget, true)} onMouseLeave={e => applyBtnLeave(e.currentTarget, true)} onMouseDown={e => applyBtnActive(e.currentTarget)}
                onClick={() => toast("Coming Soon", { description: "Sponsorship packages for the 2027 event will be announced soon." })}>
                View Sponsorship Opportunities <ExternalLink size={11} />
              </button>
            </div>
            <div className="flex flex-col gap-4">
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: `${ACCENT}80`, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "4px" }}>Sponsorship Contacts</div>
              {[
                { name: "Helen Murray",  phone: "(859) 457-1566", email: "helen@carolinahorsepark.com",   role: "Vendors & Sponsorships" },
                { name: "Jeff Kschinka", phone: "(910) 690-6585", email: "jeffrey@carolinahorsepark.com", role: "Vendors & Sponsorships" },
              ].map(c => (
                <div key={c.name} className="p-6" style={{ background: "rgba(240,236,224,0.04)", border: `1px solid ${ACCENT}25`, borderRadius: "10px" }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: `${ACCENT}80`, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "6px" }}>{c.role}</div>
                  <div className="mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 700, color: "#f0ece0" }}>{c.name}</div>
                  <div className="flex flex-col gap-3">
                    <a href={`tel:${c.phone}`} className="flex items-center gap-3 transition-opacity duration-150" style={{ textDecoration: "none" }}
                      onMouseEnter={e => { e.currentTarget.style.opacity = "0.75"; }} onMouseLeave={e => { e.currentTarget.style.opacity = "1"; }}>
                      <div className="w-8 h-8 flex items-center justify-center flex-shrink-0" style={{ background: `${ACCENT}15`, borderRadius: "6px" }}><Phone size={13} color={ACCENT} /></div>
                      <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "rgba(240,236,224,0.7)" }}>{c.phone}</span>
                    </a>
                    <a href={`mailto:${c.email}`} className="flex items-center gap-3 transition-opacity duration-150" style={{ textDecoration: "none" }}
                      onMouseEnter={e => { e.currentTarget.style.opacity = "0.75"; }} onMouseLeave={e => { e.currentTarget.style.opacity = "1"; }}>
                      <div className="w-8 h-8 flex items-center justify-center flex-shrink-0" style={{ background: `${ACCENT}15`, borderRadius: "6px" }}><Mail size={13} color={ACCENT} /></div>
                      <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: ACCENT }}>{c.email}</span>
                    </a>
                  </div>
                </div>
              ))}
              <div className="mt-2 p-6" style={{ background: `${ACCENT}0a`, border: `1px solid ${ACCENT}20`, borderRadius: "10px" }}>
                <div className="mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 700, color: "#f0ece0" }}>Connect With Our Community</div>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
                  {["Thousands of passionate equestrian spectators", "Elite international & national competitors", "Media coverage via Eventing Nation & Horse & Country TV", "Presenting, Gold, Silver & Bronze sponsorship tiers", "Vendor village opportunities available"].map(item => (
                    <li key={item} className="flex items-start gap-3">
                      <ChevronRight size={13} color={ACCENT} style={{ flexShrink: 0, marginTop: "4px" }} />
                      <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "rgba(240,236,224,0.6)", lineHeight: 1.5 }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Photo Gallery ── */}
      <GallerySection />
    </div>
  );
}
