"use client";

import { motion } from "motion/react";
import { useLocation } from "../compat/navigation";
import { MapPin, Phone, Mail, Facebook, Instagram } from "lucide-react";

const CMS = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09";
const CMS08 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/08";

const sponsorLogos = [
  { name: "Friendship Veterinary Imaging Center", img: `${CMS}/Screenshot-2026-05-25-at-3.01.29-PM-1024x917-1.webp`, scale: 2.0 },
  { name: "Denali Equine",                        img: `${CMS}/Screenshot-2026-05-08-at-12.25.54-PM-1024x921-1.webp` },
  { name: "Batman Wildlife",                      img: `${CMS}/Screenshot-2026-05-08-at-12.23.31-PM-1024x921-1.webp` },
  { name: "Carthage Farm Supply",                 img: `${CMS}/Screenshot-2026-05-08-at-12.23.27-PM-1024x921-1.webp`, scale: 1.3 },
  { name: "Triple Crown",                         img: `${CMS}/Screenshot-2026-05-08-at-12.23.25-PM-1024x921-1.webp` },
  { name: "County Saddlery",                      img: `${CMS}/Screenshot-2026-05-07-at-2.03.41-PM-1024x918-1.webp` },
  { name: "Foundation Equine Clinic",             img: `${CMS}/Screenshot-2026-05-07-at-1.49.43-PM-1024x918-1.webp` },
  { name: "Breezeway Sporthorse & Diagnostic",    img: `${CMS}/18-3.webp`, scale: 2.0 },
  { name: "RevitaVet Therapeutic Systems",        img: `${CMS}/22-1.webp`, scale: 2.0 },
  { name: "Setters' Run Farm",                    img: `${CMS}/19-1.webp`, scale: 2.0 },
  { name: "Seminole Feed",                        img: `${CMS}/13-1.webp`, scale: 2.0 },
  { name: "NC Dressage & Combined Training",      img: `${CMS}/12-1.webp`, scale: 2.0 },
  { name: "SmartPak",                             img: `${CMS}/10-1.webp`, scale: 2.0 },
  { name: "M&M Tack Shop",                        img: `${CMS}/9-1.webp`, scale: 2.0 },
  { name: "Cargill",                              img: `${CMS}/Screenshot-2026-05-07-at-1.48.36-PM-1024x918-1.webp` },
  { name: "Southern Pines Chevrolet GMC",         img: `${CMS}/8-1.webp`, scale: 2.0 },
  { name: "Scotland Health / OrthoCarolina",      img: `${CMS}/5-2.webp`, scale: 2.0 },
  { name: "Knowlbrook Farms",                     img: `${CMS}/4-1.webp`, scale: 2.0 },
  { name: "Brooke USA Foundation",                img: `${CMS}/3-1.webp`, scale: 2.0 },
  { name: "Clegg's Pest Control",                 img: `${CMS}/1-1.webp`, scale: 2.0 },
  { name: "Eventing Nation",                      img: `${CMS}/20-1.webp`, scale: 1.3 },
  { name: "Thomas Tire",                          img: `${CMS}/Thomas-Tire-Commercial-Offroad.webp`, scale: 1.3 },
  { name: "Marshall + Sterling",                  img: `${CMS08}/Marshall-Sterling.png`, scale: 1.3 },
  { name: "Roasted and Toasted",                  img: `${CMS}/roasted-and-toasted-1.webp` },
  { name: "Kent Nutrition",                       img: `${CMS}/8EGPKlImBl5yXo2ZX6zW6wvx236QmT5mSnKB3G9P.png` },
  { name: "WHES Community Partner",               img: `${CMS}/images.png` },
  { name: "Wounded Warrior Project",              img: `${CMS}/WWP23-20th-Logo-Vertical-3C-main_rev.jpg` },
];

const FOOTER_THEMES: Record<string, { bg: string; accent: string; text: string; muted: string; border: string; inputBg: string }> = {
  "/":            { bg: "#080f09",        accent: "#c9a84c", text: "rgba(240,235,224,0.88)", muted: "rgba(240,235,224,0.78)", border: "rgba(201,168,76,0.12)",  inputBg: "rgba(255,255,255,0.06)" },
  "/events":      { bg: "#071209",        accent: "#4a7c59", text: "rgba(210,238,220,0.88)", muted: "rgba(140,190,160,0.82)", border: "rgba(74,124,89,0.15)",    inputBg: "rgba(74,124,89,0.08)"   },
  "/competitors": { bg: "#080e1c",        accent: "#688EB4", text: "rgba(215,230,248,0.88)", muted: "rgba(160,192,228,0.82)", border: "rgba(104,142,180,0.15)",  inputBg: "rgba(104,142,180,0.08)" },
  "/visit":                    { bg: "#1e0404", accent: "#c9a84c", text: "rgba(240,235,224,0.88)", muted: "rgba(201,168,76,0.92)", border: "rgba(201,168,76,0.20)", inputBg: "rgba(201,168,76,0.10)" },
  "/visit/grounds":            { bg: "#1e0404", accent: "#c9a84c", text: "rgba(240,235,224,0.88)", muted: "rgba(201,168,76,0.92)", border: "rgba(201,168,76,0.20)", inputBg: "rgba(201,168,76,0.10)" },
  "/visit/directions-lodging": { bg: "#1e0404", accent: "#c9a84c", text: "rgba(240,235,224,0.88)", muted: "rgba(201,168,76,0.92)", border: "rgba(201,168,76,0.20)", inputBg: "rgba(201,168,76,0.10)" },
  "/support":     { bg: "#100804",        accent: "#C4956A", text: "rgba(245,230,210,0.88)", muted: "rgba(196,149,106,0.82)", border: "rgba(196,149,106,0.15)",  inputBg: "rgba(196,149,106,0.08)" },
  "/about":       { bg: "#0a1a0b",        accent: "#aecf8a", text: "rgba(235,248,228,0.88)", muted: "rgba(195,225,175,0.82)", border: "rgba(174,207,138,0.18)",  inputBg: "rgba(174,207,138,0.08)" },
  "/vendors":     { bg: "#1E0404",        accent: "#c9a84c", text: "rgba(240,235,224,0.88)", muted: "rgba(201,168,76,0.92)",  border: "rgba(201,168,76,0.20)",   inputBg: "rgba(201,168,76,0.10)"  },
  "/contact":               { bg: "#0a1a0b", accent: "#aecf8a", text: "rgba(235,248,228,0.88)", muted: "rgba(195,225,175,0.82)", border: "rgba(174,207,138,0.18)",  inputBg: "rgba(174,207,138,0.08)" },
  "/events/non-equestrian":       { bg: "#071209", accent: "#4a7c59", text: "rgba(210,238,220,0.88)", muted: "rgba(140,190,160,0.82)", border: "rgba(74,124,89,0.15)",    inputBg: "rgba(74,124,89,0.08)"   },
  "/support/corporate-sponsorship": { bg: "#071209", accent: "#4a7c59",  text: "rgba(210,238,220,0.88)", muted: "rgba(140,190,160,0.82)", border: "rgba(74,124,89,0.15)",    inputBg: "rgba(74,124,89,0.08)"  },
  "/support/donor":                 { bg: "#091407", accent: "#c9a84c",  text: "rgba(240,235,224,0.88)", muted: "rgba(201,168,76,0.92)",  border: "rgba(201,168,76,0.18)",   inputBg: "rgba(201,168,76,0.06)" },
  "/support/painted-ponies":        { bg: "#0e0514", accent: "#c9a84c",  text: "rgba(240,235,224,0.88)", muted: "rgba(201,168,76,0.92)",  border: "rgba(201,168,76,0.18)",   inputBg: "rgba(201,168,76,0.06)" },
};

const testimonials = [
  {
    quote: "Carolina Horse Park is one of the best-run venues on the East Coast. The footing, the management, and the community make every show here memorable.",
    author: "Sarah V.",
    role: "USEF 'A' Competitor",
  },
  {
    quote: "We've been coming here since 2008. The team treats every horse and rider like they belong here. There's nowhere quite like it in the Sandhills.",
    author: "Marcus T.",
    role: "Eventing Rider, Preliminary",
  },
  {
    quote: "As a sponsor, the ROI is unmatched. The event production quality and the engaged community make this a partnership we renew every year.",
    author: "Jennifer L.",
    role: "Corporate Partner",
  },
];

export function AboutSection() {
  const A = {
    bg: "#0c1810",
    card: "#142019",
    heading: "#f0ece0",
    body: "rgba(240,236,224,0.82)",
    statBg: "rgba(201,168,76,0.08)",
    statBorder: "rgba(201,168,76,0.2)",
    gold: "#c9a84c",
    muted: "rgba(240,236,224,0.78)",
  };

  return (
    <section
      id="about"
      className="py-(--section-space) px-6 md:px-16 relative overflow-hidden"
      style={{ background: A.bg }}
    >
      <div className="relative max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "12px",
                color: A.gold,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
              }}
            >
              Our Story
            </span>
            <h2
              className="mt-3 mb-6"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 700,
                color: A.heading,
                lineHeight: 1.1,
              }}
            >
              A Community Built{"\n"}on Shared Passion
            </h2>
            <p className="mb-5" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: A.body, lineHeight: 1.8 }}>
              Founded in 1998, Carolina Horse Park has grown from a local show ground into one of the premier equestrian venues in the southeastern United States — hosting USEF-rated Hunter/Jumper shows, USEA-recognized eventing competitions, dressage schooling shows, and a rich calendar of community programming.
            </p>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: A.body, lineHeight: 1.8 }}>
              As a 501(c)(3) nonprofit, every dollar generated by events, memberships, and donations stays in the Sandhills region — funding land stewardship, youth scholarships, and conservation education.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { label: "Founded", value: "1998" },
                { label: "Disciplines", value: "5+" },
                { label: "Annual Visitors", value: "12,000+" },
                { label: "Youth Scholarships", value: "18/yr" },
              ].map((s) => (
                <div key={s.label} className="p-4" style={{ background: A.statBg, border: `1px solid ${A.statBorder}`, borderRadius: "6px" }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "26px", fontWeight: 700, color: A.gold, lineHeight: 1 }}>
                    {s.value}
                  </div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: A.body, marginTop: "4px" }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div className="flex flex-col gap-5">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-6"
                style={{
                  background: A.card,
                  borderTop: "1px solid rgba(201,168,76,0.15)",
                  borderRight: "1px solid rgba(201,168,76,0.15)",
                  borderBottom: "1px solid rgba(201,168,76,0.15)",
                  borderLeft: `3px solid ${A.gold}`,
                  borderRadius: "8px",
                  boxShadow: "0 2px 24px rgba(0,0,0,0.25)",
                }}
              >
                <p className="mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", fontStyle: "italic", color: A.heading, lineHeight: 1.6 }}>
                  "{t.quote}"
                </p>
                <div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, color: A.gold }}>
                    {t.author}
                  </div>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: A.muted }}>
                    {t.role}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SponsorsSection() {
  return (
    <section style={{ background: "#F0ECE0", borderTop: "1px solid rgba(26,43,31,0.08)" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-16 pt-(--section-space) pb-4 text-center">
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "#c9a84c", letterSpacing: "0.2em", textTransform: "uppercase" }}>
          Proud Partners
        </span>
        <h2 className="mt-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 700, color: "#1a2b1f", lineHeight: 1.15 }}>
          Our Sponsors &amp; Partners
        </h2>
        <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "rgba(26,43,31,0.78)", marginTop: "10px", maxWidth: "480px", margin: "10px auto 0" }}>
          We are grateful for the continued support of our generous sponsors who make world-class competition possible.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 py-(--section-space)">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: "20px",
          }}
        >
          {sponsorLogos.map((s) => (
            <div
              key={s.name}
              title={s.name}
              style={{
                background: "#ffffff",
                border: "1px solid rgba(26,43,31,0.08)",
                borderRadius: "10px",
                overflow: "hidden",
                boxShadow: "0 1px 8px rgba(26,43,31,0.06)",
                transition: "border-color 0.2s, box-shadow 0.2s",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "20px",
                height: "140px",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(201,168,76,0.5)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 6px 20px rgba(201,168,76,0.15)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(26,43,31,0.08)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 1px 8px rgba(26,43,31,0.06)"; }}
            >
              <img
                src={s.img}
                alt={s.name}
                style={{ maxWidth: "100%", maxHeight: "100px", objectFit: "contain", userSelect: "none", pointerEvents: "none", transform: s.scale ? `scale(${s.scale})` : undefined }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { pathname } = useLocation();
  const T = FOOTER_THEMES[pathname] ?? FOOTER_THEMES["/"];

  return (
    <footer
      id="contact"
      className="py-(--section-space) px-6 md:px-16"
      style={{ background: T.bg, borderTop: `1px solid ${T.border}`, transition: "background 0.4s ease" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-12 mb-14">

          {/* Brand */}
          <div className="md:col-span-2">
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", fontWeight: 700, color: T.text, marginBottom: "4px" }}>
              Carolina Horse Park
            </div>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: T.accent, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "16px" }}>
              Raeford, North Carolina · Est. 1998
            </div>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: T.muted, lineHeight: 1.7, maxWidth: "320px" }}>
              A 501(c)(3) nonprofit dedicated to equestrian sport, community education, and land conservation in the Sandhills region.
            </p>
            <div className="flex gap-4 mt-6">
              {[
                { Icon: Facebook, label: "Facebook", href: "https://www.facebook.com/carolinahorsepark/" },
                { Icon: Instagram, label: "Instagram", href: "https://www.instagram.com/carolinahorsepark" },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 flex items-center justify-center transition-all duration-150"
                  style={{ border: `1px solid ${T.border}`, borderRadius: "6px", color: T.muted, textDecoration: "none" }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = T.accent; e.currentTarget.style.color = T.accent; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.color = T.muted; }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div className="mb-5" style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: T.accent, letterSpacing: "0.15em", textTransform: "uppercase" }}>
              Quick Links
            </div>
            <div className="flex flex-col gap-3">
              {[
                { label: "Events Calendar", href: "/events" },
                { label: "Donate", href: "/support" },
                { label: "Volunteer", href: "/support/volunteer" },
                { label: "Sponsors", href: "/support" },
                { label: "Board of Directors", href: "/about/board-of-directors" },
                { label: "Press & Media", href: "/about/news-media" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="transition-colors duration-150"
                  style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: T.muted, textDecoration: "none" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = T.accent)}
                  onMouseLeave={(e) => (e.currentTarget.style.color = T.muted)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="min-w-0">
            <div className="mb-5" style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: T.accent, letterSpacing: "0.15em", textTransform: "uppercase" }}>
              Contact
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <MapPin size={14} color={T.accent} className="mt-0.5 flex-shrink-0" />
                <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: T.muted, lineHeight: 1.5 }}>
                  2814 Montrose Road<br />Raeford, NC 28376
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={14} color={T.accent} className="flex-shrink-0" />
                <a href="tel:+19108752074" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: T.muted, textDecoration: "none" }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = T.accent; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = T.muted; }}>(910) 875-2074</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={14} color={T.accent} className="flex-shrink-0" />
                <a href="mailto:info@carolinahorsepark.com" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: T.muted, textDecoration: "none" }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = T.accent; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = T.muted; }}>info@carolinahorsepark.com</a>
              </div>
            </div>

            <div className="mt-6 p-4 min-w-0 @container" style={{ position: "relative", background: T.inputBg, border: `1px solid ${T.border}`, borderRadius: "6px" }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: T.accent, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "4px" }}>
                Newsletter
              </div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: T.muted, marginBottom: "8px" }}>
                Get event updates & park news
              </div>
              <form
                action="https://carolinahorsepark.us7.list-manage.com/subscribe/post?u=0fbf604cbb4c808021d0fd0f5&id=4dcd10dc06&f_id=0057c7e4f0"
                method="post"
                target="_blank"
              >
                <div className="flex flex-col gap-2 @min-[200px]:flex-row">
                  <input
                    id="mce-EMAIL"
                    type="email"
                    name="EMAIL"
                    required
                    placeholder="your@email.com"
                    autoComplete="email"
                    aria-label="Email address"
                    className="w-full min-w-0 flex-1 px-3 py-2"
                    style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.12)", color: "#1a2b1f", fontFamily: "'Outfit', sans-serif", fontSize: "12px", borderRadius: "6px", outline: "none" }}
                  />
                  <button
                    type="submit"
                    name="subscribe"
                    className="px-3 py-2 shrink-0"
                    style={{ background: T.accent, color: "#fff", fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 600, borderRadius: "6px" }}
                  >
                    Go
                  </button>
                </div>
                <div aria-hidden="true" style={{ position: "absolute", width: "1px", height: "1px", padding: 0, margin: "-1px", overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", border: 0 }}>
                  <input type="text" name="b_0fbf604cbb4c808021d0fd0f5_4dcd10dc06" tabIndex={-1} defaultValue="" autoComplete="off" />
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8" style={{ borderTop: `1px solid ${T.border}` }}>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: T.muted }}>
            © 2026 Carolina Horse Park Foundation. All rights reserved. 501(c)(3) nonprofit.
          </span>
        </div>
      </div>
    </footer>
  );
}
