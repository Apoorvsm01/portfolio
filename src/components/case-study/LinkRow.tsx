import type { CaseStudyLink } from "../../../content/types";

// Product links for a case study. First link is the solid primary button, the rest are outline.
export function LinkRow({ links }: { links?: CaseStudyLink[] }) {
  if (!links || links.length === 0) return null;
  return (
    <ul className="cs-linkrow" aria-label="Links">
      {links.map((link, i) => {
        const external = /^https?:\/\//i.test(link.href);
        return (
          <li key={link.href}>
            <a
              href={link.href}
              className={`cs-btn ${i === 0 ? "cs-btn-primary" : "cs-btn-outline"}`}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <span>{link.label}</span>
              {external && (
                <>
                  <span aria-hidden="true" className="cs-btn-arrow">↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </>
              )}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
