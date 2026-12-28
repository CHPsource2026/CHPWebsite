"use client";

import { motion } from "motion/react";
import {
  MapPin, Users, DollarSign, Heart, Download,
  Leaf, Trophy, Shield,
} from "lucide-react";
import { SubPageHero } from "../components/SubPageHero";
import { PageIntroBlock } from "../components/PageIntroBlock";

const imgMaintenance  = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Maintenance-1.jpg";
const imgGrounds1     = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-09-18-at-6.18.34-AM.webp";
const imgGrounds2     = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-09-18-at-6.15.58-AM.webp";

const ACCENT  = "#4a7c59";
const BG      = "#f0ece0";
const BG2     = "#e8e4d6";
const DARK    = "#0d1f10";
const HEADING = "#1a2b1f";
const BODY    = "rgba(26,43,31,0.78)";
const CARD    = "#ffffff";
const BORDER  = `${ACCENT}30`;
const GOLD    = "#c9a84c";

const pillars = [
  {
    icon: <Trophy size={22} color={GOLD} />,
    title: "Equestrian Excellence",
    body: "For over 25 years Carolina Horse Park has hosted world-class competition on 317 acres of Sandhills terrain. Every role on our team contributes directly to that standard.",
  },
  {
    icon: <Leaf size={22} color={ACCENT} />,
    title: "Land Stewardship",
    body: "Our strategic foundation is built around preserving the property in perpetuity — maintaining footing, ecosystems, and infrastructure that sustain sport and community alike.",
  },
  {
    icon: <Shield size={22} color={ACCENT} />,
    title: "Community Impact",
    body: "As a 501(c)(3) nonprofit, our team directly enables youth scholarships, educational programs, and over $200M in regional economic impact since 1998.",
  },
  {
    icon: <Users size={22} color={GOLD} />,
    title: "People First",
    body: "We are a lean, dedicated team of professionals who take pride in the work. Collaboration, reliability, and a shared love for horses define our culture.",
  },
];

export function CareersPage() {
  return (
    <div style={{ background: BG }}>
      <SubPageHero
        label="About CHP"
        title="Careers at Carolina Horse Park"
        subtitle="Join a team dedicated to equestrian excellence, land stewardship, and community impact on 317 acres in the heart of the Sandhills."
        accentColor={ACCENT}
        bgImage={imgMaintenance}
        bgImagePosition="center 55%"
        breadcrumb="Careers"
        hideBreadcrumb
      />
      <PageIntroBlock
        crumbs={[{ label: "About", href: "/about" }, { label: "Careers" }]}
        tagline="Build Something That Lasts — Join the Carolina Horse Park Team"
        accentColor={ACCENT}
      />

      {/* ── Open Positions ───────────────────────────────────────────────────── */}
      <section style={{ background: BG2, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">

          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }} viewport={{ once: true }}
          >
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.26em", textTransform: "uppercase" }}>
              Now Hiring
            </span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1, marginTop: "10px" }}>
              Open Positions
            </h2>
            <div style={{ width: "48px", height: "2px", background: ACCENT, borderRadius: "2px", marginTop: "14px" }} />
          </motion.div>

          {/* Executive Director */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }} viewport={{ once: true }}
            className="mb-8"
            style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "10px", overflow: "hidden", borderLeft: `4px solid ${GOLD}` }}
          >
            <div className="p-8 pb-6">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase" }}>
                    Executive Leadership
                  </span>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.3rem, 2vw, 1.75rem)", fontWeight: 700, color: HEADING, marginTop: "6px", lineHeight: 1.2 }}>
                    Executive Director
                  </h3>
                </div>
                <a
                  href="https://cms.carolinahorsepark.com/wp-content/uploads/2026/11/Job-Posting-V2-Nov2026-MASTER.docx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 flex-shrink-0 transition-colors duration-150"
                  style={{ background: ACCENT, color: "#fff", fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: "6px", textDecoration: "none" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "#3d6649")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = ACCENT)}
                >
                  <Download size={13} /> Download Full JD
                </a>
              </div>

              <div className="flex flex-wrap gap-4 mb-6">
                {[
                  { icon: <MapPin size={13} />, text: "Carolina Horse Park · Raeford, NC" },
                  { icon: <Users size={13} />, text: "Reports to: Board of Directors" },
                  { icon: <DollarSign size={13} />, text: "Competitive salary commensurate with experience" },
                  { icon: <Heart size={13} />, text: "Nonprofit leadership · Community engagement" },
                ].map((m) => (
                  <div key={m.text} className="flex items-center gap-1.5" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY }}>
                    <span style={{ color: ACCENT }}>{m.icon}</span>
                    {m.text}
                  </div>
                ))}
              </div>

              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, lineHeight: 1.8, marginBottom: "16px" }}>
                The Board of Directors seeks an Executive Director focused on what can be, and must be done to fulfill Carolina Horse Park's mission and vision. This leader will help ensure a sustainable, thriving equestrian venue where people can experience and enjoy sport and art through competition, education, practice, and spectating.
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, lineHeight: 1.8, marginBottom: "28px" }}>
                In partnership with the Park's stakeholders, the Executive Director shapes the future, oversees diverse programming, manages day-to-day operations, and works closely with a dedicated Board of Directors. The ideal candidate is a seasoned leader with experience in nonprofit management, entrepreneurial business management, fundraising, community building, and land conservation. Some experience with horses is a plus but not a prerequisite.
              </p>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", fontWeight: 700, color: HEADING, marginBottom: "12px" }}>
                    Key Responsibilities
                  </h4>
                  <ul style={{ listStyle: "disc", paddingLeft: "20px", margin: 0, fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: BODY, lineHeight: 1.75 }}>
                    <li>Lead strategic plans, programs, and events aligned with the Park's mission.</li>
                    <li>Manage programming, marketing, budgeting, operations, and staff leadership.</li>
                    <li>Drive sponsorships, donor relationships, grant writing, and community partnerships.</li>
                    <li>Build strong relationships with the community, visitors, participants, and stakeholders.</li>
                    <li>Serve as the Park's chief spokesperson and ambassador.</li>
                  </ul>
                </div>
                <div>
                  <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", fontWeight: 700, color: HEADING, marginBottom: "12px" }}>
                    Preferred Qualifications
                  </h4>
                  <ul style={{ listStyle: "disc", paddingLeft: "20px", margin: 0, fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: BODY, lineHeight: 1.75 }}>
                    <li>Bachelor's degree in Business Administration, Nonprofit Management, or a related field; master's preferred.</li>
                    <li>At least five years of nonprofit leadership experience.</li>
                    <li>Proven fundraising and financial-management success.</li>
                    <li>Strong communication skills and the ability to inspire staff, volunteers, visitors, and the community.</li>
                    <li>Passion for serving the greater community and advancing land conservation.</li>
                    <li>Servant-leadership mindset suited to an active event facility with 30+ weekends of annual programming.</li>
                    <li>Drug testing and background check required.</li>
                  </ul>
                </div>
              </div>
            </div>

            <div style={{ borderTop: `1px solid ${BORDER}`, background: `${ACCENT}08`, padding: "20px 32px" }} className="flex flex-wrap items-center justify-between gap-4">
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: BODY, maxWidth: "760px" }}>
                To apply, submit a resume, cover letter, and three references to{" "}
                <a href="mailto:katherinethornton.chp@gmail.com" style={{ color: ACCENT, fontWeight: 600, textDecoration: "none" }}>
                  katherinethornton.chp@gmail.com
                </a>
                . Applications are reviewed on a rolling basis until the position is filled. Candidates may be contacted for an initial virtual interview and a second in-person interview, if applicable.
              </p>
              <a
                href="https://cms.carolinahorsepark.com/wp-content/uploads/2026/11/Job-Posting-V2-Nov2026-MASTER.docx"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 transition-colors duration-150"
                style={{ border: `1px solid ${ACCENT}`, color: ACCENT, fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: "6px", textDecoration: "none" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = ACCENT; e.currentTarget.style.color = "#fff"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = ACCENT; }}
              >
                <Download size={13} /> Full Job Description
              </a>
            </div>
          </motion.div>

          {/* Job Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }} viewport={{ once: true }}
            style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "10px", overflow: "hidden", borderLeft: `4px solid ${ACCENT}` }}
          >
            {/* Header */}
            <div className="p-8 pb-6">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase" }}>
                    Grounds & Facilities
                  </span>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.3rem, 2vw, 1.75rem)", fontWeight: 700, color: HEADING, marginTop: "6px", lineHeight: 1.2 }}>
                    Grounds & Facilities Maintenance Specialist
                  </h3>
                </div>
                <a
                  href="https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/JD-CHP-Grounds-Maintenance-Sspecialist-V1-09162026.docx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 flex-shrink-0 transition-colors duration-150"
                  style={{ background: ACCENT, color: "#fff", fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: "6px", textDecoration: "none" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "#3d6649")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = ACCENT)}
                >
                  <Download size={13} /> Download Full JD
                </a>
              </div>

              {/* Meta strip */}
              <div className="flex flex-wrap gap-4 mb-6">
                {[
                  { icon: <MapPin size={13} />, text: "Carolina Horse Park · Raeford, NC (Hoke County)" },
                  { icon: <Users size={13} />,  text: "Reports to: Director of Operations" },
                  { icon: <DollarSign size={13} />, text: "Competitive Hourly Rate" },
                  { icon: <Heart size={13} />,  text: "Health Insurance — eligible full-time employees" },
                ].map((m, i) => (
                  <div key={i} className="flex items-center gap-1.5" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY }}>
                    <span style={{ color: ACCENT }}>{m.icon}</span>
                    {m.text}
                  </div>
                ))}
              </div>

              {/* Summary */}
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, lineHeight: 1.8, marginBottom: "24px" }}>
                The Grounds & Facilities Maintenance Specialist is responsible for helping maintain the Carolina Horse Park's 317-acre event facility in a safe, clean, attractive, and event-ready condition. This is a hands-on position for someone who takes pride in outdoor work, enjoys working with equipment and tools, and understands the importance of maintaining a professional appearance at a premier equestrian competition and event venue.
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, lineHeight: 1.8 }}>
                The successful candidate will be dependable, safety-conscious, detail-oriented, and able to work both independently and as part of a team. Regular interaction with event organizers, exhibitors, vendors, volunteers, guests, and Park staff makes a consistently professional and helpful attitude essential.
              </p>
            </div>

            {/* Apply CTA */}
            <div style={{ borderTop: `1px solid ${BORDER}`, background: `${ACCENT}08`, padding: "20px 32px" }} className="flex flex-wrap items-center justify-between gap-4">
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: BODY }}>
                To apply, download the full job description and send your resume to{" "}
                <a href="mailto:director@carolinahorsepark.com" style={{ color: ACCENT, fontWeight: 600, textDecoration: "none" }}>
                  director@carolinahorsepark.com
                </a>
              </p>
              <a
                href="https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/JD-CHP-Grounds-Maintenance-Sspecialist-V1-09162026.docx"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 transition-colors duration-150"
                style={{ border: `1px solid ${ACCENT}`, color: ACCENT, fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: "6px", textDecoration: "none" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = ACCENT; e.currentTarget.style.color = "#fff"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = ACCENT; }}
              >
                <Download size={13} /> Full Job Description
              </a>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ── Strategic Foundation ─────────────────────────────────────────────── */}
      <section style={{ background: DARK, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Photo collage */}
            <motion.div
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }} viewport={{ once: true }}
              className="grid grid-cols-2 gap-3"
            >
              <div className="col-span-2 overflow-hidden" style={{ borderRadius: "8px", height: "220px" }}>
                <img src={imgGrounds1} alt="Carolina Horse Park grounds" className="w-full h-full object-cover" />
              </div>
              <div className="overflow-hidden" style={{ borderRadius: "8px", height: "160px" }}>
                <img src={imgGrounds2} alt="Park facilities" className="w-full h-full object-cover" />
              </div>
              <div className="overflow-hidden flex items-center justify-center" style={{ borderRadius: "8px", height: "160px", background: `${ACCENT}22`, border: `1px solid ${ACCENT}40` }}>
                <div className="text-center p-4">
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", fontWeight: 600, color: "#f0ece0", lineHeight: 1.5 }}>
                    Tommy has worked at CHP for 7 years.
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }} viewport={{ once: true }}
            >
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "rgba(201,168,76,0.78)", letterSpacing: "0.26em", textTransform: "uppercase" }}>
                Our Foundation
              </span>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.1, marginTop: "10px", marginBottom: "20px" }}>
                Stewardship is at the Core
              </h2>
              <div style={{ width: "48px", height: "2px", background: GOLD, borderRadius: "2px", marginBottom: "24px" }} />
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: "rgba(240,236,224,0.75)", lineHeight: 1.85, marginBottom: "20px" }}>
                Carolina Horse Park Foundation's strategic plan is anchored in one non-negotiable: that these 317 acres in Hoke County will remain a world-class equestrian venue and natural asset for the community, permanently protected through a conservation easement with the Sandhills Area Land Trust.
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: "rgba(240,236,224,0.75)", lineHeight: 1.85, marginBottom: "20px" }}>
                Our stewardship objectives span four areas: maintaining and improving physical infrastructure and footing; managing natural habitats responsibly; sustaining the financial health of the nonprofit; and expanding community access through education, youth programs, and inclusive events.
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: "rgba(240,236,224,0.75)", lineHeight: 1.85 }}>
                Every staff member, regardless of role, is a steward of this mission. We look for people who understand that the details matter — because at Carolina Horse Park, the details are what make a world-class experience possible.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── Our Team & Mission ───────────────────────────────────────────────── */}
      <section style={{ background: BG, padding: "var(--section-space) 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            <motion.div
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }} viewport={{ once: true }}
            >
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.26em", textTransform: "uppercase" }}>
                Who We Are
              </span>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1, marginTop: "10px", marginBottom: "20px" }}>
                Talent Driven by Purpose
              </h2>
              <div style={{ width: "48px", height: "2px", background: ACCENT, borderRadius: "2px", marginBottom: "24px" }} />
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85, marginBottom: "20px" }}>
                Carolina Horse Park Foundation attracts people who care deeply — about horses, about the land, and about the communities we serve. Our team is small, our standards are high, and the work we do every day is visible in everything from the quality of our footing to the experience of every competitor, volunteer, and visitor who walks through our gates.
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: BODY, lineHeight: 1.85 }}>
                Whether you're in grounds and facilities, event operations, communications, or administration, your role here contributes directly to our 25-year legacy of equestrian excellence and our commitment to preserving this extraordinary property for generations to come.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }} viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {pillars.map((p, i) => (
                <div
                  key={p.title}
                  className="p-5"
                  style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "8px", borderTop: `3px solid ${i % 2 === 0 ? ACCENT : GOLD}` }}
                >
                  <div className="mb-3">{p.icon}</div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", fontWeight: 600, color: HEADING, marginBottom: "8px" }}>{p.title}</h3>
                  <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, lineHeight: 1.65 }}>{p.body}</p>
                </div>
              ))}
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}
