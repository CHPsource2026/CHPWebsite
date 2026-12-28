"use client";

import { motion } from "motion/react";
import { Mail } from "lucide-react";
import { SubPageHero } from "../components/SubPageHero";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useWPTeamMembers, type TeamMember } from "../hooks/useWPTeamMembers";

const ACCENT  = "#aecf8a";
const BG      = "#f0ece0";
const BG2     = "#e8e4d6";
const DARK    = "#1e3d28";
const HEADING = "#1a2b1f";
const BODY    = "rgba(26,43,31,0.78)";
const GOLD    = "#c9a84c";
const CARD    = "#ffffff";
// All team member data comes from WordPress through useWPTeamMembers.

function MemberEmail({ member }: { member: TeamMember }) {
  if (!member.email) return null;

  return (
    <a
      href={`mailto:${member.email}`}
      aria-label={`Email ${member.name} at ${member.email}`}
      className="inline-flex items-center gap-2"
      style={{
        maxWidth: "100%",
        width: "fit-content",
        alignSelf: "flex-start",
        margin: 0,
        padding: "9px",
        borderRadius: "999px",
        border: `1px solid ${ACCENT}70`,
        background: `${ACCENT}18`,
        color: DARK,
        fontFamily: "'Outfit', sans-serif",
        fontSize: "12px",
        fontWeight: 600,
        lineHeight: 1.3,
        textDecoration: "none",
        overflowWrap: "anywhere",
        transition: "background 0.2s ease, border-color 0.2s ease",
      }}
      onMouseEnter={(event) => {
        event.currentTarget.style.background = `${ACCENT}35`;
        event.currentTarget.style.borderColor = ACCENT;
      }}
      onMouseLeave={(event) => {
        event.currentTarget.style.background = `${ACCENT}18`;
        event.currentTarget.style.borderColor = `${ACCENT}70`;
      }}
    >
      <Mail size={14} aria-hidden="true" style={{ flexShrink: 0 }} />
      <span>{member.email}</span>
    </a>
  );
}

function FeaturedCard({ member, index }: { member: TeamMember; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true }}
      className="group"
      style={{ display: "flex", flexDirection: "column" }}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ borderRadius: "12px", aspectRatio: "3/4", marginBottom: "20px", background: `${DARK}12` }}>
        <ImageWithFallback
          src={member.img}
          alt={member.name}
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 15%", display: "block", transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1)" }}
          className="group-hover:scale-105"
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(30,61,40,0.6) 0%, transparent 55%)", pointerEvents: "none" }} />
        {member.role && (
          <div className="absolute bottom-5 left-5 right-5">
            <span style={{ display: "inline-block", background: "rgba(30,61,40,0.80)", backdropFilter: "blur(12px)", borderRadius: "6px", padding: "7px 12px", fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase" }}>
              {member.role}
            </span>
          </div>
        )}
      </div>

      {/* Text */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.25rem", fontWeight: 700, color: HEADING, lineHeight: 1.2 }}>
          {member.name}
        </h3>
        <div style={{ width: "28px", height: "2px", background: GOLD, borderRadius: "2px" }} />
        <MemberEmail member={member} />
        {member.jobDescription && (
          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: BODY, lineHeight: 1.8 }}>
            {member.jobDescription}
          </p>
        )}
      </div>
    </motion.div>
  );
}

function StandardCard({ member, index }: { member: TeamMember; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: (index % 6) * 0.07, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="relative overflow-hidden" style={{ borderRadius: "10px", aspectRatio: "3/4", marginBottom: "14px", background: `${DARK}10` }}>
        <ImageWithFallback
          src={member.img}
          alt={member.name}
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 15%", display: "block", transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1)" }}
          className="group-hover:scale-105"
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(30,61,40,0.4) 0%, transparent 50%)" }} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", fontWeight: 700, color: HEADING, lineHeight: 1.25 }}>
          {member.name}
        </div>
        {member.role && (
          <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: BODY, lineHeight: 1.5 }}>
            {member.role}
          </div>
        )}
        <MemberEmail member={member} />
        {member.jobDescription && (
          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, lineHeight: 1.7 }}>
            {member.jobDescription}
          </p>
        )}
      </div>
    </motion.div>
  );
}

function CompetitionCard({ member, index }: { member: TeamMember; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.09, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true }}
      className="group"
      style={{ display: "flex", gap: "20px", alignItems: "flex-start", padding: "24px", background: CARD, borderRadius: "12px", border: `1px solid rgba(174,207,138,0.25)` }}
    >
      {/* Square portrait */}
      <div className="relative overflow-hidden flex-shrink-0" style={{ width: "88px", height: "88px", borderRadius: "8px", background: `${DARK}10` }}>
        <ImageWithFallback
          src={member.img}
          alt={member.name}
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 15%", display: "block", transition: "transform 0.5s ease" }}
          className="group-hover:scale-105"
        />
      </div>
      {/* Content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
        {member.role && (
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: DARK, letterSpacing: "0.16em", textTransform: "uppercase", opacity: 0.7 }}>
            {member.role}
          </div>
        )}
        <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", fontWeight: 700, color: HEADING, lineHeight: 1.2 }}>
          {member.name}
        </h4>
        <MemberEmail member={member} />
        {member.jobDescription && (
          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, lineHeight: 1.75 }}>
            {member.jobDescription}
          </p>
        )}
      </div>
    </motion.div>
  );
}

export function TeamPage() {
  const { members } = useWPTeamMembers();
  const leadership = members.filter(m => m.group === "leadership");
  const staff = members.filter(m => m.group === "staff");
  const competition = members.filter(m => m.group === "competition");

  return (
    <div style={{ background: BG, minHeight: "100vh" }}>
      <SubPageHero
        label="Our Team"
        title="Meet Our Team"
        subtitle="The dedicated people behind every event, ride, and memory at Carolina Horse Park."
        accentColor={ACCENT}
        breadcrumb="Our Team"
      />

      {/* ── Intro strip ── */}
      <section style={{ background: DARK, borderBottom: `1px solid ${ACCENT}18` }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-(--section-space)">
          <motion.div
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }} viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-10"
          >
            {[
              { num: String(members.length), label: "Team Members", desc: "Year-round staff and competition specialists dedicated to the park's mission." },
              { num: "25+", label: "Years of Excellence", desc: "Building a legacy of world-class equestrian sport in the Sandhills of North Carolina." },
              { num: "317", label: "Acres Stewarded", desc: "Our team cares for every corner of the park's land, facilities, and competition venues." },
            ].map((stat, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }} viewport={{ once: true }}
                className="flex flex-col"
              >
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.2rem, 4vw, 3rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1 }}>{stat.num}</span>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.22em", textTransform: "uppercase", margin: "10px 0 10px" }}>{stat.label}</span>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "rgba(240,236,224,0.82)", lineHeight: 1.7 }}>{stat.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Leadership ── */}
      <section className="py-(--section-space)" style={{ background: BG }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }} className="mb-(--section-space)">
            <div className="flex items-center gap-6 mb-6">
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: DARK, letterSpacing: "0.28em", textTransform: "uppercase", opacity: 0.45, flexShrink: 0 }}>Leadership</span>
              <div className="flex-1 h-px" style={{ background: `linear-gradient(to right, ${ACCENT}50, transparent)` }} />
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1 }}>
              Our Leadership Team
            </h2>
            <p className="mt-4" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, maxWidth: "560px", lineHeight: 1.75 }}>
              Our directors bring decades of combined expertise in equestrian sport, nonprofit governance, operations, and community engagement — guiding the park toward its mission every day.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {leadership.map((m, i) => (
              <FeaturedCard key={m.id} member={m} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Park Staff ── */}
      <section className="py-(--section-space)" style={{ background: BG2 }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }} className="mb-(--section-space)">
            <div className="flex items-center gap-6 mb-6">
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: DARK, letterSpacing: "0.28em", textTransform: "uppercase", opacity: 0.45, flexShrink: 0 }}>Park Staff</span>
              <div className="flex-1 h-px" style={{ background: `linear-gradient(to right, ${GOLD}50, transparent)` }} />
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1 }}>
              Park Staff
            </h2>
            <p className="mt-4" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, maxWidth: "560px", lineHeight: 1.75 }}>
              The year-round team caring for the park, supporting our programs, and keeping every facility ready for the equestrian community.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {staff.map((m, i) => (
              <StandardCard key={m.id} member={m} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Competition Personnel ── */}
      <section className="py-(--section-space)" style={{ background: BG }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }} className="mb-(--section-space)">
            <div className="flex items-center gap-6 mb-6">
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: DARK, letterSpacing: "0.28em", textTransform: "uppercase", opacity: 0.45, flexShrink: 0 }}>Competition</span>
              <div className="flex-1 h-px" style={{ background: `linear-gradient(to right, ${GOLD}60, transparent)` }} />
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1 }}>
              Competition Personnel
            </h2>
            <p className="mt-4" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, maxWidth: "560px", lineHeight: 1.75 }}>
              Our competition specialists ensure every event at Carolina Horse Park meets the highest USEF, USEA, and FEI standards — from the first entry to the final score.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-5">
            {competition.map((m, i) => (
              <CompetitionCard key={m.id} member={m} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Employment Opportunities ── */}
      <section className="relative overflow-hidden" style={{ background: DARK }}>
        {/* Ambient glow */}
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: `radial-gradient(ellipse at 30% 60%, ${ACCENT}10 0%, transparent 55%), radial-gradient(ellipse at 80% 30%, ${GOLD}07 0%, transparent 50%)` }} />

        <div className="relative max-w-7xl mx-auto px-6 md:px-16 py-(--section-space)">
          <div className="grid md:grid-cols-2 gap-16 items-center">

            {/* Left */}
            <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}>
              <div className="flex items-center gap-6 mb-8">
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.28em", textTransform: "uppercase", flexShrink: 0 }}>Join Us</span>
                <div className="flex-1 h-px" style={{ background: `linear-gradient(to right, ${ACCENT}40, transparent)` }} />
              </div>

              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.1, marginBottom: "24px" }}>
                Employment Opportunities
              </h2>

              <div style={{ width: "48px", height: "2px", background: GOLD, borderRadius: "2px", marginBottom: "28px" }} />

              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: "rgba(240,236,224,0.82)", lineHeight: 1.85, marginBottom: "20px" }}>
                Be part of a community focused on education, preservation, and world-class equestrian sport. At Carolina Horse Park, we foster a vibrant and supportive environment for equestrian enthusiasts, community members, and our dedicated team.
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: "rgba(240,236,224,0.82)", lineHeight: 1.85, marginBottom: "36px" }}>
                Working at CHP means joining a mission-driven organization committed to preserving open spaces, hosting internationally recognized events, and promoting equestrian sports across the Carolinas and beyond.
              </p>

              {/* Status notice */}
              <div className="flex items-start gap-4 p-5" style={{ background: `${ACCENT}10`, border: `1px solid ${ACCENT}25`, borderLeft: `3px solid ${ACCENT}`, borderRadius: "0 8px 8px 0" }}>
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: ACCENT, flexShrink: 0, marginTop: "6px" }} />
                <div>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.18em", textTransform: "uppercase", display: "block", marginBottom: "6px" }}>Current Status</span>
                  <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "rgba(240,236,224,0.82)", lineHeight: 1.7 }}>
                    We do not currently have open positions, but we encourage you to check back regularly. When roles become available they will be posted here with full application details.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right — values */}
            <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}
              className="flex flex-col gap-5">
              {[
                { title: "Mission-Driven Work", body: "Every role at CHP contributes directly to preserving open land, growing equestrian sport, and serving the community — your work has lasting impact." },
                { title: "World-Class Environment", body: "Work alongside international athletes, FEI officials, and passionate volunteers at one of the premier equestrian venues in the southeastern United States." },
                { title: "Community & Culture", body: "CHP is built on relationships. Whether you're managing events, caring for the grounds, or coordinating volunteers, you become part of something much larger than a job." },
                { title: "Questions?", body: "Reach out to our team directly at info@carolinahorsepark.com — we'd love to hear from you.", isContact: true },
              ].map((item, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.15 + i * 0.08 }} viewport={{ once: true }}
                  style={{ padding: "22px 24px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(174,207,138,0.12)", borderRadius: "10px" }}
                >
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 700, color: "#f0ece0", marginBottom: "8px" }}>{item.title}</div>
                  {item.isContact ? (
                    <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "rgba(240,236,224,0.82)", lineHeight: 1.7 }}>
                      Reach out to our team directly at{" "}
                      <a href="mailto:info@carolinahorsepark.com" style={{ color: ACCENT, textDecoration: "none" }}
                        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.textDecoration = "underline"; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.textDecoration = "none"; }}>
                        info@carolinahorsepark.com
                      </a>{" "}— we'd love to hear from you.
                    </p>
                  ) : (
                    <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "rgba(240,236,224,0.82)", lineHeight: 1.7 }}>{item.body}</p>
                  )}
                </motion.div>
              ))}

              <motion.a
                href="mailto:info@carolinahorsepark.com"
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.5 }} viewport={{ once: true }}
                className="inline-flex items-center gap-3 mt-2"
                style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, color: DARK, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", background: ACCENT, padding: "14px 28px", borderRadius: "6px", alignSelf: "flex-start", transition: "all 0.2s ease" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#f0ece0"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = ACCENT; }}
              >
                <Mail size={15} />
                Get In Touch
              </motion.a>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}
