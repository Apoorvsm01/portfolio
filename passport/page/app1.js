/* ---------- elements ---------- */
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const root = document.documentElement, book = $(".book"), homeL = $(".home-l"), mapFace = $(".map"), chatFace = $(".chat"), thread = $(".thread"), now = $(".now"), on = $(".on");
const calm = matchMedia("(prefers-reduced-motion: reduce)");
$(".hi").textContent = INTRO;

/* ---------- stamps: the edge and the word say where each project got to ---------- */
const EDGE = { coach: '<circle cx="50" cy="50" r="48"/>', fleet: '<path d="M28 3H72L97 28V72L72 97H28L3 72V28Z"/>', showroom: '<rect x="1" y="11" width="98" height="78" rx="5"/>', syncare: '<path d="M50 2L97 26V74L50 98L3 74V26Z"/>' };
const MARK = { coach: ["IN PROGRESS", -7], fleet: ["IN PROGRESS", 5], showroom: ["SHIPPED", -4], syncare: ["IN PROGRESS", 8] };
const stamp = (slug, cls = "wee") => `<span class="stamp ${slug} ${cls}" style="--a:${MARK[slug][1]}deg" aria-hidden="true"><svg viewBox="0 0 100 100">${EDGE[slug]}</svg><span class="pic">${art(slug)}</span><b${slug === "showroom" ? ' style="bottom:17%"' : slug === "syncare" ? ' style="bottom:23%"' : ""}>${MARK[slug][0]}</b></span>`;
$(".list").innerHTML = PROJECTS.map(p => `<li><a class="row" href="#${p.slug}">${stamp(p.slug, "")}<span><span class="name">${p.name}</span><span class="say">${p.line}</span><span class="meta">${p.org}</span></span></a></li>`).join("");

/* ---------- small sunflower clock: 144 dots, one for every ten minutes ---------- */
$(".clock").innerHTML = '<svg viewBox="-200 -200 400 400"><path class="todo"/><path class="done"/><path class="now-dot"/></svg>';
let minute = -1;
function tick() {
  const d = new Date(), n = d.getHours() * 60 + d.getMinutes(); if (n === minute) return; minute = n;
  const k = Math.floor(n / 10), spot = i => { const t = rad(i * GOLDEN), q = 185 * Math.sqrt((i + .5) / 144); return `M${n1(q * Math.sin(t))} ${n1(-q * Math.cos(t))}h0`; };
  let a = "", b = ""; for (let i = 0; i < 144; i++) i < k ? a += spot(i) : b += spot(i);
  $(".done").setAttribute("d", a || "M0 0"); $(".todo").setAttribute("d", b); $(".now-dot").setAttribute("d", spot(k));
  now.textContent = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; now.parentElement.title = "A dot for every ten minutes of today";
}

/* ---------- pages, in the order they are bound ---------- */
const ORDER = ["home", ...PROJECTS.map(p => p.slug), "screening", "why"];
const pages = Object.fromEntries(["home", "screening"].map(id => [id, { l: $(`.l[data-page=${id}]`), r: $(`.r[data-page=${id}]`) }]));
const leaf = (side, id, label, inner) => { const e = document.createElement("section"); e.className = `leaf ${side} off`; e.dataset.page = id; e.setAttribute("aria-label", label); e.innerHTML = inner; e.inert = true; book.append(e); return e; };
function page(id) {
  if (pages[id]) return pages[id];
  const p = find(id), next = p && PROJECTS[PROJECTS.indexOf(p) + 1];
  const info = p ? `<div class="title"><div><h1 tabindex="-1">${p.name}</h1><p>${p.line}.</p></div>${stamp(id, "")}</div><div class="data"><div class="photo ${id}">${art(id)}</div><dl>${p.facts.map(([a, b], i) => `<div${i < 2 ? ' class="lead"' : ""}><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl></div><div class="foot"><button class="btn line" type="button" data-ask="Tell me about ${p.name}">Question me about this</button>${p.note ? `<p>${p.note}</p>` : ""}</div>` : WHY.left;
  const cls = p ? "info" : "info why", name = p ? `${p.name}, case study` : "The rules behind the design";
  const l = leaf("l", id, p ? p.name : "Why the maths?", `<div class="in scroll ${cls}">${info}</div>`);
  const r = leaf("r", id, name, `<div class="in scroll story" tabindex="0" role="region" aria-label="${name}"><div class="body"><div class="${cls} mobile">${info}</div>${p ? p.body : WHY.right}${next ? `<a class="nextup" href="#${next.slug}">${stamp(next.slug, "")}<span><small>Next project</small><span class="name">${next.name}</span></span></a>` : ""}</div></div>`);
  pages[id] = { l, r, story: $(".story", r) }; if (!p) wireWhy(pages[id]); size(id); watch(pages[id]); return pages[id];
}

/* ---------- layout ---------- */
let W, H, narrow, box0, bars = [], view = null;
const M = 0, key = () => view || "home", put = (e, x, y, w, h) => Object.assign(e.style, { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px` });
function size(id) {
  const { l, r } = pages[id], { w, h } = box0;
  if (!narrow) { const m = Math.round(w / 2); put(l, 0, 0, m, h); put(r, m, 0, w - m, h); return; }
  const top = id === "home" ? Math.round(h - 124 - 4 * Math.min(90, Math.max(65, (h - 408) / 4))) : id === "screening" ? Math.round(h * .46) : 0;
  put(l, 0, 0, w, top); put(r, 0, top, w, h - top); l.style.display = top ? "" : "none"; l.style.borderRadius = "13px 13px 0 0"; r.style.borderRadius = top ? "0 0 13px 13px" : "13px";
}
function measure() {
  W = innerWidth; H = innerHeight; narrow = W < 820 && W < H * 1.2; const short = !narrow && H < 560;
  root.classList.toggle("narrow", narrow); root.classList.toggle("short", short); root.classList.toggle("mid", !narrow && !short && (W < 1240 || H < 760)); root.classList.toggle("low", narrow && H < 720);
  const top = narrow ? 63 : short ? 57 : 77, foot = narrow ? 73 : short ? 12 : 77, h = H - top - foot, w = narrow ? W - 24 : Math.min(W - 2 * Math.max(W * .04, 20) - (short ? 0 : W * .03), short ? W : h * 1.8);
  box0 = { w, h }; put(book, (W - w) / 2, top, w, h);
  for (const id in pages) { pages[id].l.style.display = ""; pages[id].l.style.borderRadius = pages[id].r.style.borderRadius = ""; size(id); }
  bars.forEach(t => t.placeholder = narrow || short ? "Paste a job, or ask me" : "Paste it here, or ask me anything");
  if (mapBuilt) buildMap();
  hints();
}

/* ---------- more below: a blurred edge that names the next section ---------- */
const DOWN = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v13M4.500 11l5.500 5.500 5.500-5.500"/></svg>', scrolls = [];
function watch(p) {
  for (const leafEl of [p.l, p.r]) {
    const s = $(".in.scroll", leafEl), m = document.createElement("div"); m.className = "more done"; m.innerHTML = `<button type="button"><span></span>${DOWN}</button>`; leafEl.append(m);
    const o = { s, m, text: $("span", m), goal: null }; scrolls.push(o); s.addEventListener("scroll", () => hint(o), { passive: true });
    $("button", m).addEventListener("click", () => { const c = s.getBoundingClientRect(); s.scrollBy({ top: o.goal ? o.goal.getBoundingClientRect().top - c.top - 34 : c.height * .8, behavior: calm.matches ? "auto" : "smooth" }); });
    new ResizeObserver(() => hint(o)).observe(s.firstElementChild); new ResizeObserver(() => hint(o)).observe(s);
  }
}
function hint(o) {
  const left = o.s.scrollHeight - o.s.clientHeight - o.s.scrollTop, end = o.s.getBoundingClientRect().bottom;
  o.m.classList.toggle("done", left < 34); o.s.classList.toggle("under", left > 0); o.s.style.setProperty("--fade", Math.max(0, Math.min(1, left / 110)).toFixed(3)); if (left < 34) return;
  o.goal = $$("h2", o.s).find(h => h.offsetParent && h.getBoundingClientRect().top > end - (H < 560 ? 60 : 105)) || null;
  o.text.textContent = o.goal ? o.goal.textContent : $(".nextup", o.s) ? "Next project" : "More below";
}
const hints = () => { scrolls.forEach(hint); thread.classList.toggle("under", thread.scrollHeight - thread.clientHeight - thread.scrollTop > 13); };

/* ---------- turning a page: the sheet is cut into strips, so it bends as it goes over ---------- */
let flip = null, raf = 0;
const clamp = v => Math.min(1, Math.max(0, v));
const clean = () => { flip?.el?.remove(); for (const id in pages) for (const e of [pages[id].l, pages[id].r]) { e.classList.toggle("off", id !== key()); e.style.zIndex = e.style.opacity = ""; if (e.dim) e.dim.style.opacity = 0; } };
const dim = (e, v) => { if (!e.dim) { e.dim = document.createElement("i"); e.dim.className = "dim"; e.append(e.dim); } e.dim.style.opacity = v; };
function sheet(a, b, back) { // a is the earlier spread, b the later one; t runs from 0 (a showing) to 1 (b showing)
  book.classList.remove("pressed"); flip = null; clean();
  const A = pages[a], B2 = pages[b], { w, h } = box0, m = narrow ? 0 : Math.round(w / 2), pw = w - m, n = narrow ? 9 : 12, sw = Math.ceil(pw / n), el = document.createElement("div");
  for (const e of [A.l, A.r, B2.l, B2.r]) { e.classList.remove("off"); e.style.zIndex = 1; }
  const top = narrow ? [A.l, A.r].filter(e => e.style.display !== "none") : [A.r], under = narrow ? [] : [B2.l], strips = [];
  el.className = "curl"; el.inert = true; el.setAttribute("aria-hidden", "true"); el.style.cssText = `left:${m}px;width:${pw}px;height:${h}px`;
  const cut = (host, list, x) => { for (const src of list) { const c = src.cloneNode(true); c.style.left = `${x}px`; c.style.opacity = 1; host.append(c); strips.push([src, c]); } };
  let parent = el; const out = [];
  for (let i = 0; i < n; i++) {
    const wide = i === n - 1 ? pw - sw * (n - 1) : sw, s = document.createElement("div"), f = document.createElement("div"), k = document.createElement("div"), f1 = document.createElement("u"), k1 = document.createElement("u");
    s.className = "strip"; s.style.cssText = `left:${i ? sw : 0}px;width:${wide}px`; f.className = "side f"; k.className = "side b"; f.style.width = `${wide + (i < n - 1 ? 1 : 0)}px`; k.style.width = f.style.width;
    cut(f, top, -i * sw); if (under.length) cut(k, under, -(m - i * sw - wide - (i < n - 1 ? 1 : 0))); else k.style.background = "var(--sheet)"; f.append(f1); k.append(k1); s.append(f, k); parent.append(s); parent = s; out.push([s, f1, k1]);
  }
  book.append(el);
  for (const [src, c] of strips) { const from = $$(".scroll", src), to = $$(".scroll", c); from.forEach((x, i) => { if (x.scrollTop) to[i].scrollTop = x.scrollTop; }); }
  for (const e of narrow ? [A.l, A.r] : [A.r, B2.l]) e.style.opacity = 0;
  return { a, b, el, out, n, t: back ? 1 : 0, bend: back ? -1 : 1, want: back ? -1 : 1 };
}
function pose(f) {
  const { t, n } = f, K = .62, mix = (f.bend + 1) / 2, at = s => 180 * (mix * clamp(t * (1 + K) - K * (1 - s)) + (1 - mix) * clamp(t * (1 + K) - K * s)); // the free edge leads, whichever way it goes
  const lit = d => (1 - Math.abs(Math.cos(rad(d)))) * .3; let was = 0;
  f.out.forEach(([s, front, back], i) => {
    const d = at((i + .5) / n), p = i ? (d + was) / 2 : d, q = i < n - 1 ? (d + at((i + 1.5) / n)) / 2 : d; s.style.transform = `rotateY(${(was - d).toFixed(3)}deg)`; was = d;
    front.style.background = `linear-gradient(90deg, rgb(28 34 48 / ${lit(p).toFixed(3)}), rgb(28 34 48 / ${lit(q).toFixed(3)}))`; back.style.background = `linear-gradient(270deg, rgb(28 34 48 / ${(lit(p) * .8).toFixed(3)}), rgb(28 34 48 / ${(lit(q) * .8).toFixed(3)}))`;
  });
  const a = pages[f.a], b = pages[f.b]; dim(b.r, (1 - t) * .22 * clamp(t * 12)); if (narrow) dim(b.l, (1 - t) * .22 * clamp(t * 12)); else dim(a.l, clamp((t - .4) / .6) * .2 * clamp((1 - t) * 12));
}
function play(f, to, done) {
  cancelAnimationFrame(raf); const from = f.t, ms = (narrow ? 1050 : 820) * Math.max(.3, Math.abs(to - from)); let t0 = 0; f.want = to > from ? 1 : to < from ? -1 : f.want; const bend0 = f.bend;
  const step = time => { t0 ||= time; const x = clamp((time - t0) / ms), e = x < .5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2; f.t = from + (to - from) * e; f.bend = bend0 + (f.want - bend0) * clamp(x * 2.5); pose(f); x < 1 ? raf = requestAnimationFrame(step) : done(); };
  pose(f); raf = requestAnimationFrame(step);
}
const land = () => { const f = flip; if (f) f.el.remove(); flip = null; clean(); };
const after = () => { const i = ORDER.indexOf(key()); return i < ORDER.indexOf("screening") ? ORDER[i + 1] : null; }, before = () => view === "why" ? "home" : ORDER[ORDER.indexOf(key()) - 1] || null;
const section = id => id === "screening" || id === "why" ? id : "home";
function dress() {
  root.classList.toggle("inside", !!view); $$("[data-tab]").forEach(b => section(key()) === b.dataset.tab ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"));
  on.classList.toggle("gone", !after()); fore.classList.toggle("gone", !after()); aft.classList.toggle("gone", !before());
}
function go(id, instant) {
  if (id === view) return;
  const from = key(); view = id; const to = key(), p = page(to), fwd = ORDER.indexOf(to) > ORDER.indexOf(from), [a, b] = fwd ? [from, to] : [to, from], same = flip && flip.a === a && flip.b === b;
  if (p.story && !same) { p.story.scrollTop = 0; $(".in", p.l).scrollTop = 0; }
  for (const k in pages) pages[k].l.inert = pages[k].r.inert = k !== to;
  dress(); hints();
  const back = !id && $(`.row[href="#${from}"]`), aim = !id ? back || $(".row") : id === "screening" ? (matchMedia("(hover: none)").matches ? null : $("textarea", chatFace)) : $("h1", narrow ? p.r : p.l);
  const done = () => { land(); if (view === "screening") openMap(); };
  if (instant || calm.matches) { cancelAnimationFrame(raf); done(); }
  else { if (!same) { cancelAnimationFrame(raf); if (flip) land(); flip = sheet(a, b, !fwd); } play(flip, fwd ? 1 : 0, done); }
  if (!(instant && !id)) aim?.focus({ preventScroll: true });
}

/* ---------- pulling a corner ---------- */
const mk = cls => { const b = document.createElement("button"); b.type = "button"; b.className = `corner ${cls}`; b.tabIndex = -1; b.setAttribute("aria-hidden", "true"); book.append(b); return b; }, fore = mk("fore"), aft = mk("aft");
const visit = id => id === "home" ? leave() : void (location.hash = id);
let held = null;
function peek(fwd, t) { const to = fwd ? after() : before(); if (!to || calm.matches) return false; const [a, b] = fwd ? [key(), to] : [to, key()]; if (flip && !(flip.a === a && flip.b === b)) return false; if (!flip) { page(to); flip = sheet(a, b, !fwd); } if (t !== undefined) play(flip, t, () => {}); return true; }
const settle = fwd => flip && play(flip, fwd ? 0 : 1, land);
for (const [c, fwd] of [[fore, true], [aft, false]]) {
  c.addEventListener("pointerenter", e => { if (e.pointerType === "mouse" && !held && !flip) peek(fwd, fwd ? .13 : .87); });
  c.addEventListener("pointerleave", () => { if (!held && flip && flip[fwd ? "a" : "b"] === key()) settle(fwd); });
  c.addEventListener("pointerdown", e => { if (e.button) return; const to = fwd ? after() : before(); if (!to) return; if (calm.matches) return visit(to); if (!peek(fwd)) return; cancelAnimationFrame(raf); c.setPointerCapture(e.pointerId); held = { fwd, to, x: e.clientX, moved: false }; });
  c.addEventListener("pointermove", e => { if (!held || !flip) return; if (Math.abs(e.clientX - held.x) > 5) held.moved = true; if (!held.moved) return; const r = book.getBoundingClientRect(), span = narrow ? r.width * 1.25 : r.width, t = fwd ? (r.right - e.clientX) / span : 1 - (e.clientX - r.left) / span; flip.t = clamp(Math.min(.97, Math.max(.03, t))); flip.bend = fwd ? 1 : -1; pose(flip); });
  const drop = e => { if (!held) return; const h = held; held = null; if (!flip) return; const far = h.fwd ? flip.t > .3 : flip.t < .7; e.type === "pointerup" && (!h.moved || far) ? visit(h.to) : settle(h.fwd); };
  c.addEventListener("pointerup", drop); c.addEventListener("pointercancel", drop);
}
on.addEventListener("pointerenter", e => { if (e.pointerType === "mouse" && !flip && !held) peek(true, .1); }); on.addEventListener("pointerleave", () => { if (!held && flip && flip.a === key()) settle(true); });
