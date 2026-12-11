import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, MapPin, Trophy, GraduationCap, ChevronRight, ArrowRight, X } from "lucide-react";
import { Link } from "react-router";
import { competitorEvents } from "../data/eventsData";
import { eventImages } from "../data/eventImages";
import { ImageWithFallback } from "./figma/ImageWithFallback";

type SlideImage = string | { src: string; pos: string };

// Competitors slideshow
const imgComp1: SlideImage = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/654474555_1526734579457396_4968297098872332862_n.webp";
const imgComp2: SlideImage = { src: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/655141057_18536602399068973_3429602904694748738_n.webp", pos: "center bottom" };
const imgComp3: SlideImage = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/656714677_1528298085967712_3362841953239691716_n.webp";
const imgComp4: SlideImage = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/CarolinaInternational-087333-1.webp";
// Non-Equestrian & Community slideshow
const imgComm1: SlideImage = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/IMG_7568-scaled-1.webp";
const imgComm2: SlideImage = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/20250314-code.CarolinaInternationalatCarolinaHorseParkon2025-03-14.094093.webp";
const imgComm3: SlideImage = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot_2026-06-04_at_3.45.57_PM.webp";
const imgComm4: SlideImage = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot_2026-06-04_at_3.40.31_PM-1.webp";
// Educational Programs slideshow
const imgEdu1: SlideImage = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/IMG_9449-scaled.webp";
const imgEdu2: SlideImage = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/IMG_9251-scaled.webp";
const imgEdu3: SlideImage = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/644952253_1656872225544690_8769460171745565370_n.webp";
const imgEdu4: SlideImage = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/645630558_1656872235544689_3377348907523050721_n.webp";
// Support our Mission slideshow
const imgSupport1: SlideImage = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/717496943_3370115903165523_776624194655176805_n.webp";
const imgSupport2: SlideImage = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/A090D549-7274-494B-B145-82063C06A89C.webp";
const imgSupport3: SlideImage = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/LongleafPineHorseTrials-009337.webp";
const imgSupport4: SlideImage = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/484170602_1365208271377755_2350388624152430368_n-1.webp";

function SlideshowBg({ images, imgPos }: { images: SlideImage[]; imgPos: string }) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    if (images.length <= 1) return;
    const id = setInterval(() => setIdx(i => (i + 1) % images.length), 5000);
    return () => clearInterval(id);
  }, [images.length]);
  return (
    <>
      {images.map((img, i) => {
        const src = typeof img === "string" ? img : img.src;
        const pos = typeof img === "string" ? imgPos : img.pos;
        return (
          <img
            key={src}
            src={src}
            alt=""
            style={{
              position: "absolute", inset: 0, width: "100%", height: "100%",
              objectFit: "cover", objectPosition: pos,
              opacity: i === idx ? 1 : 0,
              transition: "opacity 1.8s ease-in-out",
              willChange: "opacity",
            }}
          />
        );
      })}
    </>
  );
}

const categories = ["All", "Hunter/Jumper", "Eventing", "Dressage", "Driving", "Non-Equestrian", "Other Horse Show"];

// Parse "Month Day" from an event date string, assume current year.
// If the result is more than 7 days in the past, roll to next year.
function parseStartDate(dateStr: string): Date {
  const match = dateStr.match(/([A-Za-z]+)\s+(\d+)/);
  if (!match) return new Date(0);
  const now = new Date();
  const d = new Date(`${match[1]} ${match[2]}, ${now.getFullYear()}`);
  if (isNaN(d.getTime())) return new Date(0);
  if (d.getTime() < now.getTime() - 7 * 24 * 60 * 60 * 1000) {
    d.setFullYear(now.getFullYear() + 1);
  }
  return d;
}

// Return the actual end date without rolling to next year — used for past-event detection
function getActualEndDate(e: typeof competitorEvents[number]): Date {
  const end = new Date(e.endDate ?? e.startDate ?? "");
  if (!isNaN(end.getTime())) return end;
  const match = e.date.match(/([A-Za-z]+)\s+(\d+)/);
  if (!match) return new Date(0);
  return new Date(`${match[1]} ${match[2]}, ${new Date().getFullYear()}`);
}

function getNextEvents(n: number) {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const fourDaysAgo = new Date(now); fourDaysAgo.setDate(now.getDate() - 4);
  return competitorEvents
    .filter((e) => {
      if (e.cancelled || e.slug === "trooper-trot") return false;
      // Use the explicit endDate so a multi-day event isn't shown after it's fully over
      const end = new Date(e.endDate ?? e.startDate ?? "");
      const d = isNaN(end.getTime()) ? parseStartDate(e.date) : end;
      return d >= fourDaysAgo;
    })
    .sort((a, b) => new Date(a.startDate ?? a.date).getTime() - new Date(b.startDate ?? b.date).getTime())
    .slice(0, n);
}

// Dark theme tokens — matches homepage / competitors dark palette
const dark = {
  label: "var(--gold)",
  heading: "var(--cream)",
  filterActiveBg: "var(--gold)",
  filterActiveColor: "var(--forest)",
  filterIdleBorder: "rgba(201,168,76,0.2)",
  filterIdleColor: "var(--muted-foreground)",
  cardBg: "var(--card)",
  cardBorderIdle: "rgba(201,168,76,0.12)",
  cardBorderHover: "rgba(201,168,76,0.4)",
  cardShadow: "none",
  categoryLabel: "var(--sage)",
  cardHeading: "var(--cream)",
  icon: "var(--gold)",
  meta: "var(--muted-foreground)",
  entriesLabel: "var(--muted-foreground)",
  entriesHot: "#e57373",
  entriesNormal: "var(--sage)",
  barTrack: "rgba(201,168,76,0.15)",
  barFill: "var(--gold)",
  barHot: "linear-gradient(to right, var(--gold), #e57373)",
  btnBorder: "rgba(201,168,76,0.35)",
  btnColor: "var(--gold)",
  btnHoverBg: "var(--gold)",
  btnHoverColor: "var(--forest)",
  viewAllBorder: "rgba(201,168,76,0.3)",
  viewAllColor: "var(--cream)",
  viewAllHoverBorder: "var(--gold)",
  viewAllHoverColor: "var(--gold)",
  featuredBg: "var(--gold)",
  featuredColor: "var(--forest)",
  cancelledBg: "rgba(255,255,255,0.08)",
  cancelledBorder: "rgba(255,255,255,0.08)",
  cancelledText: "rgba(255,255,255,0.3)",
  overlay: "linear-gradient(to top, var(--overlay-card) 0%, transparent 60%)",
};

// Blue theme tokens — competitors page navy palette
const blue = {
  label: "#688EB4",
  heading: "var(--cream)",
  filterActiveBg: "#688EB4",
  filterActiveColor: "#ffffff",
  filterIdleBorder: "rgba(104,142,180,0.25)",
  filterIdleColor: "rgba(240,235,224,0.5)",
  cardBg: "#0f1e30",
  cardBorderIdle: "rgba(104,142,180,0.15)",
  cardBorderHover: "rgba(104,142,180,0.45)",
  cardShadow: "none",
  categoryLabel: "#688EB4",
  cardHeading: "var(--cream)",
  icon: "#688EB4",
  meta: "rgba(240,235,224,0.5)",
  entriesLabel: "rgba(240,235,224,0.4)",
  entriesHot: "#e57373",
  entriesNormal: "#688EB4",
  barTrack: "rgba(104,142,180,0.15)",
  barFill: "#688EB4",
  barHot: "linear-gradient(to right, #688EB4, #e57373)",
  btnBorder: "rgba(104,142,180,0.35)",
  btnColor: "#688EB4",
  btnHoverBg: "#688EB4",
  btnHoverColor: "#ffffff",
  viewAllBorder: "rgba(104,142,180,0.3)",
  viewAllColor: "var(--cream)",
  viewAllHoverBorder: "#688EB4",
  viewAllHoverColor: "#688EB4",
  featuredBg: "#688EB4",
  featuredColor: "#ffffff",
  cancelledBg: "rgba(255,255,255,0.05)",
  cancelledBorder: "rgba(255,255,255,0.06)",
  cancelledText: "rgba(255,255,255,0.25)",
  overlay: "linear-gradient(to top, rgba(11,22,36,0.85) 0%, transparent 60%)",
};

// Light theme tokens — events page green/cream palette
const light = {
  label: "#4a7c59",
  heading: "#1a2b1f",
  filterActiveBg: "#4a7c59",
  filterActiveColor: "#ffffff",
  filterIdleBorder: "rgba(26,43,31,0.2)",
  filterIdleColor: "rgba(26,43,31,0.6)",
  cardBg: "#ffffff",
  cardBorderIdle: "rgba(74,124,89,0.18)",
  cardBorderHover: "rgba(74,124,89,0.45)",
  cardShadow: "0 2px 16px rgba(26,43,31,0.06)",
  categoryLabel: "#4a7c59",
  cardHeading: "#1a2b1f",
  icon: "#4a7c59",
  meta: "rgba(26,43,31,0.65)",
  entriesLabel: "rgba(26,43,31,0.55)",
  entriesHot: "#C46F36",
  entriesNormal: "#4a7c59",
  barTrack: "rgba(74,124,89,0.15)",
  barFill: "#4a7c59",
  barHot: "linear-gradient(to right, #8AA661, #C46F36)",
  btnBorder: "#4a7c59",
  btnColor: "#4a7c59",
  btnHoverBg: "#4a7c59",
  btnHoverColor: "#ffffff",
  viewAllBorder: "rgba(74,124,89,0.35)",
  viewAllColor: "#1a2b1f",
  viewAllHoverBorder: "#4a7c59",
  viewAllHoverColor: "#4a7c59",
  featuredBg: "#4a7c59",
  featuredColor: "#ffffff",
  cancelledBg: "rgba(26,43,31,0.04)",
  cancelledBorder: "rgba(26,43,31,0.08)",
  cancelledText: "rgba(26,43,31,0.3)",
  overlay: "linear-gradient(to top, rgba(26,43,31,0.4) 0%, transparent 60%)",
};

interface EventCalendarProps {
  theme?: "dark" | "light" | "blue";
  showHeader?: boolean;
  compact?: boolean;
  breadcrumb?: string;
  accentColor?: string;
  initialSlugFilter?: string;
  showPastEvents?: boolean;
}

export const schedule2027 = [
  { month: "January 2027", events: [
    { date: "Jan 9",  name: "PipeOpener I",          type: "Equine Schooling" },
    { date: "Jan 16", name: "Jumper Schooling Show",  type: "Equine Schooling" },
    { date: "Jan 30", name: "Jumper Schooling Show",  type: "Equine Schooling" },
  ]},
  { month: "February 2027", events: [
    { date: "Feb 6",  name: "Jumper Schooling Show Make Up Date", type: "Equine Schooling" },
    { date: "Feb 13", name: "PipeOpener II",                     type: "Equine Schooling" },
    { date: "Feb 26–28", name: "Moore County Kennel Club Dog Show", type: "Non-Equine Sports" },
  ]},
  { month: "March 2027", events: [
    { date: "Mar 6–7",   name: "Southern Pines Horse Trials",   type: "Equine Competition" },
    { date: "Mar 13",    name: "Chili Cookoff & 5K Run/Walk",     type: "Community Event" },
    { date: "Mar 13–14", name: "March Madness Dressage Show",   type: "Equine Competition" },
    { date: "Mar 18–21", name: "Carolina International",         type: "Equine Competition" },
    { date: "Mar 27–28", name: 'Sedgefield "C" Show',            type: "Equine Competition" },
  ]},
  { month: "April 2027", events: [
    { date: "Apr 3–4",   name: "Sedgefield at the Park",              type: "Equine Competition" },
    { date: "Apr 9–11",  name: "Longleaf Horse Trials",               type: "Equine Competition" },
    { date: "Apr 17–18", name: "Primetime Dressage (Rental)",         type: "Equine Competition" },
    { date: "Apr 17–18", name: "Moore County Hunt Club Team Chase",   type: "Equine Competition" },
    { date: "Apr 30",    name: "Sedgefield at the Park",              type: "Equine Competition" },
    { date: "Apr 30",    name: "Carolina Horse Park CDE",             type: "Equine Competition" },
  ]},
  { month: "May 2027", events: [
    { date: "May 1–2",   name: "Sedgefield at the Park",                      type: "Equine Competition" },
    { date: "May 1–2",   name: "Carolina Horse Park CDE",                     type: "Equine Competition" },
    { date: "May 7–9",   name: "War Horse Event Series",                      type: "Equine Schooling" },
    { date: "May 15–16", name: "Regional Drive",                              type: "Equine Training" },
    { date: "May 20–23", name: "Triangle Farms Sandhills Classic A (Rental)", type: "Equine Competition" },
    { date: "May 28–30", name: "Sedgefield at the Park",                      type: "Equine Competition" },
  ]},
  { month: "June 2027", events: [
    { date: "Jun 11–13", name: "War Horse Event Series",       type: "Equine Schooling", note: "Tentative — may run Jun 4–6" },
    { date: "Jun 18–20", name: "Sedgefield at the Park",      type: "Equine Competition" },
    { date: "Jun 29–30", name: "NCHJA Annual Show",           type: "Equine Competition", note: "Tentative" },
  ]},
  { month: "July 2027", events: [
    { date: "Jul 1–4",   name: "NCHJA Annual Show",           type: "Equine Competition", note: "Tentative" },
    { date: "Jul 9–11",  name: "War Horse Event Series",      type: "Equine Schooling" },
    { date: "Jul 16–18", name: "Sedgefield at the Park",     type: "Equine Competition" },
  ]},
  { month: "August 2027", events: [
    { date: "Aug 13–15", name: "Five Points Horse Trials",   type: "Equine Competition" },
    { date: "Aug 20–22", name: "Sedgefield at the Park",     type: "Equine Competition" },
  ]},
  { month: "September 2027", events: [
    { date: "Sep 2–5",   name: 'Sedgefield at the Park "A" Show',   type: "Equine Competition" },
    { date: "Sep 10–12", name: "War Horse Event Series",             type: "Equine Schooling" },
    { date: "Sep 17–19", name: "NCDCTA Dressage Show (Rental)",     type: "Equine Competition", note: "Tentative" },
    { date: "Sep 24–26", name: "Sedgefield at the Park",            type: "Equine Competition" },
  ]},
  { month: "October 2027", events: [
    { date: "Oct 1–3",   name: "NCHJA C Finals (Rental)",          type: "Equine Competition" },
    { date: "Oct 8–10",  name: "War Horse Event Series",            type: "Equine Schooling" },
    { date: "Oct 15–17", name: "NCDCTA Dressage Show (Rental)",    type: "Equine Competition" },
    { date: "Oct 29–31", name: "Sedgefield at the Park",           type: "Equine Competition" },
  ]},
  { month: "November 2027", events: [
    { date: "Nov 5–7",   name: "War Horse Event Series Championship", type: "Equine Competition" },
    { date: "Nov 7",     name: "Volunteer Appreciation Luncheon",    type: "Community Event" },
    { date: "Nov 13–14", name: "Dressage at the Park (Rental)",     type: "Equine Competition" },
  ]},
  { month: "December 2027", events: [
    { date: "Dec 4–5",   name: 'Sedgefield "C" Show',               type: "Equine Competition" },
  ]},
];

export function EventCalendar({
  theme = "dark",
  showHeader = true,
  compact = false,
  breadcrumb,
  accentColor,
  initialSlugFilter,
  showPastEvents = false,
}: EventCalendarProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  const t = theme === "dark" ? dark : theme === "blue" ? blue : light;
  const barColor = accentColor ?? t.label;

  const now = new Date(); now.setHours(0, 0, 0, 0);
  const fourDaysAgo = new Date(now); fourDaysAgo.setDate(now.getDate() - 4);

  function isVisible(e: typeof competitorEvents[number]) {
    if (e.cancelled) return true; // keep cancelled events visible on the full calendar
    const end = new Date(e.endDate ?? e.startDate ?? "");
    const d = isNaN(end.getTime()) ? parseStartDate(e.date) : end;
    return d >= fourDaysAgo;
  }

  const baseEvents = (initialSlugFilter
    ? competitorEvents.filter((e) => e.slug.startsWith(initialSlugFilter))
    : competitorEvents
  ).filter(isVisible);

  function getEventStartMs(e: typeof competitorEvents[number]): number {
    const d = new Date(e.startDate ?? "");
    if (!isNaN(d.getTime())) return d.getTime();
    return parseStartDate(e.date).getTime();
  }

  const displayEvents = compact
    ? getNextEvents(3)
    : (activeCategory === "All"
      ? baseEvents
      : baseEvents.filter((e) => e.category === activeCategory)
    ).sort((a, b) => getEventStartMs(a) - getEventStartMs(b));

  const allBaseEvents = (initialSlugFilter
    ? competitorEvents.filter((e) => e.slug.startsWith(initialSlugFilter))
    : competitorEvents
  );

  const pastEvents = showPastEvents
    ? allBaseEvents
        .filter((e) => {
          if (e.cancelled) return false;
          return getActualEndDate(e) < fourDaysAgo;
        })
        .filter((e) => activeCategory === "All" || e.category === activeCategory)
        .sort((a, b) => getActualEndDate(b).getTime() - getActualEndDate(a).getTime())
    : [];

  // Shared intro block: breadcrumb → tagline → color bar
  const introBlock = (
    <div className="mb-10">
      {breadcrumb && (
        <div className="flex items-center gap-2 mb-4">
          <Link
            to="/"
            style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: t.meta, letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none", opacity: 0.7 }}
          >
            Home
          </Link>
          <ChevronRight size={10} style={{ opacity: 0.4, color: t.meta }} />
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: barColor, letterSpacing: "0.12em", textTransform: "uppercase" }}>
            {breadcrumb}
          </span>
        </div>
      )}
      {/* Get Involved title */}
      <div className="mb-6">
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: barColor, letterSpacing: "0.22em", textTransform: "uppercase", opacity: 0.8 }}>Join Our Community</span>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700, color: t.heading, lineHeight: 1.1, marginTop: "8px" }}>Get Involved</h2>
      </div>

      {/* 4 major navigation image cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {[
          { label: "For Competitors",          sub: "Enter, compete & win",          images: [imgComp1, imgComp2, imgComp3, imgComp4], href: "/competitors", imgPos: "center 40%" },
          { label: "Non-Equestrian & Community", sub: "Events for everyone",          images: [imgComm1, imgComm2, imgComm3, imgComm4], href: "/events/non-equestrian", imgPos: "center 40%" },
          { label: "Educational Programs",     sub: "Learn & develop your skills",   images: [imgEdu1, imgEdu2, imgEdu3, imgEdu4],    href: "/about#impact", imgPos: "center 35%" },
          { label: "Support our Mission",       sub: "Volunteer, sponsor & give",     images: [imgSupport1, imgSupport2, imgSupport3, imgSupport4], href: "/support", imgPos: "center 35%" },
        ].map(({ label, sub, images, href, imgPos }) => (
          <Link key={label} to={href} style={{ textDecoration: "none" }}>
            <motion.div
              className="relative overflow-hidden"
              style={{ borderRadius: "12px", height: "220px", cursor: "pointer" }}
              whileHover="hover"
              initial="rest"
            >
              {/* Slideshow background photos */}
              <SlideshowBg images={images} imgPos={imgPos} />
              {/* Gradient overlays */}
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,10,9,0.88) 0%, rgba(8,10,9,0.45) 50%, rgba(8,10,9,0.15) 100%)" }} />
              <motion.div
                variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
                transition={{ duration: 0.25 }}
                style={{ position: "absolute", inset: 0, background: `linear-gradient(to top, ${barColor}99 0%, transparent 60%)` }}
              />
              {/* Text */}
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "18px 20px" }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px", color: "rgba(255,255,255,0.55)", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "5px" }}>{sub}</div>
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

      {/* 2027 Tentative Schedule button */}
      <div className="flex justify-center mb-10">
        <button
          onClick={() => setShowScheduleModal(true)}
          className="inline-flex items-center gap-3 px-7 py-4 transition-all duration-200"
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: "13px",
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            border: `1px solid ${barColor}`,
            borderRadius: "8px",
            color: barColor,
            background: "transparent",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = barColor; e.currentTarget.style.color = theme === "dark" ? "var(--forest)" : "#fff"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = barColor; }}
        >
          <Calendar size={15} />
          View Tentative 2027 Event Schedule
          <ChevronRight size={15} />
        </button>
      </div>

      {/* 2027 Schedule Modal */}
      {showScheduleModal && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)" }}
          onClick={(e) => { if (e.target === e.currentTarget) setShowScheduleModal(false); }}
        >
          <div
            ref={modalRef}
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto"
            style={{ background: "#0f1a13", border: "1px solid rgba(201,168,76,0.25)", borderRadius: "16px" }}
          >
            {/* Modal header */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-8 py-5" style={{ background: "#0f1a13", borderBottom: "1px solid rgba(201,168,76,0.15)" }}>
              <div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "var(--gold)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "4px" }}>
                  Tentative
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", fontWeight: 700, color: "var(--cream)", lineHeight: 1.1 }}>
                  2027 Event Schedule
                </h3>
              </div>
              <button
                onClick={() => setShowScheduleModal(false)}
                className="flex items-center justify-center w-9 h-9 transition-opacity duration-150 hover:opacity-70"
                style={{ borderRadius: "50%", border: "1px solid rgba(201,168,76,0.25)", background: "transparent", cursor: "pointer", color: "var(--cream)", flexShrink: 0 }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Schedule list */}
            <div className="px-8 py-6 flex flex-col gap-8">
              {schedule2027.map(({ month, events }) => (
                <div key={month}>
                  <div className="flex items-center gap-4 mb-4">
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: "var(--gold)", letterSpacing: "0.18em", textTransform: "uppercase", flexShrink: 0 }}>
                      {month}
                    </span>
                    <div className="flex-1 h-px" style={{ background: "rgba(201,168,76,0.15)" }} />
                  </div>
                  <div className="flex flex-col gap-2">
                    {events.map((ev, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-4 py-3 px-4"
                        style={{ borderRadius: "8px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(201,168,76,0.08)" }}
                      >
                        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: "var(--gold)", flexShrink: 0, paddingTop: "2px", minWidth: "72px" }}>
                          {ev.date}
                        </div>
                        <div className="flex-1">
                          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", fontWeight: 600, color: "var(--cream)", lineHeight: 1.3 }}>
                            {ev.name}
                          </div>
                          <div className="flex flex-wrap items-center gap-2 mt-1">
                            <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "11px", color: "rgba(240,235,224,0.45)", letterSpacing: "0.05em" }}>
                              {ev.type}
                            </span>
                            {"note" in ev && ev.note && (
                              <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "11px", color: "rgba(201,168,76,0.6)", fontStyle: "italic" }}>
                                — {ev.note}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: "rgba(240,235,224,0.35)", textAlign: "center", paddingTop: "8px" }}>
                Schedule is tentative and subject to change. 102 events total. Last updated October 2026.
              </p>
            </div>
          </div>
        </div>
      )}

      <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "30px", fontWeight: 600, color: t.heading, lineHeight: 1.3 }}>
        Your Guide to Events at the Park – Plan, Participate, Spectate!
      </p>
      <div className="mt-5 w-full h-[7px] rounded-sm" style={{ background: barColor }} />
    </div>
  );

  return (
    <section id="events" className="py-24 px-6 md:px-16 max-w-7xl mx-auto">
      {(compact || breadcrumb) && introBlock}

      {/* Compact: heading row + "View Full Calendar" link */}
      {compact && (
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: t.label, letterSpacing: "0.2em", textTransform: "uppercase" }}>
              2027 Season
            </span>
            <h2 className="mt-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: t.heading, lineHeight: 1.1 }}>
              Upcoming Events
            </h2>
          </div>
          <Link
            to="/events"
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: "13px",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: t.btnColor,
              border: `1px solid ${t.btnBorder}`,
              borderRadius: "6px",
              padding: "10px 24px",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              flexShrink: 0,
              background: "transparent",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = t.btnHoverBg; e.currentTarget.style.color = t.btnHoverColor; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = t.btnColor; }}
          >
            View Full Calendar <ChevronRight size={15} />
          </Link>
        </div>
      )}

      {/* Full calendar: heading + filter tabs */}
      {!compact && showHeader && (
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: t.label, letterSpacing: "0.2em", textTransform: "uppercase" }}>
              2027 Season
            </span>
            <h2 className="mt-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: t.heading, lineHeight: 1.1 }}>
              Upcoming Events
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-4 py-2 transition-all duration-200"
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: "12px",
                  fontWeight: 500,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  borderRadius: "6px",
                  background: activeCategory === cat ? t.filterActiveBg : "transparent",
                  color: activeCategory === cat ? t.filterActiveColor : t.filterIdleColor,
                  border: `1px solid ${activeCategory === cat ? t.filterActiveBg : t.filterIdleBorder}`,
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* No heading (EventsPage — SubPageHero above handles the title): filter tabs only */}
      {!compact && !showHeader && (
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-4 py-2 transition-all duration-200"
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: "12px",
                fontWeight: 500,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                borderRadius: "6px",
                background: activeCategory === cat ? t.filterActiveBg : "transparent",
                color: activeCategory === cat ? t.filterActiveColor : t.filterIdleColor,
                border: `1px solid ${activeCategory === cat ? t.filterActiveBg : t.filterIdleBorder}`,
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Events grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={compact ? "compact" : activeCategory}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {displayEvents.map((event) => {
            const img = eventImages[event.slug];

            if (event.cancelled) {
              return (
                <div
                  key={event.id}
                  className="overflow-hidden"
                  style={{
                    background: t.cancelledBg,
                    border: `1px solid ${t.cancelledBorder}`,
                    borderRadius: "8px",
                    opacity: 0.5,
                  }}
                >
                  <div className="relative h-48 overflow-hidden">
                    {img && (
                      <img
                        src={img}
                        alt={event.name}
                        className="w-full h-full object-cover"
                        style={{ filter: "grayscale(1)", opacity: 0.4 }}
                      />
                    )}
                    <div className="absolute top-3 left-3 px-2 py-1" style={{ background: "#999", fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "#fff", letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: "6px" }}>
                      Cancelled
                    </div>
                  </div>
                  <div className="p-5">
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: t.cancelledText, letterSpacing: "0.12em", textTransform: "uppercase" }}>{event.category}</span>
                    <h3 className="mt-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 600, color: t.cancelledText, lineHeight: 1.3, textDecoration: "line-through" }}>{event.name}</h3>
                    <p className="mt-2" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: t.cancelledText }}>{event.date}</p>
                  </div>
                </div>
              );
            }

            return (
              <motion.div
                key={event.id}
                className="relative overflow-hidden cursor-pointer group"
                style={{
                  background: t.cardBg,
                  border: `1px solid ${hoveredId === event.id ? t.cardBorderHover : t.cardBorderIdle}`,
                  borderRadius: "8px",
                  boxShadow: t.cardShadow,
                  transition: "border-color 0.2s",
                }}
                onMouseEnter={() => setHoveredId(event.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Image */}
                <div className="relative overflow-hidden h-48" style={event.imageFit === "contain" ? { background: "#fff" } : event.slug.startsWith("sedgefield") ? { background: "#4a7c59" } : undefined}>
                  {img ? (
                    <ImageWithFallback
                      src={img}
                      alt={event.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      style={{ objectFit: event.imageFit ?? "cover", padding: event.imageFit === "contain" ? "12px" : undefined }}
                    />
                  ) : (
                    <div className="w-full h-full" style={{ background: event.accentColor + "33" }} />
                  )}
                  {event.imageFit !== "contain" && !event.slug.startsWith("sedgefield") && <div className="absolute inset-0" style={{ background: t.overlay }} />}
                  {event.featured && (
                    <div
                      className="absolute top-3 left-3 px-2 py-1"
                      style={{
                        background: t.featuredBg,
                        fontFamily: "'Space Mono', monospace",
                        fontSize: "10px",
                        color: t.featuredColor,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        borderRadius: "6px",
                      }}
                    >
                      Featured
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  <span
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "10px",
                      color: t.categoryLabel,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                    }}
                  >
                    {event.series}
                  </span>

                  <h3
                    className="mt-1 mb-3"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "18px",
                      fontWeight: 600,
                      color: t.cardHeading,
                      lineHeight: 1.3,
                    }}
                  >
                    {event.name}
                  </h3>

                  <div className="flex flex-col gap-1.5 mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar size={12} color={t.icon} />
                      <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: t.meta }}>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={12} color={t.icon} />
                      <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: t.meta }}>{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {event.rating === "Education Event" ? <GraduationCap size={12} color={t.icon} /> : <Trophy size={12} color={t.icon} />}
                      <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: t.meta }}>{event.rating}</span>
                    </div>
                  </div>


                  <Link
                    to={`/events/${event.slug}`}
                    className="w-full flex items-center justify-center gap-2 py-3 transition-all duration-200"
                    style={{
                      border: `1px solid ${t.btnBorder}`,
                      color: t.btnColor,
                      fontFamily: "'Outfit', sans-serif",
                      fontSize: "12px",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      borderRadius: "6px",
                      background: "transparent",
                      textDecoration: "none",
                      display: "flex",
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = t.btnHoverBg; e.currentTarget.style.color = t.btnHoverColor; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = t.btnColor; }}
                  >
                    Learn More <ChevronRight size={14} />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Past Events */}
      {showPastEvents && pastEvents.length > 0 && (
        <div className="mt-16">
          <div className="flex items-center gap-6 mb-10">
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 700, color: t.heading, lineHeight: 1.1, flexShrink: 0 }}>
              Past Events
            </h2>
            <div className="flex-1 h-px" style={{ background: `linear-gradient(to right, ${barColor}50, transparent)` }} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pastEvents.map((event) => {
              const img = eventImages[event.slug];
              return (
                <div
                  key={event.id}
                  className="relative overflow-hidden group"
                  style={{
                    background: t.cardBg,
                    border: `1px solid ${t.cardBorderIdle}`,
                    borderRadius: "8px",
                    opacity: 0.8,
                  }}
                >
                  <div className="relative overflow-hidden h-48">
                    {img ? (
                      <img
                        src={img}
                        alt={event.name}
                        className="w-full h-full object-cover"
                        style={{ filter: "grayscale(0.4)" }}
                      />
                    ) : (
                      <div className="w-full h-full" style={{ background: event.accentColor + "22" }} />
                    )}
                    <div className="absolute inset-0" style={{ background: t.overlay }} />
                    <div className="absolute top-3 left-3 px-2 py-1" style={{ background: "rgba(0,0,0,0.45)", fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "rgba(255,255,255,0.75)", letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: "6px" }}>
                      Past Event
                    </div>
                  </div>
                  <div className="p-5">
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: t.categoryLabel, letterSpacing: "0.12em", textTransform: "uppercase" }}>
                      {event.series}
                    </span>
                    <h3 className="mt-1 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 600, color: t.cardHeading, lineHeight: 1.3 }}>
                      {event.name}
                    </h3>
                    <div className="flex flex-col gap-1.5 mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar size={12} color={t.icon} />
                        <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: t.meta }}>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={12} color={t.icon} />
                        <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: t.meta }}>{event.location}</span>
                      </div>
                    </div>
                    <Link
                      to={`/events/${event.slug}`}
                      className="w-full flex items-center justify-center gap-2 py-3 transition-all duration-200"
                      style={{ border: `1px solid ${t.btnBorder}`, color: t.btnColor, fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: "6px", background: "transparent", textDecoration: "none", display: "flex" }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = t.btnHoverBg; e.currentTarget.style.color = t.btnHoverColor; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = t.btnColor; }}
                    >
                      View Details <ChevronRight size={14} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
