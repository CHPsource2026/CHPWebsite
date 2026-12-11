import { useEffect, useState } from "react";
import { gql } from "graphql-request";
import { cms } from "../lib/cms";

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  img: string;
  jobDescription: string;
  email: string;
  gender: string;
  group: "leadership" | "staff" | "competition" | null;
}

// ─────────────────────────────────────────────────────────────────────────────
// GraphQL query
//
// WordPress setup required:
//   • Custom Post Type registered as "team_member" (graphql_plural_name: "teamMembers")
//   • ACF field group "teamMemberDetails" attached to that CPT with fields:
//       role        (Text)
//       department  (Checkbox: leadership | staff | competition-personnel)
//       email       (Email)
//       jobDescription (Textarea)
//   • WPGraphQL + WPGraphQL for ACF plugins active
// ─────────────────────────────────────────────────────────────────────────────

const GET_TEAM_MEMBERS = gql`
  query GetTeamMembers {
    teamMembers(first: 100) {
      nodes {
        id
        title
        featuredImage {
          node {
            sourceUrl(size: LARGE)
          }
        }
        teamMemberDetails {
          role
          department
          displayOrder
          email
          jobDescription
        }
      }
    }
  }
`;

// ─────────────────────────────────────────────────────────────────────────────
// Normalise raw WPGraphQL node → TeamMember
// ─────────────────────────────────────────────────────────────────────────────

function normaliseGroup(value: unknown): TeamMember["group"] {
  const departments = (Array.isArray(value) ? value : [value])
    .map((department) => String(department ?? "").trim().toLowerCase())
    .filter(Boolean);

  if (departments.includes("leadership")) {
    return "leadership";
  }

  if (
    departments.includes("competition-personnel") ||
    departments.includes("competition")
  ) {
    return "competition";
  }

  if (departments.includes("staff") || departments.includes("park-staff")) {
    return "staff";
  }

  return null;
}

function placeholderForGender(gender: string) {
  const value = gender.trim().toLowerCase();
  if (value === "woman" || value === "women" || value === "female") {
    return "/team-placeholder-woman.svg";
  }
  if (value === "man" || value === "men" || value === "male") {
    return "/team-placeholder-man.svg";
  }
  return "/team-placeholder-person.svg";
}

// Once WordPress returns records it is the sole source of truth. Blank optional
// fields stay blank, while a missing portrait receives an anonymous image.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function normalise(node: any): TeamMember & { _order: number } {
  const cmsName = (node.title ?? "").trim();
  const details = node.teamMemberDetails ?? {};
  const gender = String(details.gender ?? "").trim();
  const cmsImg = String(node.featuredImage?.node?.sourceUrl ?? "").trim();
  const numericOrder = Number(details.displayOrder);

  return {
    id: String(node.id ?? cmsName),
    name: cmsName,
    role: String(details.role ?? "").trim(),
    img: cmsImg || placeholderForGender(gender),
    jobDescription: String(details.jobDescription ?? "").trim(),
    email: String(details.email ?? "").trim(),
    gender,
    group: normaliseGroup(details.department),
    _order: Number.isFinite(numericOrder) ? numericOrder : 999,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// Hook
// ─────────────────────────────────────────────────────────────────────────────

export function useWPTeamMembers() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    cms
      .request<{ teamMembers: { nodes: unknown[] } }>(GET_TEAM_MEMBERS)
      .then((data) => {
        if (cancelled) return;
        const nodes = data?.teamMembers?.nodes ?? [];
        const sorted = nodes
          .map(normalise)
          .sort((a, b) => a._order - b._order || a.name.localeCompare(b.name))
          .map(({ _order: _, ...m }) => m as TeamMember);
        setMembers(sorted);
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        console.warn("[CMS] Team members fetch failed.", err?.message);
        setMembers([]);
        setError(err?.message ?? "CMS unavailable");
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { members, loading, error };
}
