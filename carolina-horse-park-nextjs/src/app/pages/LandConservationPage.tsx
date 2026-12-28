"use client";

import { motion } from "motion/react";
import { Leaf, Flame, TreePine, Sprout, Users, ExternalLink } from "lucide-react";
import { SubPageHero } from "../components/SubPageHero";
import { PageIntroBlock } from "../components/PageIntroBlock";

const ACCENT  = "#aecf8a";
const BG      = "#f0ece0";
const BG2     = "#e8e4d6";
const DARK    = "#0d1f10";
const HEADING = "#1a2b1f";
const BODY    = "rgba(26,43,31,0.78)";
const GOLD    = "#c9a84c";

const imgHero    = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-09-18-at-12.53.46-PM.webp";
const imgPines   = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-09-18-at-12.53.03-PM.webp";
const imgBurn    = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-09-18-at-12.52.55-PM.webp";
const imgSeedling = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-09-18-at-12.52.40-PM.webp";

const timeline = [
  {
    year: "2020",
    title: "Grant Secured & Harvest",
    body: "Carolina Horse Park partnered with David Halley of True North Forest Management Services to secure a conservation grant. Existing loblolly pine was harvested from 37.5 acres to prepare the land for native species restoration.",
    icon: <Leaf size={18} color={ACCENT} />,
    img: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-09-18-at-12.52.48-PM.webp",
  },
  {
    year: "2021",
    title: "Site Preparation",
    body: "Herbicide treatments were applied to suppress competing vegetation — primarily broom sedge and hardwood sprouts — that would otherwise crowd out the slow-establishing longleaf pine seedlings.",
    icon: <Sprout size={18} color={ACCENT} />,
    img: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-09-18-at-12.52.31-PM.webp",
  },
  {
    year: "2022",
    title: "Longleaf Seedlings Planted",
    body: "Over 37.5 acres, longleaf pine seedlings were hand-planted. In their \"grass stage,\" these seedlings invest years building a deep taproot before putting on visible height — a crucial adaptation for fire survival.",
    icon: <TreePine size={18} color={GOLD} />,
    img: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-09-18-at-12.53.53-PM.webp",
  },
  {
    year: "2025",
    title: "First Prescribed Burn",
    body: "In partnership with the Sandhills Prescribed Burn Association and US Fish & Wildlife Service, CHP conducted its first prescribed burn — reintroducing the natural fire cycle that longleaf pine forests depend on to thrive.",
    icon: <Flame size={18} color="#e07a30" />,
    img: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-09-18-at-12.53.35-PM.webp",
  },
];

const ecosystemFacts = [
  {
    stat: "92M",
    label: "Historical Acres",
    detail: "Longleaf pine once blanketed 92 million acres from Virginia to Texas — the dominant forest of the American Southeast.",
  },
  {
    stat: "<3%",
    label: "Remaining Today",
    detail: "Fewer than 3 million acres survive today, making longleaf pine one of the most endangered ecosystems in North America.",
  },
  {
    stat: "250+",
    label: "Years Lifespan",
    detail: "Pinus palustris can live for more than 250 years, developing into towering old-growth trees that host extraordinary biodiversity.",
  },
  {
    stat: "37.5",
    label: "Acres at CHP",
    detail: "Carolina Horse Park is actively restoring 37.5 acres — joining a growing network of landowners bringing this ecosystem back.",
  },
];

const partners = [
  { name: "True North Forest Management Services", url: "https://www.truenorthforestry.biz", note: "Grant procurement & restoration management" },
  { name: "NC Wildlife Federation", url: null, note: "Conservation planning & technical support" },
  { name: "Sandhills Prescribed Burn Association", url: null, note: "Fire management & prescribed burns" },
  { name: "US Fish & Wildlife Service", url: null, note: "Federal partnership & habitat guidance" },
];

export function LandConservationPage() {
  return (
    <div style={{ background: BG }}>
      <SubPageHero
        label="About CHP"
        title="Land Conservation"
        subtitle="317 acres of Sandhills terrain held in stewardship for horses, wildlife, and generations to come."
        bgImage={imgHero}
        bgImagePosition="center bottom"
        accentColor={ACCENT}
        overlayOpacity={0.55}
        minHeight="480px"
      />

      <PageIntroBlock
        crumbs={[{ label: "About", href: "/about" }, { label: "Land Conservation" }]}
        tagline="Carolina Horse Park is more than an equestrian venue — it is a working example of what intentional land stewardship looks like, from planned conservation easements to active restoration of one of North America's most endangered ecosystems."
        accentColor={ACCENT}
      />

      {/* ── Stats strip ── */}
      <section style={{ background: DARK, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: "317", label: "Protected Acres" },
              { value: "37.5", label: "LongLeaf Pine Restoration Acres" },
              { value: "2020", label: "Restoration Began" },
              { value: "5", label: "Partner Organizations" },
            ].map((s) => (
              <div key={s.label} className="p-6 text-center" style={{ background: "rgba(174,207,138,0.07)", border: `1px solid ${ACCENT}25`, borderRadius: "8px" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "32px", fontWeight: 700, color: ACCENT, lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: "rgba(240,236,224,0.82)", marginTop: "8px", textTransform: "uppercase", letterSpacing: "0.08em" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Longleaf Pine Restoration ── */}
      <section style={{ background: BG, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: HEADING, letterSpacing: "0.2em", textTransform: "uppercase", opacity: 0.5 }}>Restoration Project</span>
              <h2 className="mt-3 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1 }}>
                Longleaf Pine on Carolina Horse Park
              </h2>
              <p className="mb-5" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85 }}>
                North Carolina was once home to vast longleaf pine forests — a fire-adapted ecosystem of extraordinary ecological value. Beginning in 2020, Carolina Horse Park partnered with David Halley of{" "}
                <a href="https://www.truenorthforestry.biz" target="_blank" rel="noopener noreferrer"
                  style={{ color: HEADING, fontWeight: 600, textDecoration: "underline", textDecorationColor: `${ACCENT}60` }}>
                  True North Forest Management Services
                </a>{" "}
                to secure a grant and restore 37.5 acres of CHP land to its native longleaf pine heritage.
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85 }}>
                This multi-year effort involves harvesting non-native loblolly pine, preparing the soil, hand-planting longleaf seedlings, and reintroducing prescribed fire — the natural process that longleaf forests have depended on for thousands of years.
              </p>
            </div>
            <div className="rounded-xl overflow-hidden" style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}>
              <img src={imgPines} alt="Longleaf pine forest" className="w-full h-full object-cover" style={{ maxHeight: "420px" }} />
            </div>
          </div>

          {/* Timeline — horizontal scroll track */}
          <div className="mt-16">
            <h3 className="mb-10" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700, color: HEADING }}>
              Restoration Timeline
            </h3>

            {/* Scroll container — negative margin bleeds past section padding on mobile */}
            <div style={{
              overflowX: "auto",
              overflowY: "visible",
              WebkitOverflowScrolling: "touch",
              scrollSnapType: "x mandatory",
              paddingBottom: "16px",
              marginLeft: "-8px",
              marginRight: "-8px",
              paddingLeft: "8px",
              paddingRight: "8px",
            }}>
              {/* Inner flex row — align-items stretch so all cards share the tallest height */}
              <div style={{ display: "flex", alignItems: "stretch", gap: "0", minWidth: "max-content", position: "relative" }}>

                {/* Connecting line drawn between first and last dot center */}
                <div style={{
                  position: "absolute",
                  top: "30px",
                  left: "148px",
                  right: "148px",
                  height: "2px",
                  background: `linear-gradient(to right, ${ACCENT}50, ${ACCENT}90, ${ACCENT}50)`,
                  zIndex: 0,
                  pointerEvents: "none",
                }} />

                {timeline.map((item) => (
                  <div
                    key={item.year}
                    style={{
                      width: "280px",
                      flexShrink: 0,
                      scrollSnapAlign: "start",
                      paddingRight: "24px",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    {/* Year label + dot */}
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "20px", position: "relative", zIndex: 1 }}>
                      <span style={{
                        fontFamily: "'Space Mono', monospace",
                        fontSize: "12px",
                        fontWeight: 700,
                        color: GOLD,
                        letterSpacing: "0.06em",
                        marginBottom: "8px",
                        display: "block",
                      }}>{item.year}</span>
                      <div style={{
                        width: "18px",
                        height: "18px",
                        borderRadius: "50%",
                        background: DARK,
                        border: `3px solid ${ACCENT}`,
                        boxShadow: `0 0 0 5px ${ACCENT}18`,
                        flexShrink: 0,
                      }} />
                    </div>

                    {/* Detail card — flex column so image is always at the bottom */}
                    <div style={{
                      background: BG2,
                      borderRadius: "10px",
                      border: `1px solid ${ACCENT}28`,
                      display: "flex",
                      flexDirection: "column",
                      flex: 1,
                      overflow: "hidden",
                    }}>
                      <div style={{ padding: "18px 18px 16px", flex: 1 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
                          <div style={{
                            width: "34px", height: "34px", borderRadius: "50%",
                            background: DARK, display: "flex", alignItems: "center",
                            justifyContent: "center", flexShrink: 0,
                          }}>
                            {item.icon}
                          </div>
                          <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", fontWeight: 700, color: HEADING, lineHeight: 1.2 }}>{item.title}</h4>
                        </div>
                        <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, lineHeight: 1.72 }}>{item.body}</p>
                      </div>
                      {/* Card image — pinned to bottom */}
                      <div style={{ height: "160px", overflow: "hidden", flexShrink: 0 }}>
                        <img
                          src={item.img}
                          alt={item.title}
                          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Scroll hint — only visible on smaller screens */}
            <p className="md:hidden mt-3" style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: BODY, opacity: 0.5, letterSpacing: "0.1em", textTransform: "uppercase" }}>
              ← scroll to explore →
            </p>
          </div>
        </div>
      </section>

      {/* ── Fire & Future ── */}
      <section style={{ background: DARK, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="rounded-xl overflow-hidden order-2 md:order-1" style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.3)" }}>
              <img src={imgBurn} alt="Prescribed fire management" className="w-full object-cover" style={{ maxHeight: "400px" }} />
            </div>
            <div className="order-1 md:order-2">
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase" }}>Fire Ecology</span>
              <h2 className="mt-3 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.1 }}>
                The Role of Fire
              </h2>
              <p className="mb-5" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: "rgba(240,236,224,0.75)", lineHeight: 1.85 }}>
                Longleaf pine is among nature's most fire-adapted species. Its thick, plated bark resists low-intensity ground fires, while competing hardwoods are knocked back — giving longleaf the advantage it needs to dominate. Without periodic fire, the forest understory fills in and longleaf seedlings fail to establish.
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: "rgba(240,236,224,0.75)", lineHeight: 1.85 }}>
                In 2025, CHP conducted its first prescribed burn on the restoration acreage — a milestone that marks the beginning of a new, self-sustaining fire cycle on the property. These burns will be repeated on a 2–3 year rotation, mimicking the natural rhythms that shaped this landscape for millennia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── About the Longleaf Pine Ecosystem ── */}
      <section style={{ background: BG2, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="max-w-2xl mb-14">
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: HEADING, letterSpacing: "0.2em", textTransform: "uppercase", opacity: 0.5 }}>Ecosystem Background</span>
            <h2 className="mt-3 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1 }}>
              About the Longleaf Pine
            </h2>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85 }}>
              <em>Pinus palustris</em> — the longleaf pine — is the keystone species of one of the most biodiverse ecosystems in temperate North America. It shares its habitat with hundreds of plant species, the endangered red-cockaded woodpecker, gopher tortoises, and more. Restoring it is an act of ecological recovery at scale.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-5 mb-14">
            {ecosystemFacts.map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="p-6"
                style={{ background: BG, borderRadius: "10px", border: `1px solid ${ACCENT}30` }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "34px", fontWeight: 700, color: HEADING, lineHeight: 1 }}>{f.stat}</div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: GOLD, textTransform: "uppercase", letterSpacing: "0.1em", marginTop: "4px", marginBottom: "10px" }}>{f.label}</div>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, lineHeight: 1.65 }}>{f.detail}</p>
              </motion.div>
            ))}
          </div>

          {/* Grass stage callout */}
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 700, color: HEADING }}>The "Grass Stage"</h3>
              <p className="mb-4" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, lineHeight: 1.8 }}>
                Young longleaf pines spend their first several years in a unique "grass stage" — a dense rosette of long green needles at ground level. During this phase the seedling pours all of its energy into growing a deep taproot, sometimes reaching six feet underground before the tree grows even one inch in height.
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, lineHeight: 1.8 }}>
                This remarkable adaptation makes the grass-stage seedling nearly immune to ground fires — the very fires that clear competition and allow longleaf to eventually rocket upward at a growth rate that outpaces surrounding hardwoods. It is a strategy built on patience, and it works.
              </p>
            </div>
            <div className="rounded-xl overflow-hidden" style={{ boxShadow: "0 6px 24px rgba(0,0,0,0.1)" }}>
              <img src={imgSeedling} alt="Pine seedlings in grass stage" className="w-full object-cover" style={{ maxHeight: "340px" }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── Partners ── */}
      <section style={{ background: DARK, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="text-center mb-12">
            <Users size={24} color={ACCENT} style={{ margin: "0 auto 12px" }} />
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.5rem, 2.5vw, 2rem)", fontWeight: 700, color: "#f0ece0" }}>Conservation Partners</h2>
            <p className="mt-3 max-w-xl mx-auto" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: "rgba(240,236,224,0.82)", lineHeight: 1.7 }}>
              This restoration work is made possible through collaboration with organizations that bring expertise, resources, and shared commitment to the Sandhills landscape.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {partners.map((p) => (
              <div key={p.name} className="flex items-start gap-4 p-5" style={{ background: "rgba(174,207,138,0.06)", border: `1px solid ${ACCENT}20`, borderRadius: "8px" }}>
                <Leaf size={16} color={ACCENT} style={{ flexShrink: 0, marginTop: "3px" }} />
                <div>
                  {p.url ? (
                    <a href={p.url} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1"
                      style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", fontWeight: 600, color: "#f0ece0", textDecoration: "none" }}>
                      {p.name} <ExternalLink size={12} style={{ opacity: 0.5 }} />
                    </a>
                  ) : (
                    <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", fontWeight: 600, color: "#f0ece0" }}>{p.name}</div>
                  )}
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "rgba(240,236,224,0.82)", marginTop: "3px" }}>{p.note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Closing CTA ── */}
      <section style={{ background: BG, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16 text-center">
          <h2 className="mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.5rem, 2.5vw, 2.2rem)", fontWeight: 700, color: HEADING }}>
            The Future Forest
          </h2>
          <p className="max-w-2xl mx-auto mb-8" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85 }}>
            As the longleaf seedlings at Carolina Horse Park exit the grass stage and begin their upward growth, these 37.5 acres will develop into an open, park-like forest of towering pines, a rich native understory, and habitat for species that once defined the Sandhills. It is a gift to the future — from the land, and to it.
          </p>
          <a
            href="https://www.truenorthforestry.biz"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              background: DARK,
              color: ACCENT,
              fontFamily: "'Outfit', sans-serif",
              fontSize: "14px",
              fontWeight: 600,
              letterSpacing: "0.05em",
              padding: "14px 32px",
              borderRadius: "6px",
              textDecoration: "none",
            }}>
            Learn About True North Forest Management
          </a>
        </div>
      </section>

      {/* ── FORCES ── */}
      <section style={{ background: BG2, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: HEADING, letterSpacing: "0.2em", textTransform: "uppercase", opacity: 0.5 }}>Conservation Initiative</span>
              <h2 className="mt-3 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1 }}>
                What Is FORCES?
              </h2>
              <p className="mb-5" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85 }}>
                <strong style={{ color: HEADING }}>FORCES</strong> stands for <em>Forest Opportunities for Resource Conservation and Environmental Security</em>. Rather than a single organization, it is a joint, voluntary conservation initiative managed by the North Carolina Sentinel Landscapes Partnership.
              </p>
              <p className="mb-8" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85 }}>
                The program works directly with private woodland owners located near military installations to help them maintain and conserve active working forests. This protects natural habitats and critical resources while simultaneously preventing urban encroachment that would otherwise restrict vital military training airspace and zones.
              </p>
              <h3 className="mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 700, color: HEADING }}>Partner Agencies</h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
                {[
                  "North Carolina Forest Service (N.C. Department of Agriculture)",
                  "U.S. Marine Corps Installations East",
                  "U.S. Army",
                  "North Carolina Wildlife Resources Commission",
                  "U.S. Forest Service (USDA)",
                ].map((agency) => (
                  <li key={agency} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                    <Leaf size={14} color={ACCENT} style={{ flexShrink: 0, marginTop: "4px" }} />
                    <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: BODY, lineHeight: 1.6 }}>{agency}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl overflow-hidden" style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}>
              <img
                src="https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/IMG_9612-1-scaled.webp"
                alt="FORCES conservation sign"
                className="w-full block"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
