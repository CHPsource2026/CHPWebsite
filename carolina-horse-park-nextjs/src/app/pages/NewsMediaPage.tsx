"use client";

import { motion } from "motion/react";
import { CalendarDays, ExternalLink, Mail, Newspaper } from "lucide-react";
import { SubPageHero } from "../components/SubPageHero";
import { PageIntroBlock } from "../components/PageIntroBlock";
import { PlumbAwardAnnouncement } from "../components/PlumbAwardAnnouncement";
import { SponsorsSection } from "../components/SponsorsAndFooter";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const ARTICLE_URL = "https://eventingnation.com/tuesday-news-notes-from-kentucky-performance-products-194/";
const HERO_IMAGE = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/CarolinaInternational-087333-1.webp";
const PROJECT_IMAGE = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/10/Youareoneof20261.png";

const ACCENT = "#4a7c59";
const GOLD = "#c9a84c";
const BG = "#f0ece0";
const BG2 = "#e8e4d6";
const DARK = "#0d1f10";
const HEADING = "#1a2b1f";
const BODY = "rgba(26,43,31,0.78)";
const BORDER = "rgba(26,43,31,0.11)";

const articles = [
  {
    category: "Press Release",
    publication: "Carolina Horse Park Foundation",
    date: "December 17, 2026",
    dateTime: "2026-12-17",
    title: "Carolina Horse Park Unveils Faith Caldwell Memorial Dedication",
    subtitle: "Announcement of 2027 Slate of Charitable Partners",
    pressPhoto: {
      src: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/A090D549-7274-494B-B145-82063C06A89C.webp",
      alt: "A woman stands beside a horse and its mounted rider outside a barn.",
    },
    summary: [
      "RAEFORD, N.C. — December 17, 2026 — The Carolina Horse Park Foundation (CHP) announced a landmark milestone in its mission of stewardship and community impact honoring the late equestrian visionary Faith Caldwell alongside seven new official Charitable Partners for 2027.",
      "Approved unanimously by the Board of Directors, the Foundation will honor Faith Caldwell through two permanent initiatives: the dedication of the “Caldwell Loop” on the Park’s championship cross country course, which will include a permanent memorial plaque, and the launch of an ongoing, multidisciplinary educational clinic series focused on equine conditioning, pacing, and welfare. This focus is a nod to passions that defined Caldwell’s lifelong commitment to the sport.",
      "“Faith Caldwell believed deeply that proper horsemanship begins with education, care, and giving back to the horses and community that sustain us,” said Katherine Thornton, President and Board Chairperson of the Carolina Horse Park Foundation. “As we honor her impact on our grounds, we are bringing that same spirit of generosity and stewardship into our broader mission by aligning with seven exceptional non-profit organizations. CHP is more than 250 acres of preserved open space—it is a platform to help our neighbors thrive.”",
    ],
    partners: [
      { label: "National & Global Leadership", description: "Wounded Warrior Project (veteran support) and Brooke USA (working equine welfare)." },
      { label: "Regional Equine & Veteran Empowerment", description: "Weymouth Center for the Arts & Humanities (equestrian programs) and The Alltru Foundation (female veterans and military families)." },
      { label: "Preserving Sandhills Sporting Heritage", description: "The Hounds Foundation (support and care for the Moore County Hunt hounds)." },
      { label: "Grassroots Community Impact", description: "Upchurch Elementary Family Resource Center (education and youth support) and the Open Door Soup Kitchen (food security in Hoke County)." },
    ],
  },
  {
    category: "In the News",
    publication: "Eventing Nation",
    date: "November 3, 2026",
    dateTime: "2026-11-03",
    title: "Tuesday News & Notes from Kentucky Performance Products",
    image: PROJECT_IMAGE,
    imageAlt: "The 2026 Project campaign artwork",
    summary: [
      "Eventing Nation opened its Tuesday news roundup by highlighting The 2026 Project, a three-week community campaign inviting 2,026 supporters to give $20.26 each in support of Carolina Horse Park.",
      "The coverage recognizes the Park's nearly three-decade role in the equestrian and local communities, and shares how donor raffles, commemorative gifts, and a collective goal of more than $40,000 are helping build momentum for future improvements.",
    ],
    url: ARTICLE_URL,
  },
].sort((a, b) => b.dateTime.localeCompare(a.dateTime));

export function NewsMediaPage() {
  return (
    <div style={{ background: BG }}>
      <SubPageHero
        label="Newsroom"
        title="News & Media"
        subtitle="Coverage, stories, and updates from Carolina Horse Park and the wider equestrian community."
        accentColor={ACCENT}
        bgImage={HERO_IMAGE}
        bgImagePosition="center 42%"
        breadcrumb="News & Media"
        hideBreadcrumb
        overlayOpacity={0.64}
      />

      <PageIntroBlock
        crumbs={[{ label: "About", href: "/about" }, { label: "News & Media" }]}
        tagline="Stories from the Park — and from the publications that cover our community"
        accentColor={ACCENT}
      />

      <section aria-labelledby="news-desk-title" style={{ background: BG, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="flex flex-wrap items-end justify-between gap-5 mb-10">
            <div>
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "12px",
                  color: ACCENT,
                  letterSpacing: "0.24em",
                  textTransform: "uppercase",
                }}
              >
                Latest Coverage
              </span>
              <h2
                id="news-desk-title"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(2rem, 3.5vw, 3rem)",
                  fontWeight: 700,
                  color: HEADING,
                  lineHeight: 1.08,
                  marginTop: "9px",
                }}
              >
                From the News Desk
              </h2>
            </div>
            <div
              className="inline-flex items-center gap-2"
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "12px",
                color: BODY,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              <Newspaper size={14} color={ACCENT} />
              {articles.length + 1} {articles.length === 0 ? "Story" : "Stories"}
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <PlumbAwardAnnouncement />
            {articles.map((article, index) => (
              <motion.article
                key={article.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                viewport={{ once: true }}
                className={article.image ? "grid lg:grid-cols-[0.9fr_1.1fr] overflow-hidden" : "overflow-hidden"}
                style={{
                  background: "#fff",
                  border: `1px solid ${BORDER}`,
                  borderRadius: "12px",
                  boxShadow: "0 14px 38px rgba(26,43,31,0.08)",
                }}
              >
                {article.image && <div className="relative min-h-[300px] lg:min-h-[480px] overflow-hidden" style={{ background: BG2 }}>
                  <img
                    src={article.image}
                    alt={article.imageAlt}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                    style={{ objectPosition: "center center" }}
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(to top, rgba(13,31,16,0.34) 0%, transparent 50%)" }}
                  />
                  <span
                    className="absolute left-5 bottom-5"
                    style={{
                      background: ACCENT,
                      color: "#fff",
                      borderRadius: "4px",
                      padding: "6px 11px",
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "12px",
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                    }}
                  >
                    {article.category}
                  </span>
                </div>}

                <div className="p-7 md:p-10 lg:p-12 flex flex-col justify-center">
                  {article.partners && (
                    <span className="mb-4 self-start rounded bg-[#e8e4d6] px-3 py-1 font-semibold uppercase tracking-wider text-xs text-[#1a2b1f]">
                      {article.category}
                    </span>
                  )}
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-5">
                    <span
                      style={{
                        fontFamily: "'Space Mono', monospace",
                        fontSize: "12px",
                        fontWeight: 700,
                        color: ACCENT,
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                      }}
                    >
                      {article.publication}
                    </span>
                    <span className="inline-flex items-center gap-1.5" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY }}>
                      <CalendarDays size={13} color={ACCENT} />
                      <time dateTime={article.dateTime}>{article.date}</time>
                    </span>
                  </div>

                  <h3
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "clamp(1.65rem, 3vw, 2.45rem)",
                      fontWeight: 700,
                      color: HEADING,
                      lineHeight: 1.15,
                      marginBottom: "22px",
                    }}
                  >
                    {article.title}
                  </h3>
                  {article.subtitle && (
                    <p className="mb-5 text-lg font-semibold" style={{ fontFamily: "'Outfit', sans-serif", color: HEADING }}>
                      {article.subtitle}
                    </p>
                  )}
                  <div className="flow-root">
                    {article.pressPhoto && (
                      <ImageWithFallback
                        src={article.pressPhoto.src}
                        alt={article.pressPhoto.alt}
                        className="mb-4 ml-auto block aspect-[682/987] w-full max-w-54 rounded-lg object-contain md:float-right md:ml-6 md:max-w-66 lg:max-w-78"
                        decoding="async"
                      />
                    )}

                    {article.summary.map((paragraph) => (
                      <p
                        key={paragraph}
                        style={{
                          fontFamily: "'Outfit', sans-serif",
                          fontSize: "15px",
                          color: BODY,
                          lineHeight: 1.82,
                          marginBottom: "14px",
                        }}
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {article.partners && (
                    <div className="space-y-4 text-[15px] leading-relaxed" style={{ fontFamily: "'Outfit', sans-serif", color: BODY }}>
                      <h4 className="text-lg font-semibold" style={{ color: HEADING }}>2027 Charitable Partners</h4>
                      <p>The Park’s new Charitable Partners span national service organizations, equine and animal welfare foundations, and local community essentials:</p>
                      <ul className="list-disc space-y-2 pl-5">
                        {article.partners.map(({ label, description }) => (
                          <li key={label}><strong style={{ color: HEADING }}>{label}:</strong> {description}</li>
                        ))}
                      </ul>
                      <p>Through this initiative, CHP competitors, sponsors, and spectators will see these partners integrated directly into event programming, education, and community outreach throughout the year.</p>
                      <p>
                        For more information on upcoming events, visit{" "}
                        <a href="https://www.carolinahorsepark.com" className="inline-flex min-h-11 items-center rounded-sm font-semibold text-[#1a2b1f] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">
                          www.carolinahorsepark.com
                        </a>.
                      </p>
                    </div>
                  )}

                  {article.url && <>
                  <div className="flex flex-wrap items-center gap-4 mt-5">
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 transition-opacity duration-150 hover:opacity-85"
                      style={{
                        background: ACCENT,
                        color: "#fff",
                        borderRadius: "6px",
                        fontFamily: "'Outfit', sans-serif",
                        fontSize: "12px",
                        fontWeight: 700,
                        letterSpacing: "0.09em",
                        textTransform: "uppercase",
                        textDecoration: "none",
                      }}
                    >
                      Read on Eventing Nation <ExternalLink size={13} />
                    </a>
                  </div>

                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 break-all"
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "12px",
                      color: "rgba(26,43,31,0.78)",
                      lineHeight: 1.6,
                      textDecoration: "none",
                    }}
                  >
                    {article.url}
                  </a>
                  </>}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: DARK, padding: "var(--section-space) 0" }}>
        <div className="max-w-5xl mx-auto px-6 md:px-16">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "12px",
                  color: GOLD,
                  letterSpacing: "0.24em",
                  textTransform: "uppercase",
                }}
              >
                Media Inquiries
              </span>
              <h2
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                  fontWeight: 700,
                  color: "#f0ece0",
                  lineHeight: 1.12,
                  marginTop: "10px",
                }}
              >
                Covering Carolina Horse Park?
              </h2>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: "rgba(240,236,224,0.82)", lineHeight: 1.8, marginTop: "14px" }}>
                Contact our team for background information, interview requests, event details, and approved media resources.
              </p>
            </div>
            <a
              href="mailto:info@carolinahorsepark.com?subject=Media%20Inquiry"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 flex-shrink-0 transition-opacity duration-150 hover:opacity-85"
              style={{
                background: GOLD,
                color: HEADING,
                borderRadius: "6px",
                fontFamily: "'Outfit', sans-serif",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                textDecoration: "none",
              }}
            >
              <Mail size={14} /> Contact the Park
            </a>
          </div>
        </div>
      </section>

      <SponsorsSection />
    </div>
  );
}
