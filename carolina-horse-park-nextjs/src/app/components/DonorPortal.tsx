"use client";

import { useState, useRef } from "react";
import { Link } from "../compat/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Gift, BarChart2, Star, CheckCircle2, ChevronRight, Users } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useWPDonation } from "../hooks/useWPDonation";
const donorHeroPhoto = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/485129514_1370674524164463_5143232028099699731_n.webp";

const impactStats = [
  { value: "$200M+", label: "Economic Impact Since 1998", icon: <Star size={20} color="var(--gold)" /> },
  { value: "56", label: "Scholars & Local Artists Supported Annually", icon: <Gift size={20} color="var(--gold)" /> },
  { value: "317", label: "Acres Preserved", icon: <BarChart2 size={20} color="var(--gold)" /> },
];

const TIER_STYLES = [
  { color: "rgba(138,170,148,0.15)", borderColor: "rgba(138,170,148,0.4)",  textColor: "var(--sage)" },
  { color: "rgba(201,168,76,0.08)",  borderColor: "rgba(201,168,76,0.5)",   textColor: "var(--gold)" },
  { color: "rgba(45,94,62,0.15)",    borderColor: "rgba(201,168,76,0.3)",   textColor: "var(--gold)" },
];

export function DonorPortal({ hideTabs, homepageLayout, hideSteward }: { hideTabs?: boolean; homepageLayout?: boolean; hideSteward?: boolean } = {}) {
  const { donation } = useWPDonation();

  const [selectedAmount, setSelectedAmount] = useState(100);
  const [customAmount, setCustomAmount] = useState("");
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const [donationStep, setDonationStep] = useState<"select" | "coming_soon">("select");
  const [activeView, setActiveView] = useState<"give">("give");
  const formRef = useRef<HTMLDivElement>(null);

  const finalAmount = customAmount ? parseInt(customAmount) || 0 : selectedAmount;

  const selectTier = (tierName: string, tierAmount: number) => {
    setSelectedTier(tierName);
    setDonationStep("select");
    setActiveView("give");
    if (donation.donationAmounts.includes(tierAmount)) {
      setSelectedAmount(tierAmount);
      setCustomAmount("");
    } else {
      setCustomAmount(String(tierAmount));
      setSelectedAmount(0);
    }
    setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 50);
  };

  return (
    <section
      id="donor-portal"
      className="py-(--section-space) px-6 md:px-16 relative"
      style={{
        background: "linear-gradient(to bottom, var(--background) 0%, var(--secondary) 50%, var(--background) 100%)",
      }}
    >
      {/* Gold divider */}
      <div
        className="max-w-7xl mx-auto mb-16 h-px"
        style={{ background: "linear-gradient(to right, transparent, var(--gold), transparent)" }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center mb-14">
          <motion.div
            initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}
            className="overflow-hidden"
            style={{ borderRadius: "10px", border: "1px solid rgba(201,168,76,0.2)", boxShadow: "0 8px 40px rgba(0,0,0,0.35)" }}>
            <ImageWithFallback
              src={donorHeroPhoto}
              alt="Person overlooking the Carolina Horse Park arena"
              style={{ width: "100%", aspectRatio: "1 / 1", objectFit: "cover", objectPosition: "center 20%", display: "block" }}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "var(--gold)", letterSpacing: "0.2em", textTransform: "uppercase" }}>
              Support the Park
            </span>
            <h2
              className="mt-3 mb-4"
              style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "var(--cream)", lineHeight: 1.1 }}
            >
              Invest in a lasting legacy in the Carolinas.
            </h2>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: "var(--muted-foreground)", lineHeight: 1.7 }}>
              Carolina Horse Park is a 501(c)(3) nonprofit foundation that stewards 317 acres of preserved land in Raeford, NC — hosting Olympic-level equestrian events, funding youth scholarships, and building a community lifestyle destination for the Sandhills region.
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "16px", color: "var(--muted-foreground)", lineHeight: 1.7 }}>
                Every gift — from $25 to $25,000 — directly supports land preservation, competition infrastructure, community programs, and the next generation of riders who call this park home.
            </p>

            {/* Impact stats */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              {impactStats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-5 text-center"
                  style={{
                    background: "var(--card)",
                    border: "1px solid rgba(201,168,76,0.15)",
                    borderRadius: "8px",
                  }}
                >
                  <div className="flex justify-center mb-3">{stat.icon}</div>
                  <div
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "24px",
                      fontWeight: 700,
                      color: "var(--gold)",
                      lineHeight: 1,
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="mt-1"
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      fontSize: "12px",
                      color: "var(--muted-foreground)",
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* View toggle */}
        {!hideTabs && <div className="flex justify-center gap-2 mb-10">
          <a
            href="https://checkout.square.site/merchant/WJH5NT65P0EFQ/checkout/7ICMONY2AL3B7IASETH3GVRB"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 transition-all duration-200"
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: "13px",
              fontWeight: 500,
              letterSpacing: "0.06em",
              borderRadius: "6px",
              background: activeView === "give" ? "var(--gold)" : "transparent",
              color: activeView === "give" ? "var(--forest)" : "var(--muted-foreground)",
              border: `1px solid ${activeView === "give" ? "var(--gold)" : "rgba(201,168,76,0.2)"}`,
              textDecoration: "none",
            }}
          >
            Make a Gift
          </a>
          <Link
            to="/about/foundation-impact"
            className="px-6 py-2.5 transition-all duration-200"
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: "13px",
              fontWeight: 500,
              letterSpacing: "0.06em",
              borderRadius: "6px",
              background: "transparent",
              color: "var(--muted-foreground)",
              border: "1px solid rgba(201,168,76,0.2)",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
            }}
          >
            Our Impact
          </Link>
        </div>}

        {homepageLayout ? (
          <HomepageGiftSections hideSteward={hideSteward} />
        ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            {activeView === "give" && (
              <div className="grid md:grid-cols-2 gap-10 items-start">
                {/* Donation form */}
                <div
                  ref={formRef}
                  className="p-8"
                  style={{
                    background: "var(--card)",
                    border: "1px solid rgba(201,168,76,0.2)",
                    borderRadius: "8px",
                  }}
                >
                  {donationStep === "select" && (
                    <>
                      <div
                        className="mb-6"
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          fontSize: "22px",
                          fontWeight: 600,
                          color: "var(--cream)",
                        }}
                      >
                        {donation.donationTitle}
                      </div>

                      <div className="grid grid-cols-3 gap-3 mb-6">
                        {donation.donationAmounts.map((amt) => {
                          const isActive = selectedAmount === amt && !customAmount;
                          const matchesTier = donation.tiers.find(t => t.amount === amt);
                          return (
                            <button
                              key={amt}
                              onClick={() => { setSelectedAmount(amt); setCustomAmount(""); setSelectedTier(matchesTier?.name ?? null); }}
                              className="py-3 transition-all duration-150"
                              style={{
                                background: isActive ? "var(--gold)" : "var(--input-background)",
                                color: isActive ? "var(--forest)" : "var(--cream)",
                                fontFamily: "'Playfair Display', serif",
                                fontSize: "18px",
                                fontWeight: 600,
                                borderRadius: "6px",
                                border: `1px solid ${isActive ? "var(--gold)" : "rgba(201,168,76,0.15)"}`,
                              }}
                            >
                              ${amt}
                            </button>
                          );
                        })}
                      </div>

                      <div className="mb-6">
                        <label
                          style={{
                            fontFamily: "'Space Mono', monospace",
                            fontSize: "12px",
                            color: "var(--muted-foreground)",
                            letterSpacing: "0.12em",
                            textTransform: "uppercase",
                            display: "block",
                            marginBottom: "8px",
                          }}
                        >
                          {donation.customAmountLabel}
                        </label>
                        <div
                          className="flex items-center"
                          style={{
                            border: "1px solid rgba(201,168,76,0.2)",
                            borderRadius: "6px",
                            background: "var(--input-background)",
                            overflow: "hidden",
                          }}
                        >
                          <span
                            className="flex items-center justify-center px-4"
                            style={{
                              height: "46px",
                              background: "rgba(201,168,76,0.08)",
                              borderRight: "1px solid rgba(201,168,76,0.2)",
                              color: "var(--gold)",
                              fontFamily: "'Playfair Display', serif",
                              fontSize: "18px",
                              flexShrink: 0,
                            }}
                          >
                            $
                          </span>
                          <input
                            type="number"
                            value={customAmount}
                            onChange={(e) => { setCustomAmount(e.target.value); setSelectedTier(null); setSelectedAmount(0); }}
                            placeholder="Other amount"
                            className="flex-1 px-4"
                            style={{
                              height: "46px",
                              background: "transparent",
                              border: "none",
                              color: "var(--cream)",
                              fontFamily: "'Outfit', sans-serif",
                              fontSize: "14px",
                              outline: "none",
                            }}
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between mb-6 p-4"
                        style={{ background: "rgba(201,168,76,0.06)", borderRadius: "6px", border: "1px solid rgba(201,168,76,0.15)" }}>
                        <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "var(--muted-foreground)" }}>
                          {donation.giftSummaryLabel}
                        </span>
                        <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", fontWeight: 700, color: "var(--gold)" }}>
                          ${finalAmount}
                        </span>
                      </div>

                      <button
                        onClick={() => setDonationStep("coming_soon")}
                        className="w-full py-4 flex items-center justify-center gap-2 transition-all duration-200"
                        style={{
                          background: "var(--gold)",
                          color: "var(--forest)",
                          fontFamily: "'Outfit', sans-serif",
                          fontSize: "14px",
                          fontWeight: 600,
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          borderRadius: "6px",
                        }}
                      >
                        {donation.continueButtonText} <ChevronRight size={16} />
                      </button>
                    </>
                  )}

                  {donationStep === "coming_soon" && (
                    <div className="text-center py-10">
                      <div className="mx-auto mb-5 flex items-center justify-center"
                        style={{ width: "64px", height: "64px", borderRadius: "50%", background: "rgba(201,168,76,0.12)", border: "1px solid rgba(201,168,76,0.35)" }}>
                        <span style={{ fontSize: "28px" }}>🏇</span>
                      </div>
                      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700, color: "var(--gold)", marginBottom: "10px" }}>
                        Coming Soon
                      </div>
                      <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "var(--muted-foreground)", lineHeight: 1.7, maxWidth: "300px", margin: "0 auto 24px" }}>
                        Online donations are being set up. In the meantime, please contact us directly to make a gift.
                      </p>
                      <a href="mailto:info@carolinahorsepark.com"
                        style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "12px 28px", background: "var(--gold)", color: "var(--forest)", fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: "6px", textDecoration: "none" }}>
                        Contact Us
                      </a>
                      <button
                        onClick={() => setDonationStep("select")}
                        style={{ display: "block", margin: "16px auto 0", color: "var(--muted-foreground)", fontFamily: "'Outfit', sans-serif", fontSize: "12px", background: "none", border: "none", cursor: "pointer" }}>
                        ← Go Back
                      </button>
                    </div>
                  )}
                </div>

                {/* Membership tiers */}
                <div className="flex flex-col gap-4">
                  {donation.tiers.map((tier, i) => {
                    const isSelected = selectedTier === tier.name;
                    const style = TIER_STYLES[i] ?? TIER_STYLES[2];
                    return (
                    <div
                      key={tier.name}
                      className="p-6 relative transition-all duration-200"
                      style={{
                        background: isSelected ? (tier.featured ? "rgba(201,168,76,0.18)" : "rgba(201,168,76,0.10)") : style.color,
                        border: `1px solid ${isSelected ? "var(--gold)" : style.borderColor}`,
                        borderRadius: "8px",
                        boxShadow: isSelected ? "0 0 0 2px rgba(201,168,76,0.35)" : "none",
                        cursor: "pointer",
                      }}
                      onClick={() => selectTier(tier.name, tier.amount)}
                    >
                      {tier.featured && (
                        <div
                          className="absolute -top-3 left-6 px-3 py-0.5"
                          style={{
                            background: "var(--gold)",
                            fontFamily: "'Space Mono', monospace",
                            fontSize: "12px",
                            color: "var(--forest)",
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            borderRadius: "6px",
                          }}
                        >
                          {donation.mostPopularBadgeText}
                        </div>
                      )}
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 600, color: style.textColor }}>
                            {tier.name}
                          </div>
                          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: "var(--muted-foreground)", marginTop: "2px" }}>
                            {tier.billingPeriod}
                          </div>
                        </div>
                        <button
                          onClick={(e) => { e.stopPropagation(); selectTier(tier.name, tier.amount); }}
                          style={{ color: isSelected ? "var(--gold)" : style.textColor, fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", transition: "color 0.2s" }}
                        >
                          {isSelected ? "✓ Selected" : "Select →"}
                        </button>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        {tier.benefits.map((perk) => (
                          <div key={perk} className="flex items-center gap-2">
                            <CheckCircle2 size={12} color={style.textColor} />
                            <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "var(--cream)" }}>{perk}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                  })}
                </div>
              </div>
            )}


          </motion.div>
        </AnimatePresence>
        )}
      </div>
    </section>
  );
}

// ── Three horizontal landscape gift sections (homepage only) ──────────────────

const GOLD = "var(--gold)";
const CREAM = "var(--cream)";
const MUTED = "var(--muted-foreground)";
const CARD = "var(--card)";
const BORDER = "rgba(201,168,76,0.18)";
const SAGE = "var(--sage)";

function SectionRule() {
  return <div style={{ width: "48px", height: "2px", background: GOLD, borderRadius: "2px", margin: "14px 0 20px" }} />;
}

export function HomepageGiftSections({ hideSteward }: { hideSteward?: boolean } = {}) {
  return (
    <div className="flex flex-col gap-0">

      {/* ── 1. Friend of the Park ───────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }} viewport={{ once: true }}
        style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${BORDER}`, borderRadius: "10px", padding: "clamp(28px,4vw,48px)", marginBottom: "20px" }}
      >
        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Left: header + benefits */}
          <div>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: MUTED, letterSpacing: "0.26em", textTransform: "uppercase" }}>Annual Membership</span>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.5rem, 2.5vw, 2.1rem)", fontWeight: 700, color: CREAM, lineHeight: 1.1, marginTop: "10px" }}>
              Friends of the Park
            </h3>
            <SectionRule />
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: MUTED, lineHeight: 1.85, marginBottom: "24px" }}>
              Become a Friend of the Park and invest in open spaces, equestrian sports, and community engagement — while enjoying real, tangible benefits every time you visit. All memberships run January 1 – December 31.
            </p>

            {/* Schooling discounts card */}
            <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "10px", padding: "24px" }}>
              <div className="flex items-center gap-3 mb-4">
                <div style={{ width: "34px", height: "34px", borderRadius: "8px", background: `rgba(138,170,148,0.18)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <CheckCircle2 size={16} color={SAGE} />
                </div>
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 700, color: CREAM }}>Schooling Discounts</span>
              </div>
              <div className="flex flex-col gap-2.5">
                {[
                  { activity: "Open Schooling (Jumping, XC, Dressage)", value: "Valued at $100/day" },
                  { activity: "Cross Country Schooling", value: "Valued at $80" },
                  { activity: "Jumper Open Access", value: "Valued at $50" },
                  { activity: "Jumper Schooling Round", value: "Valued at $20" },
                  { activity: "Dressage Schooling", value: "Free" },
                ].map((item) => (
                  <div key={item.activity} className="flex flex-wrap items-start justify-between gap-x-4 gap-y-0.5 pb-2.5" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                    <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: CREAM, lineHeight: 1.5, minWidth: 0 }}>{item.activity}</span>
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: GOLD, letterSpacing: "0.08em", flexShrink: 0, marginTop: "2px" }}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right: membership rates + partner discounts */}
          <div>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: MUTED, letterSpacing: "0.2em", textTransform: "uppercase" }}>Membership Rates</span>
            <div className="grid grid-cols-2 gap-3 mt-4">
              {[
                { label: "Individual",  sub: "New Member",      price: "$180" },
                { label: "Individual",  sub: "Renewing Member", price: "$155" },
                { label: "Family",      sub: "New Member",      price: "$309" },
                { label: "Family",      sub: "Renewing Member", price: "$258" },
                { label: "Lifetime",    sub: "Individual",      price: "$1,030", highlight: true },
              ].map((p, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: i * 0.07 }} viewport={{ once: true }}
                  className={`p-5 text-center${p.highlight ? " col-span-2" : ""}`}
                  style={{ background: p.highlight ? `rgba(201,168,76,0.12)` : CARD, border: `1px solid ${p.highlight ? "rgba(201,168,76,0.4)" : BORDER}`, borderRadius: "8px" }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "26px", fontWeight: 700, color: p.highlight ? GOLD : CREAM, lineHeight: 1 }}>{p.price}</div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: CREAM, marginTop: "8px" }}>{p.label}</div>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: MUTED, letterSpacing: "0.12em", marginTop: "4px", textTransform: "uppercase" }}>{p.sub}</div>
                </motion.div>
              ))}
            </div>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: MUTED, letterSpacing: "0.12em", textTransform: "uppercase", marginTop: "14px" }}>
              Family memberships cover the primary member plus up to two immediate family members.
            </p>
            <div className="mt-4" style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "10px", padding: "24px" }}>
              <div className="flex items-center gap-3 mb-3">
                <div style={{ width: "34px", height: "34px", borderRadius: "8px", background: `rgba(201,168,76,0.12)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Users size={16} color={GOLD} />
                </div>
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 700, color: CREAM }}>Partner Discounts</span>
              </div>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: MUTED, lineHeight: 1.75 }}>
                Members receive exclusive discounts at equine and retail partner businesses across the Sandhills region — extending the value of your membership well beyond the park gates.
              </p>
            </div>
          </div>
        </div>

        {/* CTA strip — below both columns so it appears after Membership Rates on all screen sizes */}
        <div className="flex justify-center p-5 mt-6" style={{ background: `rgba(201,168,76,0.08)`, border: `1px solid rgba(201,168,76,0.25)`, borderRadius: "10px" }}>
          <a href="https://pci.jotform.com/form/233453396896068" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 text-center"
            style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", background: GOLD, color: "#1a2b1f", padding: "14px 28px", borderRadius: "6px" }}>
            Become a Friend of the Park Today!
          </a>
        </div>
      </motion.div>

      {/* ── 2. Steward of the Park ──────────────────────────────────── */}
      {!hideSteward && <motion.div
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.08 }} viewport={{ once: true }}
        style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${BORDER}`, borderRadius: "10px", padding: "clamp(28px,4vw,48px)", marginBottom: "20px" }}
      >
        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Left: description */}
          <div>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: MUTED, letterSpacing: "0.26em", textTransform: "uppercase" }}>Named Gift Opportunity</span>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.5rem, 2.5vw, 2.1rem)", fontWeight: 700, color: CREAM, lineHeight: 1.1, marginTop: "10px" }}>
              Steward of the Park
            </h3>
            <SectionRule />
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: MUTED, lineHeight: 1.85, marginBottom: "24px" }}>
              Your donation directly anchors the expansion of the Claire Bruno Garden — a beautifully designed, native, and drought-resistant landscape adjacent to the main office patio. Designed to welcome riders, families, and visitors for decades to come, the garden reflects our commitment to land stewardship: low-maintenance, deeply rooted, and genuinely beautiful.
            </p>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: MUTED, lineHeight: 1.85 }}>
              We are collaborating closely with local horticultural partners to bring this sustainable vision to life, and we could not be more excited about the transformation taking shape.
            </p>
          </div>

          {/* Right: Bronze / Silver / Gold tiers */}
          <div className="flex flex-col gap-4">
            {[
              {
                level: "Bronze Steward",
                price: "$500",
                color: "#cd7f32",
                bg: "rgba(205,127,50,0.10)",
                border: "rgba(205,127,50,0.35)",
                benefits: [
                  "Engraved brick walkway paver",
                  'Limited-edition "Steward of the Park" vanity license plate or plate holder',
                  "Exclusive Steward Of The Park-branded hat",
                ],
              },
              {
                level: "Silver Steward",
                price: "$750",
                color: "#a8a9ad",
                bg: "rgba(168,169,173,0.10)",
                border: "rgba(168,169,173,0.35)",
                benefits: [
                  "All Bronze benefits",
                  "Permanent tribute placement within the Claire Bruno Garden",
                ],
              },
              {
                level: "Gold Steward",
                price: "$1,000",
                color: "#c9a84c",
                bg: "rgba(201,168,76,0.12)",
                border: "rgba(201,168,76,0.45)",
                benefits: [
                  "All Silver benefits",
                  "Custom brass Stall Plaque featuring your name or farm — permanently displayed in our barns",
                ],
              },
            ].map((tier, i) => (
              <motion.div key={tier.level}
                initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: i * 0.09 }} viewport={{ once: true }}
                className="p-6"
                style={{ background: tier.bg, border: `1px solid ${tier.border}`, borderRadius: "10px", borderLeft: `3px solid ${tier.color}` }}
              >
                <div className="flex items-center justify-between mb-3">
                  <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", fontWeight: 700, color: tier.color }}>{tier.level}</span>
                  <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700, color: tier.color, lineHeight: 1 }}>{tier.price}</span>
                </div>
                <div className="flex flex-col gap-2">
                  {tier.benefits.map((b) => (
                    <div key={b} className="flex items-start gap-2">
                      <CheckCircle2 size={13} color={tier.color} style={{ flexShrink: 0, marginTop: "2px" }} />
                      <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: CREAM, lineHeight: 1.55 }}>{b}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
            <a href="https://pci.jotform.com/form/261524252843152" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 py-3.5"
              style={{ background: GOLD, color: "#1a2b1f", fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: "6px", textDecoration: "none" }}>
              Become a Steward
            </a>
          </div>
        </div>
      </motion.div>}

      {/* ── 3. Patron of the Park ───────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.12 }} viewport={{ once: true }}
        style={{ background: "rgba(201,168,76,0.06)", border: `1px solid rgba(201,168,76,0.3)`, borderRadius: "10px", padding: "clamp(28px,4vw,48px)" }}
      >
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Left: description */}
          <div>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: MUTED, letterSpacing: "0.26em", textTransform: "uppercase" }}>Multi-Year Giving Program</span>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.5rem, 2.5vw, 2.1rem)", fontWeight: 700, color: CREAM, lineHeight: 1.1, marginTop: "10px" }}>
              Patrons of the Park
            </h3>
            <SectionRule />
            <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: MUTED, lineHeight: 1.85 }}>
              <p style={{ marginBottom: "14px" }}>The Patrons of the Park Program offers donors the opportunity to make a multi-year commitment, providing the Park with a dependable source of ongoing funding.</p>
              <p style={{ marginBottom: "8px" }}>Commitment options include:</p>
              <ul style={{ paddingLeft: "18px", marginBottom: "14px" }}>
                <li>Three years</li>
                <li>Four years</li>
                <li>Five years</li>
              </ul>
              <p style={{ marginBottom: "8px" }}>Multi-year support helps the Park:</p>
              <ul style={{ paddingLeft: "18px", marginBottom: "14px" }}>
                <li>Plan with greater financial stability</li>
                <li>Grow and diversify our event calendar</li>
                <li>Maintain the facility at the highest standard</li>
                <li>Create a more predictable source of annual funding</li>
              </ul>
              <p>All contributions are tax-deductible.</p>
            </div>
          </div>

          {/* Right: CTA card */}
          <div className="flex flex-col gap-5">
            <div className="p-8 text-center" style={{ background: CARD, border: `1px solid rgba(201,168,76,0.35)`, borderRadius: "10px", boxShadow: "0 4px 32px rgba(0,0,0,0.25)" }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: MUTED, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "12px" }}>Annual Commitment</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "52px", fontWeight: 700, color: GOLD, lineHeight: 1 }}>$5,000</div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: MUTED, marginTop: "6px", marginBottom: "24px" }}>Per year · 3, 4, or 5-year options</div>
              <div className="flex flex-col gap-2.5 mb-8 text-left">
                {[
                  "Predictable multi-year funding commitment",
                  "Full tax deductibility on all contributions",
                  "Prominent recognition as a Founding Patron",
                  "Direct impact on facility & calendar growth",
                ].map((b) => (
                  <div key={b} className="flex items-start gap-2">
                    <CheckCircle2 size={13} color={GOLD} style={{ flexShrink: 0, marginTop: "2px" }} />
                    <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: CREAM, lineHeight: 1.55 }}>{b}</span>
                  </div>
                ))}
              </div>
              <a href="https://form.jotform.com/243315216770149" target="_blank" rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-4"
                style={{ background: GOLD, color: "#1a2b1f", fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: "6px", textDecoration: "none" }}>
                Become a Patron
              </a>
            </div>
            <Link to="/support/donor"
              className="text-center py-3"
              style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: MUTED, textDecoration: "none", letterSpacing: "0.06em" }}>
              View full donor programs →
            </Link>
          </div>
        </div>
      </motion.div>

    </div>
  );
}
