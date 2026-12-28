"use client";

import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "../compat/navigation";
import { Menu, X, ChevronDown, ArrowRight, Search } from "lucide-react";
import { useFontSize } from "../hooks/useFontSize";
import { motion, AnimatePresence } from "motion/react";
import { listedCompetitorEvents } from "../data/eventsData";

const chpLogoWhite = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/CHP_Logo_GIF_Internet_White.webp";

const COMPETITOR_NAV_EXCLUDE = new Set(["war-horse-oct"]);

function getUpcomingNavEvents(count: number) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return listedCompetitorEvents
    .filter(e => {
      if (COMPETITOR_NAV_EXCLUDE.has(e.slug)) return false;
      if (e.cancelled) return false;
      const d = new Date(e.endDate ?? e.startDate ?? e.date);
      const fourDaysAgo = new Date(today); fourDaysAgo.setDate(today.getDate() - 4);
      return !isNaN(d.getTime()) && d >= fourDaysAgo;
    })
    .sort((a, b) => new Date(a.startDate ?? a.date).getTime() - new Date(b.startDate ?? b.date).getTime())
    .slice(0, count)
    .map(e => ({ label: e.name, desc: e.date, href: `/events/${e.slug}` }));
}

const NAV = [
  {
    label: "Events",
    href: "/events",
    description: "Competition schedule, championships & community events",
    accent: "#4a7c59",
    panelBg: "rgba(10, 38, 20, 0.97)",
    linkText: "rgba(210, 238, 220, 0.92)",
    linkDesc: "rgba(140, 190, 160, 0.60)",
    hoverBg: "rgba(74, 124, 89, 0.18)",
    links: [
      { label: "Full Calendar", desc: "Browse upcoming events by date", href: "/events" },
      { label: "Sedgefield at the Park", desc: "Premier Hunter/Jumper series", href: "/events/sedgefield" },
      { label: "Carolina International CCI4*", desc: "FEI CCI4* - International Eventing", href: "/events/carolina-international" },
      { label: "War Horse Event Series", desc: "Premier eventing competition", href: "/events/war-horse" },
      { label: "Recognized Eventing", desc: "Treehouse Event Series & Leaderboards", href: "/events/recognized-eventing" },
      { label: "Driving Events", desc: "ADS/USEF CT/CDE returning April 2027", href: "/events/driving-events" },
      { label: "Non-Equestrian Events", desc: "Golf fundraisers, dog coursing & more", href: "/events/non-equestrian" },
    ],
  },
  {
    label: "Competitor Info",
    href: "/competitors",
    description: "Upcoming events, stabling & competitor resources",
    accent: "#688EB4",
    panelBg: "rgba(8, 20, 48, 0.97)",
    linkText: "rgba(220, 232, 248, 0.92)",
    linkDesc: "rgba(150, 185, 220, 0.60)",
    hoverBg: "rgba(104, 142, 180, 0.18)",
    links: [
      ...getUpcomingNavEvents(7),
      { label: "Stabling & Venue Info", desc: "Barn assignments, hook-ups & policies", href: "/competitors#stabling" },
    ],
  },
  {
    label: "Visit",
    href: "/visit",
    description: "Everything spectators and guests need to know",
    accent: "#870e0e",
    panelBg: "rgba(60, 6, 6, 0.97)",
    linkText: "rgba(255, 220, 220, 0.92)",
    linkDesc: "rgba(220, 150, 150, 0.60)",
    hoverBg: "rgba(135, 14, 14, 0.18)",
    links: [
      { label: "Spectator Guide", desc: "What to bring, where to sit, what to watch", href: "/visit" },
      { label: "Shopping & Vendors", desc: "Tack shops, apparel & artisan goods", href: "/vendors" },
      { label: "Our Versatile Grounds", desc: "Ideal for outdoor sports, weddings, and other community events", href: "/visit/grounds" },
      { label: "FAQ", desc: "Common questions answered", href: "/visit/faq" },
      { label: "Directions & Lodging", desc: "Getting here and places to stay", href: "/visit/directions-lodging" },
      { label: "Interactive Facilities Map", desc: "Explore arenas, barns, parking, amenities & more", href: "/visit/interactive-facilities-map" },
    ],
  },
  {
    label: "Support",
    href: "/support",
    description: "Sponsorships, donations, volunteering & auctions",
    accent: "#C4956A",
    panelBg: "rgba(48, 22, 6, 0.97)",
    linkText: "rgba(245, 230, 210, 0.92)",
    linkDesc: "rgba(196, 149, 106, 0.60)",
    hoverBg: "rgba(196, 149, 106, 0.18)",
    links: [
      { label: "Corporate Sponsorships", desc: "Partner packages & brand visibility", href: "/support/corporate-sponsorship" },
      { label: "Donor Page", desc: "Tax-deductible gifts to the foundation", href: "/support/donor" },
      { label: "Friends of the Park", desc: "Annual membership program", href: "/support" },
      { label: "Volunteer", desc: "Join 200+ event volunteers", href: "/support/volunteer" },
      { label: "Buy a Brick", desc: "Leave a lasting mark at the James P. Baker Show Pavilion", href: "/support/buy-a-brick" },
      { label: "Painted Ponies Auction", desc: "Our signature fundraising event", href: "/support/painted-ponies" },
      { label: "Artists of the Park", desc: "Art inspired by equestrian excellence", href: "/support/artists" },
    ],
  },
  {
    label: "About",
    href: "/about",
    description: "Our story, mission, conservation & governance",
    accent: "#1e3d0a",
    panelBg: "rgba(138, 166, 97, 0.97)",
    linkText: "rgba(15, 30, 8, 0.92)",
    linkDesc: "rgba(15, 30, 8, 0.60)",
    hoverBg: "rgba(255, 255, 255, 0.18)",
    links: [
      { label: "Our Storied Legacy", desc: "25+ years of equestrian sport in the Sandhills", href: "/about#legacy" },
      { label: "Mission & Vision", desc: "The purpose and values that guide everything we do", href: "/about/mission-vision" },
      { label: "Our Team", desc: "Meet the dedicated people behind every event", href: "/about/team" },
      { label: "Foundation Impact", desc: "Our 2027 charitable partners & community impact", href: "/about/foundation-impact" },
      { label: "Land Conservation", desc: "Preserving 317 acres in perpetuity", href: "/about/land-conservation" },
      { label: "Board of Directors", desc: "Meet the leaders guiding Carolina Horse Park", href: "/about/board-of-directors" },
      { label: "News & Media", desc: "Coverage, stories & media resources", href: "/about/news-media" },
      { label: "Careers", desc: "Join the Carolina Horse Park team", href: "/about/careers" },
      { label: "Contact Us", desc: "Reach our team directly", href: "/contact" },
    ],
  },
];

// Flat list of all pages for search
const ALL_PAGES = NAV.flatMap((section) =>
  section.links.map((link) => ({
    section: section.label,
    accent: section.accent,
    ...link,
  }))
);

// ─── Search overlay ──────────────────────────────────────────────────────────
function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const results = query.trim().length > 1
    ? ALL_PAGES.filter(
        (p) =>
          p.label.toLowerCase().includes(query.toLowerCase()) ||
          p.desc.toLowerCase().includes(query.toLowerCase()) ||
          p.section.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const goTo = (href: string) => {
    onClose();
    const hash = href.split("#")[1];
    if (!hash) return;
    let attempts = 0;
    const poll = window.setInterval(() => {
      const el = document.getElementById(hash);
      if (el) {
        window.clearInterval(poll);
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (attempts++ > 30) {
        window.clearInterval(poll);
      }
    }, 100);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-[60] flex flex-col items-center pt-28 px-4"
      style={{ background: "var(--scrim-bg)", backdropFilter: "blur(20px)" }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: -16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -16, scale: 0.98 }}
        transition={{ duration: 0.22 }}
        className="w-full max-w-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input */}
        <div
          className="flex items-center gap-4 px-5 py-4"
          style={{
            background: "var(--search-bg)",
            border: "1px solid rgba(201,168,76,0.35)",
            borderRadius: "8px",
            boxShadow: "0 32px 64px rgba(0,0,0,0.6)",
          }}
        >
          <Search size={18} style={{ color: "var(--gold)", flexShrink: 0 }} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search events, pages, results..."
            className="flex-1 bg-transparent outline-none"
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: "18px",
              color: "var(--cream)",
            }}
          />
          <kbd
            className="px-2 py-1 hidden sm:block"
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "12px",
              color: "var(--muted-foreground)",
              border: "1px solid rgba(201,168,76,0.2)",
              borderRadius: "6px",
            }}
          >
            ESC
          </kbd>
        </div>

        {/* Results */}
        <AnimatePresence>
          {results.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="mt-2 overflow-hidden"
              style={{
                background: "var(--search-bg)",
                border: "1px solid rgba(201,168,76,0.2)",
                borderRadius: "8px",
              }}
            >
              {results.map((r, i) => (
                <Link
                  key={i}
                  href={r.href}
                  onClick={() => goTo(r.href)}
                  className="w-full flex items-center gap-4 px-5 py-3.5 text-left transition-colors duration-100"
                  style={{ borderBottom: i < results.length - 1 ? "1px solid rgba(201,168,76,0.08)" : "none", textDecoration: "none" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(201,168,76,0.07)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  <ArrowRight size={12} style={{ color: r.accent, flexShrink: 0 }} />
                  <div className="flex-1 min-w-0">
                    <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", fontWeight: 500, color: "var(--cream)" }}>
                      {r.label}
                    </div>
                    <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: "var(--nav-text-muted)", marginTop: "2px" }}>
                      {r.desc}
                    </div>
                  </div>
                  <span
                    className="flex-shrink-0"
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "12px",
                      color: r.accent,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                    }}
                  >
                    {r.section}
                  </span>
                </Link>
              ))}
            </motion.div>
          )}

          {query.trim().length > 1 && results.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-2 px-5 py-6 text-center"
              style={{ background: "var(--search-bg)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: "8px" }}
            >
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "var(--muted-foreground)" }}>
                No results for <em style={{ color: "var(--cream)" }}>"{query}"</em>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quick links when empty */}
        {query.trim().length <= 1 && (
          <div className="mt-5 px-1">
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "rgba(201,168,76,0.92)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "10px" }}>
              Quick Links
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { label: "Full Calendar", href: "/events" },
                { label: "Donate", href: "/support/donor" },
                { label: "Directions & Lodging", href: "/visit/directions-lodging" },
                { label: "Competitors", href: "/competitors" },
              ].map(({ label, href }) => {
                return (
                  <Link
                    key={label}
                    href={href}
                    onClick={() => goTo(href)}
                    className="px-3 py-1.5 transition-colors duration-150"
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      fontSize: "13px",
                      color: "var(--cream)",
                      background: "rgba(201,168,76,0.07)",
                      border: "1px solid rgba(201,168,76,0.18)",
                      borderRadius: "6px",
                      textDecoration: "none",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.5)")}
                    onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.18)")}
                  >
                    {label}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

// ─── Navbar ──────────────────────────────────────────────────────────────────
export function Navbar() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const { level: fontSize, setLevel: setFontSize } = useFontSize();
  const [searchOpen, setSearchOpen] = useState(false);

  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Global keyboard shortcut for search
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const scrollToId = (id: string) => {
    let attempts = 0;
    const poll = setInterval(() => {
      const el = document.getElementById(id);
      if (el) {
        clearInterval(poll);
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (attempts++ > 30) {
        clearInterval(poll);
      }
    }, 100);
  };

  const navigateTo = (href: string) => {
    setActiveMenu(null);
    setMobileOpen(false);
    if (!href.includes("#")) return;
    const [path, hash] = href.split("#");
    if (window.location.pathname === (path || "/")) {
      scrollToId(hash);
    }
  };

  const openMenu = (label: string) => { clearTimeout(closeTimer.current); setActiveMenu(label); };
  const closeMenu = () => { closeTimer.current = setTimeout(() => setActiveMenu(null), 120); };
  const keepOpen = () => clearTimeout(closeTimer.current);

  const activeSection = NAV.find((n) => n.label === activeMenu);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled || activeMenu
            ? "var(--nav-bg-solid)"
            : "linear-gradient(to bottom, var(--nav-bg-gradient) 0%, transparent 100%)",
          backdropFilter: scrolled || activeMenu ? "blur(16px)" : "none",
        }}
      >
        {/* Top bar */}
        <div className="max-w-[1400px] mx-auto px-8 flex items-center justify-between h-[72px] gap-4">
          {/* Logo */}
          <Link
            href="/"
            onClick={() => navigateTo("/")}
            className="flex-shrink-0 flex flex-col items-start leading-none"
            aria-label="Carolina Horse Park — home"
            style={{ textDecoration: "none" }}
          >
            {isHome ? (
              <>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "var(--gold)", letterSpacing: "0.28em", textTransform: "uppercase" }}>
                  Est. 1998 · Raeford, NC
                </span>
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "19px", fontWeight: 700, color: "var(--cream)", lineHeight: 1.2, marginTop: "3px" }}>
                  Carolina Horse Park
                </span>
              </>
            ) : (
              <img
                src={chpLogoWhite}
                alt="Carolina Horse Park"
                style={{ height: "82px", width: "auto", objectFit: "contain", marginRight: "-24px", marginLeft: "0px", paddingTop: "14px" }}
              />
            )}
          </Link>

          {/* Desktop nav items */}
          <div className="hidden lg:flex items-center gap-1 flex-1 justify-center">
            {NAV.map((section) => (
              <Link
                key={section.label}
                href={section.href}
                onMouseEnter={() => openMenu(section.label)}
                onMouseLeave={closeMenu}
                onClick={() => navigateTo(section.href)}
                className="flex items-center gap-1.5 px-4 py-2 rounded transition-colors duration-150"
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: "15px",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: activeMenu === section.label ? "var(--gold)" : "var(--cream)",
                  background: activeMenu === section.label ? "rgba(201,168,76,0.08)" : "transparent",
                  whiteSpace: "nowrap",
                  textDecoration: "none",
                }}
              >
                {section.label}
                <ChevronDown size={13} style={{ transition: "transform 0.2s", transform: activeMenu === section.label ? "rotate(180deg)" : "rotate(0deg)", opacity: 0.6 }} />
              </Link>
            ))}
          </div>

          {/* Right utilities */}
          <div className="hidden lg:flex items-center gap-2 flex-shrink-0">
            {/* Font size */}
            <div className="flex items-center" style={{ border: "1px solid rgba(201,168,76,0.2)", borderRadius: "6px", overflow: "hidden" }}>
              {(["default", "large", "larger"] as const).map((l, i) => (
                <button
                  key={l}
                  onClick={() => setFontSize(l)}
                  title={l === "default" ? "Default text size" : l === "large" ? "Large text" : "Larger text"}
                  style={{
                    padding: "5px 9px",
                    background: fontSize === l ? "rgba(201,168,76,0.18)" : "transparent",
                    color: fontSize === l ? "var(--gold)" : "var(--muted-foreground)",
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 700,
                    fontSize: i === 0 ? "11px" : i === 1 ? "13px" : "15px",
                    borderRight: i < 2 ? "1px solid rgba(201,168,76,0.2)" : "none",
                    lineHeight: 1,
                    transition: "all 0.15s",
                  }}
                >
                  {l === "default" ? "A" : l === "large" ? "A+" : "A++"}
                </button>
              ))}
            </div>

            {/* Search */}
            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 px-3 py-2 transition-all duration-150"
              style={{
                border: "1px solid rgba(201,168,76,0.2)",
                borderRadius: "6px",
                color: "var(--muted-foreground)",
                background: "transparent",
              }}
              title="Search (⌘K)"
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(201,168,76,0.5)";
                e.currentTarget.style.color = "var(--cream)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)";
                e.currentTarget.style.color = "var(--muted-foreground)";
              }}
            >
              <Search size={15} />
              <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", letterSpacing: "0.03em" }}>Search</span>
              <kbd style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "rgba(201,168,76,0.92)", marginLeft: "2px" }}>⌘K</kbd>
            </button>


            {/* Donate CTA */}
            <Link
              href={isHome ? "/#donor-portal" : "/support/donor#donor-portal"}
              onClick={(event) => {
                if (!isHome) return;
                event.preventDefault();
                scrollToId("donor-portal");
              }}
              className="px-5 py-2.5 transition-all duration-200"
              style={{
                background: "var(--gold)",
                color: "var(--forest)",
                fontFamily: "'Outfit', sans-serif",
                fontSize: "14px",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                borderRadius: "6px",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "var(--gold-light)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "var(--gold)")}
            >
              Donate
            </Link>
          </div>

          {/* Mobile icons */}
          <div className="flex lg:hidden items-center gap-2">
            <button onClick={() => setSearchOpen(true)} style={{ color: "var(--cream)", padding: "6px" }}>
              <Search size={20} />
            </button>
            <button style={{ color: "var(--cream)", padding: "6px" }} onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mega menu panel */}
        <AnimatePresence>
          {activeMenu && activeSection && (
            <motion.div
              key={activeMenu}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              onMouseEnter={keepOpen}
              onMouseLeave={closeMenu}
              className="absolute left-0 right-0"
              style={{
                background: activeSection.panelBg,
                borderTop: `1px solid ${activeSection.accent}25`,
                borderBottom: `1px solid ${activeSection.accent}30`,
                boxShadow: `0 24px 48px rgba(0,0,0,0.65), 0 0 0 1px ${activeSection.accent}10`,
              }}
            >
              <div className="max-w-[1400px] mx-auto px-8 py-8">
                <div className="grid grid-cols-[220px_1fr] gap-12">
                  {/* Left column */}
                  <div className="flex flex-col justify-between">
                    <div>
                      <img
                        src={chpLogoWhite}
                        alt="Carolina Horse Park"
                        style={{ width: "130px", height: "auto", marginBottom: "20px", opacity: 0.92 }}
                      />
                      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: activeSection.accent, letterSpacing: "0.22em", textTransform: "uppercase", marginBottom: "10px" }}>
                        {activeSection.label}
                      </div>
                      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "19px", fontStyle: "italic", color: activeSection.linkText, lineHeight: 1.5, maxWidth: "200px" }}>
                        {activeSection.description}
                      </div>
                    </div>
                    <div className="mt-8 h-px" style={{ background: `linear-gradient(to right, ${activeSection.accent}, transparent)`, opacity: 0.35 }} />
                  </div>

                  {/* Links grid */}
                  <div
                    className="grid gap-x-10 gap-y-1"
                    style={{
                      gridTemplateColumns: `repeat(${Math.min(Math.ceil(activeSection.links.length / 3), 3)}, 1fr)`,
                      gridAutoFlow: "column",
                      gridTemplateRows: `repeat(${Math.ceil(activeSection.links.length / Math.min(Math.ceil(activeSection.links.length / 3), 3))}, auto)`,
                    }}
                  >
                    {activeSection.links.map((link, i) => (
                      <motion.div
                        key={`${link.href}-${i}`}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.15, delay: i * 0.03 }}
                      >
                      <Link
                        href={link.href}
                        onClick={() => navigateTo(link.href)}
                        className="group flex items-start gap-3 px-4 py-3.5 text-left rounded transition-all duration-150"
                        style={{ background: "transparent", textDecoration: "none" }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = activeSection.hoverBg)}
                        onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                      >
                        <ArrowRight size={13} className="flex-shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-150" style={{ color: activeSection.accent }} />
                        <div>
                          <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", fontWeight: (link as any).color ? 700 : 500, color: (link as any).color ?? activeSection.linkText, lineHeight: 1.25 }}>
                            {link.label}
                          </div>
                          <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: activeSection.linkDesc, marginTop: "3px", lineHeight: 1.4 }}>
                            {link.desc}
                          </div>
                        </div>
                      </Link>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="fixed inset-0 z-50 lg:hidden flex flex-col"
            style={{ background: "var(--panel-bg)" }}
          >
            <div className="flex items-center justify-between px-6 h-[72px] flex-shrink-0" style={{ borderBottom: "1px solid rgba(201,168,76,0.15)" }}>
              <div className="flex flex-col items-start leading-none">
                {isHome ? (
                  <>
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "var(--gold)", letterSpacing: "0.22em", textTransform: "uppercase" }}>
                      Est. 1998 · Raeford, NC
                    </span>
                    <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 700, color: "var(--cream)", lineHeight: 1.2, marginTop: "3px" }}>
                      Carolina Horse Park
                    </span>
                  </>
                ) : (
                  <img
                    src={chpLogoWhite}
                    alt="Carolina Horse Park"
                    style={{ height: "40px", width: "auto", objectFit: "contain" }}
                  />
                )}
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center" style={{ border: "1px solid rgba(201,168,76,0.25)", borderRadius: "6px", overflow: "hidden" }}>
                  {(["default", "large", "larger"] as const).map((l, i) => (
                    <button
                      key={l}
                      onClick={() => setFontSize(l)}
                      style={{
                        padding: "4px 8px",
                        background: fontSize === l ? "rgba(201,168,76,0.18)" : "transparent",
                        color: fontSize === l ? "var(--gold)" : "var(--muted-foreground)",
                        fontFamily: "'Outfit', sans-serif",
                        fontWeight: 700,
                        fontSize: i === 0 ? "10px" : i === 1 ? "12px" : "14px",
                        borderRight: i < 2 ? "1px solid rgba(201,168,76,0.2)" : "none",
                        lineHeight: 1,
                      }}
                    >
                      {l === "default" ? "A" : l === "large" ? "A+" : "A++"}
                    </button>
                  ))}
                </div>
                <button style={{ color: "var(--cream)" }} onClick={() => setMobileOpen(false)}>
                  <X size={22} />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {NAV.map((section) => (
                <div key={section.label} className="mb-1" style={{ borderBottom: "1px solid rgba(201,168,76,0.08)" }}>
                  <div className="w-full flex items-center justify-between py-4">
                    <Link
                      href={section.href}
                      onClick={() => navigateTo(section.href)}
                      style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", fontWeight: 600, color: "var(--cream)", letterSpacing: "0.04em", textTransform: "uppercase", textDecoration: "none" }}
                    >
                      {section.label}
                    </Link>
                    <button
                      type="button"
                      aria-label={`${mobileExpanded === section.label ? "Collapse" : "Expand"} ${section.label} menu`}
                      onClick={() => setMobileExpanded(mobileExpanded === section.label ? null : section.label)}
                      style={{ background: "transparent", border: 0, padding: "4px" }}
                    >
                      <ChevronDown size={16} style={{ color: "var(--gold)", transition: "transform 0.2s", transform: mobileExpanded === section.label ? "rotate(180deg)" : "rotate(0deg)" }} />
                    </button>
                  </div>
                  <AnimatePresence>
                    {mobileExpanded === section.label && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }} style={{ overflow: "hidden" }}>
                        <div className="pb-4 flex flex-col gap-0.5">
                          {section.links.map((link, li) => (
                            <Link
                              key={`${link.href}-${li}`}
                              href={link.href}
                              onClick={() => navigateTo(link.href)}
                              className="flex items-center gap-3 px-3 py-3 rounded text-left w-full"
                              style={{ background: "rgba(201,168,76,0.04)", textDecoration: "none" }}
                            >
                              <ArrowRight size={12} style={{ color: section.accent, flexShrink: 0 }} />
                              <div>
                                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", fontWeight: 500, color: "var(--cream)" }}>{link.label}</div>
                                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "var(--nav-text-muted)", marginTop: "1px" }}>{link.desc}</div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
            <div className="px-6 py-6 flex-shrink-0" style={{ borderTop: "1px solid rgba(201,168,76,0.15)" }}>
              <Link
                href={isHome ? "/#donor-portal" : "/support/donor#donor-portal"}
                onClick={(event) => {
                  setMobileOpen(false);
                  if (!isHome) return;
                  event.preventDefault();
                  scrollToId("donor-portal");
                }}
                className="block w-full py-4 text-center"
                style={{ background: "var(--gold)", color: "var(--forest)", fontFamily: "'Outfit', sans-serif", fontSize: "14px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: "6px", textDecoration: "none" }}
              >
                Donate to the Foundation
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlays */}
      <AnimatePresence>
        {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
