"use client";

import { motion } from "motion/react";
import { ArrowRight, ExternalLink, HeartHandshake, Shield, Trophy } from "lucide-react";
import { SubPageHero } from "../components/SubPageHero";
import { SponsorsSection } from "../components/SponsorsAndFooter";

const BG = "#f0ece0";
const PAPER = "#faf8f2";
const DARK = "#0d1f10";
const INK = "#1a2b1f";
const BODY = "rgba(26,43,31,0.78)";
const GREEN = "#aecf8a";
const GOLD = "#c9a84c";

type Partner = {
  name: string;
  logo: string;
  website?: string;
  description: string;
  logoStyle?: React.CSSProperties;
  logoBackground?: string;
};

type ImpactGroup = {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  color: string;
  icon: React.ReactNode;
  partners: Partner[];
};

const impactGroups: ImpactGroup[] = [
  {
    id: "equestrian",
    eyebrow: "Horses · Heritage · Culture",
    title: "The Equestrian Community",
    intro:
      "These partners protect the animals, traditions, and cultural life that make the Sandhills an exceptional place to live, ride, and gather.",
    color: "#52733d",
    icon: <Trophy size={19} />,
    partners: [
      {
        name: "Brooke USA",
        logo: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/11/BrookeUSA-NewLogo26Tagline.jpg",
        website: "https://www.brookeusa.org/",
        description:
          "Brooke USA improves the health and welfare of working horses, donkeys, and mules—and the lives of the families who depend on them. Supporting that work extends the Park’s commitment to equine well-being beyond competition, connecting our local horse community with a global effort rooted in humane care, education, and lasting opportunity.",
      },
      {
        name: "Weymouth Center for the Arts & Humanities",
        logo: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/11/weymouth.jpeg",
        website: "https://weymouthcenter.org/",
        description:
          "Weymouth Center preserves a landmark Sandhills estate while opening it to literature, music, and the arts. Its historic ties to the Boyd family and the beginnings of Moore County Hounds make it a natural regional partner—uniting heritage, conservation, creativity, and community access in the same spirit that guides the Park’s stewardship in neighboring Hoke County.",
      },
      {
        name: "Moore County Hounds",
        logo: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/11/MCH-Logo-lg.png",
        website: "https://moorecountyhounds.com/",
        description:
          "Founded in 1914, Moore County Hounds is North Carolina’s oldest recognized pack of foxhounds. Its enduring traditions of horsemanship, land access, volunteerism, and fellowship reflect the living equestrian heritage of the Sandhills. Our support helps keep that heritage visible and welcoming for future generations across our region.",
        logoStyle: { maxHeight: "150px" },
      },
    ],
  },
  {
    id: "military",
    eyebrow: "Service · Strength · Leadership",
    title: "Our Military Community",
    intro:
      "With Fort Bragg close by, service members, veterans, and military families are inseparable from the community Carolina Horse Park calls home.",
    color: "#315b78",
    icon: <Shield size={19} />,
    partners: [
      {
        name: "Wounded Warrior Project",
        logo: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/WWP23-20th-Logo-Vertical-3C-main_rev.jpg",
        website: "https://www.woundedwarriorproject.org/",
        description:
          "Wounded Warrior Project serves post-9/11 veterans, service members, and their families through mental and physical wellness, connection, career support, and advocacy. In a region shaped by Fort Bragg, this partnership honors neighbors whose service continues long after deployment and reinforces the Park as a place of welcome, community, and belonging.",
        logoStyle: { maxHeight: "158px" },
      },
      {
        name: "ALLTRU",
        logo: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/11/ALLTRU_LOGO@2x.webp",
        website: "https://alltru.com/",
        description:
          "Forged in sacrifice and led by women of the Special Operations community, ALLTRU empowers leaders of character and action while advancing women’s role in preventing and resolving conflict. Their work resonates deeply here, where many active-duty and retired Special Operations women live, lead, and raise families in the communities surrounding the Park.",
        logoBackground: "#050505",
      },
    ],
  },
  {
    id: "hoke-county",
    eyebrow: "Education · Nourishment · Opportunity",
    title: "Hoke County at Home",
    intro:
      "Our impact begins at home. These relationships respond to immediate needs in Raeford while investing in the long-term strength of Hoke County.",
    color: "#9a6639",
    icon: <HeartHandshake size={19} />,
    partners: [
      {
        name: "Upchurch Elementary School",
        logo: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/11/upchurch.jpeg",
        website: "https://ues.hcs.k12.nc.us/",
        description:
          "Upchurch Elementary describes itself as a trusted community partner where students can become dreamers, thinkers, and achievers. As one of the area’s most economically challenged schools, it is a vital focus for the Park’s local outreach. Our relationship is designed to broaden horizons, create meaningful experiences, and help ensure every child has support to thrive.",
      },
      {
        name: "Hoke County Open Door Soup Kitchen",
        logo: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/11/HokeCountySoupKitchen.jpeg",
        description:
          "The Hoke County Open Door Soup Kitchen meets one of our home county’s most urgent needs: reliable access to food. Supporting its fight against hunger is direct, practical service to our neighbors in Raeford—and an expression of the Foundation’s belief that a strong community cares for people both inside and beyond the Park’s gates.",
      },
    ],
  },
];

const impactStats = [
  { value: "317", label: "Protected acres" },
  { value: "42+", label: "Events each year" },
  { value: "2,000+", label: "Students reached annually" },
  { value: "200+", label: "Event volunteers" },
  { value: "$200M+", label: "Economic impact since 1998" },
];

function PartnerCard({ partner, color, index }: { partner: Partner; color: string; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.08, 0.16) }}
      viewport={{ once: true, margin: "-60px" }}
      className="group overflow-hidden"
      style={{
        background: PAPER,
        border: `1px solid ${color}2e`,
        borderRadius: "14px",
        boxShadow: "0 14px 42px rgba(13,31,16,0.06)",
      }}
    >
      <div
        className="flex items-center justify-center px-8 py-7"
        style={{ height: "210px", background: partner.logoBackground ?? "#fff", borderBottom: `1px solid ${color}24` }}
      >
        <img
          src={partner.logo}
          alt={`${partner.name} logo`}
          loading="lazy"
          style={{ width: "100%", maxWidth: "310px", maxHeight: "132px", objectFit: "contain", ...partner.logoStyle }}
        />
      </div>
      <div className="p-7 md:p-8">
        <h3
          className="mb-4"
          style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700, color: INK, lineHeight: 1.2 }}
        >
          {partner.name}
        </h3>
        <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: BODY, lineHeight: 1.82 }}>
          {partner.description}
        </p>
        {partner.website && (
          <a
            href={partner.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-6"
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "12px",
              fontWeight: 700,
              color,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              textDecoration: "none",
            }}
          >
            Visit organization <ExternalLink size={13} />
          </a>
        )}
      </div>
    </motion.article>
  );
}

export function FoundationImpactPage() {
  return (
    <div style={{ background: BG }}>
      <SubPageHero
        label="Foundation Impact · 2027"
        title="Purpose Beyond the Finish Line"
        subtitle="Seven charitable partners. Three areas of focus. One shared commitment to horses, service, and our neighbors."
        accentColor={GREEN}
        bgImage="https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/747099275_991864390492007_2070828986992456956_n.webp"
        bgImagePosition="center 38%"
        breadcrumb="About / Foundation Impact"
        overlayOpacity={0.62}
        minHeight="430px"
      />

      <section style={{ background: PAPER, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-14 lg:gap-20 items-start">
            <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "#52733d", letterSpacing: "0.22em", textTransform: "uppercase" }}>
                Our charitable mission
              </span>
              <h2
                className="mt-4 mb-6"
                style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3.4rem)", color: INK, fontWeight: 700, lineHeight: 1.06 }}
              >
                A park built to serve.
              </h2>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "17px", color: BODY, lineHeight: 1.9 }}>
                Carolina Horse Park Foundation’s mission reaches beyond hosting exceptional equestrian sport. As a 501(c)(3) rooted in Raeford, we believe our land, events, and community can create a wider circle of good. In 2027, we are proud to direct support toward seven organizations whose work reflects the values at the heart of the Park.
              </p>
            </motion.div>
            <div className="p-8 md:p-10" style={{ background: DARK, borderRadius: "14px", borderTop: `4px solid ${GOLD}` }}>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.25rem, 2vw, 1.6rem)", color: "#f0ece0", fontStyle: "italic", lineHeight: 1.65 }}>
                “Deliver an exceptional experience for equestrian sport, creating a sustainable legacy for horses, our community, and the land.”
              </p>
              <p className="mt-5" style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: GREEN, letterSpacing: "0.2em", textTransform: "uppercase" }}>
                Carolina Horse Park mission
              </p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: DARK, padding: "54px 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-px" style={{ background: "rgba(174,207,138,0.2)" }}>
            {impactStats.map((stat) => (
              <div key={stat.label} className="text-center px-3 py-7" style={{ background: DARK }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.7rem, 3vw, 2.35rem)", fontWeight: 700, color: GREEN }}>{stat.value}</div>
                <div className="mt-2" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: "rgba(240,236,224,0.82)", textTransform: "uppercase", letterSpacing: "0.08em" }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {impactGroups.map((group, groupIndex) => (
        <section
          key={group.id}
          id={group.id}
          style={{ background: groupIndex % 2 === 0 ? BG : "#e7e5dc", padding: "var(--section-space) 0" }}
        >
          <div className="max-w-7xl mx-auto px-6 md:px-16">
            <div className="grid lg:grid-cols-[0.72fr_1.28fr] gap-10 lg:gap-16 items-end mb-12">
              <div>
                <div className="flex items-center gap-3 mb-5" style={{ color: group.color }}>
                  <span className="flex items-center justify-center" style={{ width: "38px", height: "38px", border: `1px solid ${group.color}50`, borderRadius: "50%" }}>{group.icon}</span>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", letterSpacing: "0.19em", textTransform: "uppercase" }}>{group.eyebrow}</span>
                </div>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3.25rem)", color: INK, fontWeight: 700, lineHeight: 1.08 }}>{group.title}</h2>
              </div>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85, maxWidth: "680px" }}>{group.intro}</p>
            </div>
            <div className={`grid gap-6 ${group.partners.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2 max-w-4xl"}`}>
              {group.partners.map((partner, index) => (
                <PartnerCard key={partner.name} partner={partner} color={group.color} index={index} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="relative overflow-hidden" style={{ background: DARK, padding: "var(--section-space) 0" }}>
        <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 80% 30%, ${GREEN}1c, transparent 45%)` }} />
        <div className="relative max-w-4xl mx-auto px-6 md:px-16 text-center">
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: GREEN, letterSpacing: "0.22em", textTransform: "uppercase" }}>Help deepen our impact</span>
          <h2 className="mt-4 mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3.25rem)", color: "#f0ece0", fontWeight: 700, lineHeight: 1.08 }}>
            Stronger together, right here at home.
          </h2>
          <p className="mx-auto mb-8" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: "rgba(240,236,224,0.82)", lineHeight: 1.8, maxWidth: "650px" }}>
            Your support helps Carolina Horse Park sustain world-class sport, protect the land, and invest in organizations serving Hoke County and the greater Sandhills.
          </p>
          <a
            href="/support/donor"
            className="inline-flex items-center gap-2"
            style={{ background: GREEN, color: DARK, padding: "14px 28px", borderRadius: "6px", fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 700, textDecoration: "none", textTransform: "uppercase", letterSpacing: "0.08em" }}
          >
            Support the Foundation <ArrowRight size={15} />
          </a>
        </div>
      </section>

      <SponsorsSection />
    </div>
  );
}
