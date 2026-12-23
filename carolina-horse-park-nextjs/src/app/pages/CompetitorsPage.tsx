import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router";
import { CheckCircle2, Download, MapPin, ChevronRight, ChevronDown, X, ZoomIn, ChevronLeft, Calendar } from "lucide-react";
import { SubPageHero } from "../components/SubPageHero";
import { EventCalendar, schedule2027 } from "../components/EventCalendar";
import { PageIntroBlock } from "../components/PageIntroBlock";
import { SponsorsSection } from "../components/SponsorsAndFooter";

const facilityMapPdf = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/WHES-CHP-Map.pdf";

const ACCENT = "#688EB4";
const COMP_DARK = "#0b1624";   // dark navy for all dark sections in the Competitors area
const BG = "#f0ece0";
const HEADING = "#1a2b1f";
const BODY = "rgba(26,43,31,0.65)";
const CARD = "#ffffff";
const BORDER = `${ACCENT}40`;


const stablingImg = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/IMG_9514-scaled.webp";
const healthImg   = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/656826614_1674840767081169_3769776342373172943_n.webp";

const faqs = [
  { q: "When does stabling open for reservations?", a: "Stabling reservations open 8 weeks before each event. You'll receive an email notification when booking opens for events you're entered in." },
  { q: "What documents do I need to compete?", a: "All horses must have a current Coggins (within 12 months). Riders must hold a current USEF or USEA membership for rated competitions." },
  { q: "Is there hook-up available for living quarters trailers?", a: "Yes — electric hook-up is available for LQ trailers at an additional nightly fee. Water is available throughout the grounds." },
  { q: "Where do horse trailers enter the property?", a: "All horse trailers must use the Calloway Road entrance. Please do not use the Montrose Road main entrance with trailers." },
];


export function CompetitorsPage() {
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const scheduleModalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (!hash) return;
      // Wait for page to fully render before scrolling
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 200);
    };

    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, []);

  return (
    <div style={{ background: BG }}>
      <SubPageHero
        label="Competitor Hub"
        title="Everything You Need to Compete"
        subtitle="Entries, stabling, maps, results, documents, and all resources for competing at Carolina Horse Park."
        accentColor={ACCENT}
        breadcrumb="Competitors"
        hideBreadcrumb
        videoId="1222425109"
        minHeight="480px"
      />
      <PageIntroBlock
        crumbs={[{ label: "Competitors" }]}
        tagline="Your Guide to Competing at the Park – Enter, Stable, Succeed!"
        accentColor="#101B26"
      />

      {/* ── Event Calendar — full 18-event schedule ── */}
      <div id="results" style={{ background: COMP_DARK }}>
        <EventCalendar theme="blue" />

        {/* 2027 Tentative Schedule button */}
        <div className="flex justify-center pb-(--section-space) -mt-8">
          <button
            onClick={() => setShowScheduleModal(true)}
            className="inline-flex items-center gap-3 px-7 py-4 transition-all duration-200"
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: "13px",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              border: `1px solid ${ACCENT}`,
              borderRadius: "8px",
              color: ACCENT,
              background: "transparent",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = ACCENT; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = ACCENT; }}
          >
            <Calendar size={15} />
            View Tentative 2027 Event Schedule
            <ChevronRight size={15} />
          </button>
        </div>
      </div>

      {/* 2027 Schedule Modal */}
      {showScheduleModal && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)" }}
          onClick={(e) => { if (e.target === e.currentTarget) setShowScheduleModal(false); }}
        >
          <div
            ref={scheduleModalRef}
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto"
            style={{ background: "#0b1624", border: `1px solid ${ACCENT}40`, borderRadius: "16px" }}
          >
            {/* Modal header */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-8 py-5" style={{ background: "#0b1624", borderBottom: `1px solid ${ACCENT}20` }}>
              <div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "4px" }}>
                  Tentative
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", fontWeight: 700, color: "var(--cream)", lineHeight: 1.1 }}>
                  2027 Event Schedule
                </h3>
              </div>
              <button
                onClick={() => setShowScheduleModal(false)}
                className="flex items-center justify-center w-9 h-9 transition-opacity duration-150 hover:opacity-70"
                style={{ borderRadius: "50%", border: `1px solid ${ACCENT}40`, background: "transparent", cursor: "pointer", color: "var(--cream)", flexShrink: 0 }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Schedule list */}
            <div className="px-8 py-6 flex flex-col gap-8">
              {schedule2027.map(({ month, events }) => (
                <div key={month}>
                  <div className="flex items-center gap-4 mb-4">
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: ACCENT, letterSpacing: "0.18em", textTransform: "uppercase", flexShrink: 0 }}>
                      {month}
                    </span>
                    <div className="flex-1 h-px" style={{ background: `${ACCENT}25` }} />
                  </div>
                  <div className="flex flex-col gap-2">
                    {events.map((ev, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-4 py-3 px-4"
                        style={{ borderRadius: "8px", background: "rgba(104,142,180,0.06)", border: `1px solid ${ACCENT}18` }}
                      >
                        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: ACCENT, flexShrink: 0, paddingTop: "2px", minWidth: "72px" }}>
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
                            {ev.note && (
                              <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "11px", color: `${ACCENT}90`, fontStyle: "italic" }}>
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
                Schedule is tentative and subject to change. {schedule2027.reduce((total, { events }) => total + events.length, 0)} events listed.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ── Interactive Facilities Map ── */}
      <section id="interactive-facilities-map" style={{ background: COMP_DARK }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-(--section-space)">
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase" }}>
            Navigate the Park
          </span>
          <h2 className="mt-2 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "var(--cream)", lineHeight: 1.1 }}>
            Interactive Facilities Map
          </h2>
          <p style={{ maxWidth: "720px", fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: "rgba(240,235,224,0.62)", lineHeight: 1.8 }}>
            Find arenas, permanent barns, parking, restrooms, AEDs, cross-country landmarks, and other facilities before you arrive.
          </p>
          <Link
            to="/visit/interactive-facilities-map"
            className="inline-flex items-center gap-2 mt-7 px-6 py-3"
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              textDecoration: "none",
              color: COMP_DARK,
              background: ACCENT,
              borderRadius: "6px",
            }}
          >
            Open Interactive Map
            <ChevronRight size={15} />
          </Link>
        </div>
      </section>

      {/* ── Stabling & Venue — cream ── */}
      <div id="stabling" className="max-w-7xl mx-auto px-6 md:px-16 pt-(--section-space) pb-0">
        <div className="grid md:grid-cols-2 gap-10 mb-(--section-space)">
          <div>
            <h2 className="mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", fontWeight: 700, color: HEADING }}>Stabling & Venue</h2>
            <p className="mb-5" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, lineHeight: 1.8 }}>
              Carolina Horse Park offers 192 permanent stalls with excellent ventilation, water access, and wash racks. Stabling assignments are emailed 7 days before each event.
            </p>
            {[
              "192 permanent stalls on-site",
              "Electric hook-up for LQ trailers",
              "Multiple wash rack stations",
              "Proximity to all competition arenas",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 mb-3">
                <CheckCircle2 size={15} color={ACCENT} />
                <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: HEADING }}>{item}</span>
              </div>
            ))}
            <p className="mt-5" style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: BODY, letterSpacing: "0.08em" }}>
              ⚠ Horse trailers: use Calloway Road entrance only.
            </p>
          </div>
          <div className="overflow-hidden" style={{ borderRadius: "8px", border: `1px solid ${BORDER}` }}>
            <img
              src={stablingImg}
              alt="Stabling at Carolina Horse Park"
              className="w-full h-full object-cover"
              style={{ minHeight: "280px" }}
            />
          </div>
        </div>
      </div>

      {/* ── Horse Health Forms — cream ── */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-(--section-space)">

        {/* Horse Health Forms & Documentation */}
        <div className="grid md:grid-cols-2 gap-10 mb-(--section-space) items-center">

          {/* Image — left, fills full height of content column */}
          <div className="overflow-hidden" style={{ borderRadius: "8px", border: `1px solid ${BORDER}` }}>
            <img
              src={healthImg}
              alt="Horse health documentation"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </div>

          {/* Content — right */}
          <div>
            <h2 className="mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", fontWeight: 700, color: HEADING }}>
              Horse Health Forms & Documentation
            </h2>
            <p className="mb-6" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, lineHeight: 1.8 }}>
              Carolina Horse Park requires current health documentation for all horses to help maintain a safe competition environment.
            </p>

            {[
              { label: "Negative Coggins",      detail: "Valid within 12 months"                                             },
              { label: "Vaccination Records",   detail: "Current EHV-1/EHV-4 & Equine Influenza vaccines per USEF protocol" },
              { label: "Health Certificate",    detail: "CVI may be required for out-of-state horses"                       },
              { label: "Required Before Entry", detail: "All documentation must be current before arrival"                  },
              { label: "Equine Health",         detail: "Policies help protect horses and riders during events"              },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-3 mb-4">
                <div className="flex-shrink-0 mt-0.5">
                  <CheckCircle2 size={16} color={ACCENT} />
                </div>
                <div>
                  <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", fontWeight: 600, color: HEADING }}>
                    {item.label}:
                  </span>{" "}
                  <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: BODY }}>
                    {item.detail}
                  </span>
                </div>
              </div>
            ))}

            <div
              className="mt-6 p-4 flex items-start gap-3"
              style={{ background: `${ACCENT}10`, border: `1px solid ${ACCENT}30`, borderRadius: "8px", borderLeft: `3px solid ${ACCENT}` }}
            >
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: BODY, lineHeight: 1.7 }}>
                ⚠ <strong style={{ color: HEADING }}>Out-of-state horses:</strong> Check current state requirements for CVI documentation.
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* ── Venue Maps — below Horse Health ── */}
      <div id="maps"><VenueMapsSection /></div>

      {/* ── Lodging Accommodation Partners ── */}
      <LodgingPartnersSection />

      {/* ── Expanding Gallery — full width ── */}
      <ExpandingGallery />

      {/* FAQ — dark navy competitors palette */}
      <div style={{ background: COMP_DARK }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-(--section-space)">
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: "var(--gold)", letterSpacing: "0.2em", textTransform: "uppercase" }}>
            Need Help?
          </span>
          <h2
            className="mt-2 mb-10"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 700, color: "var(--cream)", lineHeight: 1.1 }}
          >
            Frequently Asked Questions
          </h2>

          <div className="flex flex-col gap-3">
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: i * 0.06 }}
                  viewport={{ once: true }}
                  style={{
                    background: isOpen ? "rgba(104,142,180,0.13)" : "rgba(255,255,255,0.04)",
                    border: `1px solid ${isOpen ? "rgba(201,168,76,0.4)" : "rgba(201,168,76,0.12)"}`,
                    borderRadius: "8px",
                    borderLeft: `3px solid ${isOpen ? "var(--gold)" : "rgba(201,168,76,0.25)"}`,
                    transition: "background 0.25s, border-color 0.25s",
                    overflow: "hidden",
                  }}
                >
                  {/* Question row */}
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                    className="w-full flex items-center justify-between gap-4 text-left px-6 py-5"
                    style={{ background: "transparent", border: "none", cursor: "pointer" }}
                  >
                    <span
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "16px",
                        fontWeight: 600,
                        color: isOpen ? "var(--cream)" : "rgba(240,236,224,0.75)",
                        lineHeight: 1.4,
                        transition: "color 0.2s",
                      }}
                    >
                      {faq.q}
                    </span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      style={{ flexShrink: 0 }}
                    >
                      <ChevronDown size={18} color={isOpen ? "var(--gold)" : "rgba(201,168,76,0.5)"} />
                    </motion.div>
                  </button>

                  {/* Answer — animated */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        style={{ overflow: "hidden" }}
                      >
                        <div
                          className="px-6 pb-5"
                          style={{
                            fontFamily: "'Outfit', sans-serif",
                            fontSize: "14px",
                            color: "var(--muted-foreground)",
                            lineHeight: 1.8,
                            borderTop: "1px solid rgba(201,168,76,0.12)",
                            paddingTop: "16px",
                          }}
                        >
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Sponsors ── */}
      <SponsorsSection />
    </div>
  );
}

// ── Venue Maps ───────────────────────────────────────────────────────────────

const facilityZones = [
  { name: "Main Arena",           dot: "#4a7c59",  tag: "Hunter / Jumper",  desc: "Primary competition ring, in-gate, and schooling warm-up areas." },
  { name: "Grand Prix Field",     dot: "#4a7c59",  tag: "Jumper",           desc: "Outdoor Grand Prix course and open-field jumper ring." },
  { name: "Dressage Ring A & B",  dot: "#8B6BAE",  tag: "Dressage",         desc: "USEF/USDF rings with premium footing and full warm-up corridor." },
  { name: "Cross-Country Course", dot: ACCENT,     tag: "Eventing",         desc: "Full USEA XC layout including water complex and technical complexes." },
  { name: "Stabling Barns",       dot: "#c9810c",  tag: "On-Site",          desc: "192 permanent stalls — ventilated with wash racks and water." },
  { name: "Competitor Parking",   dot: "#a0a092",  tag: "Logistics",        desc: "Designated trailer staging, LQ hook-up, and day-use vehicle lots." },
];

const distances = [
  { place: "Raeford, NC",        dist: "6 mi"  },
  { place: "Southern Pines, NC", dist: "18 mi" },
  { place: "Fayetteville, NC",   dist: "22 mi" },
  { place: "Charlotte, NC",      dist: "95 mi" },
  { place: "Raleigh, NC",        dist: "85 mi" },
];

function VenueMapsSection() {
  return (
    <section style={{ background: COMP_DARK, position: "relative", overflow: "hidden" }}>

      <style>{`
        .venue-zone-card {
          transition: transform 0.35s cubic-bezier(0.4,0,0.2,1),
                      box-shadow 0.35s cubic-bezier(0.4,0,0.2,1),
                      background 0.35s ease,
                      border-color 0.35s ease;
          cursor: default;
        }
        .venue-zone-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 18px 40px rgba(0,0,0,0.45);
          background: rgba(255,255,255,0.09) !important;
        }
        .venue-dist-row {
          transition: background 0.2s ease;
          border-radius: 6px;
        }
        .venue-dist-row:hover {
          background: rgba(104,142,180,0.12);
        }
        .venue-map-link {
          transition: color 0.2s ease, letter-spacing 0.2s ease;
          text-decoration: none;
        }
        .venue-map-link:hover {
          color: #C9A84C !important;
          letter-spacing: 0.13em !important;
        }
      `}</style>

      {/* Subtle radial glow behind the map */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "10%",
          left: "30%",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${ACCENT}18 0%, transparent 70%)`,
          pointerEvents: "none",
          filter: "blur(60px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-16 py-(--section-space)" style={{ position: "relative", zIndex: 1 }}>

        {/* ── Section header ── */}
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <span style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "10px",
            color: "var(--gold)",
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            display: "block",
            marginBottom: "14px",
          }}>
            Getting Here & Around
          </span>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 700,
            color: "var(--cream)",
            lineHeight: 1.05,
            maxWidth: "640px",
            marginBottom: "20px",
          }}>
            Venue Maps &<br />Directions
          </h2>
          {/* accent rule */}
          <div style={{
            width: "72px",
            height: "4px",
            borderRadius: "2px",
            background: `linear-gradient(90deg, ${ACCENT}, ${ACCENT}55)`,
          }} />
          <p style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: "15px",
            color: "var(--muted-foreground)",
            lineHeight: 1.8,
            maxWidth: "520px",
            marginTop: "18px",
          }}>
            Carolina Horse Park spans 317 acres in the Sandhills of North Carolina — use the interactive map and zone legend below to navigate the facility.
          </p>
          <a
            href={facilityMapPdf}
            target="_blank"
            rel="noopener noreferrer"
            download="CHP-Map.pdf"
            className="inline-flex items-center gap-2 mt-6 px-5 py-2.5"
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              textDecoration: "none",
              color: COMP_DARK,
              background: "#C9A84C",
              borderRadius: "6px",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "#dab95c"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "#C9A84C"; }}
          >
            <Download size={13} />
            Download Facility Map (PDF)
          </a>
        </motion.div>

        {/* ── Map + sidebar ── */}
        <div className="grid lg:grid-cols-5 gap-8 mb-14 items-stretch">

          {/* Map — 3 cols */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            style={{
              position: "relative",
              borderRadius: "14px",
              overflow: "hidden",
              border: `1px solid ${ACCENT}40`,
              boxShadow: `0 0 0 1px rgba(255,255,255,0.06), 0 24px 64px rgba(0,0,0,0.55)`,
              minHeight: "460px",
            }}
          >
            {/* Top label bar */}
            <div style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              zIndex: 3,
              padding: "10px 16px",
              background: "linear-gradient(180deg, rgba(8,10,9,0.85) 0%, transparent 100%)",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}>
              <MapPin size={12} color={ACCENT} />
              <span style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "10px",
                color: "rgba(240,235,224,0.75)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
              }}>
                Carolina Horse Park · Raeford, NC
              </span>
            </div>

            <iframe
              title="Carolina Horse Park Location"
              src="https://maps.google.com/maps?q=Carolina+Horse+Park,+Raeford,+NC+28376&t=&z=14&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, display: "block", minHeight: "460px", filter: "saturate(0.85) brightness(0.95)" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

          </motion.div>

          {/* Sidebar — 2 cols */}
          <motion.div
            className="lg:col-span-2 flex flex-col gap-4"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            viewport={{ once: true }}
          >
            {/* Address card */}
            <div style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "12px",
              padding: "22px 22px 20px",
              backdropFilter: "blur(4px)",
            }}>
              <div style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "9px",
                color: ACCENT,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                marginBottom: "10px",
              }}>
                Mailing Address
              </div>
              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "20px",
                fontWeight: 700,
                color: "var(--cream)",
                lineHeight: 1.3,
                marginBottom: "6px",
              }}>
                Carolina Horse Park
              </div>
              <div style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: "14px",
                color: "var(--muted-foreground)",
                lineHeight: 1.8,
              }}>
                317 Acres Drive<br />
                Raeford, NC&nbsp;28376
              </div>
              <div style={{
                marginTop: "14px",
                paddingTop: "14px",
                borderTop: "1px solid rgba(255,255,255,0.07)",
                display: "flex",
                gap: "18px",
              }}>
                <div>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px", color: "var(--muted-foreground)", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "3px" }}>Phone</div>
                  <a href="tel:+19108751564" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "var(--cream)", textDecoration: "none" }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = "var(--gold)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = "var(--cream)"; }}>(910) 875-1564</a>
                </div>
                <div>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px", color: "var(--muted-foreground)", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "3px" }}>Email</div>
                  <a href="mailto:info@carolinahorsepark.com" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "var(--cream)", textDecoration: "none" }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = "var(--gold)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = "var(--cream)"; }}>info@carolinahorsepark.com</a>
                </div>
              </div>
              <a
                href="https://maps.google.com/?q=Carolina+Horse+Park,+Raeford,+NC+28376"
                target="_blank"
                rel="noopener noreferrer"
                className="venue-map-link inline-flex items-center gap-2"
                style={{
                  marginTop: "16px",
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "10px",
                  color: "#C9A84C",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  fontWeight: 600,
                }}
              >
                Open in Google Maps <ChevronRight size={11} />
              </a>
            </div>

            {/* Entrances card */}
            <div style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "12px",
              padding: "22px",
              backdropFilter: "blur(4px)",
            }}>
              <div style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "9px",
                color: ACCENT,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                marginBottom: "14px",
              }}>
                Entrances
              </div>
              <div className="flex flex-col gap-5">
                <div className="flex items-start gap-4">
                  <div style={{
                    flexShrink: 0,
                    width: "32px",
                    height: "32px",
                    borderRadius: "8px",
                    background: `${ACCENT}22`,
                    border: `1px solid ${ACCENT}40`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginTop: "2px",
                  }}>
                    <MapPin size={14} color={ACCENT} />
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, color: "var(--cream)", marginBottom: "3px" }}>
                      Passenger Vehicles
                    </div>
                    <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: "var(--muted-foreground)", lineHeight: 1.65 }}>
                      Main entrance via <span style={{ color: "var(--cream)", fontWeight: 500 }}>Montrose Road</span> — visitors, spectators & day guests.
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div style={{
                    flexShrink: 0,
                    width: "32px",
                    height: "32px",
                    borderRadius: "8px",
                    background: "rgba(201,129,12,0.15)",
                    border: "1px solid rgba(201,129,12,0.35)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginTop: "2px",
                  }}>
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", fontWeight: 700, color: "#c9810c" }}>!</span>
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, color: "var(--cream)", marginBottom: "3px" }}>
                      Horse Trailers & RVs
                    </div>
                    <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: "var(--muted-foreground)", lineHeight: 1.65 }}>
                      All trailers must use <span style={{ color: "#c9810c", fontWeight: 500 }}>Calloway Road</span>. Do not use Montrose Road with a trailer or LQ.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Distances card */}
            <div style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "12px",
              padding: "20px 22px",
              backdropFilter: "blur(4px)",
            }}>
              <div style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "9px",
                color: ACCENT,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                marginBottom: "12px",
              }}>
                Nearby Cities
              </div>
              <div className="flex flex-col gap-1">
                {distances.map((d) => (
                  <div key={d.place} className="venue-dist-row flex items-center justify-between px-2 py-2">
                    <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "rgba(240,235,224,0.75)" }}>
                      {d.place}
                    </span>
                    <span style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "11px",
                      color: ACCENT,
                      background: `${ACCENT}18`,
                      border: `1px solid ${ACCENT}30`,
                      borderRadius: "4px",
                      padding: "2px 8px",
                    }}>
                      {d.dist}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Facility Zone Legend ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <div className="flex items-end justify-between mb-8">
            <div>
              <div style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "9px",
                color: "var(--gold)",
                letterSpacing: "0.26em",
                textTransform: "uppercase",
                marginBottom: "8px",
              }}>
                On-Site Facilities
              </div>
              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.6rem",
                fontWeight: 700,
                color: "var(--cream)",
                lineHeight: 1.1,
              }}>
                Facility Areas
              </h3>
            </div>
            <div style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: "12px",
              color: "var(--muted-foreground)",
              textAlign: "right",
              lineHeight: 1.5,
              maxWidth: "220px",
            }}>
              317 acres of world-class<br />equestrian competition grounds
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {facilityZones.map((zone, i) => (
              <motion.div
                key={zone.name}
                className="venue-zone-card p-6"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.07, ease: "easeOut" }}
                viewport={{ once: true }}
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.09)",
                  borderLeft: `4px solid ${zone.dot}`,
                  borderRadius: "12px",
                }}
              >
                {/* Zone color dot + tag */}
                <div className="flex items-center gap-2 mb-4">
                  <div style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: zone.dot,
                    boxShadow: `0 0 8px ${zone.dot}99`,
                    flexShrink: 0,
                  }} />
                  <span style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "9px",
                    color: zone.dot,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    opacity: 0.9,
                  }}>
                    {zone.tag}
                  </span>
                </div>

                <div style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "var(--cream)",
                  lineHeight: 1.3,
                  marginBottom: "8px",
                }}>
                  {zone.name}
                </div>
                <div style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: "12px",
                  color: "var(--muted-foreground)",
                  lineHeight: 1.7,
                }}>
                  {zone.desc}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}

// ── Lodging Accommodation Partners ───────────────────────────────────────────

const lodgingLogo1 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2025-06-11-at-3.30.36_PM.webp";
const lodgingLogo2 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2025-06-20-at-1.42.08_PM.webp";
const lodgingLogo3 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2025-06-11-at-3.29.05_PM.webp";
const lodgingLogo4 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2025-06-11-at-3.35.50_PM.webp";
const lodgingLogo5 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Idlewild-Farm-Stays.webp";
const lodgingLogo6 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2025-06-11-at-3.28.12_PM.webp";

const lodgingPartners = [
  { name: "Hampton by Hilton",            img: lodgingLogo1 },
  { name: "TownePlace Suites Marriott",   img: lodgingLogo2 },
  { name: "Carolina Pine Inn",            img: lodgingLogo3 },
  { name: "MTRV Rentals",                 img: lodgingLogo4 },
  { name: "Idlewild Farm Stays",          img: lodgingLogo5 },
  { name: "Microtel by Wyndham",          img: lodgingLogo6 },
];

function LodgingPartnersSection() {
  return (
    <section style={{ background: BG }}>
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-(--section-space)">

        {/* Header — centered, no icons or decorative lines */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <span style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "10px",
            color: ACCENT,
            letterSpacing: "0.26em",
            textTransform: "uppercase",
            display: "block",
            marginBottom: "14px",
          }}>
            Our Valued
          </span>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(1.9rem, 3.5vw, 2.75rem)",
            fontWeight: 700,
            color: HEADING,
            lineHeight: 1.1,
            marginBottom: "20px",
          }}>
            Lodging Accommodation Partners
          </h2>
          <p style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: "15px",
            color: BODY,
            lineHeight: 1.8,
            maxWidth: "520px",
            margin: "0 auto",
          }}>
            We're grateful to our lodging partners for providing exceptional comfort and hospitality to our visitors.
          </p>
        </motion.div>

        {/* 3 × 2 logo cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {lodgingPartners.map((partner, i) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.07, ease: "easeOut" }}
              viewport={{ once: true }}
              className="flex items-center justify-center"
              style={{
                background: CARD,
                border: `1px solid rgba(26,43,31,0.09)`,
                borderRadius: "10px",
                padding: "28px 32px",
                height: "160px",
                boxShadow: "0 2px 16px rgba(26,43,31,0.05)",
                transition: "box-shadow 0.3s ease, border-color 0.3s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = `0 8px 32px rgba(104,142,180,0.18)`;
                (e.currentTarget as HTMLDivElement).style.borderColor = `${ACCENT}55`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 2px 16px rgba(26,43,31,0.05)";
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(26,43,31,0.09)";
              }}
            >
              <img
                src={partner.img}
                alt={partner.name}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  objectPosition: "center",
                  userSelect: "none",
                  pointerEvents: "none",
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Bottom thank-you line */}
        <p style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: "13px",
          color: BODY,
          textAlign: "center",
          fontStyle: "italic",
          letterSpacing: "0.02em",
        }}>
          Thank you for being a part of our community.
        </p>

      </div>
    </section>
  );
}

// ── Expanding Gallery ────────────────────────────────────────────────────────
const galleryPanels = [
  { id: 1, label: "Five Points Horse Trials",  img: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/imgi_75_2025FivePoints_22872-1024x820-1.webp" },
  { id: 2, label: "Cross-Country Course",       img: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/imgi_77_JENSEN-SouthernPinesCDECTDTTraining-003860.webp" },
  { id: 3, label: "War Horse Event Series",     img: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/imgi_80_2024-11-10CHP-WHESFullShoot-8372-1001x1024-1.webp" },
  { id: 4, label: "Dressage at the Park",       img: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/IMG_9512-scaled.webp" },
  { id: 5, label: "Sydney Elliott",             img: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/imgi_73_Sydney-Elliott.aCS1A8436.webp" },
];

function ExpandingGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  const open  = (i: number) => setLightboxIndex(i);
  const close = () => setLightboxIndex(null);
  const prev  = () => setLightboxIndex(i => i !== null ? (i - 1 + galleryPanels.length) % galleryPanels.length : null);
  const next  = () => setLightboxIndex(i => i !== null ? (i + 1) % galleryPanels.length : null);

  // keyboard nav
  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft")  prev();
    if (e.key === "ArrowRight") next();
    if (e.key === "Escape")     close();
  };

  return (
    <>
      {/* ── Thumbnail strip ── */}
      <div style={{ width: "100%", overflow: "hidden" }}>
        <div style={{ display: "flex", height: "480px", width: "100%" }}>
          {galleryPanels.map((panel, i) => (
            <div
              key={panel.id}
              onClick={() => open(i)}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                flex: 1,
                position: "relative",
                overflow: "hidden",
                cursor: "pointer",
                background: "#111a13",
              }}
            >
              <img
                src={panel.img}
                alt={panel.label}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center",
                  display: "block",
                  transition: "transform 0.5s cubic-bezier(0.4,0,0.2,1)",
                  transform: hovered === i ? "scale(1.04)" : "scale(1)",
                }}
              />

              {/* gradient overlay */}
              <div style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 55%)",
                transition: "opacity 0.3s ease",
                opacity: hovered === i ? 0.6 : 1,
              }} />

              {/* zoom icon */}
              <div style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: `translate(-50%,-50%) scale(${hovered === i ? 1 : 0.6})`,
                opacity: hovered === i ? 1 : 0,
                transition: "opacity 0.3s ease, transform 0.3s ease",
                background: "rgba(0,0,0,0.45)",
                borderRadius: "50%",
                width: "48px",
                height: "48px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backdropFilter: "blur(4px)",
              }}>
                <ZoomIn size={20} color="#f0ece0" />
              </div>

              {/* label */}
              <div style={{
                position: "absolute",
                bottom: "20px",
                left: 0,
                right: 0,
                textAlign: "center",
                opacity: hovered === i ? 1 : 0,
                transform: hovered === i ? "translateY(0)" : "translateY(8px)",
                transition: "opacity 0.3s ease, transform 0.3s ease",
              }}>
                <span style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "9px",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "rgba(201,168,76,0.9)",
                  display: "block",
                  marginBottom: "4px",
                }}>Gallery</span>
                <span style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "#f0ece0",
                  display: "block",
                }}>{panel.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            key="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
            onKeyDown={handleKey}
            tabIndex={-1}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 9999,
              background: "rgba(0,0,0,0.88)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "24px",
            }}
          >
            {/* image container — stop click bubbling */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.93 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.93 }}
              transition={{ duration: 0.22 }}
              onClick={e => e.stopPropagation()}
              style={{
                position: "relative",
                maxWidth: "min(1100px, 92vw)",
                maxHeight: "88vh",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <img
                src={galleryPanels[lightboxIndex].img}
                alt={galleryPanels[lightboxIndex].label}
                style={{
                  maxWidth: "100%",
                  maxHeight: "78vh",
                  objectFit: "contain",
                  borderRadius: "6px",
                  display: "block",
                  boxShadow: "0 24px 80px rgba(0,0,0,0.6)",
                }}
              />

              {/* caption */}
              <div style={{ marginTop: "16px", textAlign: "center" }}>
                <span style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "9px",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "rgba(201,168,76,0.8)",
                  display: "block",
                  marginBottom: "4px",
                }}>
                  {lightboxIndex + 1} / {galleryPanels.length}
                </span>
                <span style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "18px",
                  fontWeight: 600,
                  color: "#f0ece0",
                }}>
                  {galleryPanels[lightboxIndex].label}
                </span>
              </div>
            </motion.div>

            {/* close button */}
            <button
              onClick={close}
              style={{
                position: "fixed",
                top: "20px",
                right: "20px",
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: "50%",
                width: "44px",
                height: "44px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                backdropFilter: "blur(8px)",
                transition: "background 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.2)")}
              onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}
            >
              <X size={18} color="#f0ece0" />
            </button>

            {/* prev button */}
            <button
              onClick={e => { e.stopPropagation(); prev(); }}
              style={{
                position: "fixed",
                left: "20px",
                top: "50%",
                transform: "translateY(-50%)",
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: "50%",
                width: "48px",
                height: "48px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                backdropFilter: "blur(8px)",
                transition: "background 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.2)")}
              onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}
            >
              <ChevronLeft size={22} color="#f0ece0" />
            </button>

            {/* next button */}
            <button
              onClick={e => { e.stopPropagation(); next(); }}
              style={{
                position: "fixed",
                right: "20px",
                top: "50%",
                transform: "translateY(-50%)",
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: "50%",
                width: "48px",
                height: "48px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                backdropFilter: "blur(8px)",
                transition: "background 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.2)")}
              onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}
            >
              <ChevronRight size={22} color="#f0ece0" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
