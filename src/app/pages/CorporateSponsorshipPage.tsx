import { motion } from "motion/react";
import { CheckCircle2, Mail, TrendingUp, Users, Leaf, BarChart3, Award, Shield } from "lucide-react";
import { SubPageHero } from "../components/SubPageHero";
import { SponsorsSection } from "../components/SponsorsAndFooter";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const imgAerial = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/untitled-3249_Topaz_Gigapixel_2x_scale.webp";
const imgCrowd = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/IMG_3988-2.webp";
const imgRider = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/654827935_1537937231672708_5199269452665341870_n.webp";
const imgAwards    = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/485404783_1371835394048376_7856288884755226051_n.webp";
const imgClub      = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/CorporateSponsorshipCargillReplacement.webp";
const imgCommunity = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/CorporateSponsorshipReplaceKubotaindiversificationsection.webp";
const imgLandRover = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/12/2023_JulyHT-4035-scaled.webp";
const imgWarHorseAwards = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/12/WC9B2284-scaled.webp";
const imgBarnSponsor = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/12/Barn-Sign-Seminole.webp";
const imgSponsoredJump = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/12/2023_OctoberHT-6380-scaled.webp";

// ── Design tokens ──────────────────────────────────────────────────────────────
const IVORY   = "#f0ece0";
const IVORY2  = "#e8e4d6";
const DARK    = "#071209";
const HEADING = "#1a2b1f";
const BODY    = "rgba(26,43,31,0.78)";
const MUTED   = "rgba(26,43,31,0.78)";
const ACCENT  = "#4a7c59";
const GOLD    = "#c9a84c";
const BORDER  = "rgba(26,43,31,0.09)";

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", letterSpacing: "0.26em", textTransform: "uppercase", color: light ? "rgba(174,207,138,0.7)" : MUTED }}>
      {children}
    </span>
  );
}

function SectionRule({ light = false }: { light?: boolean }) {
  return <div style={{ width: "48px", height: "2px", borderRadius: "2px", background: light ? "rgba(201,168,76,0.6)" : ACCENT, marginTop: "14px", marginBottom: "28px" }} />;
}

// ── Activation categories ──────────────────────────────────────────────────────
const activations = [
  {
    icon: <Users size={20} color={ACCENT} />,
    title: "Canine & Lifestyle Brands",
    desc: "Thousands of dog owners accompany riders to every event. Product sampling, demos, and branded experiences connect directly with a captive, highly engaged audience.",
  },
  {
    icon: <TrendingUp size={20} color={ACCENT} />,
    title: "Auto & Equipment",
    desc: "On-site test drives and equipment demos across 317 acres — an activation impossible at a stadium. Reach affluent decision-makers in a relaxed, high-dwell environment.",
  },
  {
    icon: <Award size={20} color={ACCENT} />,
    title: "Hospitality & Dining",
    desc: "Exclusive tastings and brand experiences in the VIP Carolina Club — a curated venue for an affluent, leisure-focused audience seeking premium experiences.",
  },
  {
    icon: <Leaf size={20} color={ACCENT} />,
    title: "The Eco-Halo",
    desc: "Align your brand with land preservation and ecological education. Sponsoring our trails and conservation programs connects you with sustainability goals, not just sporting goals.",
  },
  {
    icon: <BarChart3 size={20} color={ACCENT} />,
    title: "Professional Services",
    desc: "Our audience are business owners, executives, and decision-makers. A branded 'Business Hub' or financial services presence places your brand directly in front of community leaders.",
  },
  {
    icon: <Shield size={20} color={ACCENT} />,
    title: "Health & Wellness",
    desc: "From endurance athletes at our 5K events to equestrians managing high-performance animals — health, nutrition, and wellness brands find a naturally receptive audience here.",
  },
];

export function CorporateSponsorshipPage() {
  return (
    <div style={{ background: IVORY }}>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <SubPageHero
        label="Corporate Sponsorship"
        title="A Partnership That Goes Beyond the Competition"
        subtitle="Connect your brand with a highly engaged audience of equestrians, families and outdoor enthusiasts - on site, online and throughout the year."
        accentColor={ACCENT}
        breadcrumb="Corporate Sponsorship"
        hideBreadcrumb={false}
      />

      {/* ── Intro: The Vision ────────────────────────────────────────────── */}
      <section style={{ background: IVORY, padding: "96px 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
              <Eyebrow>The Vision</Eyebrow>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.8rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1, marginTop: "12px" }}>
                Put Your Brand at the Center of the Carolina Horse Park
              </h2>
              <SectionRule />
              <div className="flex flex-col gap-5">
                {[
                  "The Carolina Horse Park offers businesses a unique opportunity to connect with a highly engaged audience of equestrians, outdoor enthusiasts and families from across the region throughout the year.",
                  "Located on 315 acres in the North Carolina Sandhills, the Carolina Horse Park is a 501(c)(3) nonprofit organization and premier competition venue hosting more than 40 events annually. From international and national competition to grassroots shows and community events, the Park welcomes competitors, horse owners, families, spectators, volunteers and visitors from across the Carolinas and throughout the country.",
                  "Partnerships are customized to meet each sponsor’s goals and can include year-round visibility, individual event sponsorships, or a combination of both.",
                ].map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.08 }} viewport={{ once: true }}
                    className="flex gap-4 items-start">
                    <CheckCircle2 size={16} color={ACCENT} style={{ flexShrink: 0, marginTop: "3px" }} />
                    <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, lineHeight: 1.8 }}>
                      {item}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.1 }} viewport={{ once: true }}
              style={{ borderRadius: "12px", overflow: "hidden", aspectRatio: "4/3" }}>
              <ImageWithFallback
                src={imgAerial}
                alt="Aerial view of Carolina Horse Park"
                className="w-full h-full object-cover"
                style={{ objectPosition: "center 30%" }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section aria-labelledby="beyond-sport-heading" style={{ background: IVORY2, padding: "80px 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <h2 id="beyond-sport-heading" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.8rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1 }}>
            More than Equestrian Sport
          </h2>
          <SectionRule />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "A Valuable Audience", text: "Connect with horse owners, professionals, business owners, families and outdoor enthusiasts throughout the Sandhills and beyond." },
              { title: "High Dwell Time", text: "Competitors and families often spend three to five days on-site, creating repeated brand exposure throughout an event." },
              { title: "Year-Round Reach", text: "More than 40 annual events provide consistent visibility across competitions, community events and diverse audiences." },
              { title: "Room to Activate", text: "Our 315-acre venue offers space for product displays, hospitality, demonstrations, sampling and custom brand experiences." },
              { title: "Regional & National Exposure", text: "Reach audiences across the Carolinas and Southeast, with signature events attracting top athletes from across the country and beyond." },
              { title: "Community Impact", text: "Support a nonprofit committed to open space, recreation and expanded community programming with an incredible setting for fun runs and walks, canine activities, educational programs and other community events." },
            ].map((item) => (
              <article key={item.title} className="p-7" style={{ background: IVORY, border: `1px solid ${BORDER}`, borderTop: `3px solid ${ACCENT}`, borderRadius: "10px" }}>
                <h3 className="mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700, color: HEADING, lineHeight: 1.25 }}>{item.title}</h3>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: HEADING, lineHeight: 1.8 }}>{item.text}</p>
              </article>
            ))}
          </div>
          <div className="grid md:grid-cols-[1.35fr_0.85fr] gap-4 mt-12">
            <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}
              className="overflow-hidden rounded-xl h-[320px] md:h-[440px]">
              <ImageWithFallback
                src={imgRider}
                alt="Competitor riding at the Carolina International"
                className="w-full h-full object-cover"
                style={{ objectPosition: "center 25%" }}
              />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} viewport={{ once: true }}
              className="overflow-hidden rounded-xl h-[320px] md:h-[440px]">
              <ImageWithFallback
                src={imgLandRover}
                alt="Land Rover sponsor activation at the Carolina Horse Park"
                className="w-full h-full object-cover"
                style={{ objectPosition: "center 52%" }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section aria-labelledby="partnership-opportunities-heading" style={{ background: DARK, padding: "80px 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <h2 id="partnership-opportunities-heading" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.8rem)", fontWeight: 700, color: IVORY, lineHeight: 1.1 }}>
            Partnership Opportunities
          </h2>
          <SectionRule light />
          <p className="max-w-3xl mb-6" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: IVORY, lineHeight: 1.8 }}>
            Partnerships are available at all investment levels and can be tailored to your company’s marketing goals, target audience and budget.
          </p>
          <p className="mb-8" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", fontWeight: 600, color: IVORY }}>Opportunities include:</p>
          <ul className="grid md:grid-cols-2 gap-x-12 gap-y-8">
            {[
              { title: "Year-Round Partnerships", text: "Build a consistent brand presence across the Carolina Horse Park and its annual calendar." },
              { title: "Carolina International CCI & Horse Trials", text: "Connect with elite athletes, national-level competitors, owners and spectators at the Park’s marquee international event." },
              { title: "War Horse Event Series", text: "Reach the grassroots equestrian community through the Park’s popular multi-event series and championship." },
              { title: "Community Events & Series", text: "Connect with local families and residents through a growing calendar of community events, outdoor experiences and family-friendly activities designed to bring new audiences to the Carolina Horse Park." },
              { title: "Discipline & Event Specific Sponsorships", text: "Partner with eventing, hunter/jumper, dressage, combined driving and other competitions throughout the year." },
              { title: "Custom Partnerships", text: "Create a program around a specific audience, event, experience or marketing objective." },
            ].map((item) => (
              <li key={item.title} className="flex gap-4 items-start">
                <CheckCircle2 size={20} color={GOLD} aria-hidden="true" className="shrink-0 mt-1" />
                <div>
                  <h3 className="mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700, color: IVORY, lineHeight: 1.3 }}>{item.title}</h3>
                  <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: IVORY, lineHeight: 1.8 }}>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="grid md:grid-cols-3 gap-4 mt-14">
            {[
              { src: imgAwards, alt: "Awards ceremony at the Carolina Horse Park", position: "center 30%" },
              { src: imgCommunity, alt: "Community event at the Carolina Horse Park", position: "center 40%" },
              { src: imgWarHorseAwards, alt: "War Horse Event Series competitors with sponsor signage", position: "center center" },
            ].map((image, i) => (
              <motion.div key={image.src} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.08 }} viewport={{ once: true }}
                className="overflow-hidden rounded-xl h-[280px]" style={{ border: "1px solid rgba(240,236,224,0.12)" }}>
                <ImageWithFallback src={image.src} alt={image.alt} className="w-full h-full object-cover" style={{ objectPosition: image.position }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="partnership-benefits-heading" style={{ background: IVORY, padding: "80px 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <h2 id="partnership-benefits-heading" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.8rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1 }}>Partnership Benefits</h2>
          <SectionRule />
          <p className="mb-8" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: HEADING, lineHeight: 1.8 }}>Depending on the sponsorship level, benefits may include:</p>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-5 mb-10">
            {[
              "on-site signage and branding",
              "digital and social media exposure",
              "website recognition",
              "PA announcements",
              "vendor or display space",
              "branded competition elements",
              "hospitality opportunities",
              "product integration",
              "custom activations",
            ].map((benefit) => (
              <li key={benefit} className="flex items-start gap-3" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: HEADING, lineHeight: 1.6 }}>
                <CheckCircle2 size={20} color={ACCENT} aria-hidden="true" className="shrink-0 mt-1" />
                {benefit}
              </li>
            ))}
          </ul>
          <p className="max-w-4xl" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: HEADING, lineHeight: 1.8 }}>Our goal is to create partnerships that provide meaningful value for our sponsors while supporting the continued growth and success of the Carolina Horse Park.</p>
          <div className="grid md:grid-cols-3 gap-4 mt-12">
            {[
              { src: imgClub, alt: "Carolina Club VIP hospitality at the Carolina Horse Park", position: "center 30%" },
              { src: imgBarnSponsor, alt: "Seminole Feed sponsor signage on a Carolina Horse Park barn", position: "center top" },
              { src: imgSponsoredJump, alt: "Rider clearing a sponsored jump at the Carolina Horse Park", position: "center center" },
            ].map((image, i) => (
              <motion.div key={image.src} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.08 }} viewport={{ once: true }}
                className="overflow-hidden rounded-xl h-[300px]" style={{ boxShadow: "0 8px 28px rgba(26,43,31,0.10)" }}>
                <ImageWithFallback src={image.src} alt={image.alt} className="w-full h-full object-cover" style={{ objectPosition: image.position }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Audience Stats (dark) ─────────────────────────────────────────── */}
      <section style={{ background: DARK, padding: "96px 0", position: "relative", overflow: "hidden" }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse at 70% 50%, ${ACCENT}18 0%, transparent 65%)` }} />
        <div className="max-w-7xl mx-auto px-6 md:px-16 relative">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
            <Eyebrow light>The Audience</Eyebrow>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.8rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1.1, marginTop: "12px" }}>
              Access a Highly Sought-After Equestrian &amp; Canine Audience
            </h2>
            <div style={{ width: "48px", height: "2px", borderRadius: "2px", background: GOLD, margin: "16px auto 0" }} />
          </motion.div>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {[
              { value: "$215k+", label: "Avg. Competitor Household Income", sub: "vs. national avg ~$60k–$83k" },
              { value: "3–5 Days", label: "Average On-Site Dwell Time", sub: "competitors, grooms & support teams" },
              { value: "$460k+", label: "Median Home Value, Primary Visitor Base", sub: "Pinehurst / Southern Pines corridor" },
              { value: "40+", label: "Weeks of Activity Per Year", sub: "192 permanent stalls, $3.5M annual revenue" },
            ].map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.08 }} viewport={{ once: true }}
                className="text-center p-6" style={{ background: "rgba(255,255,255,0.06)", border: `1px solid ${GOLD}40`, borderTop: `3px solid ${GOLD}`, borderRadius: "10px" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.4rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1 }}>{stat.value}</div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, color: GOLD, lineHeight: 1.45, marginTop: "10px" }}>{stat.label}</div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: "rgba(240,236,224,0.82)", marginTop: "7px", lineHeight: 1.55 }}>{stat.sub}</div>
              </motion.div>
            ))}
          </div>

          {/* Quote pull */}
          <motion.div className="max-w-3xl mx-auto text-center" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} viewport={{ once: true }}>
            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.1rem, 2vw, 1.45rem)", color: "rgba(240,236,224,0.75)", lineHeight: 1.65, fontStyle: "italic" }}>
              "If you buy a billboard on I-95, you get reach. If you partner with the Carolina Horse Park, you get access. Our visitors are educated, engaged and have significant purchasing power — and, most importantly, they spend days with us, not seconds passing by."
            </p>
          </motion.div>

          {/* Reach metrics row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 mb-0">
            {[
              { value: "45,000", label: "Annual Visits", desc: "~2.7 visitors per competitor, across 42 competition weeks" },
              { value: "21,000", label: "Social Media Followers", desc: "Our influencers have a reach to millions!" },
              { value: "6,600", label: "Email Newsletter Subscribers", desc: "Direct inbox access to our most engaged community members" },
              { value: "72,000", label: "Website Visits", desc: "Interactive brand engagement" },
            ].map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.08 }} viewport={{ once: true }}
                className="text-center p-6" style={{ background: "rgba(255,255,255,0.06)", border: `1px solid ${ACCENT}50`, borderTop: `3px solid ${ACCENT}`, borderRadius: "10px" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.4rem)", fontWeight: 700, color: "#f0ece0", lineHeight: 1 }}>{stat.value}</div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, color: ACCENT, lineHeight: 1.45, marginTop: "10px" }}>{stat.label}</div>
                {stat.desc && <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: "rgba(240,236,224,0.82)", marginTop: "7px", lineHeight: 1.55 }}>{stat.desc}</div>}
              </motion.div>
            ))}
          </div>

          {/* Audience photo */}
          <motion.div className="mt-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }} viewport={{ once: true }}
            style={{ borderRadius: "12px", overflow: "hidden", height: "340px" }}>
            <ImageWithFallback
              src={imgCrowd}
              alt="Spectators and competitors at Carolina Horse Park"
              className="w-full h-full object-cover"
              style={{ objectPosition: "center 40%" }}
            />
          </motion.div>
        </div>
      </section>

      {/* ── Engagement: Activation Opportunities ────────────────────────── */}
      <section style={{ background: IVORY2, padding: "96px 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <motion.div className="max-w-2xl mb-14" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
            <Eyebrow>The Engagement</Eyebrow>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.8rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1, marginTop: "12px" }}>
              More than Brand Exposure
            </h2>
            <SectionRule />
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "17px", color: BODY, lineHeight: 1.85 }}>
              We don't want to just put your logo on a jump. We want to integrate your product, service, and community relevance into the lifestyle experience. Here's what that looks like across industries.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 mb-10 md:mb-12">
            {activations.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.07 }} viewport={{ once: true }}
                className="grid grid-cols-[32px_minmax(0,1fr)] content-start gap-x-3 gap-y-1 p-4 md:p-5" style={{ background: "#fff", border: `1px solid ${BORDER}`, borderRadius: "10px", boxShadow: "0 2px 16px rgba(26,43,31,0.05)" }}>
                <div className="row-span-2 w-8 h-8 flex items-center justify-center" style={{ background: `${ACCENT}12`, borderRadius: "8px" }}>
                  {item.icon}
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 700, color: HEADING, lineHeight: 1.4 }}>{item.title}</h3>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: HEADING, lineHeight: 1.55 }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section style={{ background: DARK, padding: "80px 0" }}>
        <div className="max-w-4xl mx-auto px-6 md:px-16 text-center">
          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: 700, color: IVORY, lineHeight: 1.1, marginBottom: "24px" }}>
              Let’s Build a Partnership Together
            </h2>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "17px", color: IVORY, lineHeight: 1.8, maxWidth: "680px", margin: "0 auto 28px" }}>
              No two businesses are exactly alike, and sponsorships shouldn’t be either. We work directly with our partners to create customized opportunities based on your goals, audience and budget.
            </p>
            <p className="mb-6" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "17px", color: IVORY, lineHeight: 1.8 }}>
              Contact our Director of Development, Shannon Habenicht to start the conversation.
            </p>
            <a href="mailto:ShannonH@carolinahorsepark.com"
              className="inline-flex max-w-full items-center justify-center gap-3 px-5 py-4 sm:px-8 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", fontWeight: 700, textDecoration: "none", background: GOLD, color: DARK }}>
              <Mail size={20} aria-hidden="true" className="shrink-0" />
              <span className="break-all">ShannonH@carolinahorsepark.com</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── Sponsors & Footer ────────────────────────────────────────────── */}
      <SponsorsSection />
    </div>
  );
}
