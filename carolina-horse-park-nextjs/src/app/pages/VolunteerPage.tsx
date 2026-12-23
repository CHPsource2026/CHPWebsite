import { useState, ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronDown, ChevronRight, Mail, ExternalLink,
  Star, Gift, Award, Users, Heart, Zap, Shield, Clock,
} from "lucide-react";
import { SubPageHero } from "../components/SubPageHero";
import { PageIntroBlock } from "../components/PageIntroBlock";
import { SponsorsSection } from "../components/SponsorsAndFooter";

const imgDaveSlagle   = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/VolunteerPage-Replacemenetfor1stPhoto.webp";
const imgLoriKathy    = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Lori___Kathy_CI_2026.webp";
const imgMike         = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Mike_-scaled.webp";
const imgCameron      = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Cameron_email_photo-scaled.webp";
const imgAwardsTeam = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Awards_Team.webp";
const imgAction = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/LongleafPineHorseTrials-009337.webp";
const imgVeronica = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Sara_Schulman.aCIS_6622.webp";
const imgLizHattenburg = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Liz_Hattenburg_CI_2026.webp";

// ── Tokens ──────────────────────────────────────────────────────────────────
const ACCENT  = "#4a7c59";
const BG      = "#f0ece0";
const BG2     = "#e8e4d6";
const DARK    = "#0d1f10";
const HEADING = "#1a2b1f";
const BODY    = "rgba(26,43,31,0.65)";
const CARD    = "#ffffff";
const BORDER  = `${ACCENT}30`;
const GOLD    = "#c9a84c";
const GOLD_LT = "#d4b567";
const MUTED   = "rgba(26,43,31,0.40)";

// ── Data ─────────────────────────────────────────────────────────────────────

const perks = [
  { icon: <Gift size={22} color={GOLD} />,  title: "Full Day & Half Day Vouchers",    value: "$30 / $15 Voucher",              body: "They are both good for Friends of the Park membership, War Horse and driving hazard schooling day fees, CHP show fees, and volunteer merchandise." },
  { icon: <Award size={22} color={ACCENT} />, title: "Volunteer Excellence Awards",   value: "Annual Recognition",             body: "Top volunteers are honored each year at the War Horse Event Series Championships — awards for Top 10 by hours, Top Junior, Top Newcomer, and discipline champions." },
  { icon: <Star size={22} color={ACCENT} />,  title: "Special Awards",                value: "Behind the Scenes + Above & Beyond + Volunteer of the Year", body: "Prestige awards recognize volunteers who go the extra mile — those who work quietly behind the scenes and those whose dedication rises above expectations." },
  { icon: <Users size={22} color={GOLD} />,   title: "200+ Volunteer Community",      value: "Lifelong Friendships",           body: "Join a tight-knit crew of horse lovers from across the Carolinas. Many of our volunteers have been part of the CHP family for a decade or more." },
  { icon: <Heart size={22} color={GOLD} />,   title: "Volunteer Hall of Fame",        value: "Lasting Legacy",                 body: "Outstanding long-term volunteers are inducted into the CHP Volunteer Hall of Fame — a permanent honor for those who shape the heart of Carolina Horse Park." },
];

const faqs: { q: string; a: string; actions?: ReactNode }[] = [
  { q: "Do I need prior experience with horses?",  a: "No prior experience is needed for most roles. Training is provided before your first event, and new volunteers are often paired with an experienced volunteer mentor to learn the ropes." },
  { q: "How long is a volunteer shift?",            a: "We offer both full-day and half-day shifts. Half-days split into AM and PM, with exact hours determined by the volunteer coordinator based on event scheduling." },
  { q: "Is the work physically demanding?",         a: "Volunteering is primarily outdoor work involving standing and walking. Some roles may include horse handling. We have positions suitable for a range of physical abilities — just let us know your preferences when you sign up." },
  { q: "What happens if it rains?",                 a: "Check the CHP website and social media for weather updates. Safety is always the priority — events may be modified or delayed, and volunteers will be notified of any changes as early as possible." },
  { q: "Can I bring my dog?",                       a: "Yes! Well-behaved, leashed, and vaccinated pets are welcome at most events. Please clean up after your pet and keep them away from the competition areas." },
  { q: "Where do I park?",                          a: "Ample parking is available on-site. Follow the signage upon arrival, or check the event-day volunteer briefing email for specific parking instructions." },
  { q: "How do Park Points vouchers work?",         a: "You earn a voucher after each shift — $30 for a full day, $15 for a half day. Vouchers can be applied toward entry fees, memberships, schooling days, or volunteer merchandise. Vouchers are valid for one year from the date issued — check your expiration date." },
  { q: "How do I sign up?", a: "Register through eventingvolunteers.com and search for Carolina Horse Park (venue #77). Once registered you can browse open shifts for each upcoming event and sign up for the roles that interest you.",
    actions: (
      <div className="flex flex-wrap gap-3 mt-4">
        <a href="https://www.eventingvolunteers.com/venues/77" target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3"
          style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", background: GOLD, color: HEADING, borderRadius: "6px" }}
          onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = GOLD_LT; }}
          onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = GOLD; }}>
          Sign Up to Volunteer <ExternalLink size={12} />
        </a>
        <a href="mailto:volunteers@carolinahorsepark.com"
          className="inline-flex items-center gap-2 px-6 py-3"
          style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", background: "transparent", color: ACCENT, borderRadius: "6px", border: `1px solid ${ACCENT}` }}
          onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = `${ACCENT}10`; }}
          onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; }}>
          <Mail size={12} /> Email Us
        </a>
      </div>
    ),
  },
];

const positionCategories = [
  {
    label: "Eventing", color: ACCENT,
    positions: [
      { name: "Dressage Scribe",                note: "Fast, legible handwriting; close quarters with judge" },
      { name: "Dressage Warm-Up Steward",       note: "Radio use; loud voice; clipboard tracking" },
      { name: "Dressage Score Runners",         note: "Entry Level Position, 1/2 day shift options" },
      { name: "Show Jumping Warm-Up Steward",   note: "Radio; time management; firm communication" },
      { name: "Show Jumping In-Gate Steward",   note: "Radio relay; order-of-go management" },
      { name: "Cross Country Jump Judges",       note: "Entry-level — great starting role; briefing required" },
      { name: "Cross Country Start & Finish",   note: "Countdown management; 90-sec and 10-sec warnings; Training Required" },
      { name: "Cross Country Crossing Guard",   note: "Whistle; radio; safe course crossing management" },
      { name: "Cross Country Control",          note: "Not entry-level; multi-tasking; radio; hold relay; Training Required" },
      { name: "Cross Country Score Runners",    note: "Not an entry-level position. Driver's License Required." },
      { name: "Finish Timer",                   note: "Stopwatch proficiency; records finish times" },
      { name: "Score Runner",                   note: "Golf cart driving; valid driver's license required" },
      { name: "Hospitality Steward",            note: "Snacks & water delivery; Golf cart provided. Driver's License Required." },
    ],
  },
  {
    label: "Hunter / Jumper", color: "#688EB4",
    positions: [
      { name: "In-Gate Steward",  note: "Order-of-go tracking; radio relay" },
      { name: "Jump Crew",        note: "Course setup & reset; entry-level" },
      { name: "Jumper Scribe",    note: "Penalties, timing, and basic math" },
      { name: "Hunter Scribe",    note: "Flat class relay to announcer; final results" },
      { name: "Announcer",        note: "Name pronunciation ability; minimal movement" },
      { name: "Hospitality",      note: "Snacks & water delivery" },
    ],
  },
  {
    label: "Dressage", color: "#8B6BAE",
    positions: [
      { name: "Dressage Scribe",  note: "Good intro role; slower pace than ridden dressage" },
      { name: "Warm-Up Steward",  note: "Project voice; radio; clipboard tracking" },
      { name: "Bit Check",        note: "Must know USEF regulations; biosecurity required" },
      { name: "Score Runner",     note: "Driver's license required if golf cart is used" },
      { name: "Announcer",        note: "Name pronunciation; works with judge's instructions" },
      { name: "Hospitality",      note: "Snacks & water delivery" },
    ],
  },
  {
    label: "Driving", color: "#c9810c",
    positions: [
      { name: "Dressage Scribe",          note: "Great intro role; slower pace than ridden dressage" },
      { name: "Warm-Up / Gate Steward",   note: "Must project voice over carriage noise" },
      { name: "Marathon Steward",         note: "Section timing and hazard observation" },
      { name: "Obstacle Timer",           note: "Stopwatch proficiency required" },
      { name: "Cones Steward / Setter",   note: "Repeated bending; no heavy lifting" },
      { name: "Safety Check",             note: "Experienced drivers only; high responsibility role" },
      { name: "Barn Manager",             note: "Stall, parking, and on-site safety oversight" },
    ],
  },
];

// ── FAQ Item ──────────────────────────────────────────────────────────────────

function FaqItem({ q, a, actions, isOpen, onToggle }: { q: string; a: string; actions?: ReactNode; isOpen: boolean; onToggle: () => void }) {
  return (
    <div style={{ borderRadius: "8px", border: `1px solid ${isOpen ? `${ACCENT}55` : BORDER}`, borderLeft: `3px solid ${isOpen ? ACCENT : `${ACCENT}30`}`, background: isOpen ? `${ACCENT}08` : CARD, overflow: "hidden", transition: "border-color 0.25s, background 0.25s" }}>
      <button onClick={onToggle} className="w-full flex items-center justify-between gap-4 text-left px-6 py-5" style={{ background: "transparent", border: "none", cursor: "pointer" }}>
        <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 600, color: isOpen ? HEADING : `${HEADING}cc`, lineHeight: 1.4, transition: "color 0.2s" }}>{q}</span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }} style={{ flexShrink: 0 }}>
          <ChevronDown size={18} color={isOpen ? ACCENT : MUTED} />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div key="answer" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }} style={{ overflow: "hidden" }}>
            <div className="px-6 pb-5" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, lineHeight: 1.8, borderTop: `1px solid ${BORDER}`, paddingTop: "16px" }}>
              {a}
              {actions}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────

export function VolunteerPage() {
  const [openFaq, setOpenFaq] = useState(-1);
  const [activeCategory, setActiveCategory] = useState(0);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  return (
    <div style={{ background: BG }}>

      <SubPageHero
        label="Get Involved"
        title="Volunteer at Carolina Horse Park"
        subtitle="Join 200+ passionate volunteers who make every event possible — no horse experience required. Show up, learn, and become part of something lasting."
        accentColor={ACCENT}
        breadcrumb="Volunteer"
      />

      <PageIntroBlock
        crumbs={[{ label: "Support", href: "/support" }, { label: "Volunteer" }]}
        tagline="Powering world-class equestrian sport through community"
        accentColor={ACCENT}
      />

      {/* ── Why Volunteer ─── text left · Dave Slagle photo right ────────────── */}
      <section style={{ background: BG, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid md:grid-cols-2 gap-14 items-stretch">

            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: MUTED, letterSpacing: "0.22em", textTransform: "uppercase" }}>Why Volunteer</span>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1, marginTop: "12px", marginBottom: "20px" }}>
                Be the Heart of Every Event
              </h2>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85, marginBottom: "16px" }}>
                Carolina Horse Park events don't happen without volunteers. From scoring dressage to managing cross-country crossings, our 200+ volunteers are the engine behind some of the most prestigious equestrian competitions in the Southeast.
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85, marginBottom: "28px" }}>
                Whether you're a lifelong horse enthusiast or simply someone who wants to give back to the community, there's a role for you. All skill levels are welcome — training is always provided, and first-timers are paired with experienced mentors.
              </p>

              {/* Stats row */}
              <div className="grid grid-cols-2 gap-3 mb-8">
                {[
                  { value: "200+", label: "Active Volunteers",     icon: <Users size={18} color={ACCENT} /> },
                  { value: "4",    label: "Disciplines Covered",   icon: <Zap size={18} color={GOLD} /> },
                  { value: "$30",  label: "Per Full-Day Voucher",  icon: <Gift size={18} color={GOLD} /> },
                  { value: "10+",  label: "Awards Annually",       icon: <Award size={18} color={ACCENT} /> },
                ].map((s, i) => (
                  <div key={i} className="p-4 flex items-center gap-3" style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "8px" }}>
                    {s.icon}
                    <div>
                      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700, color: HEADING, lineHeight: 1 }}>{s.value}</div>
                      <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "11px", color: MUTED, marginTop: "2px" }}>{s.label}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <a href="https://www.eventingvolunteers.com/venues/77" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3"
                  style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", background: GOLD, color: HEADING, borderRadius: "6px" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = GOLD_LT; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = GOLD; }}>
                  Sign Up to Volunteer <ExternalLink size={12} />
                </a>
                <a href="mailto:volunteers@carolinahorsepark.com"
                  className="inline-flex items-center gap-2 px-6 py-3"
                  style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", background: "transparent", color: ACCENT, borderRadius: "6px", border: `1px solid ${ACCENT}` }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = `${ACCENT}10`; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; }}>
                  <Mail size={12} /> Email Us
                </a>
              </div>
            </motion.div>

            {/* Dave Slagle photo */}
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }} viewport={{ once: true }}
              style={{ borderRadius: "12px", overflow: "hidden", boxShadow: "0 16px 48px rgba(13,31,16,0.14)", minHeight: "480px", position: "relative" }}>
              <img src={imgDaveSlagle} alt="Dave Slagle volunteering at Carolina Horse Park"
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", display: "block" }} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Photo Strip ─── IMG_6710 · Lori & Kathy · Mike · Cameron ──────────── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)" }}>
        {[
          { src: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/IMG_6710-scaled.webp", alt: "Volunteers at Carolina Horse Park",                           pos: "center 20%" },
          { src: imgLoriKathy,  alt: "Lori and Kathy volunteering at the Carolina International 2026", pos: "center 15%" },
          { src: imgMike,       alt: "Mike volunteering at Carolina Horse Park",                       pos: "center top" },
          { src: imgCameron,    alt: "Cameron volunteering at Carolina Horse Park",                    pos: "center 10%" },
        ].map((img, i) => (
          <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6, delay: i * 0.1 }} viewport={{ once: true }}
            onClick={() => setLightboxImg(img.src)}
            style={{ background: "#1a2b1f", overflow: "hidden", cursor: "pointer", position: "relative" }}>
            <img src={img.src} alt={img.alt}
              style={{ width: "100%", height: "340px", objectFit: "cover", objectPosition: img.pos, display: "block", transition: "transform 0.55s ease, filter 0.55s ease" }}
              onMouseEnter={e => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1.05)"; (e.currentTarget as HTMLImageElement).style.filter = "brightness(1.1)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1)"; (e.currentTarget as HTMLImageElement).style.filter = "brightness(1)"; }}
            />
            <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0)", transition: "background 0.3s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background = "rgba(0,0,0,0.08)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.background = "rgba(0,0,0,0)"; }} />
          </motion.div>
        ))}
      </div>

      {/* ── Volunteer Perks ─── Awards Team photo left · text+cards right ──────── */}
      <section style={{ background: DARK, padding: "var(--section-space) 0", position: "relative", overflow: "hidden" }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse at 80% 40%, ${ACCENT}18 0%, transparent 55%)` }} />

        <div className="relative max-w-7xl mx-auto px-6 md:px-16">

          {/* Section intro — Awards Team photo left, heading right */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}
              style={{ borderRadius: "12px", overflow: "hidden", boxShadow: "0 24px 64px rgba(0,0,0,0.5)", background: DARK }}>
              <img src={imgAwardsTeam} alt="Carolina Horse Park volunteer awards team celebration"
                style={{ width: "100%", height: "auto", objectFit: "contain", display: "block" }} />
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }} viewport={{ once: true }}>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: `${GOLD}99`, letterSpacing: "0.28em", textTransform: "uppercase" }}>Volunteer Benefits</span>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.8rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.1, marginTop: "14px", marginBottom: "18px" }}>
                Perks of Being a Volunteer
              </h2>
              <div style={{ width: "48px", height: "2px", background: GOLD, borderRadius: "2px", marginBottom: "20px" }} />
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: "rgba(240,236,224,0.6)", lineHeight: 1.8, marginBottom: "20px" }}>
                Your time matters. We show our gratitude with real rewards — credits you can spend at the park and annual recognition that celebrates your commitment to the sport.
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: "rgba(240,236,224,0.6)", lineHeight: 1.8 }}>
                Top volunteers are celebrated every year at the War Horse Event Series Championships, where we hand out awards across ten categories — from Top Junior to Volunteer Hall of Fame inductees.
              </p>
            </motion.div>
          </div>

          {/* Perk cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {perks.map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: (i % 3) * 0.08 }} viewport={{ once: true }}
                className="p-7 flex flex-col"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "12px", borderTop: `3px solid ${i < 2 ? GOLD : ACCENT}` }}>
                <div className="w-11 h-11 flex items-center justify-center mb-5" style={{ background: "rgba(255,255,255,0.06)", borderRadius: "10px" }}>
                  {p.icon}
                </div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px", color: i < 2 ? GOLD : `${ACCENT}cc`, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "6px" }}>{p.value}</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", fontWeight: 700, color: "#f0ece0", marginBottom: "12px", lineHeight: 1.3 }}>{p.title}</h3>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "rgba(240,236,224,0.55)", lineHeight: 1.78 }}>{p.body}</p>
              </motion.div>
            ))}
          </div>

          {/* Voucher notice */}
          <motion.div className="mt-8 p-5 flex items-start gap-4"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.5 }} viewport={{ once: true }}
            style={{ background: `${GOLD}10`, border: `1px solid ${GOLD}30`, borderRadius: "10px" }}>
            <Shield size={16} color={GOLD} style={{ flexShrink: 0, marginTop: "2px" }} />
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "rgba(240,236,224,0.65)", lineHeight: 1.7, margin: 0 }}>
              <strong style={{ color: GOLD }}>Important:</strong> Park Points vouchers are valid for one year from the date issued. Redeem toward entry fees, Friends of the Park membership, cross-country or driving schooling, and more.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Volunteer Positions ─── action photo left · tabs+cards right ─────── */}
      <section style={{ background: BG2, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid md:grid-cols-5 gap-12 items-start">

            {/* Sticky photo column */}
            <motion.div className="md:col-span-2 md:sticky md:top-24" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
              <div style={{ borderRadius: "12px", overflow: "hidden", boxShadow: "0 12px 40px rgba(13,31,16,0.12)", marginBottom: "16px", background: BG2 }}>
                <img src={imgAction} alt="Volunteer at work during a Carolina Horse Park event"
                  style={{ width: "100%", height: "auto", objectFit: "contain", display: "block" }} />
              </div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: MUTED, lineHeight: 1.6, paddingLeft: "4px" }}>
                Roles are available for all skill levels — first-timers are always paired with experienced mentors.
              </div>
            </motion.div>

            {/* Tabs + cards */}
            <motion.div className="md:col-span-3" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }} viewport={{ once: true }}>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: MUTED, letterSpacing: "0.22em", textTransform: "uppercase" }}>Roles Available</span>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1, marginTop: "12px", marginBottom: "8px" }}>
                Volunteer Positions
              </h2>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, lineHeight: 1.8, marginBottom: "24px" }}>
                Roles span every discipline — from beginner-friendly jump judging to experienced cross-country control.
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {positionCategories.map((cat, i) => (
                  <button key={i} onClick={() => setActiveCategory(i)}
                    style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, padding: "8px 18px", borderRadius: "6px", border: "none", cursor: "pointer", background: activeCategory === i ? cat.color : CARD, color: activeCategory === i ? "#fff" : HEADING, boxShadow: activeCategory === i ? `0 4px 16px ${cat.color}40` : "none", transition: "all 0.2s" }}>
                    {cat.label}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div key={activeCategory} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}
                  className="grid sm:grid-cols-2 gap-3">
                  {positionCategories[activeCategory].positions.map((pos, i) => (
                    <div key={i} className="p-4 flex items-start gap-3"
                      style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "8px", borderLeft: `3px solid ${positionCategories[activeCategory].color}` }}>
                      <ChevronRight size={13} color={positionCategories[activeCategory].color} style={{ flexShrink: 0, marginTop: "3px" }} />
                      <div>
                        <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 700, color: HEADING, marginBottom: "2px" }}>{pos.name}</div>
                        <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "11px", color: MUTED, lineHeight: 1.5 }}>{pos.note}</div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>

            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FAQ ─── questions left · Veronica photo right ────────────────────── */}
      <section style={{ background: BG, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid md:grid-cols-5 gap-14 items-start">

            {/* FAQ column */}
            <div className="md:col-span-3">
              <motion.div className="mb-10" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: MUTED, letterSpacing: "0.22em", textTransform: "uppercase" }}>Common Questions</span>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1, marginTop: "12px" }}>
                  Volunteer FAQ
                </h2>
              </motion.div>
              <div className="flex flex-col gap-3">
                {faqs.map((faq, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: i * 0.04 }} viewport={{ once: true }}>
                    <FaqItem q={faq.q} a={faq.a} actions={faq.actions} isOpen={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? -1 : i)} />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Veronica photo — sticky */}
            <motion.div className="md:col-span-2 md:sticky md:top-24" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} viewport={{ once: true }}>
              <div style={{ borderRadius: "12px", overflow: "hidden", boxShadow: "0 12px 40px rgba(13,31,16,0.12)", background: BG }}>
                <img src={imgVeronica} alt="Veronica volunteering at Carolina Horse Park"
                  style={{ width: "100%", height: "auto", objectFit: "contain", display: "block" }} />
              </div>
              <div className="mt-5 p-5" style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "10px" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", fontWeight: 700, color: HEADING, marginBottom: "6px" }}>Questions?</div>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, lineHeight: 1.7, marginBottom: "12px" }}>
                  Our volunteer coordinator is happy to help with any questions about signing up, positions, or scheduling.
                </p>
                <a href="mailto:volunteers@carolinahorsepark.com" className="inline-flex items-center gap-2"
                  style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700, color: ACCENT, textDecoration: "none" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = GOLD; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = ACCENT; }}>
                  <Mail size={12} /> volunteers@carolinahorsepark.com
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CTA ─── Liz Hattenburg background image ──────────────────────────── */}
      <section style={{ position: "relative", overflow: "hidden", minHeight: "480px", display: "flex", alignItems: "center" }}>
        <div className="absolute inset-0">
          <img src={imgLizHattenburg} alt="Volunteer at the Carolina International"
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center center", display: "block" }} />
        </div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(8,20,12,0.88) 0%, rgba(8,20,12,0.65) 55%, rgba(8,20,12,0.30) 100%)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(8,20,12,0.6) 0%, transparent 50%)" }} />

        <div className="relative max-w-7xl mx-auto px-6 md:px-16 py-(--section-space) w-full">
          <motion.div className="max-w-xl" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true }}>
            <Clock size={28} color={GOLD} style={{ marginBottom: "20px" }} />
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.05, marginBottom: "18px" }}>
              Ready to Join the Team?
            </h2>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: "rgba(240,236,224,0.7)", lineHeight: 1.8, marginBottom: "32px" }}>
              Register on eventingvolunteers.com to browse open shifts and sign up for upcoming events at Carolina Horse Park.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="https://www.eventingvolunteers.com/venues/77" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3"
                style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none", background: GOLD, color: HEADING, borderRadius: "6px" }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = GOLD_LT; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = GOLD; }}>
                Sign Up on EventingVolunteers <ExternalLink size={12} />
              </a>
              <a href="mailto:volunteers@carolinahorsepark.com"
                className="inline-flex items-center gap-2 px-7 py-3"
                style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none", background: "transparent", color: "#f0ece0", borderRadius: "6px", border: "1px solid rgba(240,236,224,0.35)" }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(240,236,224,0.65)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(240,236,224,0.35)"; }}>
                <Mail size={12} /> Email the Coordinator
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <SponsorsSection />

      {/* ── Lightbox ──────────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setLightboxImg(null)}
            style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(0,0,0,0.92)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "zoom-out" }}>
            <button
              aria-label="Close lightbox"
              onClick={e => { e.stopPropagation(); setLightboxImg(null); }}
              style={{ position: "absolute", top: "20px", right: "24px", background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.25)", borderRadius: "50%", width: "44px", height: "44px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: "22px", lineHeight: 1, transition: "background 0.2s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.22)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.12)"; }}>
              ×
            </button>
            <motion.img
              src={lightboxImg}
              initial={{ scale: 0.93, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.93, opacity: 0 }}
              transition={{ duration: 0.28 }}
              onClick={e => e.stopPropagation()}
              style={{ maxWidth: "90vw", maxHeight: "90vh", objectFit: "contain", borderRadius: "8px", boxShadow: "0 24px 80px rgba(0,0,0,0.6)", cursor: "default" }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
