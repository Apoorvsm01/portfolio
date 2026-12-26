// Builds redirects-out/: what GitHub Pages serves at the old apoorvsm01.github.io/portfolio address.
// Every page in out/ becomes a page that sends visitors to the same path on apoorved.com/portfolio.
// GitHub Pages can't send 301s; search engines treat an instant meta refresh as a permanent redirect.
// Run after `npm run build:cloudflare`.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const NEW = "https://apoorved.com/portfolio";
const OUT = "redirects-out";
if (!existsSync("out/index.html")) throw new Error("out/ is missing: run `npm run build:cloudflare` first");

const page = (target) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Apoorv Mahajan: moved to apoorved.com</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="canonical" href="${target}">
<script>location.replace("${NEW}" + location.pathname.replace(/^\\/portfolio(?=\\/|$)/i, "") + location.search + location.hash)</script>
<meta http-equiv="refresh" content="0; url=${target}">
</head>
<body><p>This site moved to <a href="${target}">${target.replace("https://", "")}</a>.</p></body>
</html>
`;

rmSync(OUT, { recursive: true, force: true });
const pages = readdirSync("out", { recursive: true })
  .map((file) => String(file).replaceAll("\\", "/"))
  .filter((file) => file.endsWith("index.html") && !/^(404|_not-found|old|passport)\//.test(file));
for (const file of pages) {
  mkdirSync(dirname(join(OUT, file)), { recursive: true });
  writeFileSync(join(OUT, file), page(`${NEW}/${file.replace(/index\.html$/, "")}`));
}
// Any other old address: the script keeps the path; without scripts it goes to the portfolio home.
writeFileSync(join(OUT, "404.html"), page(`${NEW}/`));
// Files can't redirect, so links straight to the resume and the share image keep working here.
for (const file of ["resume", "og.png"]) cpSync(join("out", file), join(OUT, file), { recursive: true });
writeFileSync(join(OUT, ".nojekyll"), "");
console.log(`${OUT}: ${pages.length} redirect pages, plus 404.html`);
