import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "../../../../content/site";
import { getAllStudies, getStudy, coverFor } from "../../../lib/content";
import { studyMeta } from "../../../../content/study-meta";
import { JsonLd, caseStudyGraph } from "../../../lib/structured-data";
import {
  Hero,
  ChapterBar,
  PrototypeEmbed,
  HeroImages,
  SectionBlock,
  ChapterSectionBlock,
  StudyNav,
} from "../../../components/case-study";
import { CHAPTERS } from "../../../../content/types";
import { ScrollStory } from "../../../components/case-study/scroll";

export function generateStaticParams() {
  return getAllStudies().map((study) => ({
    slug: study.slug,
  }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getStudy(slug);
  const meta = studyMeta[slug];

  if (!study) {
    return {};
  }

  const claim = meta?.claim || study.description || site.hero.intro;
  // The claim alone is short; naming the work and the author helps searches like "Woven UX case study".
  const desc = `${claim} A UX case study by ${site.name}, ${site.role}.`;
  const url = `${site.url}/work/${slug}/`;
  const cover = coverFor(slug)?.img;
  const images = cover ? [{ url: `${site.url}${cover.src}`, alt: cover.alt || study.title }] : undefined;

  return {
    title: `${study.title}: UX case study`,
    description: desc,
    keywords: study.tags,
    alternates: {
      canonical: `/work/${slug}/`,
    },
    openGraph: {
      title: `${study.title} — ${site.name}`,
      description: desc,
      url,
      siteName: site.name,
      locale: "en_US",
      type: "article",
      authors: [site.name],
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.title} — ${site.name}`,
      description: desc,
      images: images?.map((i) => i.url),
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getStudy(slug);

  if (!study) {
    notFound();
  }

  const meta = studyMeta[slug] ?? {
    claim: study.description,
    band: "#0A0C10",
    flag: "amber" as const,
    facts: study.facts.map((f) => ({ label: f.label, value: f.value })),
  };

  const flagBg = site.flags[meta.flag]?.bg ?? "#7C9CFF";
  const firstImage = study.heroImages?.[0] ?? coverFor(study.slug)?.img;
  const remainingHeroImages = study.heroImages?.slice(1) ?? [];

  const labelledSections = study.sections
    .map((section, index) => ({ section, index }))
    .filter(({ section }) => Boolean(section.label && section.label.trim() !== ""));

  // Chapter template: when any section declares a chapter, group sections by chapter in CHAPTERS order.
  const migrated = study.sections.some((s) => s.chapter);
  const chapterGroups = migrated
    ? CHAPTERS.map((c) => ({
        ...c,
        items: study.sections
          .map((section, index) => ({ section, index }))
          .filter(({ section }) => section.chapter === c.id),
      })).filter((c) => c.items.length > 0)
    : [];

  return (
    <main id="main" className={`flex-1 w-full bg-ground${migrated ? " cs-template" : ""}`}>
      <JsonLd data={caseStudyGraph(study, meta.claim, coverFor(study.slug)?.img.src)} />
      <div className="reading-progress-bar" aria-hidden="true" />
      <ScrollStory />
      <article>
        {/* Full-bleed hero on studyMeta[slug].band */}
        <Hero
          study={study}
          meta={meta}
          firstImage={firstImage}
          labelledSections={labelledSections}
          migrated={migrated}
        />

        {/* Compact sticky chapter bar replacing the sticky TOC rail */}
        <ChapterBar
          sections={study.sections}
          flagColor={flagBg}
        />

        {/* Article content in readable single column on ink */}
        <div className="container-page py-12 md:py-16">
          <div className="w-full">
            <PrototypeEmbed
              prototype={study.prototype}
              title={study.title}
              flag={meta.flag}
            />
            {remainingHeroImages.length > 0 && (
              <HeroImages
                images={remainingHeroImages}
                title={study.title}
                heroFit={study.heroFit}
              />
            )}
            {!migrated &&
              study.sections.map((section, index) => (
                <SectionBlock
                  key={index}
                  section={section}
                  index={index}
                  studyTitle={study.title}
                  flag={meta.flag}
                />
              ))}
            {chapterGroups.map((chapter) => {
              // The overview header owns #overview, so overview-chapter sections get their own anchor.
              const anchor = chapter.id === "overview" ? "overview-details" : chapter.id;
              const headingId = `chapter-heading-${chapter.id}`;
              const parts: { part?: string; items: typeof chapter.items }[] = [];
              for (const item of chapter.items) {
                const last = parts[parts.length - 1];
                if (last && last.part === item.section.part) last.items.push(item);
                else parts.push({ part: item.section.part, items: [item] });
              }
              return (
                <section key={chapter.id} id={anchor} aria-labelledby={headingId} className="cs-chapter">
                  <h2 id={headingId} data-story-headline className="cs-chapter-heading">
                    {chapter.name}
                  </h2>
                  {parts.map((group, gi) => (
                    <div key={gi} className="cs-part">
                      {group.part && <h3 className="cs-part-heading">{group.part}</h3>}
                      {group.items.map(({ section, index }) => (
                        <ChapterSectionBlock
                          key={index}
                          section={section}
                          index={index}
                          studyTitle={study.title}
                          flag={meta.flag}
                          fullImages={chapter.id === "features"}
                          labelLevel={group.part ? 4 : 3}
                        />
                      ))}
                    </div>
                  ))}
                </section>
              );
            })}
          </div>

          {/* End with Next project card + CTA */}
          <StudyNav currentSlug={study.slug} />
        </div>
      </article>
    </main>
  );
}
