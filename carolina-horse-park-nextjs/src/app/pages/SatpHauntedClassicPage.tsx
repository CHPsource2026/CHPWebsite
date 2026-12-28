"use client";

import { motion } from "motion/react";
import { Trophy, Users, Star, MapPin, Mail, ExternalLink, Download } from "lucide-react";
import { Link } from "../compat/navigation";
import { SubPageHero } from "../components/SubPageHero";
import { PageIntroBlock } from "../components/PageIntroBlock";

const satpLogo     = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/SATP-1.webp";
const satpLogoWide = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/SATP-1024x576.webp";
const heroImg      = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/573259959_18323194882243209_5426720071651784754_n.webp";
const img2         = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/559052938_1530240281541219_9218032445257320581_n.webp";
const img3         = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/557601762_1530240241541223_1972371550948380016_n.webp";
const img4         = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/571734993_18323194855243209_8312440438205545004_n.webp";
const img6         = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/556863664_1530240264874554_1151798891644018293_n.webp";
const img7         = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/558703712_1530240204874560_825857318926846040_n.webp";

const ACCENT  = "#4a7c59";
const BG      = "#f0ece0";
const HEADING = "#1a2b1f";
const BODY    = "rgba(26,43,31,0.78)";
const CARD    = "#ffffff";
const BORDER  = `${ACCENT}35`;
const DARK    = "#0d1f10";
const HARVEST = "#c4762a";

const galleryImages = [
  { src: heroImg, alt: "SATP Haunted Classic competitors in costume" },
  { src: img2,    alt: "Rider in Halloween costume at the Haunted Classic" },
  { src: img3,    alt: "Costumed horse and rider competing" },
  { src: img4,    alt: "Haunted Classic show ring action" },
  { src: img6,    alt: "Group of costumed competitors" },
  { src: img7,    alt: "Award presentation at the Haunted Classic" },
];

const highlights = [
  { icon: <Trophy size={20} color={ACCENT} />, title: "NCHJA/SCHJA 'C' Show", desc: "Fully sanctioned NCHJA and SCHJA 'C' rated competition at Carolina Horse Park's premier arenas." },
  { icon: <Users size={20} color={HARVEST} />, title: "Costumes Welcome!", desc: "Competitors are invited to come in costume — riders, horses, and handlers. Celebrate fall in the Sandhills!" },
  { icon: <Star size={20} color={ACCENT} />, title: "All Levels Welcome", desc: "Classes from short stirrup through open hunters — a perfect show for junior and adult amateur competitors." },
  { icon: <MapPin size={20} color={ACCENT} />, title: "Carolina Horse Park", desc: "317 acres of premier equestrian venue in the North Carolina Sandhills, October 23–25, 2026." },
];

export function SatpHauntedClassicPage() {
  return (
    <div style={{ background: BG }}>

      <SubPageHero
        label="Hunter / Jumper · Oct 23–25, 2026"
        title="SATP Haunted Classic"
        subtitle="A NCHJA/SCHJA 'C' Show with a Halloween twist — competitors are invited to come in costume and celebrate fall in the Sandhills."
        accentColor={HARVEST}
        bgImage={heroImg}
        bgImagePosition="center 25%"
        breadcrumb="Events / SATP Haunted Classic"
        hideBreadcrumb
        overlayLogo={satpLogo}
      />

      <PageIntroBlock
        crumbs={[{ label: "Events", href: "/events" }, { label: "Sedgefield at the Park", href: "/events/sedgefield" }, { label: "SATP Haunted Classic" }]}
        tagline="Come in Costume – Compete in Style – Celebrate Fall!"
        accentColor={HARVEST}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-16 py-12">

        {/* Highlights grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {highlights.map((h, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: i * 0.08 }} viewport={{ once: true }}
              className="p-6" style={{ background: CARD, border: `1px solid ${BORDER}`, borderTop: `3px solid ${i === 1 ? HARVEST : ACCENT}`, borderRadius: "10px" }}>
              <div className="mb-3">{h.icon}</div>
              <h3 className="mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 700, color: HEADING }}>{h.title}</h3>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, lineHeight: 1.7 }}>{h.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Masonry gallery — CSS columns so images show at natural proportions */}
        <div style={{ columns: "3", columnGap: "12px" }} className="mb-14">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              viewport={{ once: true }}
              style={{ breakInside: "avoid", marginBottom: "12px", borderRadius: "8px", overflow: "hidden", border: `1px solid ${BORDER}` }}
            >
              <img
                src={img.src}
                alt={img.alt}
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </motion.div>
          ))}
        </div>

        {/* About text — full width */}
        <div className="max-w-3xl mb-12">
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: HARVEST, letterSpacing: "0.2em", textTransform: "uppercase" }}>About the Event</span>
          <h2 className="mt-2 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1 }}>
            The Haunted Classic
          </h2>
          <p className="mb-4" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, lineHeight: 1.85 }}>
            The SATP Haunted Classic is a NCHJA/SCHJA 'C' rated show held October 23–25, 2026, at Carolina Horse Park in Raeford, NC. Presented by Sedgefield at the Park, this event brings all the quality and professionalism of the Sedgefield series — plus a little Halloween spirit.
          </p>
          <p className="mb-6" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, lineHeight: 1.85 }}>
            Competitors are encouraged to come in costume — horses, riders, and handlers alike. Whether you're going for spooky, silly, or spectacular, this is your chance to show some fall flair in the ring.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="https://horseshowsonline.com" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5"
              style={{ background: ACCENT, color: "#fff", fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 700, borderRadius: "6px", textDecoration: "none", letterSpacing: "0.05em" }}>
              Enter Online <ExternalLink size={13} />
            </a>
            <a href="https://sedgefieldatthepark.com/prize-lists-documents/" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5"
              style={{ background: "transparent", color: HEADING, border: `1px solid ${BORDER}`, fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, borderRadius: "6px", textDecoration: "none" }}>
              Prize List <Download size={13} />
            </a>
          </div>
        </div>

      </div>

      {/* Dark info bar */}
      <section style={{ background: DARK, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid md:grid-cols-3 gap-8">

            <div>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: `${HARVEST}cc`, letterSpacing: "0.22em", textTransform: "uppercase" }}>Event Details</span>
              <h3 className="mt-2 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 700, color: "#f0ece0" }}>Dates & Location</h3>
              {[
                { label: "Dates",         value: "October 23–25, 2026" },
                { label: "Rating",        value: "NCHJA/SCHJA 'C' Show" },
                { label: "Venue",         value: "Carolina Horse Park" },
                { label: "Address",       value: "2814 Montrose Rd, Raeford, NC 28376" },
                { label: "Costume Theme", value: "Halloween – all welcome!" },
              ].map((item) => (
                <div key={item.label} className="flex gap-3 mb-3">
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: `${HARVEST}80`, letterSpacing: "0.1em", textTransform: "uppercase", minWidth: "90px", paddingTop: "2px" }}>{item.label}</div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "rgba(240,236,224,0.85)", lineHeight: 1.5 }}>{item.value}</div>
                </div>
              ))}
            </div>

            <div>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: `${ACCENT}cc`, letterSpacing: "0.22em", textTransform: "uppercase" }}>Organizer</span>
              <h3 className="mt-2 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 700, color: "#f0ece0" }}>Sedgefield at the Park</h3>
              <div className="flex flex-col gap-3">
                <a href="mailto:shows@sedgefieldatthepark.com" className="flex items-center gap-3"
                  style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "rgba(240,236,224,0.75)", textDecoration: "none" }}>
                  <Mail size={14} color={ACCENT} /> shows@sedgefieldatthepark.com
                </a>
                <a href="https://www.sedgefieldatthepark.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3"
                  style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "rgba(240,236,224,0.75)", textDecoration: "none" }}>
                  <ExternalLink size={14} color={ACCENT} /> sedgefieldatthepark.com
                </a>
              </div>
            </div>

            <div>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: `${ACCENT}cc`, letterSpacing: "0.22em", textTransform: "uppercase" }}>Quick Links</span>
              <h3 className="mt-2 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 700, color: "#f0ece0" }}>Get Started</h3>
              <div className="flex flex-col gap-3">
                <a href="https://horseshowsonline.com" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 w-full justify-center"
                  style={{ background: ACCENT, color: "#fff", fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 700, borderRadius: "6px", textDecoration: "none" }}>
                  Enter via HorseShowsOnline <ExternalLink size={12} />
                </a>
                <a href="https://sedgefieldatthepark.com/prize-lists-documents/" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 w-full justify-center"
                  style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(240,236,224,0.8)", fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, borderRadius: "6px", textDecoration: "none" }}>
                  Prize Lists & Documents <Download size={12} />
                </a>
                <a href="https://www.sedgefieldatthepark.com" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 w-full justify-center"
                  style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(240,236,224,0.8)", fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, borderRadius: "6px", textDecoration: "none" }}>
                  Official Event Website <ExternalLink size={12} />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Bottom CTA — mirrors Sedgefield main page */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-(--section-space)">
        <div className="p-10 text-center" style={{ background: HEADING, borderRadius: "8px" }}>
          <img src={satpLogoWide} alt="Sedgefield at the Park" style={{ width: "340px", margin: "0 auto 24px" }} />
          <h2 className="mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.2 }}>
            Ready to Compete in 2026?
          </h2>
          <p className="mb-8 max-w-xl mx-auto" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: "rgba(240,236,224,0.82)", lineHeight: 1.8 }}>
            Entries for the SATP Haunted Classic are open now. Visit the official Sedgefield at the Park website to enter, reserve stabling, and download the prize list.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <a
              href="https://sedgefieldatthepark.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 flex items-center gap-2 transition-all duration-200"
              style={{ background: ACCENT, color: "#fff", fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: "6px", textDecoration: "none" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#3a6347")}
              onMouseLeave={(e) => (e.currentTarget.style.background = ACCENT)}
            >
              Visit Official Site <ExternalLink size={14} />
            </a>
            <Link
              to="/events"
              className="px-8 py-4 flex items-center gap-2 transition-all duration-200"
              style={{ border: "1px solid rgba(240,236,224,0.25)", color: "rgba(240,236,224,0.75)", fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: "6px", textDecoration: "none" }}
            >
              ← All Events
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
