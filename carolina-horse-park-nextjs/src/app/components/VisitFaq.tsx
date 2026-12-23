import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Link } from "react-router";

const IVORY = "#f0ece0";
const IVORY2 = "#e8e4d6";
const FOREST = "#1E0404";
const BODY = "rgba(26,43,31,0.68)";
const GOLD = "#c9a84c";

export const visitFaqs = [
  {
    question: "Where is the Carolina Horse Park located?",
    answer:
      "The Carolina Horse Park is in Raeford, North Carolina, in the heart of the Sandhills equestrian community. The Park is convenient to Southern Pines, Pinehurst, Aberdeen, Fayetteville, and surrounding areas.",
  },
  {
    question: "What types of events are held at the Carolina Horse Park?",
    answer:
      "The Carolina Horse Park hosts a wide variety of equestrian competitions and activities throughout the year, including eventing, hunter/jumper shows, dressage, combined driving, schooling opportunities, clinics, and other special events. Visit our Events Calendar for upcoming dates and details.",
  },
  {
    question: "Does the Carolina Horse Park host non-equestrian events?",
    answer:
      "Yes! While the Carolina Horse Park is best known as an equestrian venue, our 315-acre property can also accommodate a variety of non-equestrian events and activities. From community gatherings and fundraisers to private events and other special occasions, the Park offers a unique and scenic setting. Contact us to discuss your event and learn more about available spaces and options.",
  },
  {
    question: "Are spectators welcome at Carolina Horse Park events?",
    answer:
      "Yes! Spectators are welcome at every event held at the Park. Admission policies, schedules, parking information, food options, and other details may vary by event, so we recommend checking the individual event page before your visit.",
  },
  {
    question: "Can I bring my dog to the Carolina Horse Park?",
    answer:
      "Dogs are welcome at many Carolina Horse Park events but must be kept on a leash and under control at all times.",
  },
  {
    question: "How can I compete at the Carolina Horse Park?",
    answer:
      "Entry and registration information varies by competition. Visit our Events Calendar and select the event you are interested in for entry information, closing dates, schedules, stabling details, and other competitor information.",
  },
  {
    question: "How can I volunteer at the Carolina Horse Park?",
    answer:
      "Volunteers are an important part of the Carolina Horse Park! Opportunities are available throughout the year and no previous equestrian experience is required for many positions. Visit our Volunteer page to learn more and sign up.",
  },
  {
    question: "How can I support the Carolina Horse Park?",
    answer:
      "As a nonprofit organization, the Carolina Horse Park relies on the generosity of donors, sponsors, volunteers, competitors, and friends of the Park. You can support the Park by making a donation, becoming a sponsor, volunteering, or participating in one of our fundraising programs.",
  },
  {
    question: "Can businesses sponsor events at the Carolina Horse Park?",
    answer:
      "Yes! The Carolina Horse Park offers year-round sponsorship and partnership opportunities, as well as opportunities connected to specific competitions and programs, including the Carolina International CCI & Horse Trials and the War Horse Event Series. Partnerships can be customized to meet a company’s marketing, hospitality, community engagement, and budget goals.",
  },
];

export function VisitFaqSection({ expanded = false }: { expanded?: boolean }) {
  const [openFaq, setOpenFaq] = useState<number | null>(expanded ? null : 0);

  return (
    <section id="faq" style={{ background: expanded ? IVORY : IVORY2, padding: "var(--section-space) 0" }}>
      <div className="max-w-5xl mx-auto px-6 md:px-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "10px",
              color: GOLD,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
            }}
          >
            Plan with Confidence
          </span>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              color: FOREST,
              lineHeight: 1.1,
              marginTop: "14px",
              marginBottom: "18px",
            }}
          >
            {expanded ? "Everything You Need to Know" : "Frequently Asked Questions"}
          </h2>
          <p
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: "16px",
              color: BODY,
              lineHeight: 1.8,
              maxWidth: "640px",
              margin: "0 auto",
            }}
          >
            Helpful information for spectators, competitors, volunteers, event organizers, and friends of the Park.
          </p>
        </motion.div>

        <div className="flex flex-col gap-4">
          {visitFaqs.map((faq, index) => {
            const isOpen = expanded || openFaq === index;
            const answerId = `visit-faq-answer-${index}`;

            return (
              <motion.article
                key={faq.question}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25) }}
                viewport={{ once: true }}
                style={{
                  background: isOpen ? "#ffffff" : "rgba(255,255,255,0.62)",
                  border: `1px solid ${isOpen ? "rgba(201,168,76,0.5)" : "rgba(30,4,4,0.1)"}`,
                  borderLeft: `4px solid ${isOpen ? GOLD : "rgba(30,4,4,0.18)"}`,
                  borderRadius: "8px",
                  overflow: "hidden",
                  boxShadow: isOpen ? "0 12px 32px rgba(30,4,4,0.07)" : "none",
                  transition: "background 0.25s, border-color 0.25s, box-shadow 0.25s",
                }}
              >
                {expanded ? (
                  <div className="px-6 py-6 md:px-8 md:py-7">
                    <div className="flex gap-4 md:gap-6">
                      <span
                        aria-hidden="true"
                        style={{
                          fontFamily: "'Space Mono', monospace",
                          fontSize: "10px",
                          color: GOLD,
                          letterSpacing: "0.12em",
                          paddingTop: "5px",
                          flexShrink: 0,
                        }}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3
                          style={{
                            fontFamily: "'Playfair Display', serif",
                            fontSize: "19px",
                            fontWeight: 700,
                            color: FOREST,
                            lineHeight: 1.35,
                            marginBottom: "12px",
                          }}
                        >
                          {faq.question}
                        </h3>
                        <p
                          style={{
                            fontFamily: "'Outfit', sans-serif",
                            fontSize: "15px",
                            color: BODY,
                            lineHeight: 1.85,
                          }}
                        >
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="w-full flex items-center justify-between gap-5 px-6 py-5 md:px-8 text-left"
                      style={{ background: "transparent", border: "none", cursor: "pointer" }}
                    >
                      <span
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          fontSize: "17px",
                          fontWeight: 700,
                          color: FOREST,
                          lineHeight: 1.4,
                        }}
                      >
                        {faq.question}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.25 }}
                        style={{ color: GOLD, flexShrink: 0 }}
                      >
                        <ChevronDown size={19} />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={answerId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          style={{ overflow: "hidden" }}
                        >
                          <p
                            className="px-6 pb-6 md:px-8"
                            style={{
                              borderTop: "1px solid rgba(201,168,76,0.22)",
                              paddingTop: "18px",
                              fontFamily: "'Outfit', sans-serif",
                              fontSize: "15px",
                              color: BODY,
                              lineHeight: 1.85,
                            }}
                          >
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                )}
              </motion.article>
            );
          })}
        </div>

        <div className="flex justify-center mt-10">
          <Link
            to={expanded ? "/contact" : "/visit/faq"}
            className="inline-flex items-center gap-3 px-7 py-3.5"
            style={{
              background: FOREST,
              color: IVORY,
              borderRadius: "6px",
              textDecoration: "none",
              fontFamily: "'Outfit', sans-serif",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            {expanded ? "Still Have a Question?" : "View Full FAQ Page"} <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
