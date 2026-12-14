import { companyTabs, companyTabsCopy } from "../../content/company-tabs";
import { evidence } from "../../content/brain/evidence";
import { extraProjects, site, statusFor } from "../../content/site";
import type { CaseStudyLink } from "../../content/types";
import type { ProjectCard } from "../components/shelves/types";
import type { Strength } from "./ask/types";
import { getStudy } from "./content";

export type TabCard = {
  key: string;
  title: string;
  status?: string;
  claim: string;
  href?: string; // internal page; absent for projects with no case study
  cover?: ProjectCard["cover"];
  links: CaseStudyLink[];
};
export type TabHighlight = { id: string; claim: string; year: string };
export type TabVideo = { id: string; label: string; href: string };
export type CompanyTab = {
  id: string;
  label: string;
  line?: string; // one line: role and years, only from existing content
  cards: TabCard[];
  highlights: TabHighlight[];
  videos: TabVideo[];
};

const RANK: Record<Strength, number> = { shipped: 3, built: 2, studied: 1, watched: 0 };

// Cards, highlights and video rows for every company tab, as plain data for the client component.
export function getCompanyTabs(projects: ProjectCard[]): CompanyTab[] {
  const bySlug = new Map(projects.map((p) => [p.slug, p]));
  const approved = evidence.filter((e) => e.status === "approved");

  return companyTabs.map((def) => {
    const cards: TabCard[] = [];
    for (const slug of def.slugs) {
      const p = bySlug.get(slug);
      if (!p) continue;
      cards.push({
        key: slug,
        title: p.title,
        status: statusFor(slug),
        claim: p.claim,
        href: p.href,
        cover: p.cover,
        links: getStudy(slug)?.links ?? [],
      });
    }
    for (const id of def.extraIds ?? []) {
      const x = extraProjects.find((e) => e.id === id);
      if (x) cards.push({ key: x.id, title: x.title, status: x.status, claim: x.blurb, links: x.links });
    }

    const entry = def.timelineOrg ? site.timeline.find((t) => t.org === def.timelineOrg) : undefined;
    const years = def.yearsFromStudy ? getStudy(def.yearsFromStudy)?.meta?.timeline : entry?.years;
    const line = entry ? [entry.role, years].filter(Boolean).join(companyTabsCopy.panelSeparator) : undefined;

    const highlights: TabHighlight[] = def.evidenceOrg
      ? approved
          .filter((e) => e.org === def.evidenceOrg)
          .sort((a, b) => RANK[b.strength] - RANK[a.strength] || b.date.localeCompare(a.date))
          .slice(0, 3)
          .map((e) => ({ id: e.id, claim: e.claim, year: e.date.slice(0, 4) }))
      : [];

    const videos: TabVideo[] = def.videos
      ? approved
          .filter((e) => e.source.kind === "video" && e.source.href && (e.strength === "built" || e.strength === "shipped"))
          .sort((a, b) => RANK[b.strength] - RANK[a.strength] || b.date.localeCompare(a.date))
          .map((e) => ({ id: e.id, label: e.source.label.split(" · ")[0], href: e.source.href as string }))
      : [];

    return { id: def.id, label: def.label, line, cards, highlights, videos };
  });
}
