import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Phone, Mail, Clock, ChevronDown, ArrowRight } from "lucide-react";
import { Link, useLocation } from "react-router";
import { SubPageHero } from "../components/SubPageHero";
import { SponsorsSection } from "../components/SponsorsAndFooter";
import { submitWPContactForm, useWPContactPage } from "../hooks/useWPContactPage";
import { TurnstileWidget } from "../components/TurnstileWidget";

// ── Design tokens ──────────────────────────────────────────────────────────────
const IVORY   = "#f0ece0";
const DARK    = "#0d1f10";
const HEADING = "#1a2b1f";
const BODY    = "rgba(26,43,31,0.65)";
const MUTED   = "rgba(26,43,31,0.38)";
const GOLD    = "#c9a84c";
const ACCENT  = "#aecf8a";
const BORDER  = "rgba(26,43,31,0.09)";


const faqs = [
  {
    q: "Does CHP have horses to ride or offer lessons?",
    a: "CHP does not have horses to ride or offer lessons. In fact, unless there is a competition or schooling day underway, there are generally no horses on the premises. We are strictly an events and competition facility.",
  },
  {
    q: "How can I volunteer at the park?",
    a: "Volunteering with us gives you a unique opportunity to immerse yourself in the vibrant world of equestrian sports. We welcome anyone with a desire to lend a helping hand. We'll be happy to provide training and support to make your experience rewarding.",
    cta: { label: "Learn More About Volunteering", href: "/support" },
  },
  {
    q: "Are the trails at CHP open to the public?",
    a: "Generally, our trails are open to public use on specific days or as scheduled for walking, biking, and running. Please contact the Park if interested at 910-875-2074.",
  },
  {
    q: "Are pets allowed on the premises?",
    a: "We love our furry friends! For the safety of all participants and animals at our events, pets must be leashed at all times, up to date on vaccines and must maintain good behavior. We appreciate your understanding in this matter.",
  },
  {
    q: "Where can I find information on how to rent the Carolina Horse Park facility?",
    a: "For information about renting the Carolina Horse Park facility, please visit our Vendor Information page.",
    cta: { label: "Vendor Information", href: "/vendors" },
  },
  {
    q: "Is the Carolina Horse Park a State Agency?",
    a: "No, the Park is owned by the Carolina Horse Park Foundation, a private, not-for-profit 501(c)(3) organization. All donations are tax-deductible.",
  },
  {
    q: "Can I stable my horses overnight at CHP?",
    a: "The events that take place at the Park take precedence over everything else, and all horses stabled here have been registered and approved. However, occasionally special overnight stabling not in conjunction with an event might be possible. To inquire, please contact the CHP office at 910-875-2074.",
  },
  {
    q: "Are there restrooms and showers available?",
    a: "Restrooms are conveniently located centrally in the Park to ensure our guests' comfort during their visit. Showers are available to RV/Camper guests and are located in the CHP Tower. We strive to maintain clean and accessible facilities for our guests and competitors.",
  },
  {
    q: "How can I get a copy of the CHP events schedule?",
    a: "Our events calendar is kept up to date via our Calendar page.",
    cta: { label: "View the Calendar", href: "/events" },
  },
  {
    q: "Does CHP have a hotel partner?",
    a: "Yes, CHP does have partnerships with several accommodation options in the area.",
    hotels: [
      { name: "Hampton Inn & Suites by Hilton", phone: "910.693.4330" },
      { name: "TownePlace Suites by Marriott",  phone: "910.246.5080" },
      { name: "Carolina Pine Inn",               phone: "(910) 969-1080" },
      { name: "MTRV Rentals",                    phone: "(910) 299-2902" },
      { name: "Idlewild Farm Stays",             phone: "Text (201) 317-9774" },
      { name: "Microtel by Wyndham",             phone: "(910) 684-4207" },
    ],
  },
];

// ── Helpers ───────────────────────────────────────────────────────────────────
function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", letterSpacing: "0.26em", textTransform: "uppercase", color: light ? `${ACCENT}90` : MUTED }}>
      {children}
    </span>
  );
}

function SectionRule({ light = false }: { light?: boolean }) {
  return <div style={{ width: "48px", height: "2px", borderRadius: "2px", background: light ? `${ACCENT}60` : GOLD, marginTop: "16px", marginBottom: "28px" }} />;
}

function FAQItem({ q, a, cta, hotels, isOpen, onToggle, index }: {
  q: string; a: string;
  cta?: { label: string; href: string };
  hotels?: { name: string; phone: string }[];
  isOpen: boolean; onToggle: () => void;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      viewport={{ once: true }}
      style={{
        background: isOpen ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.03)",
        border: `1px solid ${isOpen ? "rgba(201,168,76,0.4)" : "rgba(201,168,76,0.12)"}`,
        borderLeft: `3px solid ${isOpen ? GOLD : "rgba(201,168,76,0.25)"}`,
        borderRadius: "8px",
        overflow: "hidden",
        transition: "background 0.25s, border-color 0.25s",
      }}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 text-left px-6 py-5"
        style={{ background: "transparent", border: "none", cursor: "pointer" }}>
        <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 600, color: isOpen ? "var(--cream)" : "rgba(240,236,224,0.75)", lineHeight: 1.4, transition: "color 0.2s" }}>
          {q}
        </span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25, ease: "easeInOut" }}
          style={{ flexShrink: 0 }}>
          <ChevronDown size={18} color={isOpen ? GOLD : "rgba(201,168,76,0.5)"} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{ overflow: "hidden" }}>
            <div className="px-6 pb-5" style={{ borderTop: "1px solid rgba(201,168,76,0.12)", paddingTop: "16px" }}>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "var(--muted-foreground)", lineHeight: 1.8, marginBottom: cta || hotels ? "16px" : 0 }}>{a}</p>
              {hotels && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                  {hotels.map((h) => (
                    <div key={h.name} className="flex items-start gap-3 p-3"
                      style={{ background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: "6px" }}>
                      <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: GOLD, flexShrink: 0, marginTop: "6px" }} />
                      <div>
                        <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600, color: "var(--cream)", lineHeight: 1.3 }}>{h.name}</div>
                        <a href={`tel:+${h.phone.replace(/\D/g, "")}`} style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "var(--muted-foreground)", marginTop: "2px", display: "block", textDecoration: "none" }}
                          onMouseEnter={(e) => { e.currentTarget.style.color = GOLD; }}
                          onMouseLeave={(e) => { e.currentTarget.style.color = ""; }}>{h.phone}</a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {cta && (
                <Link to={cta.href}
                  className="inline-flex items-center gap-2 mt-3"
                  style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700, color: DARK, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", background: GOLD, padding: "10px 20px", borderRadius: "6px" }}>
                  {cta.label} <ArrowRight size={12} />
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export function ContactPage() {
  const { form: cmsForm } = useWPContactPage();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "", website: "" });
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
      }
    }
  }, [location.hash]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!turnstileToken) {
      setError("Please complete the verification check.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const result = await submitWPContactForm(
        {
          name: form.name,
          email: form.email,
          message: form.message,
          website: form.website,
          turnstileToken,
        },
        cmsForm.formId,
      );
      if (result.success) {
        setSent(true);
      } else {
        setError(result.message);
        setTurnstileResetKey((key) => key + 1);
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
      setTurnstileResetKey((key) => key + 1);
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle = {
    width: "100%", fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: HEADING,
    background: "#fff", border: `1px solid ${BORDER}`, borderRadius: "6px",
    padding: "12px 16px", outline: "none", transition: "border-color 0.2s",
  };

  return (
    <div style={{ background: IVORY }}>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <SubPageHero
        label="Let's Connect"
        title="We'd Love to Hear From You"
        subtitle="Have questions or need assistance? Reach out to our friendly team — we're here to help."
        accentColor={ACCENT}
        breadcrumb="Contact"
        hideBreadcrumb
      />

      {/* ── 01 · Contact Info + Form ─────────────────────────────────────── */}
      <section id="contact-form" style={{ background: IVORY, padding: "96px 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-start">

            {/* LEFT — contact info */}
            <motion.div
              initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}>
              <Eyebrow>Get in Touch</Eyebrow>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.9rem, 3.2vw, 2.8rem)", fontWeight: 700, color: HEADING, lineHeight: 1.1, marginTop: "14px" }}>
                Contact Information
              </h2>
              <SectionRule />

              <div className="flex flex-col gap-0">
                {[
                  { icon: <Phone size={17} />, label: "Phone", lines: ["(910) 875-2074"], href: "tel:+19108752074" },
                  { icon: <Mail size={17} />, label: "Email", lines: ["info@carolinahorsepark.com"], href: "mailto:info@carolinahorsepark.com" },
                  { icon: <MapPin size={17} />, label: "Address", lines: ["2814 Montrose Road", "Raeford, NC 28376"], href: "https://maps.google.com/?q=Carolina+Horse+Park+Foundation,+2814+Montrose+Rd,+Raeford,+NC+28376", note: "Horse trailers: use the Calloway Road entrance" },
                  { icon: <Clock size={17} />, label: "Office Hours", lines: ["Monday – Friday: 9:00 AM – 5:00 PM ET"] },
                ].map((item, i) => (
                  <motion.div key={i}
                    initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.07 }} viewport={{ once: true }}
                    className="flex items-start gap-4 py-5"
                    style={{ borderBottom: i < 3 ? `1px solid ${BORDER}` : "none" }}>
                    <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center"
                      style={{ background: `${ACCENT}18`, border: `1px solid ${ACCENT}30`, borderRadius: "8px", color: ACCENT }}>
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px", color: MUTED, letterSpacing: "0.22em", textTransform: "uppercase", marginBottom: "4px" }}>{item.label}</div>
                      {item.href ? (
                        item.lines.map((line, j) => (
                          <a key={j} href={item.href} target={item.href!.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                            style={{ display: "block", fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: HEADING, textDecoration: "none", lineHeight: 1.55 }}
                            onMouseEnter={(e) => { e.currentTarget.style.color = GOLD; }}
                            onMouseLeave={(e) => { e.currentTarget.style.color = HEADING; }}>
                            {line}
                          </a>
                        ))
                      ) : (
                        item.lines.map((line, j) => (
                          <div key={j} style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", color: BODY, lineHeight: 1.55 }}>{line}</div>
                        ))
                      )}
                      {item.note && (
                        <div className="mt-2 px-3 py-2" style={{ background: `${GOLD}10`, borderLeft: `2px solid ${GOLD}50`, borderRadius: "0 4px 4px 0" }}>
                          <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: BODY, lineHeight: 1.5 }}>{item.note}</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* RIGHT — contact form */}
            <motion.div
              initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}>
              <div style={{ background: "#fff", border: `1px solid ${BORDER}`, borderRadius: "12px", padding: "clamp(28px, 5vw, 48px)", boxShadow: "0 4px 32px rgba(26,43,31,0.07)" }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: MUTED, letterSpacing: "0.24em", textTransform: "uppercase", marginBottom: "6px" }}>{cmsForm.formEyebrow}</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.4rem, 2vw, 1.9rem)", fontWeight: 700, color: HEADING, lineHeight: 1.15, marginBottom: "28px" }}>
                  {cmsForm.formTitle}
                </h3>

                {sent ? (
                  <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                    className="text-center py-12">
                    <div className="w-14 h-14 flex items-center justify-center mx-auto mb-5"
                      style={{ background: `${ACCENT}18`, border: `1px solid ${ACCENT}40`, borderRadius: "50%" }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 600, color: HEADING, marginBottom: "8px" }}>Message Sent!</h4>
                    <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: BODY }}>{cmsForm.successMessage}</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5" style={{ position: "relative" }}>
                    <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: "1px", height: "1px", overflow: "hidden" }}>
                      <label htmlFor="contact-website">Website</label>
                      <input
                        id="contact-website"
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        value={form.website}
                        onChange={(e) => setForm({ ...form, website: e.target.value })}
                      />
                    </div>
                    <div>
                      <label style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px", color: MUTED, letterSpacing: "0.2em", textTransform: "uppercase", display: "block", marginBottom: "7px" }}>Your Name</label>
                      <input
                        type="text" required placeholder="Jane Smith"
                        value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                        style={inputStyle}
                        onFocus={(e) => { e.currentTarget.style.borderColor = ACCENT; }}
                        onBlur={(e) => { e.currentTarget.style.borderColor = BORDER; }}
                      />
                    </div>
                    <div>
                      <label style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px", color: MUTED, letterSpacing: "0.2em", textTransform: "uppercase", display: "block", marginBottom: "7px" }}>Your Email</label>
                      <input
                        type="email" required placeholder="jane@example.com"
                        value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                        style={inputStyle}
                        onFocus={(e) => { e.currentTarget.style.borderColor = ACCENT; }}
                        onBlur={(e) => { e.currentTarget.style.borderColor = BORDER; }}
                      />
                    </div>
                    <div>
                      <label style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px", color: MUTED, letterSpacing: "0.2em", textTransform: "uppercase", display: "block", marginBottom: "7px" }}>Message</label>
                      <textarea
                        required rows={5} placeholder="Tell us how we can help..."
                        value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                        style={{ ...inputStyle, resize: "vertical", minHeight: "130px" }}
                        onFocus={(e) => { e.currentTarget.style.borderColor = ACCENT; }}
                        onBlur={(e) => { e.currentTarget.style.borderColor = BORDER; }}
                      />
                    </div>
                    <TurnstileWidget onToken={setTurnstileToken} resetKey={turnstileResetKey} />
                    <button type="submit" disabled={submitting}
                      className="w-full flex items-center justify-center gap-2 mt-1"
                      style={{ background: submitting ? "#b5922e" : GOLD, color: HEADING, fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "15px 32px", borderRadius: "6px", border: "none", cursor: submitting ? "not-allowed" : "pointer", transition: "background 0.2s", opacity: submitting ? 0.8 : 1 }}
                      onMouseEnter={(e) => { if (!submitting) (e.currentTarget as HTMLElement).style.background = "#d4b567"; }}
                      onMouseLeave={(e) => { if (!submitting) (e.currentTarget as HTMLElement).style.background = GOLD; }}>
                      {submitting ? "Sending…" : <> {cmsForm.submitButtonText} <ArrowRight size={14} /> </>}
                    </button>
                    {error && (
                      <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "#c0392b", marginTop: "8px", textAlign: "center" }}>{error}</p>
                    )}
                  </form>
                )}
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── 02 · FAQ + Map ───────────────────────────────────────────────── */}
      <style>{`
        /* Sticky map: desktop only, bounded to this section */
        .faq-map-sticky {
          position: sticky;
          top: 88px;        /* 72px navbar + 16px gap */
          align-self: start;
        }
        /* Mobile: normal flow, no sticky */
        @media (max-width: 1023px) {
          .faq-map-sticky { position: static; }
        }
      `}</style>

      {/*
        position:relative on the section is the sticky boundary.
        CSS sticky automatically stops when the section's bottom edge
        passes the viewport — the map never overlaps the next section.
        align-items:start on the grid ensures each column uses its own
        natural height, which is required for sticky to work in a grid.
      */}
      <section style={{ background: DARK, padding: "96px 0", position: "relative" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid lg:grid-cols-2 gap-16" style={{ alignItems: "start" }}>

            {/* LEFT — FAQ (normal page scroll) */}
            <motion.div
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: GOLD, letterSpacing: "0.2em", textTransform: "uppercase" }}>
                Need Help?
              </span>
              <h2 className="mt-2 mb-8"
                style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.4rem)", fontWeight: 700, color: IVORY, lineHeight: 1.1 }}>
                Frequently Asked Questions
              </h2>
              <div className="flex flex-col gap-3">
                {faqs.map((faq, i) => (
                  <FAQItem
                    key={i}
                    index={i}
                    q={faq.q} a={faq.a}
                    cta={faq.cta} hotels={faq.hotels}
                    isOpen={openFaq === i}
                    onToggle={() => setOpenFaq(openFaq === i ? null : i)}
                  />
                ))}
              </div>
            </motion.div>

            {/* RIGHT — map, sticky on desktop only
                Outer plain div carries position:sticky so motion's
                transform on the inner div never breaks the sticky context. */}
            <div className="faq-map-sticky">
              <motion.div
                initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: GOLD, letterSpacing: "0.2em", textTransform: "uppercase" }}>
                  Location
                </span>
                <h2 className="mt-2 mb-8"
                  style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.4rem)", fontWeight: 700, color: IVORY, lineHeight: 1.1 }}>
                  Find Us
                </h2>
                <div className="overflow-hidden"
                  style={{ borderRadius: "10px", border: `1px solid rgba(174,207,138,0.2)`, boxShadow: "0 24px 64px rgba(0,0,0,0.45)" }}>
                  <iframe
                    title="Carolina Horse Park Foundation Map"
                    src="https://maps.google.com/maps?q=Carolina+Horse+Park+Foundation,+2814+Montrose+Rd,+Raeford,+NC+28376&z=14&output=embed"
                    width="100%" height="420" style={{ border: 0, display: "block" }} allowFullScreen loading="lazy" />
                  <div className="px-5 py-4" style={{ background: "rgba(240,236,224,0.04)", borderTop: `1px solid rgba(174,207,138,0.12)` }}>
                    <a
                      href="https://maps.google.com/?q=Carolina+Horse+Park+Foundation,+2814+Montrose+Rd,+Raeford,+NC+28376"
                      target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full"
                      style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", background: GOLD, color: DARK, padding: "12px 24px", borderRadius: "6px", transition: "background 0.2s" }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#d4b567"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = GOLD; }}>
                      <MapPin size={13} /> Get Directions
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 04 · Sponsors ────────────────────────────────────────────────── */}
      <SponsorsSection />

      {/* ── 05 · Final CTA ───────────────────────────────────────────────── */}
      <section style={{ background: IVORY, padding: "72px 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }} viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center justify-between gap-8"
            style={{ background: "#fff", border: `1px solid ${BORDER}`, borderRadius: "12px", padding: "clamp(28px, 4vw, 48px)", boxShadow: "0 2px 20px rgba(26,43,31,0.06)" }}>
            <div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: MUTED, letterSpacing: "0.22em", textTransform: "uppercase", marginBottom: "8px" }}>Still Have Questions?</div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.3rem, 2vw, 1.8rem)", fontWeight: 700, color: HEADING, lineHeight: 1.2 }}>
                We're Here to Help
              </h3>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: BODY, marginTop: "8px", lineHeight: 1.7, maxWidth: "420px" }}>
                Our team is available Monday through Friday, 9AM–5PM. Don't hesitate to reach out.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
              <a href="tel:+19108752074"
                className="inline-flex items-center justify-center gap-2"
                style={{ background: GOLD, color: HEADING, fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "14px 28px", borderRadius: "6px", textDecoration: "none" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#d4b567"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = GOLD; }}>
                <Phone size={13} /> Call Us
              </a>
              <a href="mailto:info@carolinahorsepark.com"
                className="inline-flex items-center justify-center gap-2"
                style={{ background: "transparent", color: HEADING, fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", padding: "14px 28px", borderRadius: "6px", border: `1px solid ${BORDER}`, textDecoration: "none" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = `${GOLD}60`; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = BORDER; }}>
                <Mail size={13} /> Email Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
