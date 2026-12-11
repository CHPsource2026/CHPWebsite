import { motion } from "motion/react";
import { MapPin, Trophy, Users, ChevronRight, Star, Mail, Phone, Download, ExternalLink } from "lucide-react";
import { Link } from "react-router";
import { SubPageHero } from "../components/SubPageHero";
import { PageIntroBlock } from "../components/PageIntroBlock";
const satpHeroLogo  = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/SATP-1.webp";
const satpLogoWhite = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/SATP.webp";

const ACCENT = "#4a7c59";
const BG = "#f0ece0";
const HEADING = "#1a2b1f";
const BODY = "rgba(26,43,31,0.65)";
const CARD = "#ffffff";
const BORDER = `${ACCENT}35`;


const highlights = [
  { icon: <Trophy size={20} color={ACCENT} />, title: "USEF & NCHJA Rated", desc: "A series of 10 NCHJA/SCHJA 'C' shows plus USEF-rated events, all held at Carolina Horse Park." },
  { icon: <Users size={20} color={ACCENT} />, title: "All Levels Welcome", desc: "Classes from short stirrup through open hunters, designed for junior and adult amateur competitors alike." },
  { icon: <Star size={20} color={ACCENT} />, title: "Hunt and Go Format", desc: "A signature format combining classic and handy rounds on a single course — half classic, half handy — so riders can showcase every strength." },
  { icon: <MapPin size={20} color={ACCENT} />, title: "Sandhills Setting", desc: "Held at Carolina Horse Park, 317 acres of premier equestrian venue in the North Carolina Sandhills." },
];

const classCategories = [
  {
    name: "Hunter Division",
    classes: ["Short Stirrup Hunter", "Children's Hunter", "Adult Amateur Hunter", "Junior Hunter", "Pre-Green Hunter", "Green Hunter", "3' Open Hunter", "Young Horse Hunter"],
  },
  {
    name: "Equitation",
    classes: ["Short Stirrup Equitation", "Children's Equitation", "Adult Amateur Equitation", "Junior Equitation", "NCHJA Medal", "SCHJA Medal"],
  },
  {
    name: "Special Classes",
    classes: ["Hunt and Go Derby", "$1,000 Young Horse Class", "Classic Hunter", "Handy Hunter"],
  },
];



const photos = [
  { src: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/SG1_8043-Edit.webp", alt: "Rider clearing a jump at Sedgefield at the Park" },
  { src: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/SG1_8007-Edit.webp", alt: "Competitor cantering in the main arena" },
  { src: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/SG1_8005-scaled-1.webp", alt: "Rider and horse in the competition ring" },
  { src: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/SG1_8482.webp", alt: "Close-up of horse and rider at Sedgefield" },
  { src: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/SG1_8114-Edit.webp", alt: "Horse and handlers resting under the trees" },
];

export function SedgefieldPage() {
  return (
    <div style={{ background: BG }}>
      <SubPageHero
        label="Hunter / Jumper Series"
        title="Sedgefield at the Park"
        subtitle="A series of 10 NCHJA/SCHJA 'C' shows and a USEF-rated event held at Carolina Horse Park — the Southeast's premier equestrian destination in the North Carolina Sandhills."
        accentColor={ACCENT}
        breadcrumb="Events / Sedgefield"
        videoId="1214006933"
        hideBreadcrumb
        overlayLogo={satpHeroLogo}
      />
      <PageIntroBlock
        crumbs={[{ label: "Events", href: "/events" }, { label: "Sedgefield at the Park" }]}
        tagline="Your Guide to Sedgefield at the Park – Enter, Compete, Connect!"
        accentColor={ACCENT}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">

        {/* Hero image pair */}
        <div className="grid grid-cols-2 gap-4 mb-12">
          <div className="overflow-hidden" style={{ borderRadius: "8px", border: `1px solid ${BORDER}` }}>
            <img src="https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot_2026-07-29_at_1.50.56_PM-scaled.webp" alt="Sedgefield at the Park" className="w-full h-72 object-cover" />
          </div>
          <div className="flex items-center justify-center p-6" style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "8px" }}>
            <img src="https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Sedgefield_at_the_Park__A_.webp" alt="Sedgefield at the Park logo" style={{ width: "440px", maxWidth: "100%", opacity: 0.9 }} />
          </div>
        </div>

        {/* Sedgefield at the Park 'C' featured event */}
        <div className="mb-20 p-8 md:p-12" style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "12px", borderTop: `4px solid ${ACCENT}` }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 700, color: HEADING, marginBottom: "10px" }}>
            Sedgefield at the Park 'C'
          </h2>
          <div className="mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.1rem, 2vw, 1.5rem)", fontWeight: 700, color: ACCENT }}>
            September 18 – September 20
          </div>
          <p className="mb-4" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, lineHeight: 1.85, maxWidth: "72ch" }}>
            The Sedgefield at the Park Hunter Jumper Series offers a premier show experience at the Carolina Horse Park, featuring top-notch competition in a welcoming atmosphere. Sanctioned by the North Carolina Hunter Jumper Association (NCHJA) and the South Carolina Hunter Jumper Association, this series provides riders of all levels with the opportunity to compete in a professionally run, high-quality event.
          </p>
          <p className="mb-8" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, lineHeight: 1.85, maxWidth: "72ch" }}>
            For full details, prize lists, and schedules, visit the official Sedgefield at the Park website. Entries are processed via{" "}
            <a href="https://www.horseshowsonline.com/" target="_blank" rel="noopener noreferrer" style={{ color: ACCENT, textDecoration: "none", fontWeight: 600 }}>www.HorseShowsOnline.com</a>.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { label: "Put in your Entries",       href: "https://www.horseshowsonline.com/",                                   icon: <ExternalLink size={16} /> },
              { label: "RV & Camping Reservations", href: "https://sedgefieldatthepark.com/camping-application/",                icon: <MapPin size={16} /> },
              { label: "Reserve Your Stalls",       href: "https://sedgefieldatthepark.com/reserve-stalls/",                     icon: <ExternalLink size={16} /> },
              { label: "Prize Documents",            href: "https://sedgefieldatthepark.com/prize-lists-documents/",              icon: <Download size={16} /> },
            ].map((btn) => (
              <a
                key={btn.label}
                href={btn.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-4 px-5 transition-all duration-200"
                style={{ background: ACCENT, color: "#fff", fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, letterSpacing: "0.07em", textTransform: "uppercase", borderRadius: "8px", textDecoration: "none", textAlign: "center" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#3a6347")}
                onMouseLeave={(e) => (e.currentTarget.style.background = ACCENT)}
              >
                {btn.icon} {btn.label}
              </a>
            ))}
          </div>
        </div>

        {/* Logo + intro */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase" }}>
              Carolina Horse Park · Raeford, NC
            </span>
            <h2 className="mt-3 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700, color: HEADING, lineHeight: 1.15 }}>
              The Sandhills' Premier Hunter/Jumper Series
            </h2>
            <p className="mb-4" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, lineHeight: 1.8 }}>
              Sedgefield at the Park is a series of 10 NCHJA/SCHJA Hunter/Jumper "C" horse shows held at the Carolina Horse Park — a spacious equine competition venue in the heart of the North Carolina Sandhills. The series also produces a USEF-rated hunter/jumper shows throughout the season.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <a
                href="https://sedgefieldatthepark.com/events1/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 flex items-center gap-2 transition-all duration-200"
                style={{ background: ACCENT, color: "#fff", fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: "6px", textDecoration: "none" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#3a6347")}
                onMouseLeave={(e) => (e.currentTarget.style.background = ACCENT)}
              >
                2026 Schedule <ChevronRight size={14} />
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="overflow-hidden" style={{ borderRadius: "8px", border: `1px solid ${BORDER}` }}>
              <img src="https://cms.carolinahorsepark.com/wp-content/uploads/2026/08/Kayla-Victor.aLP6B6021.jpg" alt="Sedgefield at the Park competition" className="w-full h-64 object-cover" />
            </div>
            <div className="overflow-hidden" style={{ borderRadius: "8px", border: `1px solid ${BORDER}` }}>
              <img src="https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/CPB54859.jpg" alt="Sedgefield at the Park" className="w-full h-64 object-cover" />
            </div>
          </div>
        </div>

        {/* Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              viewport={{ once: true }}
              className="p-6"
              style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "8px", boxShadow: "0 2px 12px rgba(26,43,31,0.05)" }}
            >
              <div className="w-10 h-10 flex items-center justify-center mb-4" style={{ background: `${ACCENT}15`, borderRadius: "6px" }}>
                {h.icon}
              </div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", fontWeight: 600, color: HEADING, marginBottom: "6px" }}>{h.title}</div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, lineHeight: 1.6 }}>{h.desc}</div>
            </motion.div>
          ))}
        </div>


        {/* Classes + daily schedule */}
        <div className="grid md:grid-cols-2 gap-12 mb-20 items-start">
          <div>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase" }}>Divisions</span>
            <h2 className="mt-2 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.5rem, 2.5vw, 2rem)", fontWeight: 700, color: HEADING }}>Class Offerings</h2>
            <div className="flex flex-col gap-5">
              {classCategories.map((cat) => (
                <div key={cat.name} className="p-5" style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "8px" }}>
                  <div className="mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", fontWeight: 600, color: HEADING }}>{cat.name}</div>
                  <div className="flex flex-col gap-1.5">
                    {cat.classes.map((cls) => (
                      <div key={cls} className="flex items-center gap-2">
                        <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: ACCENT, flexShrink: 0 }} />
                        <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY }}>{cls}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            {/* Video testimonial */}
            <div className="mb-8">
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase" }}>Competitors</span>
              <h2 className="mt-2 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.5rem, 2.5vw, 2rem)", fontWeight: 700, color: HEADING }}>What Our Competitors Are Saying</h2>
              <div className="overflow-hidden" style={{ borderRadius: "8px", border: `1px solid ${BORDER}`, aspectRatio: "16/9", position: "relative" }}>
                <iframe
                  src="https://player.vimeo.com/video/1214026398?background=0&autoplay=0&loop=0&title=0&byline=0&portrait=0"
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: "none" }}
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  title="What our competitors are saying about Sedgefield at the Park"
                />
              </div>
            </div>

            {/* Hunt and Go callout */}
            <div className="mt-5 p-5" style={{ background: `${ACCENT}10`, border: `1px solid ${ACCENT}30`, borderLeft: `3px solid ${ACCENT}`, borderRadius: "0 8px 8px 0" }}>
              <div className="mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", fontWeight: 600, color: HEADING }}>The "Hunt and Go" Format</div>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, lineHeight: 1.7 }}>
                Sedgefield's signature Hunt and Go format shortens the traditional derby while preserving both the classic and handy rounds. The course is designed half classic, half handy — letting riders highlight their horse's strengths without sacrificing the full Hunter experience.
              </p>
            </div>
          </div>
        </div>

        {/* Photo gallery */}
        <div className="mb-20">
          <div className="flex items-end justify-between mb-6">
            <div>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase" }}>Gallery</span>
              <h2 className="mt-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.5rem, 2.5vw, 2rem)", fontWeight: 700, color: HEADING }}>At the Show</h2>
            </div>
            <a
              href="https://carmenjacobsonphotography.shootproof.com/gallery/latesummer2026/home"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-end gap-1 transition-opacity duration-200"
              style={{ textDecoration: "none" }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.75")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              <img
                src="https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/CJPLogoLong_transparent.webp"
                alt="Carmen Jacobsen Photography"
                style={{ height: "72px", width: "auto", objectFit: "contain", mixBlendMode: "multiply" }}
              />
              <div className="flex items-center gap-3">
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase" }}>Official Photography</span>
                <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "11px", color: ACCENT, letterSpacing: "0.04em" }}>View full gallery →</span>
              </div>
            </a>
          </div>
          {/* Top row: 3 images */}
          <div className="grid grid-cols-3 gap-3 mb-3">
            {photos.slice(0, 3).map((photo, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                viewport={{ once: true }}
                className="overflow-hidden"
                style={{ borderRadius: "8px", border: `1px solid ${BORDER}` }}
              >
                <img src={photo.src} alt={photo.alt} className="w-full object-cover hover:scale-105 transition-transform duration-500" style={{ height: "220px" }} />
              </motion.div>
            ))}
          </div>
          {/* Bottom row: 2 wider images */}
          <div className="grid grid-cols-2 gap-3">
            {photos.slice(3).map((photo, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.21 + i * 0.07 }}
                viewport={{ once: true }}
                className="overflow-hidden"
                style={{ borderRadius: "8px", border: `1px solid ${BORDER}` }}
              >
                <img src={photo.src} alt={photo.alt} className="w-full object-cover hover:scale-105 transition-transform duration-500" style={{ height: "270px" }} />
              </motion.div>
            ))}
          </div>
        </div>


        {/* Contact + CTA */}
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          <div className="p-8" style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "8px" }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase" }}>Get In Touch</span>
            <h3 className="mt-3 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 600, color: HEADING }}>Contact the Show Office</h3>
            <div className="flex flex-col gap-4">
              <a href="mailto:shows@sedgefieldatthepark.com" className="flex items-center gap-3" style={{ textDecoration: "none" }}>
                <div className="w-9 h-9 flex items-center justify-center flex-shrink-0" style={{ background: `${ACCENT}12`, borderRadius: "6px" }}>
                  <Mail size={16} color={ACCENT} />
                </div>
                <div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: BODY, textTransform: "uppercase", letterSpacing: "0.08em" }}>Email</div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: HEADING }}>shows@sedgefieldatthepark.com</div>
                </div>
              </a>
              <a href="tel:3367072056" className="flex items-center gap-3" style={{ textDecoration: "none" }}>
                <div className="w-9 h-9 flex items-center justify-center flex-shrink-0" style={{ background: `${ACCENT}12`, borderRadius: "6px" }}>
                  <Phone size={16} color={ACCENT} />
                </div>
                <div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: BODY, textTransform: "uppercase", letterSpacing: "0.08em" }}>Phone</div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: HEADING }}>336-707-2056</div>
                </div>
              </a>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 flex items-center justify-center flex-shrink-0" style={{ background: `${ACCENT}12`, borderRadius: "6px" }}>
                  <MapPin size={16} color={ACCENT} />
                </div>
                <div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: BODY, textTransform: "uppercase", letterSpacing: "0.08em" }}>Venue</div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: HEADING }}>Carolina Horse Park, 2814 Montrose Rd, Raeford, NC 28376</div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 flex flex-col justify-between" style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "8px" }}>
            <div>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase" }}>Documents</span>
              <h3 className="mt-3 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 600, color: HEADING }}>Helpful Resources</h3>
              <div className="flex flex-col gap-3">
                {[
                  { label: "Prize Lists & Documents", sub: "All seasons — forms, schedules & rules", href: "https://sedgefieldatthepark.com/prize-lists-documents/" },
                  { label: "Class Specifications", sub: "Format rules and Hunt and Go details", href: "https://sedgefieldatthepark.com/class-specs/" },
                  { label: "Reserve Stalls", sub: "On-site stabling for competitors", href: "https://sedgefieldatthepark.com/reserve-stalls/" },
                  { label: "Helpful Links & Forms", sub: "NCHJA, photography, and more", href: "https://sedgefieldatthepark.com/helpful-links/" },
                ].map((item) => (
                  <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 py-2.5 group" style={{ textDecoration: "none", borderBottom: `1px solid ${BORDER}` }}>
                    <ExternalLink size={13} color={ACCENT} className="flex-shrink-0" />
                    <div>
                      <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: HEADING, fontWeight: 500 }}>{item.label}</div>
                      <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: BODY }}>{item.sub}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="p-10 text-center" style={{ background: HEADING, borderRadius: "8px" }}>
          <img src={satpLogoWhite} alt="Sedgefield at the Park" style={{ width: "340px", margin: "0 auto 24px" }} />
          <h2 className="mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.2 }}>
            Ready to Compete in 2026?
          </h2>
          <p className="mb-8 max-w-xl mx-auto" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: "rgba(240,236,224,0.65)", lineHeight: 1.8 }}>
            Entries for the SATP Kickoff open soon. Visit the official Sedgefield at the Park website to enter, reserve stabling, and download the prize list.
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
