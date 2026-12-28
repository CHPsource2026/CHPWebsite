"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ChevronDown, Play, X } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
const chpLogoWhite = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/CHP_Logo_GIF_Internet_White.webp";

const VIMEO_SHARE_HASH = "1208740379";

const slides = [
  {
    tag: "Hunter / Jumper",
    headline: "Where Horses,\nSport & Community\nThrive",
    sub: "Raeford, North Carolina · Est. 1998",
  },
  {
    tag: "Eventing",
    headline: "317 Acres of\nWorld-Class\nEquestrian Sport",
    sub: "Home to the War Horse Event Series & Five Points Horse Trials",
  },
  {
    tag: "Dressage",
    headline: "Compete.\nConnect.\nConserve.",
    sub: "A 501(c)(3) nonprofit dedicated to equestrian sport and community",
  },
];

interface HeroSectionProps {
  onScrollDown: () => void;
}

export function HeroSection({ onScrollDown }: HeroSectionProps) {
  const [current, setCurrent] = useState(0);
  const [videoOpen, setVideoOpen] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Listen for Vimeo postMessage events so we only hide the fallback image
  // once the video stream is actually playing, not just when the iframe loads.
  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (e.origin !== "https://player.vimeo.com") return;
      try {
        const data = JSON.parse(e.data as string);
        if (data.event === "ready") {
          iframeRef.current?.contentWindow?.postMessage(
            JSON.stringify({ method: "addEventListener", value: "play" }),
            "https://player.vimeo.com"
          );
        }
        if (data.event === "play") {
          setVideoPlaying(true);
        }
      } catch {}
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 6000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const slide = slides[current];

  const bgVideoSrc = `https://player.vimeo.com/video/${VIMEO_SHARE_HASH}?background=1&autoplay=1&loop=1&muted=1&byline=0&title=0&controls=0&dnt=1&api=1`;
  const modalVideoSrc = `https://player.vimeo.com/video/${VIMEO_SHARE_HASH}?autoplay=1&title=0&byline=0&portrait=0&dnt=1`;

  return (
    <section id="hero" className="relative w-full" style={{ height: "calc(100svh + 80px)", minHeight: "680px" }}>

      {/* Vimeo background video */}
      <div className="absolute inset-0 overflow-hidden bg-[#0a140d]">
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "177.78vh",
            height: "56.25vw",
            minWidth: "100%",
            minHeight: "100%",
            opacity: videoPlaying ? 1 : 0,
            transition: "opacity 1.2s ease",
          }}
        >
          <iframe
            ref={iframeRef}
            src={bgVideoSrc}
            style={{ width: "100%", height: "100%", border: "none", pointerEvents: "none" }}
            allow="autoplay; fullscreen; picture-in-picture"
            title="Carolina Horse Park — background video"
          />
        </div>
        {/* Fallback image — visible until video is confirmed playing */}
        <img
          src="https://cms.carolinahorsepark.com/wp-content/uploads/2026/08/Sydney.CI6P0104.jpg"
          alt="Carolina Horse Park"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ opacity: videoPlaying ? 0 : 1, transition: "opacity 1.2s ease" }}
        />
      </div>

      {/* Gradient overlays */}
      <div
        className="absolute inset-x-0 top-0"
        style={{
          height: "28%",
          background: "linear-gradient(to bottom, rgba(10,20,13,0.72) 0%, transparent 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        className="absolute inset-y-0 left-0"
        style={{
          width: "55%",
          background: "linear-gradient(to right, rgba(10,20,13,0.55) 0%, transparent 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0"
        style={{
          height: "32%",
          background: "linear-gradient(to top, rgba(12,24,16,0.92) 0%, transparent 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col px-8 md:px-16 max-w-[1400px] mx-auto" style={{ paddingTop: "72px" }}>
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="pt-3 pb-2 flex-shrink-0"
        >
          <ImageWithFallback
            src={chpLogoWhite}
            alt="Carolina Horse Park"
            className="object-contain w-auto"
            style={{
              height: "clamp(80px, 12vw, 170px)",
              filter: "drop-shadow(0 4px 24px rgba(0,0,0,0.5))",
              marginLeft: "clamp(-8px, -3vw, -40px)",
            }}
          />
        </motion.div>

        {/* Slide text */}
        <div className="flex-1 flex flex-col justify-center" style={{ paddingBottom: "180px" }}>
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <div
              className="inline-flex items-center gap-2 mb-6 px-3 py-1.5"
              style={{
                border: "1px solid rgba(201,168,76,0.4)",
                borderRadius: "6px",
              }}
            >
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "12px",
                  color: "var(--gold)",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                }}
              >
                {slide.tag}
              </span>
            </div>

            <h1
              className="mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2.8rem, 6vw, 5rem)",
                fontWeight: 700,
                color: "var(--cream)",
                lineHeight: 1.05,
                letterSpacing: "-0.01em",
                textShadow: "0 2px 24px rgba(0,0,0,0.6), 0 1px 4px rgba(0,0,0,0.4)",
              }}
            >
              {slide.headline.split("\n").map((line, i) => (
                <span key={i} style={{ display: "block" }}>{line}</span>
              ))}
            </h1>

            <p
              className="mb-10"
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: "16px",
                color: "rgba(240,235,224,0.85)",
                letterSpacing: "0.03em",
                textShadow: "0 1px 8px rgba(0,0,0,0.5)",
              }}
            >
              {slide.sub}
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => {
                  const el = document.querySelector("#events");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-8 py-4 transition-all duration-200"
                style={{
                  background: "var(--gold)",
                  color: "var(--forest)",
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: "13px",
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  borderRadius: "6px",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "var(--gold-light)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "var(--gold)")}
              >
                GET INVOLVED
              </button>
              <button
                onClick={() => setVideoOpen(true)}
                className="px-8 py-4 flex items-center gap-2 transition-all duration-200"
                style={{
                  border: "1px solid rgba(240,235,224,0.4)",
                  color: "var(--cream)",
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: "13px",
                  fontWeight: 500,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  borderRadius: "6px",
                  background: "transparent",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--gold)";
                  e.currentTarget.style.color = "var(--gold)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(240,235,224,0.4)";
                  e.currentTarget.style.color = "var(--cream)";
                }}
              >
                <Play size={14} />
                Watch Video
              </button>
            </div>
          </motion.div>
        </div>

        {/* Slide indicators */}
        <div className="absolute bottom-28 left-8 md:left-16 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="h-0.5 transition-all duration-300"
              style={{
                width: i === current ? "32px" : "16px",
                background: i === current ? "var(--gold)" : "rgba(240,235,224,0.35)",
              }}
            />
          ))}
        </div>

        {/* Stats bar */}
        <div
          className="absolute bottom-0 left-0 right-0 px-8 md:px-16 py-5 flex gap-8 overflow-x-auto"
          style={{
            background: "var(--overlay-card)",
            backdropFilter: "blur(8px)",
            borderTop: "1px solid rgba(201,168,76,0.15)",
          }}
        >
          {[
            { value: "317", label: "Acres" },
            { value: "42+", label: "Annual Events" },
            { value: "1998", label: "Est." },
            { value: "501(c)(3)", label: "Nonprofit" },
          ].map((stat) => (
            <div key={stat.label} className="flex-shrink-0 text-center">
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700, color: "var(--gold)", lineHeight: 1 }}>
                {stat.value}
              </div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "rgba(240,235,224,0.82)", letterSpacing: "0.15em", textTransform: "uppercase", marginTop: "4px" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <button
        onClick={onScrollDown}
        className="absolute bottom-24 right-8 md:right-16 flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity"
      >
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "var(--cream)", letterSpacing: "0.15em", writingMode: "vertical-rl" }}>
          SCROLL
        </span>
        <ChevronDown size={16} color="var(--cream)" />
      </button>

      {/* Video modal */}
      {videoOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          style={{ background: "rgba(0,0,0,0.92)", backdropFilter: "blur(6px)" }}
          onClick={() => setVideoOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-0.5 mb-4" style={{ background: "var(--gold)" }} />
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "var(--gold)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "16px" }}>
              Carolina Horse Park · Highlight Reel
            </div>
            <div
              className="relative w-full overflow-hidden"
              style={{ paddingBottom: "56.25%", borderRadius: "8px", border: "1px solid rgba(201,168,76,0.25)", background: "#0a140d" }}
            >
              <iframe
                src={modalVideoSrc}
                className="absolute inset-0 w-full h-full"
                style={{ border: "none" }}
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                title="Carolina Horse Park video"
              />
            </div>
            <button
              onClick={() => setVideoOpen(false)}
              className="absolute -top-12 right-0 flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity"
              style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "var(--cream)", letterSpacing: "0.1em", background: "none", border: "none", cursor: "pointer" }}
            >
              <X size={16} />
              CLOSE
            </button>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
