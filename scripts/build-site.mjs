// Builds out/, everything served at apoorved.com/portfolio:
//   /            the edition named in content/home.json: "passport" or "classic"
//   /passport/   the passport, whichever is the default
//   /old/        a complete copy of the classic site, whose links stay inside /old/
//   the rest     the classic site's pages (/work/, /personal/…) at their usual addresses
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { build } from "esbuild";
import { site } from "../content/site.ts";
import { seo } from "../content/seo.ts";
import { apolloTrackerScript } from "../src/lib/apollo-tracker.mjs";

const JD_ENDPOINT = "https://jd-fetch.jd-fetch.workers.dev";
const HELD = ".old-edition"; // the old edition waits here while the main one builds into out/
const home = JSON.parse(readFileSync("content/home.json", "utf8")).default;
if (home !== "passport" && home !== "classic") throw new Error(`content/home.json: "default" must be "passport" or "classic", not ${JSON.stringify(home)}`);

const next = (basePath, edition) =>
  execFileSync("npx", ["next", "build"], {
    stdio: "inherit",
    env: { ...process.env, NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_EDITION: edition, NEXT_PUBLIC_JD_ENDPOINT: JD_ENDPOINT },
  });

rmSync(HELD, { recursive: true, force: true });
next("/portfolio/old", "old");
// Crawlers get one of each, from the main edition. The old pages' canonical links already point there.
for (const file of ["sitemap.xml", "robots.txt", "llms.txt", "_headers", "_redirects"]) rmSync(`out/${file}`, { force: true });
renameSync("out", HELD);
next("/portfolio", "main");
renameSync(HELD, "out/old");

// ---------- the passport ----------
mkdirSync("out/passport", { recursive: true });
cpSync("passport/img", "out/passport/img", { recursive: true });
const { outputFiles } = await build({
  entryPoints: ["passport/brain/entry.ts"],
  bundle: true,
  minify: true,
  write: false,
  format: "iife",
  globalName: "Brain",
  define: { "process.env.NEXT_PUBLIC_JD_ENDPOINT": JSON.stringify(JD_ENDPOINT), "process.env.NEXT_PUBLIC_BASE_PATH": '"/portfolio"', "process.env.NEXT_PUBLIC_EDITION": '"main"' },
});
writeFileSync("out/passport/brain.js", outputFiles[0].contents);

const classic = readFileSync("out/index.html", "utf8");
const all = (pattern, what) => {
  const found = classic.match(pattern);
  if (!found) throw new Error(`build-site: no ${what} in the classic home page`);
  return found.join("\n");
};
// The passport takes its title, share card, structured data and analytics from the classic home page.
const head = [
  all(/<title>.*?<\/title>/g, "title"),
  all(/<meta (?:name="(?:description|application-name|author|creator|robots|googlebot|twitter:[^"]*)"|property="[^"]*")[^>]*>/g, "description"),
  all(/<link rel="canonical"[^>]*>/g, "canonical link"),
  all(/<link rel="icon"[^>]*>/g, "icon"),
  all(/<script type="application\/ld\+json">.*?<\/script>/gs, "structured data"),
  all(/<script async="" src="https:\/\/www\.googletagmanager\.com[^>]*><\/script>|<script>window\.dataLayer.*?<\/script>/gs, "Google tag"),
  '<meta name="theme-color" content="#1d2a4d" media="(prefers-color-scheme: light)">',
  '<meta name="theme-color" content="#10182e" media="(prefers-color-scheme: dark)">',
].join("\n");
// A browser that used the hidden switch goes straight to the old site, unless the link names a passport page.
const remembered = `<script>try { if (localStorage.getItem("portfolio-home") === "classic" && location.hash.length < 2) location.replace("/portfolio/old/"); } catch {}</script>`;

const read = (name) => readFileSync(`passport/page/${name}`, "utf8");
// The passport draws its pages with JavaScript, which most AI crawlers don't run. The same projects are
// therefore also in the page as plain text; it only shows when JavaScript is off.
const { PROJECTS } = new Function(`${read("art.js")}${read("content.js")};return { PROJECTS };`)();
const plain = (html) =>
  html
    .replace(/<svg.*?<\/svg>/gs, "")
    .replace(/<button[^>]*class="shot[^>]*>(.*?)<\/button>/gs, "$1")
    .replace(/<\/?(?:button|section|output|input)[^>]*>/g, "")
    .replace(/<(\/?)h2>/g, "<$1h3>")
    .replace(/ (?:class|style|data-[a-z]+)="[^"]*"/g, "")
    .replace(/<\/(b|span|dt)>(?=<|\S)/g, "</$1> ");
const list = (items) => `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
const text = `<article class="text">
<h1>${site.name}, ${seo.jobTitle}</h1>
<p>${site.hero.intro}</p>
<p>${seo.status}. ${site.location}. <a href="/hire/">Hire me</a>, <a href="mailto:${site.email}">email me</a> or <a href="${seo.resume}">read my résumé</a>.</p>
<h2>What I can be hired for</h2>
${list(seo.offers.map((o) => `<b>${o.name}.</b> ${o.what}`))}
<p>Roles: ${seo.roles.join(", ")}.</p>
${PROJECTS.map((p) => `<h2>${p.name}</h2>
<p>${p.line}</p>
<dl>${p.facts.map(([name, value]) => `<div><dt>${name}</dt> <dd>${value}</dd></div>`).join("")}</dl>
${plain(p.body)}${p.study ? `\n<p><a href="/portfolio/work/${p.study}/">${p.extra ? "Read how the agents work" : `Read the full ${p.name} case study`}</a></p>` : ""}`).join("\n")}
<h2>Experience</h2>
${list(site.timeline.map((t) => `<b>${t.years}: ${t.role}, ${t.org}.</b>${t.note ? ` ${t.note}` : ""}`))}
<p><a href="/portfolio/work/">All projects</a>, <a href="/portfolio/personal/">personal project</a></p>
</article>`;
const script = ["art", "content", "intro", "app1", "core", "app2"].map((name) => read(`${name}.js`)).join("");
const page = (first) =>
  read("page.html").replace("<!--HEAD-->", () => `<script>document.documentElement.classList.add("js")</script>\n${first}${head}`).replace("<!--TEXT-->", () => text) +
  `<script src="/portfolio/passport/brain.js"></script>\n<script>{\n"use strict";\n${script}}</script>\n<script>${apolloTrackerScript}</script></body></html>\n`;
writeFileSync("out/passport/index.html", page(""));

if (home === "passport") {
  writeFileSync("out/index.html", page(`${remembered}\n`));
  // The classic pages move between each other without a page load. For "/" that would show the classic home,
  // so its data gets another build's id: Next then loads the address itself, as it does after a new deploy.
  const id = readFileSync(".next/BUILD_ID", "utf8").trim();
  for (const file of readdirSync("out").filter((name) => /^(index|__next\..*)\.txt$/.test(name))) {
    writeFileSync(`out/${file}`, readFileSync(`out/${file}`, "utf8").replaceAll(id, "passport"));
  }
}
if (!existsSync("out/old/index.html")) throw new Error("build-site: the old edition is missing");
console.log(`out/: "/" is the ${home} edition; the passport is at /passport/ and the classic site at /old/`);
