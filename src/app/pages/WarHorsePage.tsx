import { motion } from "motion/react";
import type { ReactNode } from "react";
import { Calendar, MapPin, Trophy, Users, ChevronRight, Mail, Phone, ExternalLink, Shield, Zap, Star } from "lucide-react";
import { Link } from "react-router";
import { SubPageHero } from "../components/SubPageHero";
import { PageIntroBlock } from "../components/PageIntroBlock";
import { competitorEvents } from "../data/eventsData";
import { eventImages } from "../data/eventImages";
import { sponsorLogos } from "../data/sponsorLogos";
const imgHighTime          = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Lead-Change-X3.webp";
const foundationEquineLogo = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Black-Wide-Transparent.webp";
const imgWHESHero          = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/2024-11-10CHP-WHESFullShoot-8622.webp";

// ── Page constants ──────────────────────────────────────────────────────────────
const ACCENT  = "#4a7c59";
const BG      = "#f0ece0";
const BG2     = "#e8e4d6";
const DARK    = "#0d1f10";
const HEADING = "#1a2b1f";
const BODY    = "rgba(26,43,31,0.78)";
const CARD    = "#ffffff";
const BORDER  = `${ACCENT}35`;

// ── Presented-by divider strip ─────────────────────────────────────────────────
function PresentedByStrip() {
  return (
    <div style={{ background: BG2, borderTop: `1px solid ${BORDER}`, borderBottom: `1px solid ${BORDER}`, padding: "12px 0" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <a href="https://foundationequine.com" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", display: "block" }}>
          <img
            src="https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/FoundationBanner.jpg"
            alt="Foundation Equine Clinic — Title Sponsor"
            style={{ width: "100%", height: "auto", display: "block", objectFit: "contain" }}
          />
        </a>
      </div>
    </div>
  );
}



const highlights = [
  { icon: <Zap size={20} color={ACCENT} />,     title: "Three-Phase Competition",        desc: "Dressage, Cross Country, and Show Jumping — all three eventing disciplines contested at each event." },
  { icon: <Star size={20} color={ACCENT} />,    title: "Progressive Course Difficulty",  desc: "Courses start at a general level and increase in difficulty across the five events, culminating in true Championship-level courses in November." },
  { icon: <Users size={20} color={ACCENT} />,   title: "Grassroots to International",    desc: "Tailored for competitors at every stage — from first-time event riders to those pursuing international ambitions." },
  { icon: <Shield size={20} color={ACCENT} />,  title: "Education & Safety Focus",       desc: "With a strong commitment to education, safety, and excellence, WHES creates a supportive environment to develop skills and train young horses." },
  { icon: <MapPin size={20} color={ACCENT} />,  title: "Pre-Event Schooling",            desc: "Dressage, cross-country, and show jumping schooling is offered 2 days before each competition for horse and rider preparation." },
];



type LeaderboardItem = {
  label: string;
  href?: string;
  image?: string;
  description?: string;
  bullets?: string[];
  links?: { label: string; href: string }[];
};

type AwardWinner = {
  place: string;
  recipient: string;
};

const secondChanceWinners: AwardWinner[] = [
  { place: "First", recipient: "Azkaban ridden by Kristyn Hooper" },
  { place: "Second", recipient: "Quantico ridden by Olivia Goble" },
  { place: "Third", recipient: "Midnight Moonshine ridden by Kathy Cain" },
  { place: "Fourth", recipient: "Catchphrase ridden by Heatherlee Bailey Cooner" },
  { place: "Fifth", recipient: "Infinity’s Whisper ridden by Maddie Edwards" },
  { place: "Sixth", recipient: "Remington Recall ridden by Lyndsay Peterson" },
];

const treehouseWinners = [
  {
    division: "Juniors",
    winners: [
      { place: "First", recipient: "Morgan Peeples on Cisko A" },
      { place: "Second", recipient: "Victoria Hosier on Alley Angel" },
      { place: "Third", recipient: "Violet OTuel on Rosie the Riveter" },
    ],
  },
  {
    division: "Adult",
    winners: [
      { place: "First", recipient: "Frances Hope on Lost at Sea" },
      { place: "Second", recipient: "Evan Harris on RREF Rubix" },
      { place: "Third", recipient: "Brooke Kahl on Nata Montada SCF" },
    ],
  },
  {
    division: "Masters",
    winners: [
      { place: "First", recipient: "Phyliss Hardgrove on Cooley Castle" },
      { place: "Second", recipient: "Rachel Jurgens on Heck" },
      { place: "Third", recipient: "Amanda Curtis on Theforgottenone" },
    ],
  },
];

const claireBrunoWinners: AwardWinner[] = [
  { place: "First", recipient: "Jennifer Cobb" },
  { place: "Second", recipient: "Rebecca Mahaffey" },
  { place: "Third", recipient: "Jordan Reagan" },
  { place: "Fourth", recipient: "Kayla Oldham" },
  { place: "Fifth", recipient: "Melissa Muntyan" },
  { place: "Sixth", recipient: "Darlene Straub" },
];

const recklessWinners = [
  {
    division: "Active Duty",
    winners: [
      { place: "First", recipient: "Darlene Straub" },
      { place: "Second", recipient: "Kelly Dobert" },
      { place: "Third", recipient: "Heidi Grimm Powell" },
    ],
  },
  {
    division: "Dependents",
    winners: [
      { place: "First", recipient: "Kristyn Hooper" },
      { place: "Second", recipient: "Morgan Hiller" },
      { place: "Third", recipient: "Cassidy Cord (top Junior)" },
    ],
  },
];

function WinnersList({ winners }: { winners: AwardWinner[] }) {
  return (
    <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
      {winners.map((winner, index) => (
        <li
          key={`${winner.place}-${winner.recipient}`}
          style={{
            display: "grid",
            gridTemplateColumns: "64px 1fr",
            gap: "12px",
            alignItems: "baseline",
            padding: "10px 0",
            borderTop: index === 0 ? "none" : `1px solid ${BORDER}`,
          }}
        >
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", fontWeight: 700, color: ACCENT, letterSpacing: "0.08em", textTransform: "uppercase" }}>
            {winner.place}
          </span>
          <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: HEADING, lineHeight: 1.55 }}>
            {winner.recipient}
          </span>
        </li>
      ))}
    </ol>
  );
}

function AwardPanel({ eyebrow, title, children, className = "" }: { eyebrow?: string; title: string; children: ReactNode; className?: string }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      viewport={{ once: true }}
      className={`p-6 md:p-8 ${className}`}
      style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "10px", boxShadow: "0 3px 16px rgba(26,43,31,0.06)" }}
    >
      {eyebrow && (
        <span style={{ display: "block", marginBottom: "7px", fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.18em", textTransform: "uppercase" }}>
          {eyebrow}
        </span>
      )}
      <h3 style={{ margin: "0 0 18px", fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.2rem, 2vw, 1.55rem)", fontWeight: 700, color: HEADING, lineHeight: 1.25 }}>
        {title}
      </h3>
      {children}
    </motion.article>
  );
}

function LeaderboardCard({ item }: { item: LeaderboardItem }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      viewport={{ once: true }}
      style={{ display: "flex", flexDirection: "column", background: CARD, border: `1px solid ${BORDER}`, borderRadius: "10px", overflow: "hidden", transition: "box-shadow 0.2s ease, border-color 0.2s ease" }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = `0 6px 24px ${ACCENT}22`; (e.currentTarget as HTMLElement).style.borderColor = `${ACCENT}60`; }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = "none"; (e.currentTarget as HTMLElement).style.borderColor = BORDER; }}
    >
      {item.image && (
        <div style={{ height: "180px", overflow: "hidden", background: BG2, flexShrink: 0 }}>
          <img src={item.image} alt={item.label} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 25%", display: "block" }} />
        </div>
      )}
      <div style={{ padding: "18px 20px 16px", display: "flex", flexDirection: "column", flex: 1 }}>
        <div style={{ marginBottom: item.description ? "10px" : "0" }}>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 700, color: HEADING, lineHeight: 1.3 }}>{item.label}</div>
        </div>
        {item.description && (
          <div style={{ marginBottom: item.bullets ? "10px" : "14px" }}>
            {item.description.split("\n\n").map((para, i) => (
              <p key={i} style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13.5px", color: BODY, lineHeight: 1.7, margin: i > 0 ? "8px 0 0 0" : "0" }}>{para}</p>
            ))}
          </div>
        )}
        {item.bullets && (
          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 14px 0", display: "flex", flexDirection: "column", gap: "6px" }}>
            {item.bullets.map((bullet, i) => (
              <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                <ChevronRight size={12} color={ACCENT} style={{ flexShrink: 0, marginTop: "3px" }} />
                <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13.5px", color: BODY, lineHeight: 1.6 }}>{bullet}</span>
              </li>
            ))}
          </ul>
        )}
        <div style={{ marginTop: "auto", paddingTop: "12px", borderTop: `1px solid ${BORDER}` }}>
          {item.links ? (
            <div style={{ display: "flex", flexDirection: "row", flexWrap: "wrap", gap: "8px" }}>
              {item.links.map(link => (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 transition-all duration-200"
                  style={{ background: ACCENT, color: "#fff", fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: "6px", textDecoration: "none" }}
                  onMouseEnter={e => (e.currentTarget.style.background = "#3a6347")}
                  onMouseLeave={e => (e.currentTarget.style.background = ACCENT)}
                >
                  {link.label} <ExternalLink size={14} />
                </a>
              ))}
            </div>
          ) : (
            <a href={item.href} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 transition-all duration-200"
              style={{ display: "inline-flex", background: ACCENT, color: "#fff", fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: "6px", textDecoration: "none" }}
              onMouseEnter={e => (e.currentTarget.style.background = "#3a6347")}
              onMouseLeave={e => (e.currentTarget.style.background = ACCENT)}
            >
              View PDF <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function WarHorsePage() {
  return (
    <div style={{ background: BG }}>
      <SubPageHero
        label="Eventing Series"
        title="War Horse Event Series"
        subtitle="Presented by Foundation Equine Clinic — unrecognized events tailored for grassroots to international competitors across the Southeast and Mid-Atlantic."
        accentColor={ACCENT}
        breadcrumb="Events / War Horse"
        videoId="1220006209"
        bgImage={imgWHESHero}
        bgImagePosition="center 30%"
        minHeight="418px"
        hideBreadcrumb
        overlayLogo="https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/WHEs_Foundation_SponsorHero.jpg"
      />

      <PageIntroBlock
        crumbs={[{ label: "Events", href: "/events" }, { label: "War Horse Event Series" }]}
        tagline="Presented by Foundation Equine Clinic & Matching Anonymous Donor | Our Premier Schooling Show"
        accentColor={ACCENT}
      />

      {/* ── Presented-by editorial strip ───────────────────────────────────────── */}
      <PresentedByStrip />

      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">

            {/* ── 2026 Award Winners ── */}
            <section className="mb-20" aria-labelledby="whes-award-winners">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="relative overflow-hidden p-8 md:p-12 mb-6"
                style={{ background: DARK, borderRadius: "12px" }}
              >
                <div style={{ position: "absolute", width: "260px", height: "260px", top: "-130px", right: "-70px", border: "1px solid rgba(240,236,224,0.12)", borderRadius: "50%" }} />
                <div style={{ position: "absolute", width: "160px", height: "160px", top: "-80px", right: "-20px", border: "1px solid rgba(240,236,224,0.12)", borderRadius: "50%" }} />
                <div className="relative flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-11 h-11 flex items-center justify-center" style={{ background: ACCENT, borderRadius: "50%" }}>
                        <Trophy size={20} color="#ffffff" />
                      </div>
                      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "rgba(240,236,224,0.82)", letterSpacing: "0.22em", textTransform: "uppercase" }}>
                        Celebrating Our Champions
                      </span>
                    </div>
                    <h2 id="whes-award-winners" style={{ margin: 0, fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 5vw, 3.75rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.05 }}>
                      WHES 2026 Award Winners
                    </h2>
                  </div>
                  <p style={{ maxWidth: "390px", margin: 0, fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: "rgba(240,236,224,0.82)", lineHeight: 1.7 }}>
                    Proudly recognizing the horses, riders, teams, amateurs, juniors, military families, and supporters who made the 2026 season extraordinary.
                  </p>
                </div>
              </motion.div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
                <AwardPanel eyebrow="Second Chance Award" title="Second Chance Award Winners">
                  <WinnersList winners={secondChanceWinners} />
                </AwardPanel>

                <AwardPanel eyebrow="43 Points" title="Top Team: The Valkyries">
                  <div className="mb-4 px-4 py-3" style={{ background: `${ACCENT}10`, borderLeft: `3px solid ${ACCENT}`, borderRadius: "0 6px 6px 0" }}>
                    <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", fontWeight: 600, color: HEADING }}>2026 WHES Team Champions</span>
                  </div>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
                    {[
                      "Madilynn Taylor on The Pied Piper",
                      "Elena Goodberry on Tater Tot",
                      "Amy Warren on Ballymores Southern Belle",
                      "Morgan Wathen on Queen of Hearts",
                    ].map(member => (
                      <li key={member} className="flex items-start gap-3">
                        <Star size={14} color={ACCENT} fill={`${ACCENT}22`} style={{ flexShrink: 0, marginTop: "4px" }} />
                        <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: HEADING, lineHeight: 1.55 }}>{member}</span>
                      </li>
                    ))}
                  </ul>
                </AwardPanel>
              </div>

              <AwardPanel eyebrow="Sponsored by Valkyrie Sporthorses" title="Pony Power" className="mb-5">
                <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 md:items-center">
                  <p style={{ margin: 0, fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: BODY, lineHeight: 1.7 }}>
                    The award honors a pony and Junior rider combination competing at Starter or Green as Grass Horse Trials throughout the 2026 WHES events.
                  </p>
                  <div className="px-5 py-4" style={{ width: "100%", maxWidth: "320px", background: BG, borderRadius: "8px" }}>
                    <span style={{ display: "block", marginBottom: "4px", fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.16em", textTransform: "uppercase" }}>Winner</span>
                    <strong style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", color: HEADING }}>Caly Shouldis on Bo on the Go</strong>
                  </div>
                </div>
              </AwardPanel>

              <AwardPanel eyebrow="Honoring Our Amateur Competitors" title="Treehouse Awards" className="mb-5">
                <p style={{ maxWidth: "900px", margin: "0 0 24px", fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: BODY, lineHeight: 1.75 }}>
                  This year’s series awards focused on recognizing the amateurs who support our sport. Across three age-group categories, we proudly recognize the following competitors and their accomplishments in the Treehouse Series.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {treehouseWinners.map(group => (
                    <div key={group.division} className="p-5" style={{ background: BG, borderRadius: "8px" }}>
                      <h4 style={{ margin: "0 0 8px", fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 700, color: HEADING }}>{group.division}</h4>
                      <WinnersList winners={group.winners} />
                    </div>
                  ))}
                </div>
              </AwardPanel>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                <AwardPanel eyebrow="Season Honor" title="Low Score">
                  <p style={{ margin: 0, fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: BODY, lineHeight: 1.7 }}>
                    The lowest final score was earned by <strong style={{ color: HEADING }}>Ariel Grald on Karino</strong> from the ON division at Longleaf Pines HT.
                  </p>
                </AwardPanel>
                <AwardPanel eyebrow="Season Honor" title="High Score Horse">
                  <p style={{ margin: 0, fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: BODY, lineHeight: 1.7 }}>
                    <strong style={{ color: HEADING }}>Levon</strong>, ridden by <strong style={{ color: HEADING }}>Alex Martini</strong>, attended all four events and finished in the top three.
                  </p>
                </AwardPanel>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <AwardPanel eyebrow="Adult Amateur Recognition" title="Claire Bruno/Bugsy Award Winners">
                  <WinnersList winners={claireBrunoWinners} />
                </AwardPanel>
                <AwardPanel eyebrow="Military & Family Recognition" title="Sgt. Reckless Award">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {recklessWinners.map(group => (
                      <div key={group.division} className="p-4" style={{ background: BG, borderRadius: "8px" }}>
                        <h4 style={{ margin: "0 0 6px", fontFamily: "'Playfair Display', serif", fontSize: "17px", fontWeight: 700, color: HEADING }}>{group.division}</h4>
                        <WinnersList winners={group.winners} />
                      </div>
                    ))}
                  </div>
                </AwardPanel>
              </div>
            </section>

            {/* ── WHES Leaderboards ── */}
            <div className="mb-20">
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase" }}>2026 Season</span>
              <h2 className="mt-2 mb-8" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 700, color: HEADING }}>
                WHES Leaderboards
              </h2>
              {/* Row 1 — 3 cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-5">
                {([
                  {
                    label: "2026 Sergeant Reckless Leaderboard",
                    href: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/11/whes_2026_SGT-Reckless_leaderboard.pdf",
                    image: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/PJ8_5238.webp",
                    description: "The Veteran Award honors veterans and active-duty military WHES competitors, while the Dependents Award honors veteran and active-duty spouses and/or dependents. Competitors receive points based on their placements at each of the 6 WHES events during the season. The top three high point winners will be awarded at the Championship. Qualifying is only for HT competitors. Please contact Margaret Crevar, margaret.crevar@sas.com, to be added to either leaderboard.",
                  },
                  {
                    label: "2026 TIP Leaderboard",
                    image: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/WHESPage-TIPAwardReplacement.webp",
                    description: "The Thoroughbred Incentive Program Award – Champion and Reserve Champion in each Horse Trial level of competition (GAG – Modified) will receive a ribbon. The Jockey Club will present year-end awards to the top two horses in each HT division. Prizes are based on the year-to-date standings; lowest Dressage score breaks a tie.",
                    links: [
                      { label: "TIP Leaderboard",      href: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/11/WHES-2026-TIP-Leaderboard.pdf" },
                      { label: "TIP November Results", href: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/11/November-2026-WHES-TIP.pdf" },
                    ],
                  },
                  {
                    label: "2026 Team Leaderboard",
                    href: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/11/whes_2026_team_leaderboard.pdf",
                    image: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-09-28-at-11.28.04-PM.webp",
                    description: "For the Team Championship, have your teams recorded with the Show Secretary by the deadline each year that is posted in the WHES program. Form a team of 3–4 rider/horse combinations to compete for prizes. Teams can be made up of rider/horse combinations of various levels, but points are only accrued for HT competitors.\n\nTeams must submit their forms to Margaret.Crevar@sas.com no later than Monday, June 8.",
                  },
                ] as LeaderboardItem[]).map(item => <LeaderboardCard key={item.label} item={item} />)}
              </div>
              {/* Row 2 — 4 cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {([
                  {
                    label: "2026 Pony Power Leaderboard",
                    href: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/11/whes_2026_Pony-Power_leaderboard.pdf",
                    image: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Lidi-Butcher.LLS_1837.webp",
                    description: "Sponsored by Valkyrie Sporthorses\n\nHonoring the ponies that help make it possible for the next generation to learn and grow in our sport.\n\nTo sign up for the Pony Power Award leaderboard, competitors should contact: Margaret.Crevar@sas.com",
                  },
                  {
                    label: "2026 Second Chance Leaderboard",
                    href: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/11/whes_2026_Second_Chance_leaderboard.pdf",
                    image: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/WHES-ReplacementforSecondChance.webp",
                    description: "An OTTB (TIP horses automatically entered) OR any rescue horse with adoption papers from a recognized organization is eligible for the Second Chance award. The eligible horse with the highest accumulated points, even if the horse moves into a different division or has different riders during the series, wins the award. Lowest dressage score breaks a tie. If your horse does not have a TIP number, visit www.tjctip.com and give the number to Margaret Crevar (margaret.crevar@sas.com) to have your horse added to the list.",
                  },
                  {
                    label: "2026 Claire Bruno-Bugsy Leaderboard",
                    href: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/11/whes_2026_Bruno-Bugsy_leaderboard.pdf",
                    image: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2025-05-22-at-8.10.34-PM.webp",
                    description: "Founded and sponsored by CDP Stables, this award honors adult amateurs riding at the Beginner Novice and Novice levels at the WHES. Adult amateurs in these divisions receive points based on their placements at each of the 6 WHES events during the season. The high point winners will be awarded at the Championship. Qualifying points are only for HT competitors.",
                  },
                  {
                    label: "2026 WHES Championship Qualifiers",
                    href: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/10/WHES-Champ-Qualifiers-2027.pdf",
                    image: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/WHES-2026-Qualifiers-Replacement.webp",
                    description: "To qualify for the WHES Championships you must attend at least two WHES events and have done ONE of the following:",
                    bullets: [
                      "Placed 1st – 6th at any of the first five WHES events (Green as Grass – Novice)",
                      "Entered all five WHES events prior to Championships (May, June, July, August, October)",
                      "Placed 1st – 6th in any of the VA Horse Trials Starter Series events",
                      "Placed 1st – 6th in any of the Feather Creek Horse Trials or entered both FCHT events prior to Championships",
                    ],
                  },
                ] as LeaderboardItem[]).map(item => <LeaderboardCard key={item.label} item={item} />)}
              </div>
            </div>

            {/* ── Upcoming War Horse Events ── */}
            <div className="mb-20">
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase" }}>2026 Season</span>
              <h2 className="mt-2 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 700, color: HEADING }}>
                Important Information for War Horse Competitors
              </h2>
              <p className="mb-10" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, lineHeight: 1.7 }}>
                Select the event for information about event entry, registrations, forms, maps, live scoring and much more.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {competitorEvents
                  .filter(e => e.slug.startsWith("war-horse") && e.slug !== "war-horse-sep" && e.slug !== "war-horse-oct")
                  .map((event, i) => {
                    const img = eventImages[event.slug];
                    return (
                      <motion.div key={event.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.08 }} viewport={{ once: true }}
                        className="relative overflow-hidden cursor-pointer group"
                        style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "8px", boxShadow: "0 2px 12px rgba(26,43,31,0.07)" }}>
                        {/* Image */}
                        <div className="relative overflow-hidden h-48">
                          {img ? (
                            <img src={img} alt={event.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                          ) : (
                            <div className="w-full h-full" style={{ background: `${ACCENT}33` }} />
                          )}
                          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(13,31,16,0.55) 0%, transparent 60%)" }} />
                        </div>
                        {/* Content */}
                        <div className="p-5">
                          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.12em", textTransform: "uppercase" }}>{event.series}</span>
                          <h3 className="mt-1 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 600, color: HEADING, lineHeight: 1.3 }}>{event.name}</h3>
                          <div className="flex flex-col gap-1.5 mb-4">
                            <div className="flex items-center gap-2">
                              <Calendar size={12} color={ACCENT} />
                              <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY }}>{event.date}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin size={12} color={ACCENT} />
                              <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY }}>{event.location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Trophy size={12} color={ACCENT} />
                              <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY }}>{event.rating}</span>
                            </div>
                          </div>
                          <Link to={`/events/${event.slug}`}
                            className="w-full flex items-center justify-center gap-2 py-3 transition-all duration-200"
                            style={{ border: `1px solid ${BORDER}`, color: ACCENT, fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: "6px", background: "transparent", textDecoration: "none", display: "flex" }}
                            onMouseEnter={e => { e.currentTarget.style.background = ACCENT; e.currentTarget.style.color = "#fff"; }}
                            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = ACCENT; }}
                          >
                            Learn More <ChevronRight size={14} />
                          </Link>
                        </div>
                      </motion.div>
                    );
                  })}
              </div>

            </div>

            {/* Logo + intro */}
            <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
              <div>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase" }}>
                  Presented by Foundation Equine Clinic
                </span>
                <h2 className="mt-3 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700, color: HEADING, lineHeight: 1.15 }}>
                  Elevating Eventing Across the Southeast
                </h2>
                <p className="mb-4" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, lineHeight: 1.8 }}>
                  The War Horse Event Series (WHES), presented by Foundation Equine Clinic, is a premier competition series that continues to elevate the sport of eventing across the Southeast and Mid-Atlantic regions. The WHES has grown exponentially year after year, attracting competitors, sponsors, and volunteers who are passionate about the sport and its development.
                </p>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, lineHeight: 1.8 }}>
                  WHES remains dedicated to horse and rider development by offering dressage, cross-country, and show jumping <strong style={{ color: HEADING }}>schooling 2 days before each competition</strong>.
                </p>
                <div className="flex flex-wrap gap-3 mt-8">
                  <Link to="/events?filter=war-horse" className="px-7 py-3.5 flex items-center gap-2 transition-all duration-200"
                    style={{ background: ACCENT, color: "#fff", fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: "6px", textDecoration: "none" }}
                    onMouseEnter={e => (e.currentTarget.style.background = "#3a6347")}
                    onMouseLeave={e => (e.currentTarget.style.background = ACCENT)}>
                    See the full 2026 WHES schedule <ChevronRight size={14} />
                  </Link>
                </div>
              </div>

              <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }} viewport={{ once: true }}
                style={{ borderRadius: "12px", overflow: "hidden", boxShadow: "0 12px 40px rgba(13,31,16,0.14)" }}>
                <img src="https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/WHES-Page-Elevating-East-Coast-Replacement.webp" alt="Elevating Eventing Across the Southeast"
                  style={{ width: "100%", height: "480px", objectFit: "cover", objectPosition: "center top", display: "block" }} />
              </motion.div>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
              {highlights.map((h, i) => (
                <motion.div key={h.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.07 }} viewport={{ once: true }}
                  className="p-6" style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "8px", boxShadow: "0 2px 12px rgba(26,43,31,0.05)" }}>
                  <div className="w-10 h-10 flex items-center justify-center mb-4" style={{ background: `${ACCENT}15`, borderRadius: "6px" }}>{h.icon}</div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", fontWeight: 600, color: HEADING, marginBottom: "6px" }}>{h.title}</div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: BODY, lineHeight: 1.6 }}>{h.desc}</div>
                </motion.div>
              ))}
            </div>

            {/* Contact + Official Media */}
            <div className="grid md:grid-cols-2 gap-6 mb-20">
              <div className="p-8" style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "8px" }}>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase" }}>Get In Touch</span>
                <h3 className="mt-3 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 600, color: HEADING }}>Contact the Show Office</h3>
                <div className="flex flex-col gap-4">
                  <a href="mailto:secretary@carolinahorsepark.com" className="flex items-center gap-3" style={{ textDecoration: "none" }}>
                    <div className="w-9 h-9 flex items-center justify-center flex-shrink-0" style={{ background: `${ACCENT}12`, borderRadius: "6px" }}><Mail size={16} color={ACCENT} /></div>
                    <div>
                      <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: BODY, textTransform: "uppercase", letterSpacing: "0.08em" }}>Email</div>
                      <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: HEADING }}>secretary@carolinahorsepark.com</div>
                    </div>
                  </a>
                  <a href="tel:9106904295" className="flex items-center gap-3" style={{ textDecoration: "none" }}>
                    <div className="w-9 h-9 flex items-center justify-center flex-shrink-0" style={{ background: `${ACCENT}12`, borderRadius: "6px" }}><Phone size={16} color={ACCENT} /></div>
                    <div>
                      <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: BODY, textTransform: "uppercase", letterSpacing: "0.08em" }}>Phone</div>
                      <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: HEADING }}>(910) 690-4295</div>
                    </div>
                  </a>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 flex items-center justify-center flex-shrink-0" style={{ background: `${ACCENT}12`, borderRadius: "6px" }}><MapPin size={16} color={ACCENT} /></div>
                    <div>
                      <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: BODY, textTransform: "uppercase", letterSpacing: "0.08em" }}>Venue</div>
                      <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: HEADING }}>Carolina Horse Park, 2814 Montrose Rd, Raeford, NC 28376</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* High Time Photography */}
              <motion.a href="https://www.hightimephotos.com/" target="_blank" rel="noopener noreferrer"
                style={{ textDecoration: "none", display: "block", borderRadius: "8px", overflow: "hidden", position: "relative", minHeight: "260px" }}
                whileHover="hover" initial="rest">
                <motion.img src={imgHighTime} alt="High Time Photography"
                  variants={{ rest: { scale: 1 }, hover: { scale: 1.04 } }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 35%" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,10,9,0.85) 0%, rgba(8,10,9,0.35) 55%, rgba(8,10,9,0.1) 100%)" }} />
                <div style={{ position: "absolute", top: "14px", right: "14px", background: "rgba(255,255,255,0.15)", backdropFilter: "blur(6px)", borderRadius: "6px", padding: "5px 8px", display: "flex", alignItems: "center", gap: "5px" }}>
                  <ExternalLink size={11} color="#ffffff" />
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "#ffffff", letterSpacing: "0.1em" }}>Visit Site</span>
                </div>
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "20px 22px" }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "rgba(255,255,255,0.82)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "5px" }}>Official Photographer</div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700, color: "#f0ece0", lineHeight: 1.1 }}>High Time Photography</div>
                </div>
              </motion.a>
            </div>

            {/* WHES Sponsors */}
            {(() => {
              const whesSponsors = [
                { name: "Foundation Equine Clinic", website: "https://foundationequineclinic.com" },
                { name: "DMP Equine Insurance" },
                { name: "Visit Pinehurst, Southern Pines, Aberdeen", website: "https://homeofgolf.com" },
                { name: "Cabin Branch Tack Shop" },
                { name: "Southern Pawz Spa & Boutique" },
                { name: "Cargill", website: "https://cargill.com" },
                { name: "Nutrena", website: "https://nutrenaworld.com" },
                { name: "County Saddlery" },
                { name: "Roasted and Toasted" },
                { name: "Kent Nutrition", logoScale: 0.7, website: "https://www.kentfeeds.com" },
                { name: "Blue Pine" },
                { name: "American Regent" },
                { name: "WHES Community Partner" },
                { name: "Correct Connect" },
                { name: "Schneiders" },
                { name: "Aberdeen Supply Company" },
                { name: "Thomas Tire | Commercial & Offroad" },
                { name: "Setters' Run Farm" },
                { name: "Yarborough Equine" },
                { name: "Stubben" },
                { name: "Lisa Dreher Bell" },
                { name: "Cassidy Sitton" },
              ];
              const logoSponsors = whesSponsors.filter(s => sponsorLogos[s.name]);
              const textSponsors = whesSponsors.filter(s => !sponsorLogos[s.name]);
              return (
                <div className="mt-8 p-8" style={{ background: CARD, borderRadius: "10px", border: `1px solid ${BORDER}` }}>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: ACCENT, letterSpacing: "0.2em", textTransform: "uppercase", display: "block", marginBottom: "6px" }}>
                    Thank You To Our
                  </span>
                  <h3 className="mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 700, color: HEADING, margin: "0 0 20px" }}>
                    WHES Sponsors
                  </h3>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px", alignItems: "center" }}>
                    {logoSponsors.map((sponsor) => {
                      const logo = sponsorLogos[sponsor.name];
                      const logoMaxH = `${Math.round(116 * ((sponsor as any).logoScale ?? 1))}px`;
                      const inner = <img src={logo} alt={sponsor.name} style={{ maxHeight: logoMaxH, maxWidth: "100%", objectFit: "contain", display: "block", margin: "0 auto" }} />;
                      return sponsor.website ? (
                        <a key={sponsor.name} href={sponsor.website} target="_blank" rel="noopener noreferrer"
                          className="transition-opacity duration-200"
                          style={{ textDecoration: "none", opacity: 1 }}
                          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
                          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                        >{inner}</a>
                      ) : (
                        <div key={sponsor.name}>{inner}</div>
                      );
                    })}
                  </div>
                  {textSponsors.length > 0 && (
                    <div className="flex flex-wrap justify-center gap-6 mt-6 pt-5" style={{ borderTop: `1px solid ${BORDER}` }}>
                      {textSponsors.map((sponsor) => (
                        <span key={sponsor.name} style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 700, color: HEADING, textAlign: "center", lineHeight: 1.4 }}>
                          {sponsor.name}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })()}

            {/* Bottom CTA */}
            <div className="p-10 text-center" style={{ background: DARK, borderRadius: "8px" }}>
              <img src="https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/WHEs_Foundation_SponsorHero-1.jpg" alt="War Horse Event Series" style={{ width: "240px", margin: "0 auto 24px", display: "block" }} />
              <h2 className="mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.2 }}>
                Develop Your Skills. Achieve Your Personal Best.
              </h2>
              <p className="mb-8 max-w-xl mx-auto" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: "rgba(240,236,224,0.82)", lineHeight: 1.8 }}>
                Whether you're a grassroots competitor gaining your first experience or an ambitious rider developing a young horse, the War Horse Event Series offers the environment, the courses, and the community to help you grow.
              </p>
              <div className="flex items-center justify-center gap-4 flex-wrap mb-10">
                <a href="mailto:secretary@carolinahorsepark.com"
                  className="px-8 py-4 flex items-center gap-2 transition-all duration-200"
                  style={{ background: ACCENT, color: "#fff", fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: "6px", textDecoration: "none" }}
                  onMouseEnter={e => (e.currentTarget.style.background = "#3a6347")}
                  onMouseLeave={e => (e.currentTarget.style.background = ACCENT)}>
                  Contact Show Office <Mail size={14} />
                </a>
                <Link to="/events"
                  className="px-8 py-4 flex items-center gap-2 transition-all duration-200"
                  style={{ border: "1px solid rgba(240,236,224,0.25)", color: "rgba(240,236,224,0.75)", fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: "6px", textDecoration: "none" }}>
                  ← All Events
                </Link>
              </div>

              {/* CTA sponsor credit */}
              <div style={{ borderTop: "1px solid rgba(240,236,224,0.1)", paddingTop: "24px", display: "flex", alignItems: "center", justifyContent: "center", gap: "16px", flexWrap: "wrap" }}>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "rgba(240,236,224,0.82)", letterSpacing: "0.2em", textTransform: "uppercase" }}>
                  Proudly Presented By
                </span>
                <a href="https://foundationequine.com" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center" }}>
                  <img
                    src={foundationEquineLogo}
                    alt="Foundation Equine Clinic"
                    style={{ height: "36px", width: "auto", objectFit: "contain", filter: "brightness(0) invert(1)", opacity: 0.75, display: "block", transition: "opacity 0.2s" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLImageElement).style.opacity = "1"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLImageElement).style.opacity = "0.75"; }}
                  />
                </a>
              </div>
            </div>

          </div>
    </div>
  );
}
