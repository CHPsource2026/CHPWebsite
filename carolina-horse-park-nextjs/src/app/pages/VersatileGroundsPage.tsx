"use client";

import { motion } from "motion/react";
import { Heart, Users, Music, Trophy, Phone, Mail, Check } from "lucide-react";
import { Link } from "../compat/navigation";
import { SubPageHero } from "../components/SubPageHero";
const imgAerial = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-06-04-at-4.50.10-PM.webp";
const imgWeddingLeap = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Gemini_Generated_Image_t4mhw9t4mhw9t4mh.webp";
const imgWeddingFeature = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/10/CHP_Weddings5.webp";
const imgWeddingBarn = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/10/CHP_Weddings2.webp";
const imgLizziesLeap = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/10/CHP_Weddings3.webp";
const imgTobaccoBarn = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/1000008296.webp";
const imgSunset = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-09-08-at-8.03.15-AM-scaled.webp";
const imgSports = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-06-04-at-3.40.01-PM.webp";
const imgCarriage = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/untitled-3249_Topaz_Gigapixel_2x_scale.webp";

// ── Design tokens (matching VisitPage) ────────────────────────────────────────
const IVORY   = "#f0ece0";
const FOREST  = "#1E0404";   // deep maroon — Visit page dark sections
const HEADING = "#1a2b1f";   // heading text on light backgrounds
const ACCENT  = "#8b3a3a";
const GOLD    = "#c9a84c";
const BODY    = "rgba(26,43,31,0.78)";
const CARD    = "#ffffff";
const BORDER  = "rgba(26,43,31,0.10)";
const CREAM   = "#faf8f3";

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span style={{
      fontFamily: "'Space Mono', monospace",
      fontSize: "12px",
      letterSpacing: "0.22em",
      textTransform: "uppercase" as const,
      color: light ? "rgba(240,236,224,0.82)" : GOLD,
      display: "block",
      marginBottom: "10px",
    }}>{children}</span>
  );
}

const weddingHighlights = [
  "317 breathtaking acres of open fields and pine forest",
  "Lizzie's Leap waterside ceremony pavilion",
  "The Christy Gavin Tobacco Barn — rustic elegance",
  "Ample parking for 500+ guests",
  "On-site coordination support available",
  "Exclusive use of grounds available",
  "Flexible catering & vendor access",
  "Golden-hour views across the cross-country course",
];

const eventTypes = [
  {
    icon: <Heart size={22} color={ACCENT} />,
    title: "Weddings & Celebrations",
    desc: "Say \"I do\" beneath the longleaf pines at Lizzie's Leap or inside the weathered charm of the Christy Gavin Tobacco Barn. Our grounds offer ceremony and reception spaces that feel like they were made for love stories.",
  },
  {
    icon: <Trophy size={22} color={ACCENT} />,
    title: "Outdoor Sports & Competitions",
    desc: "From dog agility trials and 5K runs to youth soccer and equestrian clinics, our level fields and world-class footing make Carolina Horse Park an ideal host for any outdoor sporting event.",
  },
  {
    icon: <Music size={22} color={ACCENT} />,
    title: "Concerts & Festivals",
    desc: "With open-air amphitheater potential and sprawling lawns, the Park is a natural stage for outdoor concerts, cultural festivals, community fairs, and seasonal celebrations.",
  },
  {
    icon: <Users size={22} color={ACCENT} />,
    title: "Community Gatherings",
    desc: "Corporate retreats, school field days, nonprofit fundraisers, and neighborhood events — our grounds adapt to meet your vision, from intimate gatherings to large-scale productions.",
  },
];


export function VersatileGroundsPage() {
  return (
    <div style={{ background: CREAM, minHeight: "100vh" }}>
      <SubPageHero
        label="Our Versatile Grounds"
        title="317 Acres of Endless Possibility"
        subtitle="From intimate wedding ceremonies to large-scale sporting events — Carolina Horse Park's breathtaking grounds are open to the community."
        accentColor={ACCENT}
        bgImage={imgAerial}
        bgImagePosition="center 40%"
        breadcrumb="Visit"
        minHeight="380px"
      />

      {/* ── Intro stat strip ─────────────────────────────────────────────── */}
      <div style={{ background: FOREST }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "317", label: "Acres" },
              { value: "500+", label: "Guest Capacity" },
              { value: "4", label: "Distinct Venues" },
              { value: "25+", label: "Years of Events" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem,3vw,2.6rem)", fontWeight: 700, color: GOLD, lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: "rgba(240,236,224,0.82)", letterSpacing: "0.12em", textTransform: "uppercase", marginTop: "6px" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── What we offer ────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-(--section-space)">
        <div className="text-center mb-12">
          <Eyebrow>The Grounds</Eyebrow>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem,3vw,2.4rem)", fontWeight: 700, color: HEADING }}>
            A Setting Unlike Any Other
          </h2>
          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, maxWidth: "620px", margin: "14px auto 0", lineHeight: 1.7 }}>
            Nestled in the Sandhills of North Carolina, Carolina Horse Park's 317 acres of rolling fields,
            ancient pines, and pond-side landscapes create an irreplaceable backdrop for life's most meaningful moments.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {eventTypes.map((et, i) => (
            <motion.div key={et.title}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }} viewport={{ once: true }}
              style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "10px", padding: "28px 22px", boxShadow: "0 2px 12px rgba(26,43,31,0.05)" }}>
              <div style={{ width: "44px", height: "44px", background: `${ACCENT}12`, borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px" }}>
                {et.icon}
              </div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 700, color: HEADING, marginBottom: "8px" }}>{et.title}</div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, lineHeight: 1.65 }}>{et.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Aerial grounds showcase ───────────────────────────────────────── */}
      <div style={{ background: CREAM, paddingBottom: "var(--section-space)" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div style={{ borderRadius: "14px", overflow: "hidden", position: "relative" }}>
            <img src={imgAerial} alt="Aerial view of Carolina Horse Park"
              style={{ width: "100%", height: "440px", objectFit: "cover", objectPosition: "center 30%", display: "block" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(26,43,31,0.7) 0%, rgba(26,43,31,0.1) 60%, transparent 100%)" }} />
            <div style={{ position: "absolute", bottom: "40px", left: "0", right: "0", textAlign: "center" }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: GOLD, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "10px" }}>317 Acres</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem,3vw,2.4rem)", fontWeight: 700, color: "#fff" }}>
                The Sandhills' Most Beautiful Grounds
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Outdoor sports ────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-(--section-space)">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}
            style={{ borderRadius: "12px", overflow: "hidden" }}>
            <img src={imgSports} alt="Outdoor sports at Carolina Horse Park"
              style={{ width: "100%", height: "400px", objectFit: "cover", objectPosition: "center", display: "block" }} />
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }} viewport={{ once: true }}>
            <Eyebrow>Outdoor Sports & Community</Eyebrow>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem,3vw,2.4rem)", fontWeight: 700, color: HEADING, marginBottom: "16px" }}>
              More Than a Horse Park
            </h2>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, lineHeight: 1.75, marginBottom: "20px" }}>
              Carolina Horse Park's level, manicured fields and world-class footing make it an exceptional host for a wide variety of outdoor sporting events and community gatherings beyond equestrian sport.
            </p>
            <div className="flex flex-col gap-3 mb-8">
              {[
                { title: "Dog Agility Trials", desc: "Spacious arenas with excellent footing for canine competitions of all sizes." },
                { title: "5K Runs & Fun Runs", desc: "Scenic cross-country course routes and open fields for road and trail run events." },
                { title: "Youth Sports", desc: "Open field space for soccer, flag football, and youth athletic programming." },
                { title: "Concerts & Outdoor Festivals", desc: "Natural amphitheater settings with lawn space for thousands of attendees." },
                { title: "Corporate Retreats", desc: "Team-building events, outdoor meetings, and company picnics in a unique setting." },
              ].map(item => (
                <div key={item.title} className="flex items-start gap-3" style={{ borderLeft: `2px solid ${GOLD}`, paddingLeft: "14px" }}>
                  <div>
                    <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", fontWeight: 700, color: HEADING }}>{item.title}</div>
                    <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: BODY, marginTop: "2px" }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Weddings — hero photo ─────────────────────────────────────────── */}
      <div style={{ background: HEADING, overflow: "hidden" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-(--section-space)">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
              <Eyebrow light>Weddings at Carolina Horse Park</Eyebrow>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem,3.5vw,2.8rem)", fontWeight: 700, color: IVORY, lineHeight: 1.15, marginBottom: "18px" }}>
                Your Perfect<br />Outdoor Wedding
              </h2>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: "rgba(240,236,224,0.75)", lineHeight: 1.75, marginBottom: "24px" }}>
                There is something truly magical about exchanging vows beneath the open sky of Carolina Horse Park.
                Whether you envision a garden ceremony beside a reflective pond or a rustic-chic reception inside
                a historic tobacco barn adorned with string lights, our grounds offer a canvas for the wedding of your dreams.
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: "rgba(240,236,224,0.75)", lineHeight: 1.75, marginBottom: "28px" }}>
                Our natural settings eliminate the need for elaborate décor — the longleaf pines, open meadows,
                and golden Sandhills light do the heavy lifting. You bring the love. We provide the backdrop.
              </p>
              <ul className="flex flex-col gap-2">
                {weddingHighlights.slice(0, 4).map((h) => (
                  <li key={h} className="flex items-start gap-2" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "rgba(240,236,224,0.82)" }}>
                    <Check size={14} color={GOLD} style={{ marginTop: "3px", flexShrink: 0 }} /> {h}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }} viewport={{ once: true }}
              style={{ borderRadius: "14px", overflow: "hidden", boxShadow: "0 24px 60px rgba(0,0,0,0.35)" }}>
              <img src={imgWeddingFeature} alt="Wedding ceremony at Lizzie's Leap, Carolina Horse Park"
                style={{ width: "100%", height: "480px", objectFit: "cover", objectPosition: "center 30%", display: "block" }} />
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Ceremony venues ──────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-(--section-space)">
        <div className="text-center mb-12">
          <Eyebrow>Ceremony & Reception Venues</Eyebrow>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem,3vw,2.4rem)", fontWeight: 700, color: HEADING }}>
            Two Iconic Settings
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Lizzie's Leap */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}
            style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "12px", overflow: "hidden", boxShadow: "0 4px 20px rgba(26,43,31,0.07)" }}>
            <div style={{ position: "relative", height: "280px", overflow: "hidden" }}>
              <img src={imgLizziesLeap} alt="Lizzie's Leap ceremony pavilion"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%", display: "block" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(26,43,31,0.6) 0%, transparent 60%)" }} />
              <div style={{ position: "absolute", bottom: "16px", left: "20px" }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: GOLD, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "4px" }}>Ceremony Pavilion</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700, color: "#fff" }}>Lizzie's Leap</div>
              </div>
            </div>
            <div style={{ padding: "24px" }}>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, lineHeight: 1.7, marginBottom: "16px" }}>
                A handcrafted timber pavilion perched beside a serene pond, Lizzie's Leap is our most beloved ceremony setting.
                Surrounded by mature pines and lush greenery, it frames the natural beauty of the Sandhills in every photograph.
                Ideal for ceremonies of up to 250 guests, it creates that outdoor-chapel feeling that couples dream of.
              </p>
              <div className="flex flex-wrap gap-2">
                {["Waterside setting", "Up to 250 guests", "Natural shade", "All-season"].map(tag => (
                  <span key={tag} style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, background: `${ACCENT}10`, border: `1px solid ${ACCENT}25`, borderRadius: "4px", padding: "3px 9px", letterSpacing: "0.08em" }}>{tag}</span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Tobacco Barn */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} viewport={{ once: true }}
            style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "12px", overflow: "hidden", boxShadow: "0 4px 20px rgba(26,43,31,0.07)" }}>
            <div style={{ position: "relative", height: "280px", overflow: "hidden" }}>
              <img src={imgTobaccoBarn} alt="The Christy Gavin Tobacco Barn"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 35%", display: "block" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(26,43,31,0.6) 0%, transparent 60%)" }} />
              <div style={{ position: "absolute", bottom: "16px", left: "20px" }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: GOLD, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "4px" }}>Rustic Reception Venue</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700, color: "#fff" }}>The Christy Gavin Tobacco Barn</div>
              </div>
            </div>
            <div style={{ padding: "24px" }}>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, lineHeight: 1.7, marginBottom: "16px" }}>
                Weathered wood, open skies, and horseshoe charm — the Christy Gavin Tobacco Barn is rustic elegance at its finest.
                Set on an open field with 360° pastoral views, this venue is a blank canvas for string lights, florals, and dancing.
                Perfect for receptions, rehearsal dinners, or ceremony-and-reception combos.
              </p>
              <div className="flex flex-wrap gap-2">
                {["Open-air barn", "Up to 300 guests", "Pastoral views", "String light ready"].map(tag => (
                  <span key={tag} style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, background: `${ACCENT}10`, border: `1px solid ${ACCENT}25`, borderRadius: "4px", padding: "3px 9px", letterSpacing: "0.08em" }}>{tag}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Wedding ceremony — two vertical images */}
        <div className="grid grid-cols-2 gap-4 mt-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}
            style={{ borderRadius: "12px", overflow: "hidden", position: "relative" }}>
            <img src={imgWeddingLeap} alt="Wedding ceremony at Lizzie's Leap"
              style={{ width: "100%", height: "600px", objectFit: "cover", objectPosition: "center 20%", display: "block" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(26,43,31,0.55) 0%, transparent 50%)" }} />
            <div style={{ position: "absolute", bottom: "24px", left: "24px" }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: GOLD, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "6px" }}>Real Weddings</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.2rem,2vw,1.7rem)", fontWeight: 700, color: "#fff", lineHeight: 1.2 }}>
                Where Every Detail<br />Becomes a Memory
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} viewport={{ once: true }}
            style={{ borderRadius: "12px", overflow: "hidden" }}>
            <img src={imgWeddingBarn} alt="Wedding celebration at Carolina Horse Park"
              style={{ width: "100%", height: "600px", objectFit: "cover", objectPosition: "center 15%", display: "block" }} />
          </motion.div>
        </div>
      </div>

      {/* ── Wedding details table ─────────────────────────────────────────── */}
      <div style={{ background: FOREST }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-(--section-space)">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}
              style={{ borderRadius: "12px", overflow: "hidden", boxShadow: "0 20px 50px rgba(0,0,0,0.35)" }}>
              <img src={imgCarriage} alt="Carriage driving through the longleaf pines at Carolina Horse Park"
                style={{ width: "100%", height: "520px", objectFit: "cover", objectPosition: "center 20%", display: "block" }} />
            </motion.div>

            <div>
              <div className="mb-6" style={{ borderRadius: "10px", overflow: "hidden" }}>
                <img src={imgSunset} alt="Sunset at Carolina Horse Park"
                  style={{ width: "100%", height: "300px", objectFit: "cover", objectPosition: "center 60%", display: "block" }} />
              </div>
              <div style={{ background: "rgba(240,236,224,0.06)", border: "1px solid rgba(240,236,224,0.12)", borderRadius: "10px", padding: "20px 22px" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 600, color: IVORY, marginBottom: "8px" }}>Ready to Start Planning?</div>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "rgba(240,236,224,0.82)", lineHeight: 1.65, marginBottom: "16px" }}>
                  Contact our events team to check availability, discuss your vision, and receive a custom quote for your event.
                </p>
                <div className="flex flex-col gap-2">
                  <a href="mailto:info@carolinahorsepark.com" className="flex items-center gap-2" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: GOLD, textDecoration: "none" }}>
                    <Mail size={13} /> info@carolinahorsepark.com
                  </a>
                  <a href="tel:+19108752074" className="flex items-center gap-2" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: GOLD, textDecoration: "none" }}>
                    <Phone size={13} /> (910) 875-2074
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <div style={{ background: FOREST, paddingTop: "var(--section-space)", paddingBottom: "var(--section-space)" }}>
        <div className="max-w-3xl mx-auto px-6 text-center">
          <Eyebrow light>Inquire Today</Eyebrow>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem,3vw,2.6rem)", fontWeight: 700, color: IVORY, marginBottom: "16px" }}>
            Start Planning Your Event
          </h2>
          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: "rgba(240,236,224,0.82)", lineHeight: 1.75, marginBottom: "36px" }}>
            Whether you're planning an intimate wedding ceremony, a large-scale sporting event, or a community festival, our team is ready to help you bring your vision to life at Carolina Horse Park.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact" style={{ textDecoration: "none" }}>
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}
                style={{ background: GOLD, color: "#1a2b1f", fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "16px 40px", borderRadius: "6px", border: "none", cursor: "pointer" }}>
                Contact Our Events Team
              </motion.button>
            </Link>
            <a href="tel:+19108752074" style={{ textDecoration: "none" }}>
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}
                style={{ background: "transparent", color: IVORY, fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", padding: "16px 40px", borderRadius: "6px", border: `1px solid rgba(240,236,224,0.3)`, cursor: "pointer" }}>
                Call (910) 875-2074
              </motion.button>
            </a>
          </div>
        </div>
      </div>

    </div>
  );
}
