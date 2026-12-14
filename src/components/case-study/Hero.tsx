import Link from "next/link";
import type { CaseStudy, Img, Section } from "../../../content/types";
import type { StudyMeta } from "../../../content/study-meta";
import { site } from "../../../content/site";
import { imageDims } from "../../lib/content";
import { FadeImage } from "../FadeImage";
import { LinkRow } from "./LinkRow";
import { LoopVideo } from "./LoopVideo";

export interface CaseStudyHeroProps {
  study: CaseStudy;
  meta: StudyMeta;
  firstImage?: Img;
  labelledSections?: { section: Section; index: number }[];
  migrated?: boolean; // chapter-template study: the sticky chapter bar replaces the inline chapter list
}

type MetaRows = [string, string][];

// Company · My role · Timeline · Platform · Status. Uses study.meta when present, otherwise matches
// studyMeta.facts by label. Rows with no value are skipped.
function metaRowsFor(study: CaseStudy, facts: StudyMeta["facts"]): MetaRows {
  const m = study.meta;
  const find = (...labels: string[]) =>
    facts.find((f) => labels.includes(f.label.trim().toLowerCase()))?.value;
  const rows: [string, string | undefined][] = [
    ["Company", m?.company ?? find("company", "for", "at")],
    ["My role", m?.role ?? find("my part", "my role", "role")],
    ["Timeline", m?.timeline ?? find("when", "timeline")],
    ["Platform", m?.platform ?? find("built on", "platform")],
    ["Status", m?.status ?? find("status")],
  ];
  return rows.filter((r): r is [string, string] => Boolean(r[1] && r[1].trim()));
}

export function Hero({
  study,
  meta,
  firstImage,
  labelledSections = [],
  migrated = false,
}: CaseStudyHeroProps) {
  const metaRows = metaRowsFor(study, meta.facts);
  const flagBg = site.flags[meta.flag]?.bg ?? "#7C9CFF";
  const heroImage = firstImage ?? study.heroImages?.[0];
  const heroDims = heroImage ? imageDims(heroImage.src) : { width: 1200, height: 800 };
  const caption = heroImage?.alt?.trim() ? heroImage.alt : meta.claim;

  return (
    <header
      id="overview"
      data-case-study-hero=""
      style={{ backgroundColor: meta.band }}
      className="band-dark w-full border-b border-rule py-12 md:py-16 lg:py-20"
    >
      <div className="container-page">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 text-xs sm:text-sm text-muted list-none p-0 m-0">
            <li>
              <Link
                href="/work/"
                className="link-underline min-h-[44px] inline-flex items-center hover:text-fg transition-colors"
              >
                Work
              </Link>
            </li>
            <li aria-hidden="true" className="text-muted/60">
              ›
            </li>
            <li aria-current="page" className="text-fg font-medium truncate">
              {study.title}
            </li>
          </ol>
        </nav>

        {/* Hero Grid: Left text & facts table, Right first hero image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Title, Claim tagline, Facts table */}
          <div className="lg:col-span-7 xl:col-span-7 flex flex-col justify-start">
            <h1 className="font-display font-bold text-h1 text-fg leading-[1.05] tracking-[-0.025em] mb-4 text-balance">
              {study.title}
            </h1>

            <p className="cs-claim text-balance">{meta.claim}</p>

            {metaRows.length > 0 && (
              <dl className="cs-meta" aria-label="Project details">
                {metaRows.map(([label, value]) => (
                  <div key={label} className="cs-meta-item">
                    <dt>{label}</dt>
                    <dd>
                      {label === "Status" && <span className="cs-dot" aria-hidden="true" />}
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            <LinkRow links={study.links} />

            {/* TL;DR: exactly three lines */}
            {meta.tldr && (
              <dl aria-label="TL;DR" data-tldr="" className="cs-tldr">
                {(
                  [
                    ["Problem", meta.tldr.problem],
                    ["Decision", meta.tldr.decision],
                    ["Outcome", meta.tldr.outcome],
                  ] as const
                ).map(([label, text]) => (
                  <div key={label} className="cs-tldr-row">
                    <dt>{label}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          {/* Right Column: First hero image right with caption */}
          {heroImage && (
            <div className="lg:col-span-5 xl:col-span-5 self-start">
              <figure className="w-full">
                {heroImage.video ? (
                  study.heroFit === "contain" ? (
                    <LoopVideo
                      src={heroImage.video}
                      poster={heroImage.src}
                      label={heroImage.alt || study.title}
                      width={heroDims.width}
                      height={heroDims.height}
                      eager
                      className="w-auto h-auto max-h-[60svh] max-w-full object-contain mx-auto block"
                    />
                  ) : (
                    <div data-story-parallax className="rounded-[6px] overflow-hidden border border-rule/60 bg-surface aspect-[4/3]">
                      <LoopVideo
                        src={heroImage.video}
                        poster={heroImage.src}
                        label={heroImage.alt || study.title}
                        width={heroDims.width}
                        height={heroDims.height}
                        eager
                        className="w-full h-full object-cover block"
                      />
                    </div>
                  )
                ) : study.heroFit === "contain" ? (
                  <FadeImage
                    src={heroImage.src}
                    alt={heroImage.alt || study.title}
                    width={heroDims.width}
                    height={heroDims.height}
                    loading="eager"
                    className="w-auto h-auto max-h-[60svh] max-w-full object-contain mx-auto block"
                  />
                ) : (
                  <div data-story-parallax className="rounded-[6px] overflow-hidden border border-rule/60 bg-surface aspect-[4/3]">
                    <FadeImage
                      src={heroImage.src}
                      alt={heroImage.alt || study.title}
                      width={heroDims.width}
                      height={heroDims.height}
                      loading="eager"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <figcaption
                  className={`mt-3 font-sans text-xs sm:text-sm text-muted leading-relaxed ${
                    study.heroFit === "contain" ? "text-center" : ""
                  }`}
                >
                  {caption}
                </figcaption>
              </figure>
            </div>
          )}
        </div>

        {/* Outcomes row when studyMeta has outcomes (static values, 'from → value') */}
        {meta.outcomes && meta.outcomes.items && meta.outcomes.items.length > 0 && (
          <div className="cs-outcomes">
            <h2 className="font-display font-bold text-h2 text-fg leading-tight mb-8 text-balance">
              {meta.outcomes.title}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
              {meta.outcomes.items.map((item, idx) => (
                <div key={idx} className="flex flex-col">
                  <div className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-fg tracking-tight mb-2">
                    {item.from ? `${item.from} → ${item.value}` : item.value}
                  </div>
                  <div className="font-sans text-sm text-muted leading-snug">
                    {item.label}
                  </div>
                  {item.note && <div className="cs-outcome-note">{item.note}</div>}
                </div>
              ))}
            </div>
            {meta.outcomes.note && (
              <p className="mt-6 font-sans text-sm text-muted leading-relaxed max-w-[65ch]">
                {meta.outcomes.note}
              </p>
            )}
          </div>
        )}

        {/* Inline underlined chapter links in the study flag colour */}
        {!migrated && labelledSections && labelledSections.length > 0 && (
          <div className="mt-12 sm:mt-16 pt-8 border-t border-rule/60">
            <div className="font-sans text-sm text-muted font-medium mb-3">
              Chapters
            </div>
            <ol className="flex flex-wrap gap-x-6 gap-y-3 list-none p-0 m-0">
              {labelledSections.map(({ section, index }) => (
                <li key={index}>
                  <a
                    href={`#section-${index}`}
                    className="group link-wipe min-h-[44px] inline-flex items-center font-sans font-medium text-sm sm:text-base text-fg hover:text-accent transition-colors"
                    style={
                      {
                        "--flag-color": flagBg,
                      } as React.CSSProperties
                    }
                  >
                    <span>{section.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </header>
  );
}
