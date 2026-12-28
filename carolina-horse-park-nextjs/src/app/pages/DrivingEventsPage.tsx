"use client";

import { motion } from "motion/react";
import { Link } from "../compat/navigation";
import { Calendar, Flag, Zap, Target } from "lucide-react";

const ACCENT = "#4a7c59";
const GOLD = "#c9a84c";
const BG = "#f0ece0";
const HEADING = "#1a2b1f";
const BODY = "rgba(26,43,31,0.78)";
const CARD = "#ffffff";
const BORDER = `${ACCENT}35`;

const HERO_IMAGE = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/10/JENSEN-SouthernPinesCDECTDTTraining-003860.webp";
const HISTORY_IMAGE = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/10/Liz-Murray-1.webp";
const EVENT_IMAGE = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/10/WendyOBrien.jpg";
const SPORT_IMAGE = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/10/Deb-Branson-1.webp";

const acknowledgments = [
  { category: "Founding Sponsors:", names: ["Pete and Cathy Thomas", "Robert and Bonnie Caie"] },
  { category: "Cones Sponsor:", names: ["Daniel M. Rosenthal CPA"] },
  { category: "Dressage Sponsor:", names: ["Janet Sidewater"] },
  { category: "Donor:", names: ["Abby Shultis"] },
];

const phases = [
  {
    icon: <Flag size={22} color={ACCENT} />,
    name: "Dressage",
    description:
      "Tests rhythm, obedience and precision in a set pattern.",
  },
  {
    icon: <Zap size={22} color={ACCENT} />,
    name: "Marathon",
    description:
      "The cross-country phase: teams tackle timed obstacles, gates and tight turns.",
  },
  {
    icon: <Target size={22} color={ACCENT} />,
    name: "Cones",
    description:
      "Tests speed and accuracy through tight cones, with penalties for knocking off balls.",
  },
];

const orgs = [
  {
    abbr: "ADS",
    name: "American Driving Society",
    description:
      "A national organization dedicated to promoting and supporting carriage driving in the United States. ADS establishes competition standards, licenses officials, promotes safety and education, and recognizes driving competitions across North America.",
    href: "https://www.americandrivingsociety.org/",
  },
  {
    abbr: "USEF",
    name: "United States Equestrian Federation",
    description:
      "The national governing body for uniting the equestrian community and guarding equestrian sports. It has parallel standards and oversight responsibilities.",
    href: "https://www.usef.org/",
  },
];

export function DrivingEventsPage() {
  return (
    <div style={{ background: BG }}>

      {/* Hero */}
      <div
        className="relative w-full overflow-hidden"
        style={{ paddingTop: "72px", minHeight: "480px", background: "#080a09" }}
      >
        <img
          src={HERO_IMAGE}
          alt="Combined driving competition at Carolina Horse Park"
          className="absolute inset-0 w-full h-full"
          style={{ objectFit: "cover", objectPosition: "center 80%" }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to right, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.42) 60%, rgba(0,0,0,0.18) 100%)" }}
        />
        <div className="absolute inset-0" style={{ background: ACCENT, opacity: 0.12 }} />
        <div className="absolute top-0 inset-x-0 h-1" style={{ background: ACCENT }} />
        <div
          className="absolute left-0 top-1/2 -translate-y-1/2"
          style={{ width: "40%", height: "200%", background: `radial-gradient(ellipse at left center, ${ACCENT}38 0%, transparent 70%)`, pointerEvents: "none" }}
        />

        <div
          className="relative max-w-7xl mx-auto px-8 md:px-16 py-14 flex flex-col justify-end"
          style={{ minHeight: "408px" }}
        >
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <div
              className="inline-flex items-center gap-2 mb-4 px-3 py-1"
              style={{ background: `${ACCENT}22`, border: `1px solid ${ACCENT}55`, borderRadius: "4px" }}
            >
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "#ffffff", letterSpacing: "0.2em", textTransform: "uppercase" }}>
                Combined Driving · Carolina Horse Park
              </span>
            </div>
            <h1
              style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 700, color: "#f0ebe0", lineHeight: 1.05, textShadow: "0 2px 20px rgba(0,0,0,0.4)" }}
            >
              Driving Events
            </h1>
            <p
              className="mt-3"
              style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: "rgba(240,235,224,0.82)", maxWidth: "520px", lineHeight: 1.6 }}
            >
              More than 20 years of combined driving history — and a world-class ADS/USEF CT/CDE returning in April 2027.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Breadcrumb */}
      <div style={{ background: BG, borderBottom: `1px solid ${BORDER}` }}>
        <div
          className="max-w-7xl mx-auto px-6 md:px-16 py-3 flex items-center gap-2"
          style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY }}
        >
          <Link to="/events" style={{ color: ACCENT, textDecoration: "none" }}>Events</Link>
          <span>/</span>
          <span style={{ color: HEADING }}>Driving Events</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 py-8 md:py-10">

        {/* History intro */}
        <div className="mb-8 md:mb-10 grid md:grid-cols-5 gap-8 md:gap-12 items-start">
          <div className="md:col-span-3">
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase" }}>
              20+ Years of History
            </span>
            <h2
              className="mt-3 mb-6"
              style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700, color: HEADING, lineHeight: 1.15 }}
            >
              Combined Driving at the Park
            </h2>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85, marginBottom: "18px" }}>
              Combined driving has been part of Carolina Horse Park&apos;s history for more than 20 years. Through the Southern Pines Combined Driving Event, the Park welcomed drivers from across the country and hosted national championship and international-level competition.
            </p>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85 }}>
              After a pause in major competition, we are working to bring combined driving back to Carolina Horse Park in April 2027.
            </p>
            <a
              href="https://pci.jotform.com/form/262916453518160"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center justify-center px-6 py-3 text-center"
              style={{
                background: ACCENT,
                color: "#ffffff",
                borderRadius: "6px",
                fontFamily: "'Outfit', sans-serif",
                fontSize: "13px",
                fontWeight: 700,
                letterSpacing: "0.06em",
                lineHeight: 1.4,
                textDecoration: "none",
              }}
            >
              Donation &amp; Sponsorship Form for Combined Driving
            </a>
            <section aria-labelledby="driving-donor-acknowledgments" className="mt-6 border-t pt-5" style={{ borderColor: BORDER, color: HEADING }}>
              <h3 id="driving-donor-acknowledgments" className="mb-4 text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
                Thank you to our 2027 Donors and Sponsors:
              </h3>
              <div className="grid gap-x-6 gap-y-4 text-sm leading-relaxed sm:grid-cols-2" style={{ fontFamily: "'Outfit', sans-serif" }}>
                {acknowledgments.map(({ category, names }) => (
                  <div key={category}>
                    <h4 className="mb-1 font-semibold">{category}</h4>
                    <ul role="list">
                      {names.map(name => <li key={name}>{name}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </div>
          <div className="md:col-span-2">
            <figure
              className="mb-6 overflow-hidden"
              style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "8px", boxShadow: "0 2px 14px rgba(26,43,31,0.06)" }}
            >
              <img
                src={HISTORY_IMAGE}
                alt="A pair of horses and carriage navigating a marathon obstacle"
                style={{ width: "100%", aspectRatio: "3 / 2", objectFit: "cover", display: "block" }}
              />
              <figcaption
                className="px-4 py-3"
                style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: BODY, letterSpacing: "0.12em", textTransform: "uppercase" }}
              >
                Photo: Liz Murray
              </figcaption>
            </figure>
            <div
              className="p-8"
              style={{ background: CARD, border: `1px solid ${BORDER}`, borderLeft: `4px solid ${GOLD}`, borderRadius: "8px", boxShadow: "0 2px 14px rgba(26,43,31,0.06)" }}
            >
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: GOLD, letterSpacing: "0.2em", textTransform: "uppercase" }}>
                Coming April 2027
              </span>
              <h3
                className="mt-2 mb-4"
                style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", fontWeight: 700, color: HEADING, lineHeight: 1.2 }}
              >
                Investment &amp; Return
              </h3>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: BODY, lineHeight: 1.75 }}>
                Bringing combined driving back requires building new obstacles, upgrading competition rings, preparing the grounds, and investing in the equipment and facilities needed to host a safe, successful world-class driving event.
              </p>
            </div>
          </div>
        </div>

        {/* 2027 Event */}
        <div
          className="mb-8 md:mb-10 p-6 md:p-10"
          style={{ background: HEADING, borderRadius: "10px" }}
        >
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase", opacity: 0.8 }}>
            April 30 – May 2, 2027
          </span>
          <h2
            className="mt-3 mb-4"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.2 }}
          >
            2027 Carolina Horse Park Combined Driving Competition
          </h2>
          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: "rgba(240,236,224,0.75)", lineHeight: 1.8, maxWidth: "780px", marginBottom: "28px" }}>
            The April 30–May 2, 2027, Carolina Horse Park CT/CDE will be recognized by both the American Driving Society (ADS) and United States Equestrian Federation (USEF). The event will welcome competitors of all levels, from Training level through athletes preparing for World Championship competition.
          </p>

          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: "rgba(240,236,224,0.75)", lineHeight: 1.8, maxWidth: "780px", marginBottom: "36px" }}>
            Uniting the two governing organizations at the Carolina Horse Park CDE brings unique collaboration back to the driving equestrian discipline. The Carolina Horse Park is proud of its long history with the driving community and looks forward to welcoming drivers back.
          </p>

          <figure
            className="relative mb-10 overflow-hidden"
            style={{ border: "1px solid rgba(174,207,138,0.2)", borderRadius: "8px" }}
          >
            <img
              src={EVENT_IMAGE}
              alt="A four-in-hand horse team competing in combined driving"
              style={{ width: "100%", aspectRatio: "16 / 7", objectFit: "cover", objectPosition: "center 48%", display: "block" }}
            />
            <figcaption
              className="absolute bottom-0 right-0 px-4 py-2"
              style={{ background: "rgba(12,20,15,0.78)", fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "rgba(240,236,224,0.8)", letterSpacing: "0.12em", textTransform: "uppercase" }}
            >
              Photo: Wendy O&apos;Brien
            </figcaption>
          </figure>

          <div className="grid sm:grid-cols-2 gap-5">
            {orgs.map((org, i) => (
              <motion.div
                key={org.abbr}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                viewport={{ once: true }}
                style={{ background: "rgba(174,207,138,0.08)", border: "1px solid rgba(174,207,138,0.2)", borderRadius: "8px", padding: "24px 28px" }}
              >
                <div
                  style={{ fontFamily: "'Space Mono', monospace", fontSize: "13px", fontWeight: 700, color: ACCENT, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "8px" }}
                >
                  {org.abbr}
                </div>
                <div
                  style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.05rem", fontWeight: 700, color: "#f0ece0", lineHeight: 1.3, marginBottom: "10px" }}
                >
                  {org.name}
                </div>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "rgba(240,236,224,0.82)", lineHeight: 1.7 }}>
                  {org.description}
                </p>
                <a
                  href={org.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: "inline-block", marginTop: "12px", fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: ACCENT, textDecoration: "underline" }}
                >
                  Learn more →
                </a>
              </motion.div>
            ))}
          </div>
        </div>

        {/* About Combined Driving */}
        <div className="mb-8 md:mb-10">
          <div className="mb-6 md:mb-8 grid md:grid-cols-5 gap-8 md:gap-12 items-center">
            <div className="md:col-span-3">
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase" }}>
                The Sport
              </span>
              <h2
                className="mt-3 mb-6"
                style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.4rem)", fontWeight: 700, color: HEADING, lineHeight: 1.15 }}
              >
                Combined Driving
              </h2>
              <p
                style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85 }}
              >
                Combined driving competitions emerged from the three phases of the Eventing equestrian discipline. A driver competes with a horse or pony — or a pair or team — hitched to a carriage through three distinct phases. The lowest combined score across all phases wins. The sport ranges from introductory levels through international FEI competition, with singles, pairs and four-in-hand teams.
              </p>
            </div>
            <figure
              className="md:col-span-2 overflow-hidden"
              style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "8px", boxShadow: "0 2px 14px rgba(26,43,31,0.06)" }}
            >
              <img
                src={SPORT_IMAGE}
                alt="A horse and carriage team racing through a marathon obstacle"
                style={{ width: "100%", aspectRatio: "3 / 2", objectFit: "cover", display: "block" }}
              />
              <figcaption
                className="px-4 py-3"
                style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: BODY, letterSpacing: "0.12em", textTransform: "uppercase" }}
              >
                Photo: Deb Branson
              </figcaption>
            </figure>
          </div>

          <div className="grid md:grid-cols-3 gap-4 md:gap-5">
            {phases.map((phase, i) => (
              <motion.div
                key={phase.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-5 md:p-6"
                style={{ background: CARD, border: `1px solid ${BORDER}`, borderTop: `3px solid ${ACCENT}`, borderRadius: "8px", boxShadow: "0 2px 14px rgba(26,43,31,0.06)" }}
              >
                <div className="mb-3 flex items-center gap-3">
                  <div aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-md" style={{ background: `${ACCENT}15` }}>
                    {phase.icon}
                  </div>
                  <span className="text-xs tracking-wider" style={{ fontFamily: "'Space Mono', monospace", color: HEADING }}>
                    Phase {i + 1}
                  </span>
                </div>
                <h3
                  style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.25rem", fontWeight: 700, color: HEADING, marginBottom: "10px", lineHeight: 1.2 }}
                >
                  {phase.name}
                </h3>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: HEADING, lineHeight: 1.6 }}>
                  {phase.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-between gap-6 p-8 md:p-10"
          style={{ background: CARD, border: `1px solid ${BORDER}`, borderLeft: `4px solid ${ACCENT}`, borderRadius: "8px" }}
        >
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.25rem", fontWeight: 700, color: HEADING, marginBottom: "6px" }}>
              Stay Updated on Driving Events
            </div>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: BODY, lineHeight: 1.6 }}>
              Check the full event calendar or get in touch with our team for updates on the 2027 CT/CDE.
            </p>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <Link
              to="/events"
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "10px 20px", background: ACCENT, color: "#fff", borderRadius: "5px", fontFamily: "'Outfit', sans-serif", fontSize: "14px", fontWeight: 600, textDecoration: "none", letterSpacing: "0.02em" }}
            >
              <Calendar size={15} />
              View Calendar
            </Link>
            <Link
              to="/contact"
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "10px 20px", background: "transparent", color: ACCENT, border: `1px solid ${ACCENT}`, borderRadius: "5px", fontFamily: "'Outfit', sans-serif", fontSize: "14px", fontWeight: 600, textDecoration: "none" }}
            >
              Contact Us
            </Link>
          </div>
        </motion.div>

      </div>
    </div>
  );
}

export default DrivingEventsPage;
