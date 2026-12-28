import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { motion } from "motion/react";
import {
  ChevronRight, ExternalLink, Home,
  ArrowLeft, MapPin, Phone, Mail, Globe, CalendarPlus, Calendar,
  Activity, BarChart2, Clock, FileText, Download, Map, MessageCircle, Users, HeartHandshake,
} from "lucide-react";
import { ResourceGroup, ResourceLink } from "../components/WHESResources";
import { SubPageHero } from "../components/SubPageHero";
import { PageIntroBlock } from "../components/PageIntroBlock";
import { getEventBySlug } from "../data/eventsData";
import { eventImages, eventDetailImages } from "../data/eventImages";
import { sponsorLogos } from "../data/sponsorLogos";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

function renderWithLinks(text: string, accent: string) {
  const parts = text.split(/([\w.+-]+@[\w-]+\.(?:org|com|net|gov)|\b(?:www\.)?[\w-]+\.(?:org|com|net|gov)\b)/gi);
  return parts.map((part, i) => {
    if (/^[\w.+-]+@[\w-]+\.(?:org|com|net|gov)$/i.test(part)) {
      return <a key={i} href={`mailto:${part}`} style={{ color: accent, textDecoration: "underline" }}>{part}</a>;
    }
    if (/\b(?:www\.)?[\w-]+\.(?:org|com|net|gov)\b/i.test(part)) {
      return <a key={i} href={`https://${part.toLowerCase()}`} target="_blank" rel="noopener noreferrer" style={{ color: accent, textDecoration: "underline" }}>{part}</a>;
    }
    return part;
  });
}

const BG = "#f0ece0";
const HEADING = "#1a2b1f";
const BODY = "rgba(26,43,31,0.78)";
const CARD = "#ffffff";

// ── Calendar link helpers ─────────────────────────────────────────────────────

function toGoogleDate(dateStr: string): string {
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return "";
  return d.toISOString().slice(0, 10).replace(/-/g, "");
}

function toISODate(dateStr: string): string {
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return "";
  return d.toISOString().slice(0, 10);
}

function buildCalendarLinks(event: NonNullable<ReturnType<typeof getEventBySlug>>) {
  const title  = encodeURIComponent(event.name);
  const desc   = encodeURIComponent(event.description);
  const loc    = encodeURIComponent(event.venue?.address ?? "Carolina Horse Park, Raeford, NC 28376");

  const gStart = event.startDate ? toGoogleDate(event.startDate) : "";
  // Google end is exclusive — advance one day
  const gEnd   = event.endDate
    ? toGoogleDate(new Date(new Date(event.endDate).getTime() + 86400000).toDateString())
    : gStart ? toGoogleDate(new Date(new Date(event.startDate!).getTime() + 86400000).toDateString()) : "";

  const iStart = event.startDate ? toISODate(event.startDate) : "";
  const iEnd   = event.endDate   ? toISODate(event.endDate)   : iStart;

  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Carolina Horse Park//EN",
    "BEGIN:VEVENT",
    `SUMMARY:${event.name}`,
    `DTSTART:${gStart || "TBD"}`,
    `DTEND:${gEnd   || "TBD"}`,
    `DESCRIPTION:${event.description}`,
    `LOCATION:${event.venue?.address ?? "Carolina Horse Park, Raeford, NC 28376"}`,
    "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");

  return {
    google:      gStart ? `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${gStart}/${gEnd}&details=${desc}&location=${loc}` : "#",
    ical:        `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`,
    outlook365:  iStart ? `https://outlook.office.com/calendar/deeplink/compose?subject=${title}&startdt=${iStart}&enddt=${iEnd}&body=${desc}&location=${loc}` : "#",
    outlookLive: iStart ? `https://outlook.live.com/calendar/0/deeplink/compose?subject=${title}&startdt=${iStart}&enddt=${iEnd}&body=${desc}&location=${loc}` : "#",
  };
}

const birdsOfPreySlides = [
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/644952253_1656872225544690_8769460171745565370_n.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-09-24-at-1.27.05-AM.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-09-24-at-4.35.25-AM.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-09-24-at-1.25.38-AM.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-09-24-at-1.25.21-AM.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-09-24-at-1.24.51-AM.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-09-24-at-1.24.26-AM.webp",
];

// ── Component ─────────────────────────────────────────────────────────────────

export function EventDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const event = getEventBySlug(slug ?? "");
  const isBirdsOfPrey = slug === "birds-of-prey";
  const [bopSlide, setBopSlide] = useState(0);
  const [bopFading, setBopFading] = useState(false);

  useEffect(() => {
    if (!isBirdsOfPrey) return;
    const interval = setInterval(() => {
      setBopFading(true);
      setTimeout(() => {
        setBopSlide(i => (i + 1) % birdsOfPreySlides.length);
        setBopFading(false);
      }, 600);
    }, 4000);
    return () => clearInterval(interval);
  }, [isBirdsOfPrey]);

  if (!event) {
    return (
      <div style={{ background: BG, minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div className="text-center">
          <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", color: HEADING, marginBottom: "16px" }}>Event not found.</p>
          <Link to="/competitors" style={{ color: "#688EB4", fontFamily: "'Outfit', sans-serif", fontSize: "14px" }}>
            ← Back to Competitor Hub
          </Link>
        </div>
      </div>
    );
  }

  const ACCENT = event.accentColor;
  const BORDER = `${ACCENT}30`;
  const heroImg = eventDetailImages[event.slug] ?? eventImages[event.slug];
  const calLinks = buildCalendarLinks(event);

  const isWarHorse      = event.slug.startsWith("war-horse");
  const isWarHorseSep   = event.slug === "war-horse-sep";
  const isWarHorseOct   = event.slug === "war-horse-oct";
  const isWarHorseChamp = event.slug === "war-horse-championships";
  const isPipeOpener1   = event.slug === "pipe-opener-1-2027";
  const isSedgefieldC = event.slug.startsWith("sedgefield-c");
  const secondaryActions: { icon: React.ReactNode; label: string; sub: string; href: string }[] = [];

  const entryFormDownloadInSummary = isPipeOpener1 ? undefined : event.entryFormDownload;
  const eventEntriesInformationLinkInSummary = isPipeOpener1 ? undefined : event.eventEntriesInformationLink;
  const calendarOptions = [
    { label: "Google Calendar",  href: calLinks.google,      download: false },
    { label: "iCalendar (.ics)", href: calLinks.ical,        download: true  },
    { label: "Outlook 365",      href: calLinks.outlook365,  download: false },
    { label: "Outlook Live",     href: calLinks.outlookLive, download: false },
  ];

  // ── Sidebar card shared style ──
  const sideCard: React.CSSProperties = {
    background: CARD,
    border: `1px solid ${BORDER}`,
    borderRadius: "10px",
    padding: "18px 20px",
  };

  const sideLabel: React.CSSProperties = {
    fontFamily: "'Space Mono', monospace",
    fontSize: "12px",
    color: ACCENT,
    letterSpacing: "0.22em",
    textTransform: "uppercase",
    marginBottom: "12px",
    display: "block",
  };

  return (
    <div style={{ background: BG }}>
      <SubPageHero
        label={event.series}
        title={event.name}
        subtitle={event.date}
        accentColor={ACCENT}
        breadcrumb={`Competitors / ${event.name}`}
        hideBreadcrumb
        videoId={isWarHorse ? "1220006209" : undefined}
        minHeight={isWarHorse ? "418px" : undefined}
        overlayLogo={isWarHorse ? "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/WHEs_Foundation_SponsorHero.jpg" : undefined}
      />
      <PageIntroBlock
        crumbs={[{ label: "Competitors", href: "/competitors" }, { label: event.name }]}
        tagline={event.detailsComingSoon ? `Plan Your Visit to ${event.name}` : `Your Guide to ${event.name} – Everything You Need to Compete!`}
        accentColor={ACCENT}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-16 py-12">

        {/* Back link */}
        <Link
          to="/competitors"
          className="inline-flex items-center gap-2 mb-10 transition-colors duration-200"
          style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, textDecoration: "none" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = ACCENT)}
          onMouseLeave={(e) => (e.currentTarget.style.color = BODY)}
        >
          <ArrowLeft size={14} /> Back to Competitor Hub
        </Link>

        <div className="grid lg:grid-cols-3 gap-10">

          {/* ── LEFT: main content ────────────────────────────────────── */}
          <div className="lg:col-span-2 flex flex-col gap-8">

            {/* Series + Name */}
            <div>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.24em", textTransform: "uppercase", display: "block", marginBottom: "10px" }}>
                {event.series}
              </span>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1, marginBottom: "0" }}>
                {event.name}
              </h1>
            </div>

            {/* Date range */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-3 px-4 py-3" style={{ background: `${ACCENT}0c`, border: `1px solid ${BORDER}`, borderRadius: "8px" }}>
                <Calendar size={13} color={ACCENT} />
                <div>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: BODY, letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: "2px" }}>Start Date</div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, color: HEADING }}>{event.startDate ?? event.date.split("–")[0].trim()}</div>
                </div>
              </div>
              <ChevronRight size={14} color={BODY} style={{ opacity: 0.4 }} />
              <div className="flex items-center gap-3 px-4 py-3" style={{ background: `${ACCENT}0c`, border: `1px solid ${BORDER}`, borderRadius: "8px" }}>
                <Calendar size={13} color={ACCENT} />
                <div>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: BODY, letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: "2px" }}>End Date</div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, color: HEADING }}>{event.endDate ?? event.date.split("–")[1]?.trim() ?? "—"}</div>
                </div>
              </div>
              {event.entryCloseDate && (
                <>
                  <ChevronRight size={14} color={BODY} style={{ opacity: 0.4 }} />
                  <div className="flex items-center gap-3 px-4 py-3" style={{ background: `${ACCENT}0c`, border: `1px solid ${BORDER}`, borderRadius: "8px" }}>
                    <Clock size={13} color={ACCENT} />
                    <div>
                      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: BODY, letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: "2px" }}>Registration Closes</div>
                      <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, color: HEADING }}>{event.entryCloseDate}</div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Sedgefield C quick-action buttons */}
            {isSedgefieldC && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { label: "Put in Your Entries",       href: "https://www.horseshowsonline.com/",                              icon: <ExternalLink size={15} /> },
                  { label: "RV & Camping Reservations", href: "https://sedgefieldatthepark.com/camping-application/",           icon: <MapPin size={15} /> },
                  { label: "Reserve Your Stalls",       href: "https://sedgefieldatthepark.com/reserve-stalls/",                icon: <Home size={15} /> },
                  { label: "Prize Documents",           href: "https://sedgefieldatthepark.com/prize-lists-documents/",         icon: <Download size={15} /> },
                ].map((btn) => (
                  <a
                    key={btn.label}
                    href={btn.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-4 px-5 transition-all duration-200"
                    style={{ background: ACCENT, color: "#fff", fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, letterSpacing: "0.07em", textTransform: "uppercase", borderRadius: "8px", textDecoration: "none" }}
                    onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
                    onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                  >
                    {btn.icon} {btn.label}
                  </a>
                ))}
              </div>
            )}

            {/* Summary */}
            {event.detailsComingSoon && (
              <section aria-label="Event details update" className="p-6 md:p-7" style={{ background: CARD, border: `1px solid ${BORDER}`, borderLeft: `3px solid ${ACCENT}`, borderRadius: "10px" }}>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", fontWeight: 700, color: HEADING, marginBottom: "12px" }}>Event Details Coming Soon</h2>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: HEADING, lineHeight: 1.7 }}>Save the date. Schedules, entry information and event resources will be posted here as they become available.</p>
                {event.eventWebsite?.startsWith("/") && (
                  <Link to={event.eventWebsite} className="inline-flex min-h-11 items-center mt-3 underline rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4" style={{ color: HEADING, fontFamily: "'Outfit', sans-serif", fontSize: "16px" }}>Explore {event.name}</Link>
                )}
              </section>
            )}
            <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "10px", padding: "24px 28px" }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 700, color: HEADING, marginBottom: "12px" }}>Summary</h3>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, lineHeight: 1.85, margin: 0 }}>
                {event.description}
              </p>
              {(entryFormDownloadInSummary || event.onlineEntryFormLink || eventEntriesInformationLinkInSummary) && (
                <div className="mt-4 flex flex-wrap gap-3">
                  {eventEntriesInformationLinkInSummary && (
                    <a href={eventEntriesInformationLinkInSummary} target="_blank" rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#1a2b1f] px-4 py-3 text-sm font-semibold text-white hover:bg-[#294231] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1a2b1f]">
                      <ExternalLink size={16} className="shrink-0" aria-hidden="true" />
                      Event Entries Information
                    </a>
                  )}
                  {event.onlineEntryFormLink && (
                    <a href={event.onlineEntryFormLink} target="_blank" rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#1a2b1f] px-4 py-3 text-sm font-semibold text-white hover:bg-[#294231] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1a2b1f]">
                      <ExternalLink size={16} className="shrink-0" aria-hidden="true" />
                      Online Entry Form
                    </a>
                  )}
                  {entryFormDownloadInSummary && (
                    <a href={entryFormDownloadInSummary} download={entryFormDownloadInSummary.split("/").pop()}
                      className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#1a2b1f] px-4 py-3 text-sm font-semibold text-white hover:bg-[#294231] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1a2b1f]">
                      <Download size={16} className="shrink-0" aria-hidden="true" />
                      Download Printable Entry Form
                    </a>
                  )}
                </div>
              )}
            </div>

            {event.charitableFeature && (
              <section
                aria-label={event.charitableFeature.title}
                className="flex flex-col gap-4 p-6 md:flex-row md:items-start md:gap-5 md:p-7"
                style={{ background: `${ACCENT}0d`, border: `1px solid ${ACCENT}35`, borderLeft: `3px solid ${ACCENT}`, borderRadius: "10px" }}
              >
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
                  style={{ background: `${ACCENT}18`, color: ACCENT }}
                >
                  <HeartHandshake size={22} aria-hidden="true" />
                </div>
                <div>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", fontWeight: 700, color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase" }}>
                    Community Giving
                  </span>
                  <h2 className="mt-1 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700, color: HEADING }}>
                    {event.charitableFeature.title}
                  </h2>
                  <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, lineHeight: 1.75, margin: 0 }}>
                    {event.charitableFeature.description}
                  </p>
                  {event.charitableFeature.detailsLink && (
                    <a
                      href={event.charitableFeature.detailsLink.href}
                      className="mt-2 inline-flex min-h-11 items-center rounded-sm text-sm font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
                      style={{ fontFamily: "'Outfit', sans-serif", color: HEADING }}
                    >
                      {event.charitableFeature.detailsLink.label}
                    </a>
                  )}
                </div>
              </section>
            )}

            {/* Pipe Opener I Primary Buttons + Resource Links */}
            {isPipeOpener1 && (
              <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "10px", padding: "24px 28px" }}>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase", display: "block", marginBottom: "6px" }}>
                  Resources
                </span>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 700, color: HEADING, marginBottom: "20px" }}>
                  Event Links &amp; Documents
                </h3>

                <div className="mb-8">
                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={event.eventEntriesInformationLink ?? "https://evententries.com/"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 transition-all duration-200"
                      style={{ border: `1px solid ${ACCENT}`, color: ACCENT, background: "transparent", fontFamily: "'Outfit', sans-serif", fontSize: "15px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: "6px", textDecoration: "none", padding: "14px 28px" }}
                      onMouseEnter={e => { e.currentTarget.style.background = `${ACCENT}10`; }}
                      onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
                    >
                      Entry Information <ExternalLink size={16} />
                    </a>
                    {(event.entryOpenDate || event.entryCloseDate) && (
                      <div style={{ display: "flex", gap: "1px", border: `1px solid ${ACCENT}40`, borderRadius: "8px", overflow: "hidden", background: `${ACCENT}08` }}>
                        {event.entryOpenDate && (
                          <div style={{ padding: "10px 18px", borderRight: event.entryCloseDate ? `1px solid ${ACCENT}30` : "none" }}>
                            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "3px" }}>Entries Open</div>
                            <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, color: HEADING }}>{event.entryOpenDate}</div>
                          </div>
                        )}
                        {event.entryCloseDate && (
                          <div style={{ padding: "10px 18px" }}>
                            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "3px" }}>Entries Close</div>
                            <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, color: HEADING }}>{event.entryCloseDate}</div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-8">
                  <ResourceGroup title="Live Event" eyebrow="Real-Time" gridCols="grid-cols-1 sm:grid-cols-2">
                    {[
                      { label: "Live Scoring", href: null, Icon: Activity, live: true },
                    ].map(item => <ResourceLink key={item.label} {...item} accent={ACCENT} heading={HEADING} body={BODY} card={CARD} border={BORDER} />)}
                  </ResourceGroup>

                  <ResourceGroup title="Entry & Registration" eyebrow="Compete" gridCols="grid-cols-1 sm:grid-cols-2">
                    {[
                      { label: "Online Entry",         href: "https://evententries.com/#Welcome", Icon: ExternalLink },
                      { label: "Printable Entry Form", href: event.entryFormDownload ?? "https://cms.carolinahorsepark.com/wp-content/uploads/2026/12/2027-Pipe-Opener-Entry-Form-2.docx", Icon: Download },
                      { label: "CHP Liability Waiver", href: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/2026-CHP-Liability-Release-Form.pdf", Icon: Download },
                      { label: "Volunteer",            href: "https://www.eventingvolunteers.com/venues/77", Icon: Users },
                    ].map(item => <ResourceLink key={item.label} {...item} accent={ACCENT} heading={HEADING} body={BODY} card={CARD} border={BORDER} />)}
                  </ResourceGroup>

                  <ResourceGroup title="Documents" eyebrow="Downloads" gridCols="grid-cols-1 sm:grid-cols-2">
                    {[
                      { label: "Grounds Maps",       href: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/WHES-CHP-Map.pdf", Icon: Map },
                      { label: "Tentative Schedule", href: "https://drive.google.com/file/d/1lCOq1SNQGJ53S5Ceu7EbWMUztS-VgYvT/view?usp=drive_link", Icon: Calendar },
                      { label: "Entry Status",       href: "https://carolinahp.heoshows.com/EntryStatusList?Show=carh000855689&Raw=Y", Icon: BarChart2 },
                      { label: "Ride Times",         href: "https://carolinahp.heoshows.com/RideTimes?Show=carh000855689", Icon: Clock },
                      { label: "Order of Go",        href: "https://drive.google.com/file/d/19mdr12o7HD0-xlUNL_ngqtyiHawc3bNR/view?usp=drive_link", Icon: ChevronRight },
                      { label: "Show Center",        href: "https://evententries.com/#ShowCenterZKnvrFpfNFYKHf68", Icon: ExternalLink },
                    ].map(item => <ResourceLink key={item.label} {...item} accent={ACCENT} heading={HEADING} body={BODY} card={CARD} border={BORDER} />)}
                  </ResourceGroup>

                  <ResourceGroup title="Courses" eyebrow="On Course" gridCols="grid-cols-1 sm:grid-cols-2">
                    {[
                      { label: "Overly Arena SJ Courses", href: "https://drive.google.com/file/d/19jhaJ0C0bIFXg4GVmTKoZOqH4REW7NQD/view?usp=drive_link", Icon: Activity },
                    ].map(item => <ResourceLink key={item.label} {...item} accent={ACCENT} heading={HEADING} body={BODY} card={CARD} border={BORDER} />)}
                  </ResourceGroup>

                  <ResourceGroup title="Logistics & Community" eyebrow="On-Site" gridCols="grid-cols-1 sm:grid-cols-2">
                    {[
                      { label: "WhatsApp Group",             href: "https://drive.google.com/file/d/17NtgmZ0VyqSD7AiS1lmIj2CKACXTyPrF/view?usp=drive_link", Icon: MessageCircle },
                      { label: "Stall Chart",                href: "https://drive.google.com/file/d/1gpDIREa4c720bWPTX0yqdLNMeSYiyOLb/view?usp=drive_link", Icon: FileText },
                      { label: "RV/Camper Assignments",      href: "https://drive.google.com/file/d/1750AZ57FMdJW_NyrjxT9NqgEBiJMkUvj/view?usp=drive_link", Icon: MapPin },
                      { label: "Alphabetical Stabling List", href: "https://drive.google.com/file/d/1nfXxJzmVaA6TgYBGOpDlA32xGsqvuJ4Y/view?usp=drive_link", Icon: FileText },
                    ].map(item => <ResourceLink key={item.label} {...item} accent={ACCENT} heading={HEADING} body={BODY} card={CARD} border={BORDER} />)}
                  </ResourceGroup>
                </div>
              </div>
            )}

            {/* WHES Primary Buttons + Resource Links */}
            {isWarHorse && (
              <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "10px", padding: "24px 28px" }}>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase", display: "block", marginBottom: "6px" }}>
                  Resources
                </span>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 700, color: HEADING, marginBottom: "20px" }}>
                  Event Links &amp; Documents
                </h3>

                {/* Primary action buttons */}
                <div className="mb-8">
                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={isWarHorseChamp ? "https://evententries.com/#ShowMzI1Nw==" : isWarHorseOct ? "https://evententries.com/#Welcome" : "https://evententries.com/#ShowMzE2Ng=="}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 transition-all duration-200"
                      style={{ border: `1px solid ${ACCENT}`, color: ACCENT, background: "transparent", fontFamily: "'Outfit', sans-serif", fontSize: "15px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: "6px", textDecoration: "none", padding: "14px 28px" }}
                      onMouseEnter={e => { e.currentTarget.style.background = `${ACCENT}10`; }}
                      onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
                    >
                      Entry Information <ExternalLink size={16} />
                    </a>
                    {(event.entryOpenDate || event.entryCloseDate) && (
                      <div style={{ display: "flex", gap: "1px", border: `1px solid ${ACCENT}40`, borderRadius: "8px", overflow: "hidden", background: `${ACCENT}08` }}>
                        {event.entryOpenDate && (
                          <div style={{ padding: "10px 18px", borderRight: event.entryCloseDate ? `1px solid ${ACCENT}30` : "none" }}>
                            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "3px" }}>Entries Open</div>
                            <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, color: HEADING }}>{event.entryOpenDate}</div>
                          </div>
                        )}
                        {event.entryCloseDate && (
                          <div style={{ padding: "10px 18px" }}>
                            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "3px" }}>Entries Close</div>
                            <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, color: HEADING }}>{event.entryCloseDate}</div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-8">
                  <ResourceGroup title="Live Event" eyebrow="Real-Time" gridCols="grid-cols-1 sm:grid-cols-2">
                    {[
                      { label: "LIVE Scoring",  href: isWarHorseSep ? "https://evententries.com/#LiveScoresbhKu$3ocz58kmjdLFNibjw==" : isWarHorseOct ? "https://evententries.com/#LiveScoresyyIFZKUrKG9cYNm$9K8IXg==" : isWarHorseChamp ? "https://evententries.com/#LiveScoresz20DozTdHyhwDHdhC65vpA==" : null, Icon: Activity, live: true },
                      ...(isWarHorseSep ? [
                        { label: "Entry Status", href: "https://carolinahp.heoshows.com/EntryStatusList?Show=carh000805977&Raw=Y", Icon: BarChart2 },
                        { label: "Ride Times",   href: "https://carolinahp.heoshows.com/RideTimes?Show=carh000805977",             Icon: Clock },
                        { label: "Order of Go",  href: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/whes_september_2026_OOG.pdf", Icon: ChevronRight },
                      ] : []),
                    ].map(item => <ResourceLink key={item.label} {...item} accent={ACCENT} heading={HEADING} body={BODY} card={CARD} border={BORDER} />)}
                  </ResourceGroup>

                  <ResourceGroup title="Entry & Registration" eyebrow="Compete" gridCols="grid-cols-1 sm:grid-cols-2">
                    {[
                      { label: "Online Entry",             href: isWarHorseSep ? "https://evententries.com/#ShowMzE2Ng==" : isWarHorseOct ? "https://evententries.com/#Welcome" : isWarHorseChamp ? "https://evententries.com/#ShowMzI1Nw==" : null,   Icon: ExternalLink },
                      { label: "Online Schooling Form",    href: event.schoolingFormLink ?? null,                                                                     Icon: FileText },
                      { label: "Printable Entry Form",     href: isWarHorseChamp ? "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/whes_2026_champ_entry_form_v4.-HM.pdf" : "https://drive.google.com/file/d/1BPHcfrTy8PsXc8YSw1v_6-C3HvM27iOO/view", Icon: Download },
                      { label: "Printable Schooling Form", href: isWarHorseChamp ? "https://cms.carolinahorsepark.com/wp-content/uploads/2026/10/whes_2026_schooling_entry_form-Champs.pdf" : "https://drive.google.com/file/d/1zvaXRpJFXBpqlPe8DV7NGH6DCx7c9MRe/view", Icon: Download },
                      { label: "CHP Liability Waiver",     href: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/2026-CHP-Liability-Release-Form.pdf",     Icon: Download },
                      { label: "Volunteer",                href: "https://www.eventingvolunteers.com/venues/77",                                                           Icon: Users },
                      { label: "Schooling Guidelines",     href: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/WHES_Schooling_Day_Guidelines_2025.pdf", Icon: Download },
                    ].map(item => <ResourceLink key={item.label} {...item} accent={ACCENT} heading={HEADING} body={BODY} card={CARD} border={BORDER} />)}
                  </ResourceGroup>

                  <ResourceGroup title="Documents" eyebrow="Downloads" gridCols="grid-cols-1 sm:grid-cols-2">
                    {[
                      { label: "Grounds Map",          href: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/WHES-CHP-Map.pdf",                        Icon: Map },
                      { label: "Tentative Schedule",   href: isWarHorseSep ? "https://drive.google.com/file/d/1CQo0_2EIY7-udU6xRx5yuZZe2N-yC_xY/view" : isWarHorseOct ? "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/whes_october_2026_tentative_schedule-1.pdf" : isWarHorseChamp ? "https://cms.carolinahorsepark.com/wp-content/uploads/2026/11/whes_nov_2026_tentative_schedule-4.pdf" : null, Icon: Calendar },
                      { label: "CT & HT use Test A",   href: "https://useventing.com/events-competitions/resources/forms-documents",                                  Icon: FileText },
                      { label: "Ride Times",           href: isWarHorseOct ? "https://carolinahp.heoshows.com/RideTimes?Show=carh000821910" : isWarHorseChamp ? "https://carolinahp.heoshows.com/RideTimes?Show=carh000838494" : null,             Icon: Clock },
                      { label: "Entry Status",         href: isWarHorseOct ? "https://carolinahp.heoshows.com/EntryStatusList?Show=carh000821910&Raw=Y" : isWarHorseChamp ? "https://carolinahp.heoshows.com/EntryStatusList?Show=carh000838494&Raw=Y" : null, Icon: BarChart2 },
                      { label: "Order of Go",          href: isWarHorseOct ? "https://evententries.com/#ShowCenterQCQ0JdDExoSTyXr9" : isWarHorseChamp ? "https://evententries.com/#ShowCenterJxJUQRNlAGlOPE7C" : null, Icon: ChevronRight },
                    ].map(item => <ResourceLink key={item.label} {...item} accent={ACCENT} heading={HEADING} body={BODY} card={CARD} border={BORDER} />)}
                  </ResourceGroup>

                  <ResourceGroup title="Courses & Navigation" eyebrow="On Course" gridCols="grid-cols-1 sm:grid-cols-2">
                    {[
                      { label: "Overly Arena Show Jumping Courses", href: isWarHorseSep ? "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/War-Horse-September-2026-Overly-Arena.pdf" : isWarHorseOct ? "https://cms.carolinahorsepark.com/wp-content/uploads/2026/10/October-War-Horse-2026-Main-Arena.pdf" : isWarHorseChamp ? "https://cms.carolinahorsepark.com/wp-content/uploads/2026/11/Carolina-War-Horse-Champs-Nov-2026.pdf" : null, Icon: Activity },
                      { label: "Bryan Arena Show Jumping Courses",  href: isWarHorseSep ? "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/War-Horse-September-2026-Bryan-Arena.pdf" : isWarHorseOct ? "https://cms.carolinahorsepark.com/wp-content/uploads/2026/10/October-War-Horse-2026-small-arena.pdf" : null, Icon: Activity },
                      { label: "Green As Grass",        href: isWarHorseSep ? "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/September-2026-War-Horse-Green-As-Grass-1.pdf" : isWarHorseOct ? "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/October-War-Horse-Green-As-Grass.pdf" : isWarHorseChamp ? "https://cms.carolinahorsepark.com/wp-content/uploads/2026/11/War-Horse-2026-Championships-Green-As-Grass.pdf" : null, Icon: Download },
                      { label: "Starter",               href: isWarHorseSep ? "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/September-2026-War-Horse-Starter-1.pdf" : isWarHorseOct ? "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/October-War-Horse-Starter.pdf" : isWarHorseChamp ? "https://cms.carolinahorsepark.com/wp-content/uploads/2026/11/War-Horse-2026-Championships-Starter.pdf" : null, Icon: Download },
                      { label: "Beginner Novice",       href: isWarHorseSep ? "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/September-2026-War-Horse-Beginner-Novice-1.pdf" : isWarHorseOct ? "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/October-War-Horse-Beginner-Novice.pdf" : isWarHorseChamp ? "https://cms.carolinahorsepark.com/wp-content/uploads/2026/11/War-Horse-2026-Championships-Beginner-Novice.pdf" : null, Icon: Download },
                      { label: "Novice",                href: isWarHorseSep ? "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/September-2026-War-Horse-Novice-1.pdf" : isWarHorseOct ? "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/October-War-Horse-Novice.pdf" : isWarHorseChamp ? "https://cms.carolinahorsepark.com/wp-content/uploads/2026/11/War-Horse-2026-Championships-Novice.pdf" : null, Icon: Download },
                      { label: "Training",              href: isWarHorseSep ? "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/September-2026-War-Horse-Training-1.pdf" : isWarHorseOct ? "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/October-War-Horse-Training.pdf" : isWarHorseChamp ? "https://cms.carolinahorsepark.com/wp-content/uploads/2026/11/War-Horse-2026-Championships-Training.pdf" : null, Icon: Download },
                      { label: "Modified",              href: isWarHorseSep ? "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/September-2026-War-Horse-Modified-1.pdf" : isWarHorseOct ? "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/October-War-Horse-Modified.pdf" : isWarHorseChamp ? "https://cms.carolinahorsepark.com/wp-content/uploads/2026/11/War-Horse-2026-Championships-Modified.pdf" : null, Icon: Download },
                    ].map(item => <ResourceLink key={item.label} {...item} accent={ACCENT} heading={HEADING} body={BODY} card={CARD} border={BORDER} />)}
                  </ResourceGroup>

                  <ResourceGroup title="Cross Country App" eyebrow="Navigation" gridCols="grid-cols-1">
                    {[
                      { label: "Cross Country APP", href: isWarHorseSep ? "https://www.crosscountryapp.com/courses" : isWarHorseOct ? "https://www.crosscountryapp.com/events/october-2026-war" : isWarHorseChamp ? "https://www.crosscountryapp.com/events/war-horse-champi" : null, Icon: Map },
                    ].map(item => <ResourceLink key={item.label} {...item} accent={ACCENT} heading={HEADING} body={BODY} card={CARD} border={BORDER} />)}
                  </ResourceGroup>

                  <ResourceGroup title="Logistics & Community" eyebrow="On-Site" gridCols="grid-cols-1 sm:grid-cols-2">
                    {[
                      { label: "WHES WhatsApp Group",        href: "https://chat.whatsapp.com/LPtF82MqtaZLktaeIawEh1?s=cl&p=i&mlu=0", Icon: MessageCircle },
                      { label: "Stall Chart",                href: isWarHorseSep ? "https://drive.google.com/file/d/1O1J209yXHiGH3IBSVsFGl_MbhdzDAVpg/view?usp=sharing" : isWarHorseOct ? "https://drive.google.com/file/d/1zRAaskETy6lgv7URpwq2aVnF95zJkVxV/view?usp=drive_link" : isWarHorseChamp ? "https://drive.google.com/file/d/1lnojfslwOYvDkocfBsLj6IlVkLwofcYn/view?usp=sharing" : null, Icon: FileText },
                      { label: "RV / Camper Assignments",    href: isWarHorseSep ? "https://docs.google.com/spreadsheets/d/142kePiLM02FRp04NDk8lwWE8MYrlgJTl/edit?usp=sharing&ouid=114697528176596725076&rtpof=true&sd=true" : isWarHorseOct ? "https://docs.google.com/spreadsheets/d/1KMZntCm5Cvfq25Oyj0SewwYqBoHhRbpy/edit?gid=593533768#gid=593533768" : isWarHorseChamp ? "https://docs.google.com/spreadsheets/d/1mE5woQLC8Bf3FNtlhuXz3vdPz_fu1zrk/edit?usp=sharing&ouid=114697528176596725076&rtpof=true&sd=true" : null, Icon: MapPin },
                      { label: "Alphabetical Stabling List", href: isWarHorseSep ? "https://drive.google.com/file/d/190Pub_H6H66rUQyCDY7SKZUcAVt301k4/view?usp=drive_link" : isWarHorseOct ? "https://drive.google.com/file/d/1bT8xBFCvg-LbP17-S0FBdkd96qZrfua-/view?usp=drive_link" : isWarHorseChamp ? "https://drive.google.com/file/d/11N6ao0VFfzLU9rUoFUm6ca3uHrNQ3ylV/view?usp=sharing" : null, Icon: FileText },
                    ].map(item => <ResourceLink key={item.label} {...item} accent={ACCENT} heading={HEADING} body={BODY} card={CARD} border={BORDER} />)}
                  </ResourceGroup>
                </div>
              </div>
            )}

            {/* Foundation sponsor banner — war horse only */}
            {isWarHorse && (
              <div style={{ borderRadius: "10px", overflow: "hidden", border: `1px solid ${BORDER}` }}>
                <a href="https://foundationequine.com" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", display: "block" }}>
                  <img
                    src="https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/FoundationBanner.jpg"
                    alt="Foundation Equine Clinic — Title Sponsor"
                    style={{ width: "100%", height: "auto", display: "block", objectFit: "contain" }}
                  />
                </a>
              </div>
            )}

            {/* Series Sponsors */}
            {event.seriesSponsors && event.seriesSponsors.length > 0 && (
              <div style={{ background: "#ffffff", borderRadius: "10px", padding: "24px 28px" }}>
                <div className="mb-6">
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase", display: "block", marginBottom: "6px" }}>
                    Thank You To Our
                  </span>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 700, color: HEADING, margin: 0 }}>
                    {event.seriesSponsorsTitle ?? "Series Sponsors"}
                  </h3>
                </div>
                {(() => {
                  const logoSponsors = event.seriesSponsors.filter(s => sponsorLogos[s.name]);
                  const textSponsors = event.seriesSponsors.filter(s => !sponsorLogos[s.name]);
                  return (
                    <>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px", alignItems: "center" }}>
                        {logoSponsors.map((sponsor) => {
                          const logo = sponsorLogos[sponsor.name];
                          const logoMaxH = `${Math.round(116 * (sponsor.logoScale ?? 1))}px`;
                          const inner = <img src={logo} alt={sponsor.name} style={{ maxHeight: logoMaxH, maxWidth: "100%", objectFit: "contain", display: "block", margin: "0 auto" }} />;
                          return sponsor.website ? (
                            <a key={sponsor.name} href={sponsor.website} target="_blank" rel="noopener noreferrer"
                              className="transition-opacity duration-200"
                              style={{ textDecoration: "none", opacity: 1 }}
                              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
                              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                            >{inner}</a>
                          ) : (
                            <div key={sponsor.name}>{inner}</div>
                          );
                        })}
                      </div>
                      {textSponsors.length > 0 && (
                        <div className="flex flex-wrap justify-center gap-6 mt-6 pt-5" style={{ borderTop: "1px solid rgba(26,43,31,0.08)" }}>
                          {textSponsors.map((sponsor) => (
                            <span key={sponsor.name} style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 700, color: HEADING, textAlign: "center", lineHeight: 1.4 }}>
                              {sponsor.name}
                            </span>
                          ))}
                        </div>
                      )}
                    </>
                  );
                })()}
              </div>
            )}


            {/* Additional Information */}
            {event.additionalInfo && (
              <div style={{ background: `${ACCENT}08`, border: `1px solid ${ACCENT}20`, borderLeft: `3px solid ${ACCENT}`, borderRadius: "10px", padding: "24px 28px" }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 700, color: HEADING, marginBottom: "12px" }}>Additional Information</h3>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: BODY, lineHeight: 1.85, margin: 0 }}>
                  {renderWithLinks(event.additionalInfo, ACCENT)}
                </p>
              </div>
            )}

            {/* Category + Tags */}
            <div className="flex flex-wrap gap-2">
              <span style={{
                fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 600,
                color: "#fff", background: ACCENT, borderRadius: "5px",
                padding: "4px 12px", letterSpacing: "0.06em", textTransform: "uppercase",
              }}>
                {event.category}
              </span>
              {event.tags?.map((tag) => (
                <span key={tag} style={{
                  fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 500,
                  color: ACCENT, background: `${ACCENT}12`, border: `1px solid ${ACCENT}30`,
                  borderRadius: "5px", padding: "4px 12px", letterSpacing: "0.06em",
                }}>
                  {tag}
                </span>
              ))}
            </div>

          </div>

          {/* ── RIGHT: sticky sidebar ─────────────────────────────────── */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 flex flex-col gap-4">

              {/* Event logo / slideshow */}
              <div className="w-full overflow-hidden relative" style={{ borderRadius: "10px", border: `1px solid ${BORDER}` }}>
                {isBirdsOfPrey ? (
                  <>
                    <img
                      src={birdsOfPreySlides[bopSlide]}
                      alt="Birds of Prey at Carolina Horse Park"
                      className="w-full object-cover"
                      style={{ maxHeight: "220px", objectPosition: bopSlide === 5 ? "center top" : "center 20%", display: "block", opacity: bopFading ? 0 : 1, transition: "opacity 0.6s ease-in-out" }}
                    />
                    <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1.5">
                      {birdsOfPreySlides.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => { setBopFading(true); setTimeout(() => { setBopSlide(i); setBopFading(false); }, 600); }}
                          style={{ width: i === bopSlide ? "16px" : "5px", height: "5px", borderRadius: "3px", background: i === bopSlide ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.35)", border: "none", cursor: "pointer", padding: 0, transition: "all 0.3s ease" }}
                        />
                      ))}
                    </div>
                  </>
                ) : heroImg ? (
                  <ImageWithFallback src={heroImg} alt={event.name} className="w-full object-cover" style={{ maxHeight: "220px", height: event.imageFit === "contain" ? "220px" : undefined, objectFit: event.imageFit ?? "cover", objectPosition: "center", background: event.imageFit === "contain" ? "#fff" : undefined, padding: event.imageFit === "contain" ? "16px" : undefined }} />
                ) : (
                  <div className="flex items-center justify-center" style={{ height: "140px", background: `${ACCENT}08` }}>
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, opacity: 0.5, letterSpacing: "0.15em", textTransform: "uppercase" }}>Photo Coming Soon</span>
                  </div>
                )}
              </div>

              {/* Event identity card */}
              <div style={{ background: HEADING, borderRadius: "10px", padding: "20px 22px" }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "6px" }}>
                  {event.series}
                </div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 700, color: "#f0ece0", lineHeight: 1.2, marginBottom: "6px" }}>
                  {event.name}
                </div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: "rgba(240,236,224,0.82)" }}>
                  {event.date}
                </div>
              </div>

              {/* Birds of Prey — ticket purchase button */}
              {isBirdsOfPrey && (
                <a
                  href="https://pci.jotform.com/form/262654119490157"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 transition-opacity duration-150 hover:opacity-85"
                  style={{ background: ACCENT, borderRadius: "8px", fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#fff", textDecoration: "none" }}>
                  Tickets Available Here Now <ExternalLink size={12} />
                </a>
              )}

              {/* Secondary CTAs */}
              <div className="flex flex-col gap-2">
                {secondaryActions.map((action, i) => (
                  <motion.a
                    key={action.label}
                    href={action.href}
                    target={action.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.05 * i }}
                    className="flex items-center gap-3 p-3 transition-all duration-200"
                    style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "8px", textDecoration: "none" }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = ACCENT; e.currentTarget.style.background = `${ACCENT}06`; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = BORDER; e.currentTarget.style.background = CARD; }}
                  >
                    <div className="w-7 h-7 flex items-center justify-center flex-shrink-0" style={{ background: `${ACCENT}12`, borderRadius: "5px", color: ACCENT }}>
                      {action.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, color: HEADING, lineHeight: 1.2 }}>{action.label}</div>
                      <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: BODY, marginTop: "1px" }}>{action.sub}</div>
                    </div>
                    <ChevronRight size={13} color={ACCENT} className="flex-shrink-0" />
                  </motion.a>
                ))}
              </div>

              {/* Organizer */}
              {event.organizer && (
                <div style={sideCard}>
                  <span style={sideLabel}>Organizer</span>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", fontWeight: 600, color: HEADING, marginBottom: "10px" }}>
                    {event.organizer.name}
                  </div>
                  <div className="flex flex-col gap-2">
                    {event.organizer.website && (
                      <a href={event.organizer.website} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 transition-opacity duration-150"
                        style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: ACCENT, textDecoration: "none" }}
                        onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
                        onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                      >
                        <Globe size={11} /> {event.organizer.website.replace(/^https?:\/\//, "")}
                      </a>
                    )}
                    {event.organizer.email && (
                      <a href={`mailto:${event.organizer.email}`}
                        className="inline-flex items-center gap-2 transition-opacity duration-150"
                        style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: BODY, textDecoration: "none" }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = ACCENT)}
                        onMouseLeave={(e) => (e.currentTarget.style.color = BODY as string)}
                      >
                        <Mail size={11} color={ACCENT} /> {event.organizer.email}
                      </a>
                    )}
                    {event.organizer.phone && (
                      <div className="inline-flex items-center gap-2" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: BODY }}>
                        <Phone size={11} color={ACCENT} /> {event.organizer.phone}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Manager */}
              {event.manager && (
                <div style={sideCard}>
                  <span style={sideLabel}>Manager</span>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", fontWeight: 600, color: HEADING, marginBottom: "6px" }}>
                    {event.manager.name}
                  </div>
                  {event.manager.email && (
                    <a href={`mailto:${event.manager.email}`}
                      className="inline-flex items-center gap-2 transition-opacity duration-150"
                      style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: BODY, textDecoration: "none" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = ACCENT)}
                      onMouseLeave={(e) => (e.currentTarget.style.color = BODY as string)}
                    >
                      <Mail size={11} color={ACCENT} /> {event.manager.email}
                    </a>
                  )}
                </div>
              )}

              {/* Secretary */}
              {event.secretary && (
                <div style={sideCard}>
                  <span style={sideLabel}>Secretary</span>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", fontWeight: 600, color: HEADING, marginBottom: "6px" }}>
                    {event.secretary.name}
                  </div>
                  {event.secretary.email && (
                    <a href={`mailto:${event.secretary.email}`}
                      className="inline-flex items-center gap-2 transition-opacity duration-150"
                      style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: BODY, textDecoration: "none" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = ACCENT)}
                      onMouseLeave={(e) => (e.currentTarget.style.color = BODY as string)}
                    >
                      <Mail size={11} color={ACCENT} /> {event.secretary.email}
                    </a>
                  )}
                </div>
              )}

              {event.officialPhotographer && (
                <div style={sideCard}>
                  <p className="text-sm" style={{ fontFamily: "'Outfit', sans-serif", color: HEADING }}>
                    {event.officialPhotographer.label} -{" "}
                    <a
                      href={event.officialPhotographer.website}
                      className="inline-flex min-h-11 items-center rounded-sm font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
                      style={{ color: HEADING }}
                    >
                      {event.officialPhotographer.name}
                    </a>
                  </p>
                </div>
              )}

              {/* Event Contact */}
              {event.contact && (
                <div style={sideCard}>
                  <span style={sideLabel}>Event Contact</span>
                  {event.contact.name && (
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", fontWeight: 600, color: HEADING, marginBottom: "8px" }}>
                      {event.contact.name}
                    </div>
                  )}
                  <div className="flex flex-col gap-2">
                    {event.contact.mailingAddress && (
                      <div className="flex items-start gap-2 text-sm" style={{ fontFamily: "'Outfit', sans-serif", color: HEADING }}>
                        <MapPin size={14} color={ACCENT} className="mt-0.5 shrink-0" aria-hidden="true" />
                        <div>
                          <div className="font-semibold">Mailing Address</div>
                          <div>{event.contact.mailingAddress}</div>
                        </div>
                      </div>
                    )}
                    {event.contact.phone && (
                      <a href={`tel:${event.contact.phone.replace(/[^\d+]/g, "")}`} className="inline-flex items-center gap-2" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: BODY, textDecoration: "none" }}>
                        <Phone size={11} color={ACCENT} /> {event.contact.phone}
                      </a>
                    )}
                    {event.contact.email && (
                      <a href={`mailto:${event.contact.email}`} className="inline-flex items-center gap-2" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: BODY, textDecoration: "none" }}>
                        <Mail size={11} color={ACCENT} /> {event.contact.email}
                      </a>
                    )}
                  </div>
                </div>
              )}

              {/* Venue */}
              {event.venue && !isWarHorse && (
                <div style={sideCard}>
                  <span style={sideLabel}>Venue</span>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", fontWeight: 600, color: HEADING, marginBottom: "8px" }}>
                    {event.venue.name}
                  </div>
                  <div className="flex flex-col gap-2 mb-3">
                    {event.venue.address && (
                      <div className="flex items-start gap-2" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: BODY }}>
                        <MapPin size={11} color={ACCENT} style={{ marginTop: "2px", flexShrink: 0 }} /> {event.venue.address}
                      </div>
                    )}
                    {event.venue.phone && (
                      <div className="flex items-center gap-2" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: BODY }}>
                        <Phone size={11} color={ACCENT} /> {event.venue.phone}
                      </div>
                    )}
                    {event.venue.website && (
                      <a href={event.venue.website} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 transition-opacity duration-150"
                        style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: ACCENT, textDecoration: "none" }}
                        onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
                        onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                      >
                        <Globe size={11} /> {event.venue.website.replace(/^https?:\/\//, "")}
                      </a>
                    )}
                  </div>
                  {/* Mini map */}
                  <div style={{ borderRadius: "6px", overflow: "hidden", border: `1px solid ${BORDER}` }}>
                    <iframe
                      title={`Map: ${event.venue.name}`}
                      src={`https://maps.google.com/maps?q=${encodeURIComponent(event.venue.address ?? event.venue.name)}&output=embed`}
                      width="100%"
                      height="160"
                      style={{ border: 0, display: "block" }}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>
              )}

              {/* Add to Calendar */}
              <div style={sideCard}>
                <span style={sideLabel}>Add to Calendar</span>
                <div className="flex flex-col gap-2">
                  {calendarOptions.map((cal) => (
                    <a
                      key={cal.label}
                      href={cal.href}
                      target={cal.download ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      download={cal.download ? `${event.slug}.ics` : undefined}
                      className="flex items-center gap-3 px-3 py-2.5 transition-all duration-200"
                      style={{ background: `${ACCENT}08`, border: `1px solid ${BORDER}`, borderRadius: "6px", textDecoration: "none" }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = `${ACCENT}16`; e.currentTarget.style.borderColor = `${ACCENT}50`; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = `${ACCENT}08`; e.currentTarget.style.borderColor = BORDER; }}
                    >
                      <CalendarPlus size={13} color={ACCENT} className="flex-shrink-0" />
                      <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 500, color: HEADING }}>
                        {cal.label}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Contact */}
              <div style={{ background: `${ACCENT}08`, border: `1px solid ${ACCENT}20`, borderRadius: "8px", padding: "14px 16px" }}>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: BODY, lineHeight: 1.7, margin: 0 }}>
                  {event.stablingEmail ? <>Questions? Contact the show secretary at{" "}
                  <a href={`mailto:${event.stablingEmail}`} style={{ color: ACCENT, textDecoration: "none", fontWeight: 600 }}>
                    {event.stablingEmail}
                  </a></> : <Link to="/contact" className="inline-flex min-h-11 items-center underline rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4" style={{ color: HEADING, fontSize: "14px" }}>Questions? Contact the park team.</Link>}
                </p>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
