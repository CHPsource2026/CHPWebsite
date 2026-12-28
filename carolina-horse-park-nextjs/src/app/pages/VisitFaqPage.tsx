"use client";

import { SponsorsSection } from "../components/SponsorsAndFooter";
import { SubPageHero } from "../components/SubPageHero";
import { VisitFaqSection } from "../components/VisitFaq";

const imgHeroBg =
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot-2026-06-04-at-4.50.10-PM.webp";

export function VisitFaqPage() {
  return (
    <div style={{ background: "#f0ece0" }}>
      <SubPageHero
        label="Plan Your Visit"
        title="Frequently Asked Questions"
        subtitle="Everything you need to know before visiting, competing, volunteering, or hosting an event at Carolina Horse Park."
        accentColor="#8b3a3a"
        bgColor="#1E0404"
        bgImage={imgHeroBg}
        bgImagePosition="center 40%"
        breadcrumb="FAQ"
        hideBreadcrumb
      />
      <VisitFaqSection expanded />
      <SponsorsSection />
    </div>
  );
}
