"use client";

import { BoardCarousel } from "../components/BoardCarousel";
import { FinancialTransparencySection } from "../components/FinancialTransparencySection";
import { PageIntroBlock } from "../components/PageIntroBlock";
import { SponsorsSection } from "../components/SponsorsAndFooter";
import { SubPageHero } from "../components/SubPageHero";

const ACCENT = "#aecf8a";
const BG = "#f0ece0";
const HERO_IMAGE = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09/Screenshot_2026-06-04_at_3.39.25_PM-1.webp";

export function BoardOfDirectorsPage() {
  return (
    <div style={{ background: BG }}>
      <SubPageHero
        label="About Us"
        title="Board of Directors"
        subtitle="Meet the leaders whose experience, stewardship, and commitment guide Carolina Horse Park."
        accentColor={ACCENT}
        bgImage={HERO_IMAGE}
        bgImagePosition="center 50%"
        breadcrumb="Board of Directors"
        hideBreadcrumb
      />

      <PageIntroBlock
        crumbs={[
          { label: "About", href: "/about" },
          { label: "Board of Directors" },
        ]}
        tagline="Leadership dedicated to equestrian excellence, responsible governance, and the future of Carolina Horse Park."
        accentColor={ACCENT}
      />

      <BoardCarousel />
      <FinancialTransparencySection />
      <SponsorsSection />
    </div>
  );
}

export default BoardOfDirectorsPage;
