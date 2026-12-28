"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";
import { SubPageHero } from "../components/SubPageHero";
import { PageIntroBlock } from "../components/PageIntroBlock";

const ACCENT  = "#583820";
const BG      = "#f0ece0";
const BG2     = "#e8e4d6";
const DARK    = "#1c1008";
const GOLD    = "#c9a84c";
const HEADING = "#1a2b1f";
const BODY    = "rgba(26,43,31,0.78)";

const img1 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/621998370_10115977183098998_3911552003246017822_n.jpg";
const img2 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-09-18-at-6.17.03-AM-scaled.webp";
const img3 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/PJ8_5238.webp";

const cassidyPortrait = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/08/Cassidy-Oeltjen.jpg";
const snowmanPortrait = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/IMG_9586-scaled.webp";
const snowmanSculpt1  = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/24EC46EE-370D-43B5-BFC0-0A4D26A378D0_1_105_c.webp";
const snowmanSculpt2  = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/1F102E8D-3EF3-4ED6-8FB3-2AEB2FF3F296_1_105_c.webp";
const snowmanExtra1   = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/369EF579-1913-4E20-8013-C1621EF2A289_1_105_c.webp";
const snowmanExtra2   = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/8D04E8E9-6D24-4DDE-9CB7-68CA3FB6721B_1_201_a.webp";

const cassidyGalleryImages = [
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/611607717_10115829213586088_5730528518480337126_n.jpg",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/653397410_10116334852736178_8067944842510683012_n.jpg",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/681673790_10116650328315588_7253394223207798220_n.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/745046144_10117205860943748_6665003002013803708_n.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/652366070_10116334852122408_4703137797774855042_n.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/630225234_3240569549447730_1456595889898415450_n.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/760033711_10117316812366208_7272213157986793855_n.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/734039379_10117110889881518_3975603992689553264_n.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/735945288_10117109237193518_954186165331468394_n.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/730941526_10117060698036378_9000188957075909830_n.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/715690081_10116890258553468_1608311995137802101_n.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/687039834_10116684044642798_6170931127148995589_n.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/669344818_10116510539423648_2347523601910744148_n.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/692780289_10116706729502158_7117014562474555875_n.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/574579898_1118684473752022_6344390429676270275_n.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/154743636_113855964057208_8347034362119416492_n.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/153291871_113498184092986_4199253057156814043_n.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/141719144_102527088523429_2793354109979928777_n.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/141294183_102525371856934_8784953288818469826_n.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/473696686_900876715532800_5547962118329190736_n.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/143492419_102705405172264_8842630540568386817_n.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/141513526_102526475190157_4498082466158659565_n.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/143549938_102705328505605_7442241218227192705_n.webp",
];

const galleryImages = [
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/EE3CCDC4-82A4-4B88-A6B3-2483AE864570_1_105_c.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/4E43E9C7-8A6E-4323-8554-249B518B4C00_1_105_c.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/B86B6CD4-73AF-45F2-B4F0-F390D9E11B4B_1_105_c.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/1E570815-BCC0-4E85-81C2-0BBF19077FE2_1_105_c.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/51FB71E3-AD59-4291-9004-B77DEC4B81FD_1_105_c.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/808A968E-50F1-4600-B4DA-335C11F817B7_1_105_c.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/4096E7C9-5AE2-4CB3-961A-9C178058F4FE_1_105_c.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/02CFB252-36FC-452F-88E5-F9C35B719C5F_1_105_c.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/F92F2C74-E74D-42C8-B2EA-266B8A7D9A06_1_105_c.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/86940881-BAF1-495D-BC16-46253D8AFDE8_1_105_c.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/58F6F9C3-3F96-4F70-BD09-CAC5227ED2AA_1_105_c.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/13D4A266-BA30-44BD-B57B-693637F4FEA6_1_102_a.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/30F80D05-720B-4BCE-90E6-98C504BE6731_1_105_c.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/477F33FD-496E-4511-9C78-8739118005D1_1_105_c.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/973467AD-7A57-4A36-BA13-8B7185C5D892_1_105_c.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/1BC7A2BE-CE13-485C-92A7-F77FC6FBFAD4_1_105_c.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/24EC46EE-370D-43B5-BFC0-0A4D26A378D0_1_105_c.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/7C07FFA5-F366-43CD-9CF7-B416EB6167A5_1_105_c.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/1F102E8D-3EF3-4ED6-8FB3-2AEB2FF3F296_1_105_c.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/56FD3076-A806-495B-B7CE-821DAFBA038D_1_105_c.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/430F7906-8DFA-453A-B125-A6E2F0F1C24B_1_105_c.webp",
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/8040ECC3-272B-4281-9610-DDD764323F04_1_105_c.webp",
];

function ArtSlideshow({ images, artistName }: { images: string[]; artistName: string }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const previous = () => {
    setDirection(-1);
    setActiveSlide((current) => (current - 1 + images.length) % images.length);
  };

  const next = () => {
    setDirection(1);
    setActiveSlide((current) => (current + 1) % images.length);
  };

  const selectSlide = (index: number) => {
    if (index === activeSlide) return;
    setDirection(index > activeSlide ? 1 : -1);
    setActiveSlide(index);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      viewport={{ once: true }}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label={`${artistName} artwork slideshow`}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") previous();
        if (event.key === "ArrowRight") next();
      }}
      className="outline-none"
    >
      <div
        className="relative overflow-hidden"
        style={{ height: "clamp(360px, 60vw, 720px)", borderRadius: "14px", background: DARK, border: `1px solid ${ACCENT}35`, boxShadow: "0 24px 70px rgba(28,16,8,0.18)" }}
      >
        <AnimatePresence initial={false} mode="wait" custom={direction}>
          <motion.img
            key={activeSlide}
            custom={direction}
            initial={{ opacity: 0, x: direction > 0 ? 32 : -32, scale: 0.985 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: direction > 0 ? -24 : 24, scale: 0.985 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            src={images[activeSlide]}
            alt={`${artistName} work ${activeSlide + 1} of ${images.length}`}
            className="absolute inset-0 w-full h-full"
            style={{ objectFit: "contain", display: "block" }}
          />
        </AnimatePresence>

        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(12,7,3,0.7) 0%, transparent 26%)", pointerEvents: "none" }} />

        <button
          type="button"
          onClick={previous}
          aria-label={`Previous ${artistName} work`}
          className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center transition-all duration-200"
          style={{ width: "48px", height: "48px", borderRadius: "50%", background: "rgba(28,16,8,0.7)", color: "#fff", border: "1px solid rgba(255,255,255,0.28)", backdropFilter: "blur(8px)", cursor: "pointer" }}
        >
          <ChevronLeft size={22} />
        </button>

        <button
          type="button"
          onClick={next}
          aria-label={`Next ${artistName} work`}
          className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center transition-all duration-200"
          style={{ width: "48px", height: "48px", borderRadius: "50%", background: "rgba(28,16,8,0.7)", color: "#fff", border: "1px solid rgba(255,255,255,0.28)", backdropFilter: "blur(8px)", cursor: "pointer" }}
        >
          <ChevronRight size={22} />
        </button>

        <div className="absolute left-5 md:left-7 bottom-5 md:bottom-6" style={{ pointerEvents: "none" }}>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: GOLD, letterSpacing: "0.18em", textTransform: "uppercase", display: "block", marginBottom: "5px" }}>
            {artistName}
          </span>
          <span aria-live="polite" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "rgba(255,255,255,0.78)" }}>
            Work {activeSlide + 1} of {images.length}
          </span>
        </div>
      </div>

      <div
        className="mt-4 flex gap-3 overflow-x-auto pb-2"
        role="tablist"
        aria-label={`Choose a ${artistName} work`}
        style={{ scrollbarWidth: "thin", scrollbarColor: `${ACCENT} ${BG2}` }}
      >
        {images.map((src, index) => (
          <button
            key={src + index}
            type="button"
            role="tab"
            aria-selected={activeSlide === index}
            aria-label={`Show ${artistName} work ${index + 1}`}
            onClick={() => selectSlide(index)}
            className="relative flex-shrink-0 overflow-hidden transition-all duration-200"
            style={{ width: "104px", height: "70px", padding: 0, borderRadius: "7px", border: activeSlide === index ? `2px solid ${GOLD}` : "2px solid transparent", background: DARK, opacity: activeSlide === index ? 1 : 0.58, cursor: "pointer" }}
          >
            <img src={src} alt="" aria-hidden="true" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </button>
        ))}
      </div>
    </motion.div>
  );
}

export function ArtistsPage() {
  return (
    <div style={{ background: BG }}>
      <SubPageHero
        label="Support the Park"
        title="Artists of the Park"
        subtitle="Celebrating the creative voices inspired by the Carolina Horse Park — local painters, photographers, sculptors, and storytellers whose work captures the beauty of equestrian sport and/or our community."
        accentColor={ACCENT}
        bgImage="https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/611607717_10115829213586088_5730528518480337126_n.jpg"
        bgImagePosition="center top"
        overlayOpacity={0.28}
        breadcrumb="Artists of the Park"
        hideBreadcrumb
      />
      <PageIntroBlock
        crumbs={[{ label: "Support", href: "/support" }, { label: "Artists of the Park" }]}
        tagline="Where Passion Meets the Canvas — Support the Artists Who Bring Carolina Horse Park to Life"
        accentColor={ACCENT}
      />

      {/* ── Supporting Local Artists ─────────────────────────────────────── */}
      <section style={{ padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }} viewport={{ once: true }}
            >
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.26em", textTransform: "uppercase" }}>
                Our Commitment
              </span>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1, marginTop: "10px", marginBottom: "20px" }}>
                Investing in Artistic Talent
              </h2>
              <div style={{ width: "48px", height: "2px", background: ACCENT, borderRadius: "2px", marginBottom: "24px" }} />
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85, marginBottom: "20px" }}>
                At Carolina Horse Park, we believe the artists who capture life at the Park are as much a part of our community as the riders, grooms, and volunteers who fill these grounds. We actively support local artists through direct scholarships and paid commissions — connecting talented painters, photographers, and sculptors with opportunities to create work that reflects the spirit of equestrian sport and the beauty of our Sandhills landscape.
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85 }}>
                Artist works are featured and sold through our annual events, including the January Gala auction and our beloved Painted Ponies fundraiser — giving collectors a chance to take home a piece of the Park while directly supporting the artists behind the work. If you are a local artist interested in being part of the program, we would love to hear from you.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }} viewport={{ once: true }}
              className="grid grid-cols-2 gap-3"
            >
              <div className="col-span-2 overflow-hidden" style={{ borderRadius: "8px", height: "260px" }}>
                <img src={img1} alt="Artist work at Carolina Horse Park" className="w-full h-full object-cover" />
              </div>
              <div className="overflow-hidden" style={{ borderRadius: "8px", height: "180px" }}>
                <img src={img2} alt="Equestrian-inspired artwork" className="w-full h-full object-cover" />
              </div>
              <div className="overflow-hidden" style={{ borderRadius: "8px", height: "180px" }}>
                <img src={img3} alt="Painted Ponies event" className="w-full h-full object-cover" />
              </div>
            </motion.div>
          </div>

          {/* ── Featured Artist Cards ──────────────────────────────────────── */}
          <motion.div
            className="mt-(--section-space) pt-6"
            style={{ borderTop: `1px solid ${ACCENT}20` }}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }} viewport={{ once: true }}
          >
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.26em", textTransform: "uppercase" }}>
              Featured Artists
            </span>
            <div className="grid grid-cols-2 gap-6 mt-6 max-w-xl">
              {[
                { name: "Cassidy Oeltjen", medium: "Painter", img: cassidyPortrait, target: "cassidy-section" },
                { name: "Frederick Schmid", medium: "Metal Sculptor · SunMoon Studio", img: snowmanPortrait, target: "snowman-auction" },
              ].map((artist) => (
                <button
                  key={artist.name}
                  onClick={() => document.getElementById(artist.target)?.scrollIntoView({ behavior: "smooth" })}
                  className="group text-left"
                  style={{ background: "none", border: "none", padding: 0, cursor: "pointer" }}
                >
                  <div style={{ borderRadius: "8px", overflow: "hidden", height: "200px", marginBottom: "12px" }}>
                    <img
                      src={artist.img}
                      alt={artist.name}
                      className="w-full h-full object-cover"
                      style={{ objectPosition: "top", transform: "scale(2)", transformOrigin: "center 80%", transition: "transform 0.3s ease" }}
                    />
                  </div>
                  <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "4px" }}>
                    {artist.medium}
                  </p>
                  <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 600, color: HEADING, marginBottom: "8px" }}>
                    {artist.name}
                  </p>
                  <span
                    className="inline-flex items-center gap-1.5 transition-colors duration-150 group-hover:opacity-70"
                    style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 600, color: ACCENT, letterSpacing: "0.06em", textTransform: "uppercase" }}
                  >
                    View Work ↓
                  </span>
                </button>
              ))}
            </div>
          </motion.div>

        </div>
      </section>

      {/* ── Snowman Auction Feature ──────────────────────────────────────── */}
      <section id="snowman-auction" style={{ background: DARK, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">

          <motion.div
            className="mb-14 text-center"
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }} viewport={{ once: true }}
          >
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: GOLD, letterSpacing: "0.28em", textTransform: "uppercase", opacity: 0.8 }}>
              January 2027 Gala · Live Auction
            </span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.1, marginTop: "12px" }}>
              The &ldquo;Snowman&rdquo; Auction
            </h2>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: "rgba(240,236,224,0.82)", marginTop: "8px", letterSpacing: "0.04em" }}>
              A metal sculpture by Frederick Schmid · SunMoon Studio
            </p>
            <div style={{ width: "48px", height: "2px", background: GOLD, borderRadius: "2px", margin: "18px auto 0" }} />
          </motion.div>

          {/* 5-image collage: top row 3, bottom row 2 */}
          <motion.div
            className="mb-(--section-space)"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }} viewport={{ once: true }}
          >
            <div className="grid grid-cols-3 gap-3 mb-3">
              <div className="overflow-hidden" style={{ borderRadius: "8px", height: "280px" }}>
                <img src={snowmanSculpt1} alt="Snowman sculpture detail" className="w-full h-full object-cover" />
              </div>
              <div className="overflow-hidden" style={{ borderRadius: "8px", height: "280px" }}>
                <img src={snowmanPortrait} alt="Frederick Schmid with Snowman at Carolina Horse Park" className="w-full h-full object-cover object-top" />
              </div>
              <div className="overflow-hidden" style={{ borderRadius: "8px", height: "280px" }}>
                <img src={snowmanSculpt2} alt="Snowman sculpture" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="overflow-hidden" style={{ borderRadius: "8px" }}>
                <img src={snowmanExtra1} alt="Snowman at Carolina Horse Park" className="w-full block" />
              </div>
              <div className="overflow-hidden" style={{ borderRadius: "8px" }}>
                <img src={snowmanExtra2} alt="Snowman sculpture view" className="w-full block" />
              </div>
            </div>
          </motion.div>

          {/* Body copy + video + artist bio */}
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }} viewport={{ once: true }}
            >
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.3rem, 2vw, 1.7rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.2, marginBottom: "18px" }}>
                The Cinderella Horse
              </h3>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: "rgba(240,236,224,0.82)", lineHeight: 1.85, marginBottom: "16px" }}>
                Snowman (1949–1974) is one of the most beloved underdog stories in equestrian history. Purchased for just $80 from a Pennsylvania auction headed for slaughter, the gray gelding was rescued by Dutch immigrant and riding instructor Harry de Leyer in 1956. What began as a quiet lesson horse quickly revealed something extraordinary — Snowman kept jumping the neighbor's fences to return home, heights that would challenge trained show horses.
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: "rgba(240,236,224,0.82)", lineHeight: 1.85, marginBottom: "16px" }}>
                Within two years, "The Cinderella Horse" became AHSA Horse of the Year and won the Open Jumper Championship at Madison Square Garden back-to-back — the first horse to do so. He appeared on <em>The Tonight Show</em> with Johnny Carson, became a <em>Life</em> magazine cover subject twice, and had his own national fan club. He was inducted into the Show Jumpers Hall of Fame in 1992.
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: "rgba(240,236,224,0.82)", lineHeight: 1.85 }}>
                Local sculptor Frederick Schmid of SunMoon Studio has brought Snowman to life in metal — capturing that legendary spirit of heart over pedigree. The sculpture will be offered at our January 2027 Gala as a live auction piece, with all proceeds supporting the Artists of the Park program and the Carolina Horse Park Foundation.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }} viewport={{ once: true }}
              className="flex flex-col gap-6"
            >
              <a
                href="https://www.youtube.com/watch?v=SPcEaZfjgvI"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-5 transition-opacity duration-200 hover:opacity-80"
                style={{ background: `${GOLD}14`, border: `1px solid ${GOLD}40`, borderRadius: "10px", padding: "20px 24px", textDecoration: "none" }}
              >
                <div className="flex-shrink-0 flex items-center justify-center" style={{ width: "48px", height: "48px", background: GOLD, borderRadius: "50%" }}>
                  <Play size={18} color={DARK} fill={DARK} />
                </div>
                <div>
                  <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: GOLD, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "4px" }}>Documentary</p>
                  <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 600, color: "#f0ece0", lineHeight: 1.3 }}>Watch: Harry &amp; Snowman</p>
                  <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "rgba(240,236,224,0.82)", marginTop: "3px" }}>The full story of the $80 horse who conquered the world</p>
                </div>
              </a>

              <div style={{ background: "rgba(240,236,224,0.05)", border: "1px solid rgba(240,236,224,0.1)", borderRadius: "10px", padding: "24px" }}>
                <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "rgba(201,168,76,0.78)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "10px" }}>About the Artist</p>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: "rgba(240,236,224,0.82)", lineHeight: 1.8 }}>
                  Frederick Schmid is a metal sculptor based in the Sandhills region, working under his SunMoon Studio imprint. His equestrian pieces are informed by years of direct connection to the horse community at Carolina Horse Park, where the power, grace, and personality of each animal translate directly into form and movement in steel and bronze.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Full-width Acquire CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }} viewport={{ once: true }}
            className="mt-(--section-space)"
            style={{ background: GOLD, borderRadius: "12px", padding: "48px 40px", textAlign: "center" }}
          >
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: DARK, letterSpacing: "0.28em", textTransform: "uppercase", opacity: 0.65, marginBottom: "14px" }}>
              January 2027 Gala · Live Auction
            </p>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.4rem)", fontWeight: 700, color: DARK, lineHeight: 1.15, marginBottom: "16px" }}>
              Start Saving — Snowman Is Coming Home with Someone Special
            </h3>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: DARK, lineHeight: 1.8, maxWidth: "680px", margin: "0 auto 24px", opacity: 0.8 }}>
              Thanks to Frederick Schmid's extraordinary generosity, every dollar raised through the auction of <em>Snowman</em> goes directly to the Carolina Horse Park Foundation — fueling our ability to grow scholarships, commissions, and opportunities for local artists for years to come. This is a once-in-a-lifetime piece with a story behind it worthy of the horse it honors.
            </p>
            <a
              href="mailto:ShannonH@carolinahorsepark.com"
              style={{ display: "inline-block", background: DARK, color: GOLD, fontFamily: "'Space Mono', monospace", fontSize: "12px", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", textDecoration: "none", padding: "14px 32px", borderRadius: "6px" }}
            >
              Inquire Before the Gala
            </a>
          </motion.div>

        </div>
      </section>

      {/* ── Frederick Schmid Gallery ─────────────────────────────────────── */}
      <section style={{ background: BG2, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <motion.div
            className="mb-10"
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }} viewport={{ once: true }}
          >
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.26em", textTransform: "uppercase" }}>SunMoon Studio</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 2.8vw, 2.2rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1, marginTop: "10px" }}>
              More Work by Frederick Schmid
            </h2>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, marginTop: "8px" }}>Use the arrows or thumbnails to explore the collection.</p>
            <div style={{ width: "48px", height: "2px", background: ACCENT, borderRadius: "2px", marginTop: "14px" }} />
          </motion.div>

          <ArtSlideshow images={galleryImages} artistName="Frederick Schmid" />
        </div>
      </section>

      {/* ── Cassidy Oeltjen ───────────────────────────────────────────────── */}
      <section id="cassidy-section" style={{ background: BG, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">

          <motion.div
            className="mb-14"
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }} viewport={{ once: true }}
          >
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.28em", textTransform: "uppercase" }}>
              Featured Artist
            </span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1, marginTop: "12px" }}>
              Cassidy Oeltjen
            </h2>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, marginTop: "8px", letterSpacing: "0.02em" }}>
              Painter · Watercolor · Clever Beast Studio · Dumpster Fire Dressage
            </p>
            <div style={{ width: "48px", height: "2px", background: ACCENT, borderRadius: "2px", marginTop: "18px" }} />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Portrait */}
            <motion.div
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }} viewport={{ once: true }}
            >
              <div className="overflow-hidden" style={{ borderRadius: "10px", marginBottom: "20px" }}>
                <img src={cassidyPortrait} alt="Cassidy Oeltjen" className="w-full block object-cover" />
              </div>
              <div className="flex flex-wrap gap-2">
                {["Watercolor", "Event Prints", "Equestrian Art", "Board Member"].map((tag) => (
                  <span key={tag} style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.14em", textTransform: "uppercase", background: `${ACCENT}10`, padding: "4px 10px", borderRadius: "4px" }}>
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }} viewport={{ once: true }}
            >
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85, marginBottom: "20px" }}>
                Cassidy Oeltjen is a member of the Carolina Horse Park Foundation Board of Directors, a lifelong equestrian, and a painter whose work captures the beauty, humor, and quiet intimacy of life with horses. Her medium of choice is watercolor — a fitting choice for subjects that move, breathe, and resist being pinned down.
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85, marginBottom: "20px" }}>
                Cassidy creates under two distinct banners. <strong style={{ color: HEADING }}>Clever Beast Studio</strong> is her fine art imprint — original equestrian paintings and prints that range from intimate portraits to sweeping competition scenes. <strong style={{ color: HEADING }}>Dumpster Fire Dressage</strong> is the other side of the coin: a beloved community brand born from the shared experience of anyone who has ever had a truly spectacular test, and loved it anyway.
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85, marginBottom: "28px" }}>
                Her event poster prints are a fixture at Carolina Horse Park competitions — collectible, witty, and deeply connected to the spirit of each event. Riders and spectators regularly seek them out as a way to bring home something more than a ribbon. If you have seen her work at one of our events and want to learn more, her prints and originals are available through Clever Beast Studio.
              </p>
              <div style={{ background: `${ACCENT}08`, border: `1px solid ${ACCENT}20`, borderRadius: "10px", padding: "20px 24px" }}>
                <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "8px" }}>Connect</p>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: BODY, lineHeight: 1.75 }}>
                  Interested in commissioning a piece or purchasing event prints?{" "}
                  <a href="mailto:ShannonH@carolinahorsepark.com" style={{ color: ACCENT, fontWeight: 600, textDecoration: "none" }}>
                    Reach out to us
                  </a>{" "}
                  and we will connect you with Cassidy directly.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Cassidy Gallery ───────────────────────────────────────────────── */}
      <section style={{ background: BG2, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <motion.div
            className="mb-10"
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }} viewport={{ once: true }}
          >
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.26em", textTransform: "uppercase" }}>Clever Beast Studio</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 2.8vw, 2.2rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1, marginTop: "10px" }}>
              Work by Cassidy Oeltjen
            </h2>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, marginTop: "8px" }}>Use the arrows or thumbnails to explore the collection.</p>
            <div style={{ width: "48px", height: "2px", background: ACCENT, borderRadius: "2px", marginTop: "14px" }} />
          </motion.div>

          <ArtSlideshow images={cassidyGalleryImages} artistName="Cassidy Oeltjen" />
        </div>
      </section>

      {/* ── Closing quote ────────────────────────────────────────────────── */}
      <section style={{ background: BG2, padding: "var(--section-space) 0" }}>
        <div className="max-w-3xl mx-auto px-6 md:px-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }} viewport={{ once: true }}
          >
            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.1rem, 2vw, 1.35rem)", fontStyle: "italic", color: HEADING, lineHeight: 1.7, marginBottom: "20px" }}>
              "Artist profiles and a full gallery of works are coming soon. Check back to explore the creative community that calls Carolina Horse Park home."
            </p>
            <div style={{ width: "36px", height: "2px", background: ACCENT, borderRadius: "2px", margin: "0 auto" }} />
          </motion.div>
        </div>
      </section>

    </div>
  );
}
