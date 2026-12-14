"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { companyTabsCopy } from "../../../content/company-tabs";
import type { CompanyTab, TabCard } from "../../lib/company-tabs";
import { FadeImage } from "../FadeImage";

const PARAM = "company";

function Card({ card }: { card: TabCard }) {
  const cover = card.cover;
  return (
    <li className="ct-card">
      {cover && (
        <div className="ct-media">
          <FadeImage
            src={cover.src}
            alt=""
            aria-hidden="true"
            width={cover.width}
            height={cover.height}
            loading="lazy"
            draggable={false}
            className={cover.fit === "contain" ? "ct-img ct-img--contain" : "ct-img"}
          />
        </div>
      )}
      <div className="ct-body">
        {card.status && (
          <p className="ct-status">
            <span className="ct-dot" aria-hidden="true" />
            <span className="sr-only">{companyTabsCopy.statusLabel}</span>
            {card.status}
          </p>
        )}
        <h3 className="ct-title">
          {card.href ? (
            <Link href={card.href} className="ct-link">
              {card.title}
            </Link>
          ) : (
            card.title
          )}
        </h3>
        <p className="ct-claim">{card.claim}</p>
        {card.links.length > 0 && (
          <ul className="cs-linkrow ct-actions" aria-label={`${card.title} links`}>
            {card.links.map((link, i) => {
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
                        <span className="sr-only"> {companyTabsCopy.externalNote}</span>
                      </>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </li>
  );
}

// Tabs for work grouped by company. WAI-ARIA tabs pattern with automatic activation; the selected tab is
// mirrored in `?company=` (read on load, written with replaceState on change).
export function CompanyTabs({ tabs }: { tabs: CompanyTab[] }) {
  const base = useId();
  const [selected, setSelected] = useState(tabs[0].id);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get(PARAM);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (wanted && tabs.some((t) => t.id === wanted)) setSelected(wanted);
  }, [tabs]);

  // On narrow screens the tab row scrolls sideways: keep the selected tab visible (row only, never the page).
  useEffect(() => {
    const tab = refs.current[selected];
    const row = tab?.parentElement;
    if (!tab || !row) return;
    const t = tab.getBoundingClientRect();
    const r = row.getBoundingClientRect();
    if (t.left < r.left || t.right > r.right) row.scrollLeft += t.left - r.left - 16;
  }, [selected]);

  const choose = (id: string, focus = false) => {
    setSelected(id);
    const params = new URLSearchParams(window.location.search);
    params.set(PARAM, id);
    window.history.replaceState(window.history.state, "", `${window.location.pathname}?${params.toString()}${window.location.hash}`);
    if (focus) refs.current[id]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const last = tabs.length - 1;
    const to =
      e.key === "ArrowRight" ? (index === last ? 0 : index + 1) : e.key === "ArrowLeft" ? (index === 0 ? last : index - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : -1;
    if (to < 0) return;
    e.preventDefault();
    choose(tabs[to].id, true);
  };

  return (
    <div className="ct">
      <div role="tablist" aria-label={companyTabsCopy.tablistLabel} className="ct-tabs">
        {tabs.map((tab, i) => {
          const on = tab.id === selected;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                refs.current[tab.id] = el;
              }}
              type="button"
              role="tab"
              id={`${base}-tab-${tab.id}`}
              aria-selected={on}
              aria-controls={`${base}-panel-${tab.id}`}
              tabIndex={on ? 0 : -1}
              className="ct-tab"
              onClick={() => choose(tab.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      {tabs.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`${base}-panel-${tab.id}`}
          aria-labelledby={`${base}-tab-${tab.id}`}
          hidden={tab.id !== selected}
          className="ct-panel"
        >
          <header className="ct-head">
            <p className="ct-company">{tab.label}</p>
            {tab.line && <p className="ct-line">{tab.line}</p>}
          </header>
          {tab.cards.length > 0 && (
            <ul className="ct-grid">
              {tab.cards.map((card) => (
                <Card key={card.key} card={card} />
              ))}
            </ul>
          )}
          {tab.highlights.length > 0 && (
            <div className="ct-block">
              <h3 className="ct-subhead">{companyTabsCopy.highlightsHeading}</h3>
              <ul className="ct-list">
                {tab.highlights.map((h) => (
                  <li key={h.id}>
                    {h.claim} <span className="ct-year">{h.year}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {tab.videos.length > 0 && (
            <div className="ct-block">
              <h3 className="ct-subhead">{companyTabsCopy.videosHeading}</h3>
              <ul className="ct-videos">
                {tab.videos.map((v) => (
                  <li key={v.id}>
                    <a href={v.href} target="_blank" rel="noopener noreferrer" className="ct-video">
                      <span>{v.label}</span>
                      <span aria-hidden="true" className="ct-arrow">↗</span>
                      <span className="sr-only"> {companyTabsCopy.externalNote}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
