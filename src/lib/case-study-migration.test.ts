// Run: node --test src/lib/case-study-migration.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { checkStudy } from "../../scripts/check-case-study-migration.mjs";

const baseline = {
  description: "A short description.",
  heroImages: [{ src: "/a.png", alt: "a" }],
  sections: [
    {
      label: "Old",
      blocks: [
        { type: "paragraph", text: "We tested   with  12 drivers." },
        { type: "list", items: ["One item", "Another item"] },
        { type: "images", images: [{ src: "/b.png", alt: "b" }] },
      ],
    },
  ],
};

const migrated = (blocks: unknown[], extra: Record<string, unknown> = {}) => ({
  ...baseline,
  sections: [{ label: "Research", blocks, ...extra }],
});

const keep = [
  { type: "paragraph", text: "We tested with 12 drivers." },
  { type: "list", items: ["One item", "Another item"] },
  { type: "images", images: [{ src: "/b.png", alt: "b" }] },
];

test("verbatim paragraph (whitespace-normalised) passes", () => {
  const r = checkStudy(baseline, migrated(keep));
  assert.deepEqual(r.missingText, []);
  assert.deepEqual(r.missingMedia, []);
});

test("reworded paragraph fails", () => {
  const r = checkStudy(baseline, migrated([{ type: "paragraph", text: "We tested with twelve drivers." }, ...keep.slice(1)]));
  assert.deepEqual(r.missingText, ["We tested with twelve drivers."]);
});

test("missing media fails", () => {
  const r = checkStudy(baseline, migrated(keep.slice(0, 2)));
  assert.deepEqual(r.missingMedia, ["/b.png"]);
});

test("new caption is listed, not failed", () => {
  const r = checkStudy(baseline, migrated([...keep, { type: "figure", image: { src: "/a.png", alt: "a" }, caption: "A brand new caption" }]));
  assert.deepEqual(r.missingText, []);
  assert.ok(r.newText.some((n: { kind: string; text: string }) => n.kind === "caption" && n.text === "A brand new caption"));
});
