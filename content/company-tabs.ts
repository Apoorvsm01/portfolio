// Copy and structure for "Work by company" (home page and /work/). Tab order is display order.
// Roles and years are not written here: they come from site.timeline (matched on `timelineOrg`) and, for
// Woven, the years come from the Generative Drive Coach case study (`yearsFromStudy`).

export type CompanyTabDef = {
  id: string;
  label: string;
  timelineOrg?: string; // org name in site.timeline; absent when the tab is not an employer
  yearsFromStudy?: string; // slug of a case study whose meta.timeline gives the years
  slugs: string[]; // case studies (and "good-roommate"), in order
  extraIds?: string[]; // site.extraProjects ids
  evidenceOrg?: string; // approved evidence items with this org are shown as highlights
  videos?: boolean; // list YouTube work (built or shipped video evidence) as link rows
};

export const companyTabs: CompanyTabDef[] = [
  { id: "woven", label: "Woven by Toyota", timelineOrg: "Woven by Toyota", yearsFromStudy: "woven", slugs: ["woven", "fleet-console"] },
  { id: "omnia", label: "Omnia", timelineOrg: "Omnia", slugs: ["how2to", "omniabrowser", "spatialshowroom", "sitelens"] },
  { id: "patched-reality", label: "Patched Reality", timelineOrg: "Patched Reality", slugs: ["syncare-ai-health"], extraIds: ["reach-shoulder-health"] },
  { id: "crazy-minds", label: "Crazy Minds", timelineOrg: "Crazy Minds", slugs: [], evidenceOrg: "Crazy Minds", videos: true },
  { id: "personal", label: "Personal", slugs: ["design-crew", "just-fill-it", "good-roommate"] },
];

export const companyTabsCopy = {
  homeHeading: "Work by company",
  workHeading: "Work",
  tablistLabel: "Work by company",
  panelSeparator: " · ",
  highlightsHeading: "Highlights",
  videosHeading: "Videos on YouTube",
  openCase: "Read the case study",
  externalNote: "(opens in a new tab)",
  statusLabel: "Status: ",
} as const;
