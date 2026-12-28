"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Link } from "../compat/navigation";
import { ChevronRight } from "lucide-react";

interface SubPageHeroProps {
  label: string;
  title: string;
  subtitle?: string;
  accentColor: string;
  bgColor?: string;
  bgImage?: string;
  bgImagePosition?: string;
  breadcrumb?: string;
  videoId?: string;
  hideBreadcrumb?: boolean;
  overlayLogo?: string;
  logoFilter?: string;
  minHeight?: string;
  sponsorLogo?: string;
  sponsorLabel?: string;
  overlayOpacity?: number;
}

export function SubPageHero({ label, title, subtitle, accentColor, bgColor, bgImage, bgImagePosition, breadcrumb, videoId, hideBreadcrumb = false, overlayLogo, logoFilter, minHeight = "280px", sponsorLogo, sponsorLabel = "Presented by", overlayOpacity = 0.52 }: SubPageHeroProps) {
  const [videoLoaded, setVideoLoaded] = useState(false);

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{ paddingTop: "72px", minHeight, background: bgColor ?? "#080a09" }}
    >
      {/* Optional photo background */}
      {bgImage && (
        <div className="absolute inset-0">
          <img
            src={bgImage}
            alt=""
            aria-hidden="true"
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: bgImagePosition ?? "center center" }}
          />
          <div className="absolute inset-0" style={{ background: `rgba(0,0,0,${overlayOpacity})` }} />
        </div>
      )}

      {/* Section-color tint — gives each page its own identity */}
      <div
        className="absolute inset-0"
        style={{ background: accentColor, opacity: bgImage ? 0.18 : 0.28, mixBlendMode: "normal" }}
      />

      {/* Vimeo background video (optional) */}
      {videoId && (
        <div className="absolute inset-0 overflow-hidden">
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
              opacity: videoLoaded ? 1 : 0,
              transition: "opacity 1.2s ease",
            }}
          >
            <iframe
              src={`https://player.vimeo.com/video/${videoId}?background=1&autoplay=1&loop=1&muted=1&byline=0&title=0&controls=0&dnt=1`}
              style={{ width: "100%", height: "100%", border: "none", pointerEvents: "none" }}
              allow="autoplay; fullscreen; picture-in-picture"
              title="Section background video"
              onLoad={() => setVideoLoaded(true)}
            />
          </div>
        </div>
      )}

      {/* Accent color top border */}
      <div className="absolute top-0 inset-x-0 h-1" style={{ background: accentColor }} />

      {/* Overlay — darker when video is present for text legibility */}
      <div
        className="absolute inset-0"
        style={{
          background: videoId
            ? `linear-gradient(to right, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.35) 60%, rgba(0,0,0,0.15) 100%)`
            : `linear-gradient(135deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.1) 100%)`,
        }}
      />

      {/* Accent glow behind heading */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2"
        style={{
          width: "40%",
          height: "200%",
          background: `radial-gradient(ellipse at left center, ${accentColor}40 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      {/* Right-side logo stack — desktop only, anchored near the top of the hero */}
      {overlayLogo && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="absolute hidden md:flex flex-col items-center"
          style={{
            right: "clamp(32px, 8vw, 120px)",
            top: "calc(72px + 20px)",
            pointerEvents: "none",
            gap: "14px",
          }}
        >
          <img
            src={overlayLogo}
            alt="Series logo"
            style={{
              width: "clamp(160px, 18vw, 280px)",
              objectFit: "contain",
              filter: logoFilter
                ? `${logoFilter} drop-shadow(0 4px 24px rgba(0,0,0,0.5))`
                : "drop-shadow(0 4px 24px rgba(0,0,0,0.5))",
            }}
          />
          {sponsorLogo && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
              <div style={{ height: "1px", width: "clamp(120px, 14vw, 220px)", background: "rgba(255,255,255,0.2)" }} />
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "rgba(255,255,255,0.82)", letterSpacing: "0.22em", textTransform: "uppercase" }}>
                {sponsorLabel}
              </span>
              <img
                src={sponsorLogo}
                alt="Sponsor logo"
                style={{
                  width: "clamp(120px, 14vw, 220px)",
                  objectFit: "contain",
                  filter: "drop-shadow(0 2px 12px rgba(0,0,0,0.6))",
                }}
              />
            </div>
          )}
        </motion.div>
      )}

      <div className="relative max-w-7xl mx-auto px-8 md:px-16 py-12 flex flex-col justify-end" style={{ minHeight: "210px" }}>
        {/* Logo — mobile only, upper left above text */}
        {overlayLogo && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="block md:hidden mb-5"
            style={{ pointerEvents: "none" }}
          >
            <img
              src={overlayLogo}
              alt="Series logo"
              style={{
                width: "160px",
                objectFit: "contain",
                filter: logoFilter
                  ? `${logoFilter} drop-shadow(0 2px 12px rgba(0,0,0,0.5))`
                  : "drop-shadow(0 2px 12px rgba(0,0,0,0.5))",
              }}
            />
          </motion.div>
        )}

        {/* Breadcrumb */}
        {!hideBreadcrumb && <div className="flex items-center gap-2 mb-5">
          <Link
            to="/"
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "12px",
              color: "rgba(240,235,224,0.82)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              textDecoration: "none",
            }}
          >
            Home
          </Link>
          <ChevronRight size={10} color="rgba(240,235,224,0.78)" />
          <span
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "12px",
              color: accentColor,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            {breadcrumb || label}
          </span>
        </div>}

        {/* Label tag */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div
            className="inline-flex items-center gap-2 mb-4 px-3 py-1"
            style={{
              background: `${accentColor}22`,
              border: `1px solid ${accentColor}55`,
              borderRadius: "4px",
            }}
          >
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "12px",
                color: "#ffffff",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
              }}
            >
              {label}
            </span>
          </div>

          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 700,
              color: "#f0ebe0",
              lineHeight: 1.05,
              textShadow: "0 2px 20px rgba(0,0,0,0.4)",
            }}
          >
            {title}
          </h1>

          {subtitle && (
            <p
              className="mt-3"
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: "16px",
                color: "rgba(240,235,224,0.82)",
                maxWidth: "520px",
                lineHeight: 1.6,
              }}
            >
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
}
