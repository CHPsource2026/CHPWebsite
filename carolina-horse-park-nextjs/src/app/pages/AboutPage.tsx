"use client";

import { useEffect } from "react";
import { useLocation } from "../compat/navigation";
import { motion } from "motion/react";
import { MapPin, ArrowRight, Phone, Mail, Clock } from "lucide-react";
import { SubPageHero } from "../components/SubPageHero";
import { SponsorsSection } from "../components/SponsorsAndFooter";

const imgHeroBg = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot_2026-06-04_at_3.39.25_PM-1.webp";
const imgWhatWeDo1 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/CarolinaInternational1-096334.webp";
const imgWhatWeDo2 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/IMG_9511-scaled.webp";
const imgWhatWeDo3 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/IMG_9251-scaled.webp";
const imgStabling = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/IMG_9242.webp";
const imgCommunity = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/747099275_991864390492007_2070828986992456956_n.webp";

const ACCENT  = "#aecf8a";
const BG      = "#f0ece0";
const BG2     = "#e8e4d6";
const DARK    = "#0d1f10";
const HEADING = "#1a2b1f";
const BODY    = "rgba(26,43,31,0.78)";
const CARD    = "#ffffff";
const BORDER  = `${ACCENT}40`;
const GOLD    = "#c9a84c";
const ACCENT2 = "#688EB4";
const EYEBROW = "#0D1F10";

function SectionDivider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-6 max-w-7xl mx-auto px-6 md:px-16 py-2">
      <div className="flex-1 h-px" style={{ background: `linear-gradient(to right, transparent, ${EYEBROW}40)` }} />
      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: EYEBROW, letterSpacing: "0.2em", textTransform: "uppercase", flexShrink: 0 }}>{label}</span>
      <div className="flex-1 h-px" style={{ background: `linear-gradient(to left, transparent, ${EYEBROW}40)` }} />
    </div>
  );
}

const testimonials = [
  { quote: "Carolina Horse Park is one of the best-run venues on the East Coast. The footing, the management, and the community make every show here memorable.", author: "Sarah V.", role: "USEF 'A' Competitor", rating: 5 },
  { quote: "We've been coming here since 2008. The team treats every horse and rider like they belong here. There's nowhere quite like it in the Sandhills.", author: "Marcus T.", role: "Eventing Rider, Preliminary", rating: 5 },
  { quote: "As a sponsor, the ROI is unmatched. The event production quality and the engaged community make this a partnership we renew every year.", author: "Jennifer L.", role: "Corporate Partner", rating: 5 },
];

export function AboutPage() {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    }
  }, [location.hash]);
  return (
    <div style={{ background: BG }}>

      {/* ── Hero ── */}
      <SubPageHero
        label="About Us"
        title="Discover Our Commitment To Equestrian Excellence"
        subtitle="Discover the Heart and Heritage of Carolina Horse Park"
        accentColor={ACCENT}
        bgImage={imgHeroBg}
        bgImagePosition="center 50%"
        breadcrumb="About"
        hideBreadcrumb
      />

      {/* ── Intro + Stats ── */}
      <section id="legacy" style={{ background: BG, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid md:grid-cols-2 gap-16 items-center mb-(--section-space)">
            <div>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: EYEBROW, letterSpacing: "0.2em", textTransform: "uppercase" }}>Est. 1998 · Raeford, North Carolina</span>
              <h2 className="mt-3 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1 }}>Our Story</h2>
              <p className="mb-5" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85 }}>
                Founded in 1998 by a group of equestrian enthusiasts who shared a passion for horses, open space, and community, Carolina Horse Park has grown into a vibrant equestrian venue and gathering place in the Sandhills of North Carolina.
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85 }}>
                As a 501(c)(3) charitable nonprofit corporation, every competition, educational program, and community event supports our commitment to excellence in sport, stewardship of the land, and meaningful engagement with the people we serve.
              </p>
            </div>
            <div>
              <div className="p-6 mb-6" style={{ borderLeft: `3px solid ${ACCENT}`, background: `${ACCENT}0d`, borderRadius: "0 8px 8px 0" }}>
                <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontStyle: "italic", color: HEADING, lineHeight: 1.7 }}>
                  "A world-class destination that celebrates horses, sport, community engagement, and land conservation."
                </p>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: BODY, letterSpacing: "0.1em" }}>— CHP Vision Statement</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: "1998", label: "Year Founded" },
                  { value: "192", label: "Permanent Stalls" },
                  { value: "317", label: "Protected Acres" },
                  { value: "501(c)(3)", label: "Nonprofit" },
                ].map((s) => (
                  <div key={s.label} className="p-5 text-center" style={{ background: `${ACCENT}12`, border: `1px solid ${BORDER}`, borderRadius: "8px" }}>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "26px", fontWeight: 700, color: EYEBROW, lineHeight: 1 }}>{s.value}</div>
                    <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: BODY, marginTop: "6px", textTransform: "uppercase", letterSpacing: "0.08em" }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider label="Mission & Vision" />

      {/* ── Mission & Vision ── */}
      <section className="relative overflow-hidden" style={{ background: DARK }}>
        {/* Ambient glow */}
        <div className="absolute inset-0" style={{ backgroundImage: `radial-gradient(ellipse at 20% 50%, ${ACCENT}12 0%, transparent 55%), radial-gradient(ellipse at 80% 50%, ${ACCENT2}08 0%, transparent 50%)`, pointerEvents: "none" }} />

        <div className="relative max-w-7xl mx-auto px-6 md:px-16 py-(--section-space)">

          {/* Top label row */}
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}
            className="flex items-center gap-6 mb-(--section-space)">
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.3em", textTransform: "uppercase", flexShrink: 0 }}>What Drives Us</span>
            <div className="flex-1 h-px" style={{ background: `linear-gradient(to right, ${ACCENT}40, transparent)` }} />
          </motion.div>

          {/* Two-panel layout */}
          <div className="grid md:grid-cols-2 gap-0">

            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}
              className="pr-0 md:pr-16 pb-(--section-space) md:pb-0"
              style={{ borderBottom: "none", borderRight: "none" }}
            >
              {/* Giant decorative quote mark */}
              <div aria-hidden style={{ fontFamily: "'Playfair Display', serif", fontSize: "120px", lineHeight: 0.8, color: `${ACCENT}18`, marginBottom: "24px", userSelect: "none" }}>"</div>

              <div className="mb-6 flex items-center gap-3">
                <div style={{ width: "28px", height: "2px", background: ACCENT, borderRadius: "2px" }} />
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.25em", textTransform: "uppercase" }}>Our Mission</span>
              </div>

              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.3rem, 2.2vw, 1.75rem)", fontStyle: "italic", color: "#f0ece0", lineHeight: 1.65, marginBottom: "32px" }}>
                "Deliver an exceptional experience for equestrian sport, creating a sustainable legacy for horses, our community, and the land."
              </p>

              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "rgba(240,236,224,0.82)", lineHeight: 1.8, maxWidth: "440px" }}>
                Every competition, clinic, and community event at Carolina Horse Park is guided by this commitment — to excellence in sport, stewardship of the land, and meaningful engagement with the people we serve.
              </p>

            </motion.div>

            {/* Vertical rule — desktop */}
            <div className="hidden md:block absolute left-1/2 top-28 bottom-28" style={{ width: "1px", background: `linear-gradient(to bottom, transparent, ${ACCENT}30 30%, ${ACCENT}30 70%, transparent)`, transform: "translateX(-50%)" }} />

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}
              className="pt-(--section-space) md:pt-0 md:pl-16"
            >
              <div aria-hidden style={{ fontFamily: "'Playfair Display', serif", fontSize: "120px", lineHeight: 0.8, color: `${ACCENT2}18`, marginBottom: "24px", userSelect: "none" }}>"</div>

              <div className="mb-6 flex items-center gap-3">
                <div style={{ width: "28px", height: "2px", background: ACCENT2, borderRadius: "2px" }} />
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT2, letterSpacing: "0.25em", textTransform: "uppercase" }}>Our Vision</span>
              </div>

              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.3rem, 2.2vw, 1.75rem)", fontStyle: "italic", color: "#f0ece0", lineHeight: 1.65, marginBottom: "32px" }}>
                "A world-class destination that celebrates horses, sport, community engagement, and land conservation."
              </p>

              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "rgba(240,236,224,0.82)", lineHeight: 1.8, maxWidth: "440px" }}>
                Carolina Horse Park stands today as both a vibrant equestrian destination and a lasting investment in the land, the sport, and the community it was built to serve.
              </p>
            </motion.div>

          </div>

          {/* Bottom accent bar */}
          <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}
            className="mt-(--section-space)" style={{ height: "1px", background: `linear-gradient(to right, ${ACCENT}50, ${ACCENT2}40, transparent)`, transformOrigin: "left" }} />

        </div>
      </section>

      <SectionDivider label="What We Do" />

      {/* ── What We Do — pillar cards ── */}
      <section id="impact" style={{ background: BG, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="max-w-2xl mb-14">
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: EYEBROW, letterSpacing: "0.2em", textTransform: "uppercase" }}>Our Programs</span>
            <h2 className="mt-3 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1 }}>What We Do</h2>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.8 }}>
              The Park hosts nationally recognized horse trials, schooling shows, clinics, and special events that draw riders and spectators from across the country. We are committed to education, youth programming, volunteer opportunities, and community engagement.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { img: imgWhatWeDo1, label: "Sport", title: "Nationally Recognized Competition", body: "From USEF-rated Hunter/Jumper shows to USEA-recognized horse trials and NCDCTA dressage, we host elite competition across every major equestrian discipline.", objectPosition: "center 15%" },
              { img: imgWhatWeDo2, label: "Community", title: "Education & Youth Programming", body: "Welcoming school field trips, youth scholarship recipients, and 200+ volunteers — our community programs reach over 2,000 students annually." },
              { img: imgWhatWeDo3, label: "Land", title: "Stewardship in the Sandhills", body: "Our 317 acres are managed with conservation at the core — sustainable footing, wildlife habitat, and land stewardship for generations to come." },
            ].map((p, i) => (
              <motion.div key={p.label} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.1 }} viewport={{ once: true }}
                className="overflow-hidden" style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "10px" }}>
                <div className="relative overflow-hidden" style={{ height: "210px" }}>
                  <img src={p.img} alt={p.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" style={{ objectPosition: (p as any).objectPosition ?? "center" }} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(13,31,16,0.55) 0%, transparent 60%)" }} />
                  <div className="absolute bottom-3 left-4 px-2 py-0.5" style={{ background: ACCENT, fontFamily: "'Space Mono', monospace", fontSize: "12px", color: HEADING, letterSpacing: "0.12em", textTransform: "uppercase", borderRadius: "4px" }}>{p.label}</div>
                </div>
                <div className="p-6">
                  <h3 className="mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 600, color: HEADING, lineHeight: 1.3 }}>{p.title}</h3>
                  <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: BODY, lineHeight: 1.75 }}>{p.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Land Stewardship — teaser linking to dedicated page ── */}
      <section id="conservation" className="relative overflow-hidden" style={{ background: DARK, padding: "var(--section-space) 0" }}>
        <div className="absolute inset-0" style={{ background: "url(https://images.unsplash.com/photo-1448375240586-882707db888b?w=1600&h=700&fit=crop&auto=format) center/cover", opacity: 0.12 }} />
        <div className="relative max-w-7xl mx-auto px-6 md:px-16">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase" }}>Conservation</span>
            <h2 className="mt-3 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.1 }}>Land Stewardship & Conservation</h2>
            <p className="mb-5" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: "rgba(240,236,224,0.82)", lineHeight: 1.85 }}>
              Land stewardship is central to our identity. Through thoughtful management and sustainable practices, we care for 317 protected acres of rolling Sandhills terrain — ensuring it remains a thriving space for horses, wildlife, and future generations.
            </p>
            <p className="mb-8" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: "rgba(240,236,224,0.82)", lineHeight: 1.85 }}>
              Beginning in 2020, CHP launched an active longleaf pine restoration program on 37.5 acres — bringing back one of North America's most endangered ecosystems to the land.
            </p>
            <a href="/about/land-conservation"
              style={{
                display: "inline-block",
                background: ACCENT,
                color: DARK,
                fontFamily: "'Outfit', sans-serif",
                fontSize: "14px",
                fontWeight: 700,
                letterSpacing: "0.04em",
                padding: "13px 28px",
                borderRadius: "6px",
                textDecoration: "none",
              }}>
              Explore Our Conservation Work →
            </a>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: "317", label: "Protected Acres" },
              { value: "37.5", label: "Restoration Acres" },
              { value: "42+", label: "Annual Events" },
              { value: "2,000+", label: "Students Annually" },
            ].map((s) => (
              <div key={s.label} className="p-6 text-center" style={{ background: "rgba(174,207,138,0.07)", border: `1px solid ${ACCENT}25`, borderRadius: "8px" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", fontWeight: 700, color: ACCENT, lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: "rgba(240,236,224,0.82)", marginTop: "6px", textTransform: "uppercase", letterSpacing: "0.08em" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        </div>
      </section>

      <SectionDivider label="Testimonials" />

      {/* ── Competitor Testimonials ── */}
      <section id="news" style={{ background: BG, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="max-w-xl mb-12">
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: EYEBROW, letterSpacing: "0.2em", textTransform: "uppercase" }}>From Our Competitors</span>
            <h2 className="mt-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1 }}>See What Our Competitors Have To Say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.1 }} viewport={{ once: true }}
                className="p-7" style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "10px", borderTop: `3px solid ${ACCENT}` }}>
                <div className="flex gap-0.5 mb-5">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <span key={j} style={{ color: GOLD, fontSize: "14px" }}>★</span>
                  ))}
                </div>
                <p className="mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontStyle: "italic", color: HEADING, lineHeight: 1.7 }}>"{t.quote}"</p>
                <div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, color: ACCENT }}>{t.author}</div>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: BODY, marginTop: "3px" }}>{t.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider label="Venue & Opportunities" />

      {/* ── Stabling + Employment ── */}
      <section style={{ background: BG2, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
        <div className="grid md:grid-cols-2 gap-6">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}
            className="overflow-hidden" style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "10px" }}>
            <div className="relative h-48 overflow-hidden">
              <img src={imgStabling} alt="Stabling at Carolina Horse Park" className="w-full h-full object-cover" style={{ objectPosition: "center 10%" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(13,31,16,0.6) 0%, transparent 60%)" }} />
              <div className="absolute bottom-3 left-5 px-2 py-0.5" style={{ background: ACCENT, fontFamily: "'Space Mono', monospace", fontSize: "12px", color: HEADING, letterSpacing: "0.12em", textTransform: "uppercase", borderRadius: "4px" }}>Stabling & Venue</div>
            </div>
            <div className="p-7">
              <h3 className="mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 700, color: HEADING }}>Your Horse's Safety, Health and Comfort Are Our Priority</h3>
              <p className="mb-6" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: BODY, lineHeight: 1.8 }}>
                Carolina Horse Park provides 192 permanent on-site stalls in a safe, clean, and supportive environment. Our facilities are maintained to the highest standards so every horse arrives and competes at their best.
              </p>
              <a href="/visit" className="inline-flex items-center gap-2 transition-all duration-200"
                style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, color: "#f0ece0", letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", background: EYEBROW, padding: "10px 20px", borderRadius: "6px" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = ACCENT; e.currentTarget.style.color = EYEBROW; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = EYEBROW; e.currentTarget.style.color = "#f0ece0"; }}>
                Learn More About Our Venue <ArrowRight size={14} />
              </a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }} viewport={{ once: true }}
            className="overflow-hidden" style={{ background: CARD, border: `1px solid ${ACCENT2}30`, borderRadius: "10px" }}>
            <div className="relative h-48 overflow-hidden">
              <img src={imgCommunity} alt="Community at Carolina Horse Park" className="w-full h-full object-cover" style={{ objectPosition: "center 30%" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(13,31,16,0.6) 0%, transparent 60%)" }} />
              <div className="absolute bottom-3 left-5 px-2 py-0.5" style={{ background: ACCENT2, fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "#fff", letterSpacing: "0.12em", textTransform: "uppercase", borderRadius: "4px" }}>Employment</div>
            </div>
            <div className="p-7">
              <h3 className="mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 700, color: HEADING }}>Be Part of a Community Focused on Education, Conservation, and Competition</h3>
              <p className="mb-6" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: BODY, lineHeight: 1.8 }}>
                Carolina Horse Park offers meaningful employment opportunities for individuals passionate about horses, conservation, and community. Join a dedicated team making a lasting difference in the Sandhills region.
              </p>
              <a href="mailto:info@carolinahorsepark.com" className="inline-flex items-center gap-2 transition-all duration-200"
                style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, color: "#f0ece0", letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", background: EYEBROW, padding: "10px 20px", borderRadius: "6px" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = ACCENT; e.currentTarget.style.color = EYEBROW; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = EYEBROW; e.currentTarget.style.color = "#f0ece0"; }}>
                Inquire About Opportunities <ArrowRight size={14} />
              </a>
            </div>
          </motion.div>
        </div>
        </div>
      </section>

      <SectionDivider label="Directions" />

      {/* ── Directions & Contact ── */}
      <section className="relative overflow-hidden" style={{ background: DARK }}>
        {/* Ambient glow */}
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: `radial-gradient(ellipse at 70% 60%, ${ACCENT}10 0%, transparent 55%)` }} />

        <div className="relative max-w-7xl mx-auto px-6 md:px-16 py-(--section-space)">


          <div className="grid lg:grid-cols-2 gap-12 items-start">

            {/* Left — address + contact info */}
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}>
              <h2 className="mb-10" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.1 }}>
                Get In Touch
              </h2>

              {/* Contact cards */}
              {[
                {
                  icon: <MapPin size={18} />,
                  label: "Address",
                  lines: ["2814 Montrose Road", "Raeford, NC 28376"],
                  href: "https://maps.google.com/?q=2814+Montrose+Rd,+Raeford,+NC+28376,+United+States",
                  note: "Horse trailer entry: use the Calloway Road entrance",
                },
                {
                  icon: <Phone size={18} />,
                  label: "Phone",
                  lines: ["(910) 875-2074"],
                  href: "tel:+19108752074",
                },
                {
                  icon: <Mail size={18} />,
                  label: "Email",
                  lines: ["info@carolinahorsepark.com"],
                  href: "mailto:info@carolinahorsepark.com",
                },
                {
                  icon: <Clock size={18} />,
                  label: "Office Hours",
                  lines: ["Monday – Friday: 9:00 AM – 5:00 PM", "Event weekends: extended hours apply"],
                },
              ].map((item, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: i * 0.07 }} viewport={{ once: true }}
                  className="flex items-start gap-4 mb-6 pb-6"
                  style={{ borderBottom: i < 3 ? `1px solid rgba(174,207,138,0.1)` : "none" }}>
                  <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center" style={{ background: `${ACCENT}18`, border: `1px solid ${ACCENT}30`, borderRadius: "8px", color: ACCENT }}>
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <div className="mb-1" style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.22em", textTransform: "uppercase" }}>{item.label}</div>
                    {item.href ? (
                      item.lines.map((line, j) => (
                        <a key={j} href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                          style={{ display: "block", fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: "#f0ece0", textDecoration: "none", lineHeight: 1.5 }}
                          onMouseEnter={(e) => { e.currentTarget.style.color = ACCENT; }}
                          onMouseLeave={(e) => { e.currentTarget.style.color = "#f0ece0"; }}>
                          {line}
                        </a>
                      ))
                    ) : (
                      item.lines.map((line, j) => (
                        <div key={j} style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: "rgba(240,236,224,0.75)", lineHeight: 1.5 }}>{line}</div>
                      ))
                    )}
                    {item.note && (
                      <div className="mt-2 px-3 py-2" style={{ background: `${ACCENT}10`, borderLeft: `2px solid ${ACCENT}50`, borderRadius: "0 4px 4px 0" }}>
                        <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: `${ACCENT}cc`, lineHeight: 1.5 }}>{item.note}</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* CTA */}
              <a href="https://maps.google.com/?q=2814+Montrose+Rd,+Raeford,+NC+28376,+United+States" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-2 transition-all duration-200"
                style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 600, color: DARK, letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none", background: ACCENT, padding: "13px 28px", borderRadius: "6px" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "#f0ece0"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = ACCENT; }}>
                Open in Google Maps <ArrowRight size={14} />
              </a>
            </motion.div>

            {/* Right — map */}
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}
              className="overflow-hidden" style={{ borderRadius: "12px", border: `1px solid ${ACCENT}25`, boxShadow: `0 24px 64px rgba(0,0,0,0.45)` }}>
              <iframe title="Carolina Horse Park Map"
                src="https://maps.google.com/maps?q=Carolina+Horse+Park+Foundation,+2814+Montrose+Rd,+Raeford,+NC+28376&z=15&output=embed"
                width="100%" height="460" style={{ border: 0, display: "block" }} allowFullScreen loading="lazy" />
            </motion.div>

          </div>
        </div>
      </section>

      <SponsorsSection />


    </div>
  );
}
