"use client";

import { motion } from "motion/react";
import { ArrowRight, Calendar, MapPin, ExternalLink, Heart, Users, Palette, Star } from "lucide-react";
import { toast, Toaster } from "sonner";
import { SubPageHero } from "../components/SubPageHero";
import { SponsorsSection } from "../components/SponsorsAndFooter";
const imgHero = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Leah-Thiel-Painted-Pony-scaled-1.webp";
const imgPoniesDisplay = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Leah-Thiel-Painted-Pony-scaled-1.webp";

// ── Tokens ─────────────────────────────────────────────────────────────────────
const IVORY   = "#f0ece0";
const DARK    = "#130818";
const DARK2   = "#0e0514";
const HEADING = "#1a2b1f";
const BODY    = "rgba(26,43,31,0.78)";
const MUTED   = "rgba(26,43,31,0.78)";
const ACCENT  = "#7C3D72";
const GOLD    = "#c9a84c";
const BORDER  = "rgba(26,43,31,0.09)";



function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", letterSpacing: "0.26em", textTransform: "uppercase", color: light ? "rgba(220,180,255,0.6)" : MUTED }}>
      {children}
    </span>
  );
}

function SectionRule({ light = false }: { light?: boolean }) {
  return <div style={{ width: "48px", height: "2px", borderRadius: "2px", background: light ? "rgba(201,168,76,0.6)" : ACCENT, marginTop: "14px", marginBottom: "28px" }} />;
}

export function PaintedPoniesPage() {
  return (
    <div style={{ background: IVORY }}>
      <Toaster position="bottom-center" richColors />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <SubPageHero
        label="Signature Fundraiser"
        title="Painted Ponies Art Walk & Auction"
        subtitle="Where local artistry meets community impact — 16 hand-painted life-size pony sculptures displayed along Broad Street in Downtown Southern Pines."
        accentColor={ACCENT}
        bgImage={imgHero}
        bgImagePosition="center 40%"
        breadcrumb="Painted Ponies"
      />

      {/* ── Mission + Stats ───────────────────────────────────────────────── */}
      <section style={{ background: IVORY, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid md:grid-cols-2 gap-16 items-center mb-16">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
              <Eyebrow>About the Event</Eyebrow>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1, marginTop: "12px" }}>
                Art, Community & Equestrian Heritage
              </h2>
              <SectionRule />
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85, marginBottom: "16px" }}>
                The Painted Ponies Art Walk & Auction is Carolina Horse Park's signature fundraising event — a free, family-friendly celebration of local artistry set against the backdrop of Downtown Southern Pines.
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85 }}>
                Sixteen local artists each spend over two months transforming life-size pony sculptures into unique works of art. The ponies are displayed along Broad Street before being auctioned live to raise critical funds for the Park's mission: preserving open space, supporting equestrian sport, and serving the broader community — all free to the public.
              </p>
            </motion.div>

            <motion.div className="grid grid-cols-2 gap-4" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }} viewport={{ once: true }}>
              {[
                { value: "$100k+", label: "Raised at 2024 Auction",       icon: <Heart size={18} color={ACCENT} /> },
                { value: "$3k–$10k", label: "Per Pony (2024)",             icon: <Star size={18} color={GOLD} /> },
                { value: "16",       label: "Ponies Auctioned",            icon: <Palette size={18} color={ACCENT} /> },
                { value: "2+ mo.",   label: "Each Artist Spends Creating", icon: <Users size={18} color={GOLD} /> },
              ].map((s, i) => (
                <div key={i} className="p-6 text-center" style={{ background: "#fff", border: `1px solid ${BORDER}`, borderRadius: "10px", boxShadow: "0 2px 12px rgba(26,43,31,0.05)" }}>
                  <div className="flex justify-center mb-3">{s.icon}</div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "26px", fontWeight: 700, color: HEADING, lineHeight: 1 }}>{s.value}</div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: MUTED, marginTop: "7px", lineHeight: 1.4 }}>{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

        </div>
      </section>

      {/* ── 2027 Event Details (dark) ─────────────────────────────────────── */}
      <section style={{ background: DARK, padding: "var(--section-space) 0", position: "relative", overflow: "hidden" }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse at 60% 40%, ${ACCENT}22 0%, transparent 65%)` }} />
        <div className="max-w-7xl mx-auto px-6 md:px-16 relative">
          <motion.div className="text-center mb-14" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
            <Eyebrow light>2027 Event</Eyebrow>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.1, marginTop: "12px" }}>
              Mark Your Calendar
            </h2>
            <div style={{ width: "48px", height: "2px", background: GOLD, borderRadius: "2px", margin: "16px auto 0" }} />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {[
              {
                icon: <Palette size={22} color={ACCENT} />,
                label: "Art Walk Display",
                title: "February – April 2027",
                detail: "Stroll Broad Street in Downtown Southern Pines to view all 16 pony sculptures on display. Pick up a walking map at the Southern Pines Welcome Center (Train Station).",
                tag: "Free & Family-Friendly",
              },
              {
                icon: <Calendar size={22} color={GOLD} />,
                label: "Online Bidding",
                title: "Opens March 15, 2027",
                detail: "Pre-bid on your favorite pony via the BiddingForGood platform. Registration required in advance. Bidding continues through the live auction.",
                tag: "BiddingForGood",
                cta: { label: "Register to Bid", href: "https://auction.biddingforgood.com/auction/341828675" },
              },
              {
                icon: <Star size={22} color={GOLD} />,
                label: "Live Auction",
                title: "Sunday, April 19 · 4–6 PM",
                detail: "Doors open at 3:00 PM. The live simulcast auction takes place at BHAWK American Whiskey Co. in Southern Pines — bid in person or online simultaneously.",
                tag: "Simulcast · In-Person & Online",
              },
            ].map((ev, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: i * 0.1 }} viewport={{ once: true }}
                className="p-7 flex flex-col" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "10px" }}>
                <div className="w-10 h-10 flex items-center justify-center mb-5" style={{ background: "rgba(255,255,255,0.06)", borderRadius: "8px" }}>
                  {ev.icon}
                </div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "rgba(240,235,224,0.78)", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "6px" }}>{ev.label}</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "19px", fontWeight: 700, color: "#f0ece0", marginBottom: "10px", lineHeight: 1.25 }}>{ev.title}</h3>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "rgba(240,235,224,0.82)", lineHeight: 1.78, flexGrow: 1, marginBottom: "14px" }}>{ev.detail}</p>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: GOLD, letterSpacing: "0.15em", textTransform: "uppercase", background: `${GOLD}14`, border: `1px solid ${GOLD}30`, padding: "4px 9px", borderRadius: "4px", alignSelf: "flex-start", marginBottom: ev.cta ? "14px" : "0" }}>{ev.tag}</span>
                {ev.cta && (
                  <a href={ev.cta.href} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-2"
                    style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: GOLD, textDecoration: "none" }}>
                    {ev.cta.label} <ExternalLink size={11} />
                  </a>
                )}
              </motion.div>
            ))}
          </div>

          {/* Location strip */}
          <motion.div className="flex flex-col md:flex-row items-start md:items-center gap-6 p-6"
            initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "10px" }}>
            <div className="flex items-start gap-3 flex-1">
              <MapPin size={16} color={GOLD} style={{ flexShrink: 0, marginTop: "2px" }} />
              <div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "#f0ece0", fontWeight: 600 }}>Art Walk: Broad Street, Downtown Southern Pines</div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "rgba(240,235,224,0.78)", marginTop: "2px" }}>Maps available at the Southern Pines Welcome Center (Train Station)</div>
              </div>
            </div>
            <div className="flex items-start gap-3 flex-1">
              <MapPin size={16} color={GOLD} style={{ flexShrink: 0, marginTop: "2px" }} />
              <div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "#f0ece0", fontWeight: 600 }}>Live Auction: BHAWK American Whiskey Co., Southern Pines</div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "rgba(240,235,224,0.78)", marginTop: "2px" }}>Doors open 3:00 PM · Auction 4:00–6:00 PM ET</div>
              </div>
            </div>
            <div className="flex gap-3 flex-shrink-0">
              <a href="https://www.google.com/maps/d/u/3/edit?mid=1KsikLAcz12kGW074RbXzAu9dPOiqXio" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1"
                style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700, letterSpacing: "0.09em", textTransform: "uppercase", color: GOLD, textDecoration: "none", border: `1px solid ${GOLD}35`, padding: "8px 14px", borderRadius: "5px", whiteSpace: "nowrap" }}>
                View Map <ExternalLink size={10} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Ponies Display Image ──────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }} viewport={{ once: true }}
        style={{ width: "100%", height: "100vh", position: "relative", overflow: "hidden" }}
      >
        <img
          src={imgPoniesDisplay}
          alt="Painted Ponies on display along Broad Street in Downtown Southern Pines"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center center", display: "block" }}
        />
      </motion.div>

      {/* ── How to Participate ────────────────────────────────────────────── */}
      <section style={{ background: DARK2, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <motion.div className="text-center mb-14" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
            <Eyebrow light>Get Involved</Eyebrow>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.1, marginTop: "12px" }}>
              How to Participate
            </h2>
            <div style={{ width: "48px", height: "2px", background: GOLD, borderRadius: "2px", margin: "16px auto 0" }} />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5 mb-12">
            {[
              {
                icon: <MapPin size={22} color={`${ACCENT}cc`} />,
                title: "View the Art Walk",
                body: "Stroll Broad Street in Downtown Southern Pines from February through April to see all 16 ponies on display. Free and open to all.",
                cta: { label: "Get the Map", msg: "The art walk map will be available closer to the 2027 event." },
              },
              {
                icon: <Users size={22} color={`${ACCENT}cc`} />,
                title: "Share",
                body: "Snap a photo with your favorite pony and share it with the community. Tag your photos with #CHPPaintedPonies on social media.",
                cta: null,
              },
              {
                icon: <Star size={22} color={GOLD} />,
                title: "Bid",
                body: "Register on BiddingForGood to place online pre-bids from March 15, or attend the live simulcast auction on April 19 at BHAWK American Whiskey Co.",
                cta: { label: "Register to Bid", msg: "Online bidding registration will open closer to the 2027 event." },
              },
              {
                icon: <Heart size={22} color={GOLD} />,
                title: "Sponsor or Donate",
                body: "Interested in sponsoring a pony, becoming an event sponsor, or making a donation to support the auction? Get in touch with our team.",
                cta: { label: "Contact Us", msg: "Sponsorship and donation details for 2027 will be available soon." },
              },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.09 }} viewport={{ once: true }}
                className={`p-6 flex flex-col ${item.title === "Sponsor or Donate" ? "md:col-span-3" : ""}`} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "10px" }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 flex items-center justify-center flex-shrink-0" style={{ background: "rgba(255,255,255,0.05)", borderRadius: "8px" }}>
                    {item.icon}
                  </div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 700, color: "#f0ece0" }}>{item.title}</h3>
                </div>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "rgba(240,235,224,0.82)", lineHeight: 1.75, flexGrow: 1, marginBottom: item.cta ? "16px" : "0" }}>{item.body}</p>
                {item.cta && (
                  <button
                    onClick={() => toast("Coming Soon", { description: (item.cta as { label: string; msg: string }).msg })}
                    className="inline-flex items-center gap-2 mt-auto"
                    style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: GOLD, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                    {item.cta.label} <ArrowRight size={12} />
                  </button>
                )}
              </motion.div>
            ))}
          </div>

          {/* Hashtag callout */}
          <motion.div className="text-center" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.4rem, 2.5vw, 2rem)", color: "rgba(240,235,224,0.82)", fontWeight: 700, letterSpacing: "0.04em" }}>
              #CHPPaintedPonies
            </span>
          </motion.div>
        </div>
      </section>

      {/* ── Sponsors & Footer ────────────────────────────────────────────── */}
      <SponsorsSection />
    </div>
  );
}
