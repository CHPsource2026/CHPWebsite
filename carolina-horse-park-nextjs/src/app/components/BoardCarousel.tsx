"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useWPBoardMembers } from "../hooks/useWPBoardMembers";

const ACCENT  = "#aecf8a";
const DARK    = "#0d1f10";
const GOLD    = "#c9a84c";
const BG2     = "#e8e4d6";
const HEADING = "#1a2b1f";

const AUTOPLAY_MS = 6000;


type Direction = 1 | -1;

const imgVariants = {
  enter: (dir: Direction) => ({ opacity: 0, x: dir > 0 ? 18 : -18, scale: 1.03 }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit:  (dir: Direction) => ({ opacity: 0, x: dir > 0 ? -12 : 12, scale: 0.98 }),
};

const badgeVariants = {
  enter: { opacity: 0, y: 8 },
  center: { opacity: 1, y: 0 },
  exit:  { opacity: 0, y: -6 },
};

const textBlockVariants = {
  enter: { opacity: 0, y: 26 },
  center: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.52, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] as const } }),
  exit:  { opacity: 0, y: -14, transition: { duration: 0.22, ease: [0.4, 0, 1, 1] as const } },
};

export function BoardCarousel() {
  const { members: board } = useWPBoardMembers();
  const [index, setIndex]   = useState(0);
  const [direction, setDir] = useState<Direction>(1);
  const [paused, setPaused] = useState(false);

  const go = useCallback((next: number) => {
    const clamped = (next + board.length) % board.length;
    setDir(next > index ? 1 : -1);
    setIndex(clamped);
  }, [index, board.length]);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => go(index + 1), AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [index, paused, go]);

  // Keep index in range when CMS data loads
  useEffect(() => {
    if (board.length > 0 && index >= board.length) setIndex(0);
  }, [board.length, index]);

  const member = board[index];
  if (!member) return null;

  return (
    <section className="py-(--section-space) overflow-hidden" style={{ background: BG2 }}>
      <div className="max-w-7xl mx-auto px-6 md:px-16">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }} viewport={{ once: true }}
          className="flex items-end justify-between mb-14 flex-wrap gap-6"
        >
          <div>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: DARK, letterSpacing: "0.28em", textTransform: "uppercase", opacity: 0.45 }}>
              Leadership
            </span>
            <h2 className="mt-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1 }}>
              Board of Directors
            </h2>
          </div>
          <div />
        </motion.div>

        {/* Fixed card shell */}
        <div
          className="relative overflow-hidden"
          style={{ borderRadius: "16px", boxShadow: "0 20px 64px rgba(13,31,16,0.16)", border: "1px solid rgba(174,207,138,0.20)", display: "flex", minHeight: "560px" }}
        >
          {/* Left arrow */}
          <button
            onClick={() => { setPaused(true); go(index - 1); }}
            aria-label="Previous"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center transition-all duration-200"
            style={{ width: "46px", height: "46px", borderRadius: "50%", border: "1.5px solid rgba(240,236,224,0.25)", background: "rgba(13,31,16,0.55)", backdropFilter: "blur(8px)", cursor: "pointer", color: "#f0ece0" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(13,31,16,0.9)"; e.currentTarget.style.borderColor = "rgba(174,207,138,0.5)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(13,31,16,0.55)"; e.currentTarget.style.borderColor = "rgba(240,236,224,0.25)"; }}
          >
            <ChevronLeft size={18} />
          </button>

          {/* Right arrow */}
          <button
            onClick={() => { setPaused(true); go(index + 1); }}
            aria-label="Next"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center transition-all duration-200"
            style={{ width: "46px", height: "46px", borderRadius: "50%", border: "1.5px solid rgba(240,236,224,0.25)", background: "rgba(13,31,16,0.55)", backdropFilter: "blur(8px)", cursor: "pointer", color: "#f0ece0" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(13,31,16,0.9)"; e.currentTarget.style.borderColor = "rgba(174,207,138,0.5)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(13,31,16,0.55)"; e.currentTarget.style.borderColor = "rgba(240,236,224,0.25)"; }}
          >
            <ChevronRight size={18} />
          </button>

          {/* LEFT 33% — image */}
          <div className="hidden sm:block relative flex-shrink-0 overflow-hidden" style={{ width: "33.333%" }}>
            <AnimatePresence mode="sync" custom={direction}>
              <motion.div
                key={`img-${index}`}
                custom={direction}
                variants={imgVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                style={{ position: "absolute", inset: 0 }}
              >
                <ImageWithFallback
                  src={member.img}
                  alt={`Portrait of ${member.name}`}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: member.imgPosition, display: "block" }}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(13,31,16,0.72) 0%, rgba(13,31,16,0.1) 42%, transparent 65%)" }} />
              </motion.div>
            </AnimatePresence>

            {/* Name/title badge over image */}
            <div className="absolute bottom-6 left-6 right-6" style={{ zIndex: 10 }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={`badge-${index}`}
                  variants={badgeVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                  style={{ display: "inline-block", background: "rgba(13,31,16,0.78)", backdropFilter: "blur(12px)", borderRadius: "8px", padding: "10px 14px", border: `1px solid ${ACCENT}30` }}
                >
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "4px", display: "block" }}>
                    {member.title}
                  </span>
                  <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 600, color: "#f0ece0", letterSpacing: "0.01em", lineHeight: 1.3, display: "block" }}>
                    {member.name}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT 66% — content */}
          <div
            className="flex flex-col justify-start"
            style={{ flex: 1, background: "#0E2011", padding: "clamp(40px, 5vw, 72px)", position: "relative" }}
          >
            <AnimatePresence mode="wait">
              <motion.div key={`content-${index}`} initial="enter" animate="center" exit="exit" style={{ display: "flex", flexDirection: "column" }}>

                {/* Title — above name */}
                <motion.div custom={0} variants={textBlockVariants} initial="enter" animate="center" exit="exit" className="flex items-center gap-3 mb-3">
                  <div style={{ width: "20px", height: "2px", background: ACCENT, borderRadius: "2px", flexShrink: 0 }} />
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "13px", fontWeight: 700, color: ACCENT, letterSpacing: "0.22em", textTransform: "uppercase" }}>
                    {member.title}
                  </span>
                </motion.div>

                {/* Name */}
                <motion.h3 custom={1} variants={textBlockVariants} initial="enter" animate="center" exit="exit"
                  style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.4rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.1, marginBottom: "28px" }}>
                  {member.name}
                </motion.h3>

                <motion.div custom={2} variants={textBlockVariants} initial="enter" animate="center" exit="exit"
                  style={{ width: "48px", height: "2px", background: GOLD, borderRadius: "2px", marginBottom: "28px" }} />

                {/* Bio */}
                {member.bio ? (
                  <motion.p custom={3} variants={textBlockVariants} initial="enter" animate="center" exit="exit"
                    style={{ fontFamily: "'Outfit', sans-serif", fontSize: "clamp(14px, 1.5vw, 16px)", color: "rgba(240,236,224,0.82)", lineHeight: 1.85, maxWidth: "600px", marginBottom: "24px" }}>
                    {member.bio}
                  </motion.p>
                ) : null}

                {/* Committee assignments */}
                <motion.div custom={4} variants={textBlockVariants} initial="enter" animate="center" exit="exit"
                  style={{ borderTop: "1px solid rgba(174,207,138,0.15)", paddingTop: "18px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  {member.committees.map((c, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                      <div style={{ width: "4px", height: "4px", borderRadius: "50%", background: GOLD, flexShrink: 0, marginTop: "7px" }} />
                      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", fontWeight: 700, color: "rgba(240,236,224,0.85)", letterSpacing: "0.1em", textTransform: "uppercase", lineHeight: 1.7 }}>
                        {c}
                      </span>
                    </div>
                  ))}
                </motion.div>

                {/* Mobile portrait */}
                <motion.div custom={5} variants={textBlockVariants} initial="enter" animate="center" exit="exit"
                  className="sm:hidden mt-8 overflow-hidden" style={{ borderRadius: "10px", height: "260px", position: "relative" }}>
                  <ImageWithFallback src={member.img} alt={`Portrait of ${member.name}`}
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: member.imgPosition }} />
                </motion.div>

              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Navigation dots + mobile arrows */}
        <div className="flex items-center justify-between mt-7">
          <div className="flex items-center gap-2">
            {board.map((_, i) => (
              <button key={i} onClick={() => { setPaused(true); go(i); }} aria-label={`Go to ${board[i].name}`}
                style={{ width: i === index ? "32px" : "8px", height: "8px", borderRadius: "4px", background: i === index ? DARK : `${DARK}28`, border: "none", cursor: "pointer", padding: 0, transition: "all 0.35s ease" }} />
            ))}
          </div>
          <div className="flex md:hidden items-center gap-3">
            {[{ label: "Previous", delta: -1, Icon: ChevronLeft }, { label: "Next", delta: 1, Icon: ChevronRight }].map(({ label, delta, Icon }) => (
              <button key={label} onClick={() => { setPaused(true); go(index + delta); }} aria-label={label}
                className="flex items-center justify-center"
                style={{ width: "42px", height: "42px", borderRadius: "50%", border: `1.5px solid ${DARK}25`, background: "transparent", cursor: "pointer", color: HEADING }}>
                <Icon size={17} />
              </button>
            ))}
          </div>
        </div>

        {/* Thumbnail strip */}
        <div className="mt-6 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
          <div className="flex gap-3" style={{ width: "max-content" }}>
            {board.map((m, i) => (
              <button
                key={i}
                onClick={() => { setPaused(true); go(i); }}
                aria-label={`View ${m.name}`}
                style={{
                  padding: 0, border: "none", background: "none", cursor: "pointer", flexShrink: 0,
                  borderRadius: "8px", outline: "none", transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  transform: i === index ? "scale(1.06)" : "scale(1)",
                  boxShadow: i === index ? `0 0 0 2.5px ${GOLD}, 0 6px 20px rgba(13,31,16,0.22)` : "0 2px 8px rgba(13,31,16,0.12)",
                }}
                onMouseEnter={(e) => { if (i !== index) (e.currentTarget as HTMLElement).style.transform = "scale(1.04)"; }}
                onMouseLeave={(e) => { if (i !== index) (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
              >
                <div style={{ width: "60px", height: "78px", borderRadius: "8px", overflow: "hidden", position: "relative" }}>
                  <ImageWithFallback
                    src={m.img}
                    alt={m.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: m.imgPosition, display: "block" }}
                  />
                  {i !== index && (
                    <div style={{ position: "absolute", inset: 0, background: "rgba(13,31,16,0.28)" }} />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
