"use client";

import { useEffect } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { NewsStoryDetails } from "./NewsStoryDetails";

const title = "The Better & Better / J. Michael Plumb Award";

const sections = [
  {
    title: "About the Award",
    paragraphs: [
      "Named in honor of eight-time U.S. Olympian J. Michael Plumb and his 1976 Olympic Team Gold and Individual Silver medal-winning partner, Better & Better, this award recognizes an emerging horse-and-rider combination demonstrating exceptional progression, classical horsemanship and partnership.",
      "The recipient will receive a $5,000 Training Grant, a commemorative keeper trophy and permanent recognition on the perpetual trophy housed at the Carolina Horse Park.",
    ],
  },
  {
    title: "Eligibility",
    paragraphs: ["Horse-and-rider combinations must:"],
    bullets: [
      { text: "Have an established competitive partnership throughout the 2026 season leading into spring 2027." },
      { text: "Complete the 2027 Carolina International at the CCI3*-S or CCI4*-S level." },
      { text: "Have no previous senior championship or senior FEI Nations Cup team representation by the rider. Youth and Young Rider team participation is permitted." },
      { text: "Be self-funded or receive limited financial backing, without major corporate title sponsorships, multi-horse syndicate backing or formal federation high-performance stipend funding." },
    ],
  },
  {
    title: "Selection Criteria",
    paragraphs: ["An independent panel of five equestrian professionals will evaluate combinations based on:"],
    bullets: [
      { label: "30% - Progression & Development:", text: "Improvement, consistency and competitive advancement." },
      { label: "30% - Classical Horsemanship:", text: "Harmony, balance, rhythm and thoughtful riding." },
      { label: "25% - Carolina International Performance:", text: "Performance, composure and horse welfare." },
      { label: "15% - Dedication & Sportsmanship:", text: "Work ethic, self-reliance and horse management." },
    ],
  },
  {
    title: "Nominations & Presentation",
    paragraphs: [
      "Candidates may be nominated by coaches, officials or peers or identified by the selection panel. Performances throughout the 2026 season and through the 2027 Carolina International will be considered.",
      "The inaugural award will be presented on Saturday, March 20, 2027, during the Carolina International awards ceremony.",
    ],
  },
];

export function PlumbAwardAnnouncement() {
  useEffect(() => {
    if (window.location.hash !== "#plumb-award") return;
    const frame = window.requestAnimationFrame(() => {
      const award = document.getElementById("plumb-award");
      const details = award?.querySelector("details");
      if (details) details.open = true;
      award?.scrollIntoView();
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <section id="plumb-award" aria-labelledby="plumb-award-title" className="scroll-mt-28">
      <article className="rounded-xl border border-[#1a2b1f]/11 bg-white p-7 shadow-[0_14px_38px_rgba(26,43,31,0.08)] md:p-10 lg:p-12">
        <header className="mb-3">
          <span className="mb-4 inline-block rounded bg-[#e8e4d6] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#1a2b1f]">
            Award Announcement
          </span>
          <h3 id="plumb-award-title" className="font-bold leading-[1.15] text-[#1a2b1f]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.65rem, 3vw, 2.45rem)" }}>
            {title}
          </h3>
          <p className="mt-4 text-[15px] leading-relaxed text-[#48574c]" style={{ fontFamily: "'Outfit', sans-serif" }}>
            The inaugural award includes a $5,000 training grant and recognizes an emerging horse-and-rider partnership at the 2027 Carolina International.
          </p>
        </header>
        <NewsStoryDetails title={title}>
          <div className="mb-6 space-y-1 text-[15px] leading-relaxed text-[#48574c]" style={{ fontFamily: "'Outfit', sans-serif" }}>
            <p className="text-lg font-semibold text-[#1a2b1f]">Celebrating Horsemanship, Partnership &amp; Potential</p>
            <p>Presented annually at the Carolina International CCI &amp; Horse Trial</p>
            <p>Inaugural Award | March 18–21, 2027</p>
            <p>Available for 3* and 4* Eventers</p>
          </div>
        <div className="flow-root max-w-[104ch] space-y-7 text-[15px] leading-[1.82] text-[#48574c]" style={{ fontFamily: "'Outfit', sans-serif" }}>
          <ImageWithFallback
            src="/assets/j-michael-plumb-group.jpg"
            alt="A group gathers beside the J. Michael Plumb Grob Complex sign at Carolina Horse Park."
            width={4032}
            height={3024}
            className="mx-auto block aspect-[4/3] w-full max-w-[26rem] rounded-lg object-contain md:float-right md:mb-4 md:ml-6 md:w-[42%]"
            decoding="async"
          />
          {sections.map(({ title, paragraphs, bullets }) => (
            <div key={title} className="space-y-2">
              <h4 className="text-xl font-bold text-[#1a2b1f]" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h4>
              {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              {bullets && (
                <ul className="list-disc space-y-1 pl-5 marker:text-[#4a7c59]">
                  {bullets.map(bullet => (
                    <li key={bullet.text}>{"label" in bullet && <strong className="text-[#1a2b1f]">{bullet.label} </strong>}{bullet.text}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <p className="border-t border-[#1a2b1f]/11 pt-5 font-semibold italic text-[#1a2b1f]">
            Honoring an extraordinary legacy while investing in the next generation of equestrian talent.
          </p>
        </div>
        </NewsStoryDetails>
      </article>
    </section>
  );
}
