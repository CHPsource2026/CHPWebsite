"use client";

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
  const [level, setLevelState] = useState<Level>("default");

  useEffect(() => {
    setLevelState(getStored());
  }, []);

  useEffect(() => {
    (document.documentElement.style as CSSStyleDeclaration & { zoom?: string }).zoom = ZOOM[level];
    (document.body.style as CSSStyleDeclaration & { zoom?: string }).zoom = "";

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
