import { useEffect, useState } from "react";

const LEVELS = ["default", "large", "larger"] as const;
type Level = (typeof LEVELS)[number];

const ZOOM: Record<Level, string> = {
  default: "1",
  large:   "1.12",
  larger:  "1.25",
};

function getStored(): Level {
  try {
    const v = localStorage.getItem("chp-font-size");
    if (v === "large" || v === "larger") return v;
  } catch {}
  return "default";
}

export function useFontSize() {
  const [level, setLevelState] = useState<Level>(getStored);

  useEffect(() => {
    // Apply zoom to the html element (initial containing block) instead of body.
    // body.zoom can drift fixed-position elements and trigger scroll-anchor adjustments
    // that push the page top below the viewport edge, creating a gap above the hero.
    (document.documentElement.style as any).zoom = ZOOM[level];
    // Clear any legacy body-level zoom that may have been persisted.
    (document.body.style as any).zoom = "";

    // After the browser re-lays out with the new zoom, reset scroll to the true top
    // if the user was still within the hero area — prevents zoom-induced scroll drift.
    requestAnimationFrame(() => {
      if (window.scrollY < window.innerHeight) {
        window.scrollTo({ top: 0, behavior: "instant" } as ScrollToOptions);
      }
    });

    try { localStorage.setItem("chp-font-size", level); } catch {}
  }, [level]);

  const setLevel = (l: Level) => setLevelState(l);

  return { level, setLevel, levels: LEVELS };
}
