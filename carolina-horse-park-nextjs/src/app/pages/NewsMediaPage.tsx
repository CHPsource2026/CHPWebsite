import { motion } from "motion/react";
import { CalendarDays, ExternalLink, Mail, Newspaper } from "lucide-react";
import { SubPageHero } from "../components/SubPageHero";
import { PageIntroBlock } from "../components/PageIntroBlock";
import { PlumbAwardAnnouncement } from "../components/PlumbAwardAnnouncement";
import { SponsorsSection } from "../components/SponsorsAndFooter";

const ARTICLE_URL = "https://eventingnation.com/tuesday-news-notes-from-kentucky-performance-products-194/";
const HERO_IMAGE = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/CarolinaInternational-087333-1.webp";
const PROJECT_IMAGE = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/10/Youareoneof20261.png";

const ACCENT = "#4a7c59";
const GOLD = "#c9a84c";
const BG = "#f0ece0";
const BG2 = "#e8e4d6";
const DARK = "#0d1f10";
const HEADING = "#1a2b1f";
const BODY = "rgba(26,43,31,0.68)";
const BORDER = "rgba(26,43,31,0.11)";

const articles = [
  {
    category: "In the News",
    publication: "Eventing Nation",
    date: "November 3, 2026",
    title: "Tuesday News & Notes from Kentucky Performance Products",
    image: PROJECT_IMAGE,
    imageAlt: "The 2026 Project campaign artwork",
    summary: [
      "Eventing Nation opened its Tuesday news roundup by highlighting The 2026 Project, a three-week community campaign inviting 2,026 supporters to give $20.26 each in support of Carolina Horse Park.",
      "The coverage recognizes the Park's nearly three-decade role in the equestrian and local communities, and shares how donor raffles, commemorative gifts, and a collective goal of more than $40,000 are helping build momentum for future improvements.",
    ],
    url: ARTICLE_URL,
  },
];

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
                  fontSize: "10px",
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
                fontSize: "10px",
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
                key={article.url}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="grid lg:grid-cols-[0.9fr_1.1fr] overflow-hidden"
                style={{
                  background: "#fff",
                  border: `1px solid ${BORDER}`,
                  borderRadius: "12px",
                  boxShadow: "0 14px 38px rgba(26,43,31,0.08)",
                }}
              >
                <div className="relative min-h-[300px] lg:min-h-[480px] overflow-hidden" style={{ background: BG2 }}>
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
                      fontSize: "9px",
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                    }}
                  >
                    {article.category}
                  </span>
                </div>

                <div className="p-7 md:p-10 lg:p-12 flex flex-col justify-center">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-5">
                    <span
                      style={{
                        fontFamily: "'Space Mono', monospace",
                        fontSize: "10px",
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
                      <time dateTime="2026-11-03">{article.date}</time>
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
                      fontSize: "9px",
                      color: "rgba(26,43,31,0.42)",
                      lineHeight: 1.6,
                      textDecoration: "none",
                    }}
                  >
                    {article.url}
                  </a>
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
                  fontSize: "10px",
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
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: "rgba(240,236,224,0.65)", lineHeight: 1.8, marginTop: "14px" }}>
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
