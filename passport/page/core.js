/* ---------- lightbox ---------- */
let box = null;
function enlarge(btn) {
  const img = $("img", btn), r = img.getBoundingClientRect(), nw = +img.getAttribute("width"), nh = +img.getAttribute("height"), k = Math.min((W - 42) / nw, (H - 152) / nh, 1), w = nw * k, h = nh * k, x = (W - w) / 2, y = (H - h) / 2 + 21;
  const d = document.createElement("dialog"); d.className = "box"; d.setAttribute("aria-label", img.alt); d.innerHTML = `<button class="btn" type="button">Close</button><img class="${btn.classList.contains('phone') ? 'phone' : ''}" src="${img.src}" alt="${esc(img.alt)}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">`;
  document.body.append(d); d.showModal(); btn.style.visibility = "hidden"; box = d; 
  const big = $("img", d), from = `translate(${r.left - x}px,${r.top - y}px) scale(${r.width / w},${r.height / h})`, opt = { duration: calm.matches ? 0 : 450, easing: "cubic-bezier(.22,1,.36,1)", fill: "both" };
  big.animate({ transform: [from, "none"] }, opt); d.animate({ backgroundColor: ["rgb(20 24 32 / 0)", "rgb(20 24 32 / .88)"] }, opt);
  let done = false; const shut = () => { if (done) return; done = true; d.animate({ backgroundColor: ["rgb(20 24 32 / .88)", "rgb(20 24 32 / 0)"] }, { ...opt, duration: opt.duration * .7 }); big.animate({ transform: ["none", from] }, { ...opt, duration: opt.duration * .7 }).onfinish = () => { btn.style.visibility = ""; d.close(); d.remove(); box = null; btn.focus({ preventScroll: true });  }; };
  d.addEventListener("click", shut); d.addEventListener("cancel", e => { e.preventDefault(); shut(); });
}
document.addEventListener("click", e => { const s = e.target.closest(".shot"); if (s) enlarge(s); const a = e.target.closest("[data-ask]"); if (a) askFrom(a.dataset.ask); });

/* ---------- mind map: the same graph and engine as apoorved.com ---------- */
const SITE = "/portfolio", B = Brain; let engine = null, graph = null, mapBuilt = false, lit = null;
const ready = B.loadEngine().then(e => { engine = e; graph = B.buildGraph(e); });
// Every field is an airport with a three-letter code.
const CODES = { "Spatial computing and XR": "SXR", Healthcare: "HLT", Education: "EDU", Automotive: "AUT", "E-commerce": "ECM", "Film and media": "FLM", Fintech: "FIN", "Productivity tools": "PRD" };
const named = small => ({ ...graph, nodes: graph.nodes.map(n => n.kind === "center" ? { ...n, label: "APV" } : n.kind === "domain" && !small ? { ...n, label: `${CODES[n.label] || n.label.slice(0, 3).toUpperCase()} ${n.label}` } : n) });
const PLANE = "M11 0C11-1.200 8.500-1.700 6.500-1.700H3L-1.500-9H-4L-1.800-1.700H-6L-8-4H-9.800L-8.600 0L-9.800 4H-8L-6 1.700H-1.800L-4 9H-1.500L3 1.700H6.500C8.500 1.700 11 1.200 11 0Z";
function buildMap() {
  if (!graph) return; mapBuilt = true;
  const w = mapFace.clientWidth - (narrow ? 0 : 18), top = narrow || H < 560 ? 8 : 76, h = mapFace.clientHeight - top - (narrow ? 34 : H < 560 ? 8 : 68), small = h < 440, L = B.layout(named(small), { width: w, height: h, compact: small }), cx = w / 2, cy = h / 2;
  $(".canvas", mapFace).innerHTML = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="margin-top:${top}px" role="group" aria-label="Route map of fields, projects and skills"><defs><clipPath id="face"><circle cx="0" cy="0" r="${small ? 17 : 26}"/></clipPath></defs>${L.edges.map(e => `<path class="edge ${e.from === "me" ? "leg0" : e.to.startsWith("skill") ? "leg2" : "leg1"}" pathLength="1" data-id="${esc(e.id)}" d="${e.d}"/>`).join("")}<g class="air"></g>${L.nodes.map((n, i) => { const b = n.labelBox; return `<g class="node ${n.kind} ${b.show ? "" : "hid"}" data-id="${esc(n.id)}" tabindex="0" role="button" aria-label="${esc(graph.nodes.find(x => x.id === n.id).label)}"><g class="grow" style="--from:translate(${n1(cx - n.x)}px,${n1(cy - n.y)}px);--d:${n.ring * 55 + (i % 8) * 13}ms"><circle class="hit" cx="${n1(n.x)}" cy="${n1(n.y)}" r="${Math.max(n.r, 20)}"/>${n.kind === "skill" ? `<path class="mark" d="M${n1(n.x)} ${n1(n.y - 6)}l5.500 10h-11z"/>` : `<circle class="mark" cx="${n1(n.x)}" cy="${n1(n.y)}" r="${n1(n.kind === "domain" ? n.r * .72 : n.kind === "source" ? 5 : n.r)}"/>${n.kind === "domain" ? `<circle class="core" cx="${n1(n.x)}" cy="${n1(n.y)}" r="${n1(n.r * .3)}"/>` : ""}`}<rect class="flag" x="${n1(n.x - (n.kind === "domain" ? n.r * .72 + 5 : 10))}" y="${n1(n.y - (n.kind === "domain" ? n.r * .72 + 5 : 10))}" width="${n1(n.kind === "domain" ? n.r * 1.44 + 10 : 20)}" height="${n1(n.kind === "domain" ? n.r * 1.44 + 10 : 20)}"/>${n.kind === "center" ? `<image href="/portfolio/passport/img/me.jpg" x="${-n.r}" y="${-n.r}" width="${n.r * 2}" height="${n.r * 2}" clip-path="url(#face)" transform="translate(${n1(n.x)} ${n1(n.y)})"/>${small ? "" : `<text class="hub" x="${n1(n.x)}" y="${n1(n.y + n.r + 16)}" text-anchor="middle">APV</text>`}` : `<text x="${n1(b.x)}" y="${n1(b.y)}" text-anchor="${b.anchor}">${n.kind === "domain" && !small ? `<tspan class="code">${esc(b.text.slice(0, 3))}</tspan>${esc(b.text.slice(3))}` : esc(b.text)}</text>`}</g></g>`; }).join("")}</svg><div class="scanner" style="left:${narrow ? 8 : 26}px;right:${narrow ? 8 : 8}px;top:${top - 5}px;height:${h + 10}px;--h:${h}px"><b></b></div>`;
  $$(".node", mapFace).forEach(g => {
    const n = graph.nodes.find(x => x.id === g.dataset.id), show = () => light(B.neighbourhood(graph, n.id), true), hide = () => light(lit, true), run = () => n.kind === "center" ? ask("Who is Apoorv?") : showEvidence(n);
    g.addEventListener("pointerenter", show); g.addEventListener("pointerleave", hide); g.addEventListener("focus", () => g.matches(":focus-visible") && show()); g.addEventListener("blur", hide);
    g.addEventListener("click", run); g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); run(); } });
  });
  light(lit, true);
}
// Every flagged stop gets a real route back to the hub, through a stop already flagged where there is one.
function routed(h) {
  if (!h) return h; const edges = new Set(h.edges), reach = id => {
    if (id === "me") return; const ways = graph.edges.filter(e => e.to === id); if (!ways.length) return;
    const e = ways.find(x => edges.has(x.id)) || ways.find(x => h.nodes.has(x.from)) || ways.reduce((a, b) => b.weight > a.weight ? b : a); edges.add(e.id); reach(e.from);
  };
  h.nodes.forEach(reach); return { nodes: h.nodes, edges };
}
function light(h, passing) {
  if (!passing) lit = h = routed(h); const svg = $("svg", mapFace); if (!svg) return;
  const some = h && h.nodes.size > 1; svg.classList.toggle("flags", !!some && h === lit); if (!passing && !$(".scanner.go")) report(); svg.classList.toggle("dim", !!some);
  $$("[data-id]", svg).forEach(e => e.classList.toggle("lit", !!some && (h.nodes.has(e.dataset.id) || h.edges.has(e.dataset.id))));
}
const status = $(".status"); let sweeping = 0;
function scan() { // one pass of the beam, then the matches get boxed
  const f = $(".scanner"); if (!f || calm.matches) return; f.classList.remove("go"); void f.offsetWidth; f.classList.add("go"); status.textContent = "Scanning"; status.classList.remove("hot"); const id = ++sweeping; setTimeout(() => { if (id === sweeping) { f.classList.remove("go"); report(); } }, 720);
}
let flown = "";
function fly(paths) { // a plane per route, leaving once the leg before it has landed
  const air = $(".air", mapFace); if (!air || calm.matches) return;
  air.innerHTML = paths.slice(0, 20).map(p => { const leg = p.classList.contains("leg0") ? 0 : p.classList.contains("leg1") ? 1 : 2; return `<path class="plane" d="${PLANE}" style="offset-path:path('${p.getAttribute("d")}');animation-delay:${leg * 520}ms"/>`; }).join("");
}
function depart() { const svg = $("svg", mapFace), id = lit && [...lit.edges].join(); if (!id || id === flown || !svg.classList.contains("flags")) return; flown = id; svg.classList.remove("flying"); void svg.getBoundingClientRect(); svg.classList.add("flying"); fly($$(".edge.lit", svg)); }
function report() { const n = lit ? graph.nodes.filter(x => x.kind !== "center" && lit.nodes.has(x.id)).length : 0; status.textContent = n ? `${n} stop${n > 1 ? "s" : ""} flagged` : thread.querySelector(".turn") ? "Nothing flagged" : "Ready to scan"; status.classList.toggle("hot", n > 0); if (n) depart(); else flown = ""; }
async function openMap() { await ready; if (!mapBuilt) buildMap(); if (!$(".turn", thread)) { scan(); setTimeout(() => !lit && fly($$(".edge.leg0", mapFace)), 720); } }
ready.then(() => { if (!mapBuilt) buildMap(); report(); });

/* ---------- conversation ---------- */
const chips = (items, attr = "data-say") => `<div class="chips">${items.map(p => `<button type="button" ${attr}="${esc(p.query)}">${esc(p.label)}</button>`).join("")}</div>`;
const roles = B.suggestedPrompts.filter(p => /^Searching for/.test(p.label)), rest = B.suggestedPrompts.filter(p => !roles.includes(p));
thread.innerHTML = `<div class="hello"><h2>You’re the officer</h2><p>Question me about my work, or paste a job description to see if I clear. I can only declare what’s on this site.</p><p class="lab">Who are you screening for?</p>${chips(roles.map(p => ({ ...p, label: p.label.replace("Searching for a ", "") })))}<p class="lab">Lines of questioning</p>${chips(rest)}</div>`;
thread.addEventListener("scroll", hints, { passive: true });
document.addEventListener("click", e => { const b = e.target.closest("[data-say]"); if (b) askFrom(b.dataset.say); });
bars = $$(".ask").map(host => {
  const f = document.createElement("form"); f.innerHTML = `<textarea rows="1" aria-label="${esc(B.brainCopy.input.label)}" placeholder="Ask about my work, or paste a job description"></textarea><button type="submit" class="btn">Ask</button>`;
  const t = $("textarea", f), send = $("button", f), fit = () => { t.style.height = "48px"; t.style.height = `${Math.min(144, t.scrollHeight)}px`; send.textContent = t.value.length > 200 ? "Check my match" : "Ask"; if (host.matches(".at-home")) { host.style.marginTop = host.style.marginBottom = ""; const c = getComputedStyle(host), side = narrow ? "marginBottom" : "marginTop"; host.style[side] = `${parseFloat(c[side]) - (t.offsetHeight - 48)}px`; } };
  t.addEventListener("input", fit); t.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); f.requestSubmit(); } });
  f.addEventListener("submit", e => { e.preventDefault(); const q = t.value.trim(); if (!q) return t.focus(); t.value = ""; fit(); askFrom(q); });
  host.append(f); host.addEventListener("click", e => { if (!e.target.closest("form")) t.focus(); }); return t;
});
function askFrom(q) { if (view !== "screening") location.hash = "screening"; ask(q); }
const statusOf = p => p.facts.find(([k]) => k === "Status")[1].toLowerCase(); // a project's own status, not that of its strongest piece of evidence
const mine = study => PROJECTS.find(p => p.study === study);
const url = href => /^(https?:|mailto:)/.test(href) ? href : SITE + href;
function sourceLink(s) { const p = mine(s.slug); if (!s.href || s.href === "/") return esc(s.label); return p ? `<a href="#${p.slug}">${esc(s.label)}</a>` : `<a href="${esc(url(s.href))}" target="_blank" rel="noopener">${esc(s.label)}</a>`; }
const titles = Object.fromEntries(B.studies().map(s => [s.slug, s.title]));
const cards = slugs => { const own = slugs.map(mine).filter(Boolean), other = slugs.filter(s => !mine(s) && titles[s]); return (own.length ? `<div class="cards">${own.map(p => `<a class="${p.slug}" href="#${p.slug}">${stamp(p.slug)}<span><span class="name">${p.name}</span><small>${p.line}</small></span></a>`).join("")}</div>` : "") + (other.length ? `<p class="cap" style="margin-top:13px">Also on apoorved.com: ${other.map(s => `<a href="${SITE}/work/${s}/" target="_blank" rel="noopener">${esc(titles[s])}</a>`).join(", ")}</p>` : ""); };
let turnNo = 0;
function turn(q) { const t = document.createElement("div"); t.className = "turn"; t.innerHTML = `<p class="who">Officer</p><p class="said"><span></span></p><div class="reply"><p class="wait"><i></i><i></i><i></i><span>${"Scanning"}</span></p></div>`; $(".said span", t).textContent = q; if (q.length < 70) $(".said", t).classList.add("hand"); thread.append(t); toTurn(t); return $(".reply", t); }
function toTurn(t) { thread.scrollTo({ top: t.offsetTop - 21, behavior: calm.matches ? "auto" : "smooth" }); }
const show = (r, html) => { r.innerHTML = html; if (!calm.matches) r.animate({ opacity: [0, 1], transform: ["translateY(8px)", "none"] }, { duration: 340, easing: "cubic-bezier(.22,1,.36,1)" }); toTurn(r.parentElement); hints(); };
async function ask(q) {
  const input = B.classifyInput(q), r = turn(q), id = ++turnNo; if (view === "screening" && !flip) scan();
  await Promise.all([ready, new Promise(f => setTimeout(f, calm.matches ? 0 : 620))]);
  if (input.kind === "url") { const job = await B.fetchJobDescription(input.url); if (job) return matchJob(r, job.text, id); return show(r, `<h3>Paste the text instead</h3><p>${esc(B.brainCopy.jd.needsPaste)}</p>`); }
  if (input.kind === "jd") return matchJob(r, input.text, id);
  const a = engine.ask(input.text.slice(0, 200));
  if (a.status !== "answer") { if (id === turnNo) light(null); return show(r, `<h3>No comment</h3><p>${esc(a.message)}</p><p class="lab">Try another line</p>${chips(a.suggestions)}`); }
  if (id === turnNo) light(B.highlightFor(graph, B.matchFacets(q, B.facets), a.slugs));
  show(r, `<h3>${esc(a.headline)}</h3><p>${esc(a.lead)}</p>${a.bullets.length ? `<p class="lab">Evidence</p><ul class="points">${a.bullets.map(b => `<li>${esc(b.text)}<span class="from">${sourceLink(b.source)}</span></li>`).join("")}</ul>` : ""}${cards(a.slugs)}${a.followUps.length ? `<p class="lab">Keep questioning</p>${chips(a.followUps)}` : ""}`);
}
const none = () => ({ roles: [], skills: [], domains: [], platforms: [], methods: [] });
async function showEvidence(n) {
  await ready; ++turnNo; const r = turn(n.label); let min, all = false; light(B.neighbourhood(graph, n.id)); scan();
  const draw = first => {
    const f = { ...none(), minStrength: min }; if (n.facet) f[n.facet.group] = [n.facet.id];
    let items = engine.filter(f).items; if (n.key) items = items.filter(i => B.sourceKeyFor(graph, i.chunk) === n.key);
    const groups = engine.groupBySource(items), few = all ? groups : groups.slice(0, 5), p = mine(n.slug);
    const html = `<h3>${esc(n.label)}</h3><p>${esc(items.length ? B.brainCopy.results.caption(items.length, groups.length) : B.brainCopy.results.empty)}</p>${p ? cards([n.slug]) : ""}<div class="chips" role="group" aria-label="${esc(B.brainCopy.strength.legend)}">${B.brainCopy.strength.options.map(o => `<button type="button" data-min="${o.value || ""}" aria-pressed="${o.value === min}">${o.short}</button>`).join("")}</div>
      <ul class="points">${few.map(g => `<li><b>${g.items[0].chunk.href && g.items[0].chunk.href !== "/" ? sourceLink({ label: g.label, href: g.href || g.items[0].chunk.href, slug: g.slug }) : esc(g.label)}</b>${g.items.slice(0, all || n.key ? 6 : 2).map(i => { const c = i.chunk; return `<span class="from">${esc(B.splitClaim(c).claim)} ${[c.strength && B.STRENGTH_LABEL[c.strength], B.yearOf(c)].filter(Boolean).join(", ")}</span>`; }).join("")}</li>`).join("")}</ul>${groups.length > 5 && !all ? `<div class="chips"><button type="button" data-all>${esc(B.brainCopy.results.showAllSources(groups.length))}</button></div>` : ""}`;
    first ? show(r, html) : r.innerHTML = html;
  };
  r.addEventListener("click", e => { const b = e.target.closest("[data-min]"); if (b) { min = b.dataset.min || undefined; draw(); $(`[data-min="${min || ""}"]`, r).focus({ preventScroll: true }); } if (e.target.closest("[data-all]")) { all = true; draw(); } });
  setTimeout(() => draw(true), calm.matches ? 0 : 240);
}
function matchJob(r, text, id) {
  const found = B.matchFacets(text, B.facets), req = B.facetGroups.flatMap(g => (found[g] || []).map(x => ({ group: g, id: x })));
  if (!req.length) return show(r, `<p>${esc(B.brainCopy.jd.noRequirements)}</p>`);
  const items = engine.filter(none()).items, score = B.strengthScore(req, items), ok = B.coverage(req, items).matched.length;
  if (id === turnNo) light(B.highlightFor(graph, found, req.map(q => engine.groupBySource(engine.filter({ ...none(), [q.group]: [q.id] }).items)[0]).filter(Boolean).map(g => B.sourceKeyFor(graph, g.items[0].chunk))));
  const line = q => { const label = B.facets[q.group].find(f => f.id === q.id).label, hit = engine.groupBySource(engine.filter({ ...none(), [q.group]: [q.id] }).items).slice(0, 2); return `<li><b>${esc(label)}</b><span class="from">${hit.length ? hit.map(g => sourceLink({ label: `${g.label}${mine(g.slug) ? ` (${statusOf(mine(g.slug))})` : g.strongest ? ` (${B.STRENGTH_LABEL[g.strongest].toLowerCase()})` : ""}`, href: g.href, slug: g.slug })).join(", ") : "No evidence on the site"}</span></li>`; };
  const v = score.pct >= 70 ? ["CLEARED<br>TO BOARD", "#2c5f4c"] : score.pct >= 40 ? ["SECONDARY<br>SCREENING", "#8a5209"] : ["NOT<br>CLEARED", "#a81f26"];
  show(r, `<div class="verdict"><p class="score">${score.pct}%</p><span class="seal" style="--v:${v[1]}">${v[0]}</span></div><h3>${esc(B.brainCopy.jd.heading())}</h3><p>${esc(B.brainCopy.jd.lede(ok, req.length))}</p><ul class="points">${req.map(line).join("")}</ul>`);
}
