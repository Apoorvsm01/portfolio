# Hosting

The site lives at `apoorved.com/portfolio`, on Cloudflare Workers.

| Worker | Serves | Config |
|---|---|---|
| `apoorved-portfolio` | `apoorved.com/portfolio*` (the static export in `out/`) | `wrangler.jsonc` |
| `apoorved-home` | everything else on `apoorved.com`, plus `www` | `workers/apoorved-home/wrangler.jsonc` |
| `jd-fetch` | the job-description fetcher | `workers/jd-fetch/wrangler.jsonc` |

`apoorved-home` is a stand-in: it sends the home page to the portfolio until the hub site replaces it.

## Deploy

`apoorved.com` must be an active zone in the Cloudflare account. Under Workers & Pages, create a Worker
from this repository for each row below. The names must match.

| Worker | Root directory | Build command | Deploy command |
|---|---|---|---|
| `apoorved-portfolio` | `/` | `npm run build:cloudflare` | `npx wrangler deploy` |
| `apoorved-home` | `/` | (none) | `npx wrangler deploy --config workers/apoorved-home/wrangler.jsonc` |

Or from a computer, after `npx wrangler login`: `npm run deploy` and `npm run deploy:home`.
`jd-fetch` must be redeployed once so that it accepts requests from `apoorved.com`.

## Passport and classic editions

`npm run build:cloudflare` runs `scripts/build-site.mjs`, which builds:

| Address | Shows |
|---|---|
| `/portfolio/` | the edition named in `content/home.json` |
| `/portfolio/passport/` | the passport, always |
| `/portfolio/old/` | a complete copy of the classic site, whose links stay inside it |
| `/portfolio/work/…`, `/personal/` and the rest | the classic site's pages |

**Go back for everyone:** in `content/home.json` change `"passport"` to `"classic"` and push to `main`.

**Go back in one browser:** double-click the passport photo (or focus it and press Enter). That browser
opens `/portfolio/old/` from then on. "Passport edition" in the old site's footer undoes it.

The passport's source is in `passport/`: `page/` is the page, `brain/` the search and route map, `img/` the pictures.

## Old addresses

- `apoorvsm01.github.io/portfolio`: GitHub Pages serves redirect pages built by
  `scripts/build-github-redirects.mjs`. Turn them on only after `apoorved.com/portfolio` is live.
- `apoorvmahajan.framer.website`: set in Framer, under the site's redirect settings.

| Framer path | New address |
|---|---|
| `/` | `https://apoorved.com/portfolio/` |
| `/how2to` | `https://apoorved.com/portfolio/work/how2to/` |
| `/omniabrowser` | `https://apoorved.com/portfolio/work/omniabrowser/` |
| `/sitelens` | `https://apoorved.com/portfolio/work/sitelens/` |
| `/spatialshowroom` | `https://apoorved.com/portfolio/work/spatialshowroom/` |
| `/syncare-ai-health` | `https://apoorved.com/portfolio/work/syncare-ai-health/` |
| `/woven` | `https://apoorved.com/portfolio/work/woven/` |

## The switch to apoorved.com

Every page loads `/sides.js` and `/sides.css`, which belong to the `Apoorvsm01/apoorved` project (`public/`). They draw the "apoorved / Portfolio" switch and slide between the two sites without a reload. In local development they are missing, and the switch is two plain links.
