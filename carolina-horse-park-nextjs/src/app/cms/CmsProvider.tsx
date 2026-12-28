"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { BoardMember } from "../hooks/useWPBoardMembers";
import type { TeamMember } from "../hooks/useWPTeamMembers";
import type { CMSDonation } from "../hooks/useWPDonation";
import type { CMSContactForm } from "../hooks/useWPContactPage";
import type { CMSSiteSettings } from "../hooks/useWPSiteSettings";

export type CmsData = {
  boardMembers: BoardMember[];
  teamMembers: TeamMember[];
  donation: CMSDonation;
  contactForm: CMSContactForm;
  siteSettings: CMSSiteSettings;
};

const CmsContext = createContext<CmsData | null>(null);

export function CmsProvider({ value, children }: { value: CmsData; children: ReactNode }) {
  return <CmsContext.Provider value={value}>{children}</CmsContext.Provider>;
}

export function useCmsData() {
  return useContext(CmsContext);
}
