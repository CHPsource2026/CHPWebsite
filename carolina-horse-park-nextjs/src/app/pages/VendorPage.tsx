import { motion } from "motion/react";
import { MapPin, ArrowRight, ShoppingBag, Users, Calendar, Truck, Star, CheckCircle } from "lucide-react";
import { SubPageHero } from "../components/SubPageHero";
import { sponsorLogos } from "../data/sponsorLogos";
const imgCommunity = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-09-04-at-3.08.55-AM-scaled.webp";
const imgVendor    = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/imgi_80_2024-11-10CHP-WHESFullShoot-8372-1001x1024-1.webp";

// ── Design tokens ──────────────────────────────────────────────────────────────
const IVORY   = "#f0ece0";
const IVORY2  = "#e8e4d6";
const DARK    = "#1a0506";
const HEADING = "#2b1010";
const BODY    = "rgba(43,16,16,0.65)";
const MUTED   = "rgba(43,16,16,0.40)";
const GOLD    = "#c9a84c";
const ACCENT  = "#8b3a3a";

const parkSponsors = [
  "Foundation Equine Clinic", "Setters' Run Farm", "DMP Equine Insurance",
  "Visit Pinehurst, Southern Pines, Aberdeen", "Cabin Branch Tack Shop",
  "Southern Pawz Spa & Boutique", "Cargill", "Nutrena", "County Saddlery",
  "Thomas Tire | Commercial & Offroad", "Breezeway Sporthorse & Diagnostic Clinic",
  "Friendship Veterinary Imaging Center",
];

// ── Helpers ───────────────────────────────────────────────────────────────────
function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", letterSpacing: "0.26em", textTransform: "uppercase", color: light ? `${ACCENT}90` : MUTED }}>
      {children}
    </span>
  );
}

function SectionRule({ light = false }: { light?: boolean }) {
  return <div style={{ width: "48px", height: "2px", borderRadius: "2px", background: light ? `${ACCENT}60` : GOLD, marginTop: "16px", marginBottom: "28px" }} />;
}

function GoldButton({ href, children, onClick }: { href?: string; children: React.ReactNode; onClick?: () => void }) {
  const style = { display: "inline-flex", alignItems: "center", gap: "8px", background: GOLD, color: HEADING, fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, padding: "14px 32px", borderRadius: "6px", border: "none", cursor: "pointer", textDecoration: "none" };
  if (href) return (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" style={style}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#d4b567"; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = GOLD; }}>
      {children}
    </a>
  );
  return (
    <button onClick={onClick} style={style}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#d4b567"; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = GOLD; }}>
      {children}
    </button>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export function VendorPage() {
  return (
    <div style={{ background: IVORY }}>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <SubPageHero
        label="Vendor Information"
        title="Become a Part of the Carolina Horse Park Community"
        subtitle="Connect your business with passionate equestrian enthusiasts, families, and visitors throughout our year-round event calendar."
        accentColor={ACCENT}
        breadcrumb="Vendors"
        hideBreadcrumb
      />

      {/* ── 01 · Introduction ────────────────────────────────────────────── */}
      <section style={{ background: IVORY, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid md:grid-cols-12 gap-12 md:gap-20 items-center">

            <motion.div className="md:col-span-5"
              initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}>
              <Eyebrow>Become a Vendor</Eyebrow>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.9rem, 3.2vw, 2.8rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1, marginTop: "14px" }}>
                Engage With Our Vibrant Equestrian Audience
              </h2>
              <SectionRule />
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.9, marginBottom: "20px" }}>
                Carolina Horse Park values the vibrant community of vendors who enhance the experience of its events. We welcome local artisans, equestrian product retailers, and food vendors who share our passion for the sport and the community.
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.9, marginBottom: "32px" }}>
                Our year-round event calendar brings together riders, spectators, and families — creating meaningful opportunities for businesses to showcase their products and become part of the Park experience.
              </p>
              <GoldButton href="mailto:Cheryl@carolinahorsepark.com">
                Contact Cheryl Davis for Vendor Inquiries <ArrowRight size={14} />
              </GoldButton>
            </motion.div>

            <motion.div className="md:col-span-7 relative"
              initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}>
              <div className="overflow-hidden" style={{ borderRadius: "4px", aspectRatio: "16/10" }}>
                <img src={imgCommunity} alt="Community at Carolina Horse Park"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  style={{ objectPosition: "center 55%" }} />
              </div>
              <motion.div
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }} viewport={{ once: true }}
                className="absolute -bottom-8 -left-6 hidden md:block"
                style={{ background: DARK, borderRadius: "4px", padding: "24px 28px", maxWidth: "280px", boxShadow: "0 32px 64px rgba(26,4,5,0.35)" }}>
                <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", fontStyle: "italic", color: IVORY, lineHeight: 1.7, marginBottom: "10px" }}>
                  "Part of the Park experience."
                </p>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px", color: `${ACCENT}80`, letterSpacing: "0.16em", textTransform: "uppercase" }}>Vendor Opportunity</span>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── 02 · Why Choose CHP ──────────────────────────────────────────── */}
      <section style={{ background: DARK, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <motion.div className="mb-16 text-center"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }} viewport={{ once: true }}>
            <Eyebrow light>The Opportunity</Eyebrow>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.9rem, 3.2vw, 2.8rem)", fontWeight: 700, color: IVORY, lineHeight: 1.15, marginTop: "14px" }}>
              Why Choose Carolina Horse Park?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: <Users size={20} />, title: "Engaged Equestrian Audience", body: "Reach a passionate community of equestrian enthusiasts who actively seek quality products and services related to their sport." },
              { icon: <Calendar size={20} />, title: "Year-Round Event Calendar", body: "A diverse schedule of events runs throughout the year, giving vendors multiple opportunities to participate and grow their presence." },
              { icon: <ShoppingBag size={20} />, title: "Showcase Your Products", body: "Present your goods and services directly to riders, trainers, owners, and families who attend events across multiple disciplines." },
              { icon: <Star size={20} />, title: "Family & Visitor Traffic", body: "Events draw not only competitors but entire families and general visitors, broadening your potential customer base beyond equestrians." },
              { icon: <MapPin size={20} />, title: "Extensive Grounds", body: "With 317 protected acres, Carolina Horse Park offers ample space and a beautiful natural setting for vendors to display and operate." },
              { icon: <CheckCircle size={20} />, title: "Become Part of the Park", body: "Vendors aren't just participants — they're woven into the fabric of the Carolina Horse Park experience and community." },
            ].map((b, i) => (
              <motion.div key={b.title}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}
                className="p-7"
                style={{ background: "rgba(240,236,224,0.04)", border: `1px solid ${ACCENT}18`, borderRadius: "8px", transition: "border-color 0.25s, background 0.25s" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = `${ACCENT}40`; (e.currentTarget as HTMLElement).style.background = "rgba(139,58,58,0.07)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = `${ACCENT}18`; (e.currentTarget as HTMLElement).style.background = "rgba(240,236,224,0.04)"; }}>
                <div className="mb-4 w-11 h-11 flex items-center justify-center" style={{ background: `${ACCENT}15`, border: `1px solid ${ACCENT}30`, borderRadius: "8px", color: ACCENT }}>
                  {b.icon}
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", fontWeight: 600, color: IVORY, lineHeight: 1.3, marginBottom: "10px" }}>{b.title}</h3>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "rgba(240,236,224,0.6)", lineHeight: 1.75 }}>{b.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 03 · Become a Vendor (Application) ──────────────────────────── */}
      <section style={{ background: IVORY2, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid md:grid-cols-12 gap-12 items-center">

            <motion.div className="md:col-span-6"
              initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}>
              <div className="overflow-hidden" style={{ borderRadius: "4px", aspectRatio: "4/3" }}>
                <img src={imgVendor} alt="Vendors at Carolina Horse Park"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: "center 30%" }} />
              </div>
            </motion.div>

            <motion.div className="md:col-span-6"
              initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}>
              <Eyebrow>Applications</Eyebrow>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.9rem, 3.2vw, 2.8rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1, marginTop: "14px" }}>
                Become a Vendor
              </h2>
              <SectionRule />
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, lineHeight: 1.85, marginBottom: "32px" }}>
                Vendors at the Carolina Horse Park help make our grounds unique, with patrons coming back to buy your products and eat your food, year after year! We offer opportunities for general vendors as well as a dedicated application for our flagship Carolina International event.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 04 · Food Vendor Guidelines ──────────────────────────────────── */}
      <section style={{ background: DARK, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid md:grid-cols-12 gap-12 items-start">

            <motion.div className="md:col-span-5"
              initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}>
              <Eyebrow light>Food Vendors</Eyebrow>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.9rem, 3.2vw, 2.8rem)", fontWeight: 700, color: IVORY, lineHeight: 1.1, marginTop: "14px" }}>
                Food Vendor Guidelines
              </h2>
              <div style={{ width: "48px", height: "2px", background: `${ACCENT}60`, borderRadius: "2px", marginTop: "16px", marginBottom: "28px" }} />
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: "rgba(240,236,224,0.72)", lineHeight: 1.9, marginBottom: "20px" }}>
                Bring your delicious creations to the Park. Carolina Horse Park welcomes food vendors and food trucks to participate in our events and serve the equestrian community.
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: "rgba(240,236,224,0.72)", lineHeight: 1.9, marginBottom: "32px" }}>
                For questions about food vendor opportunities, please contact <strong style={{ color: IVORY }}>Cheryl Davis</strong> directly.
              </p>
              <a href="mailto:Cheryl@carolinahorsepark.com"
                style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: GOLD, color: HEADING, fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "14px 28px", borderRadius: "6px", textDecoration: "none" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#d4b567"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = GOLD; }}>
                Contact Cheryl Davis for Vendor Inquiries <ArrowRight size={14} />
              </a>
            </motion.div>

            <motion.div className="md:col-span-7"
              initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}>
              <div style={{ background: "rgba(240,236,224,0.04)", border: `1px solid ${ACCENT}20`, borderRadius: "12px", overflow: "hidden" }}>
                <div style={{ padding: "28px 32px", borderBottom: `1px solid ${ACCENT}15` }}>
                  <div className="flex items-center gap-3 mb-2">
                    <Truck size={18} color={ACCENT} />
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: ACCENT, letterSpacing: "0.22em", textTransform: "uppercase" }}>Food Trucks & Mobile Units</span>
                  </div>
                  <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "rgba(240,236,224,0.65)", lineHeight: 1.75 }}>
                    Food trucks and Mobile Food Units (MFU) are welcome at Carolina Horse Park events. All mobile food units must comply with applicable health and safety standards.
                  </p>
                </div>

                <div style={{ padding: "28px 32px", borderBottom: `1px solid ${ACCENT}15` }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: `${ACCENT}80`, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "12px" }}>Permit Requirement</div>
                  <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "rgba(240,236,224,0.65)", lineHeight: 1.75 }}>
                    Food vendors operating from outside Hoke County are required to notify the <strong style={{ color: IVORY }}>Hoke County Environmental Health Specialist</strong> and obtain any required out-of-county permits prior to operating at the Park.
                  </p>
                </div>

                <div style={{ padding: "28px 32px" }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: `${ACCENT}80`, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "12px" }}>Vendor Types Welcome</div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {["Local Artisans", "Equestrian Retailers", "Food Vendors"].map((t) => (
                      <div key={t} className="flex items-center gap-2 px-3 py-2" style={{ background: `${ACCENT}10`, border: `1px solid ${ACCENT}25`, borderRadius: "6px" }}>
                        <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: ACCENT, flexShrink: 0 }} />
                        <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "rgba(240,236,224,0.75)" }}>{t}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </motion.div>

          </div>
        </div>
      </section>

      {/* ── 08 · Sponsors ────────────────────────────────────────────────── */}
      <section style={{ background: IVORY, borderTop: "1px solid rgba(26,43,31,0.08)", overflow: "hidden" }}>
        <style>{`
          @keyframes vendor-marquee {
            0%   { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .vendor-sponsors-track {
            display: flex;
            width: max-content;
            animation: vendor-marquee 55s linear infinite;
          }
          .vendor-sponsors-track:hover { animation-play-state: paused; }
        `}</style>

        <div className="max-w-7xl mx-auto px-6 md:px-16 pt-(--section-space) pb-10 text-center">
          <Eyebrow>Proud Partners</Eyebrow>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.4rem, 2.5vw, 1.9rem)", fontWeight: 700, color: HEADING, lineHeight: 1.15, marginTop: "10px" }}>
            Thank You To Our Park Sponsors
          </h2>
          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: BODY, maxWidth: "460px", margin: "10px auto 0", lineHeight: 1.75 }}>
            We are grateful for the continued support of our generous partners who make world-class competition possible.
          </p>
        </div>

        <div style={{ position: "relative", paddingBottom: "var(--section-space)" }}>
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "120px", background: `linear-gradient(to right, ${IVORY}, transparent)`, zIndex: 2, pointerEvents: "none" }} />
          <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "120px", background: `linear-gradient(to left, ${IVORY}, transparent)`, zIndex: 2, pointerEvents: "none" }} />
          <div className="vendor-sponsors-track">
            {[...parkSponsors, ...parkSponsors].map((name, i) => {
              const logo = sponsorLogos[name];
              return (
                <div key={i} className="flex-shrink-0 mx-5 flex items-center justify-center"
                  style={{ width: "280px", height: "160px", background: "#fff", border: "1px solid rgba(26,43,31,0.08)", borderRadius: "10px", overflow: "hidden", boxShadow: "0 1px 8px rgba(26,43,31,0.06)", transition: "border-color 0.2s, box-shadow 0.2s", cursor: "default" }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = `${GOLD}70`; e.currentTarget.style.boxShadow = `0 6px 20px ${GOLD}20`; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(26,43,31,0.08)"; e.currentTarget.style.boxShadow = "0 1px 8px rgba(26,43,31,0.06)"; }}>
                  {logo ? (
                    <img src={logo} alt={name} style={{ width: "100%", height: "100%", objectFit: "contain", padding: "20px", userSelect: "none", pointerEvents: "none" }} />
                  ) : (
                    <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 600, color: HEADING, textAlign: "center", lineHeight: 1.4, padding: "16px" }}>{name}</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
}
