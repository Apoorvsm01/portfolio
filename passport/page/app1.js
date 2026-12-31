/* ---------- elements ---------- */
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const root = document.documentElement, book = $(".book"), homeL = $(".home-l"), mapFace = $(".map"), chatFace = $(".chat"), thread = $(".thread"), now = $(".now"), on = $(".on");
const calm = matchMedia("(prefers-reduced-motion: reduce)");
$(".hi").textContent = INTRO;

/* ---------- stamps: the edge and the word say where each project got to ---------- */
const EDGE = { coach: '<circle cx="50" cy="50" r="48"/>', fleet: '<path d="M28 3H72L97 28V72L72 97H28L3 72V28Z"/>', showroom: '<rect x="1" y="11" width="98" height="78" rx="5"/>', syncare: '<path d="M50 2L97 26V74L50 98L3 74V26Z"/>', ai: '<path d="M50 1L99 50L50 99L1 50Z"/>' };
const MARK = { coach: ["IN PROGRESS", -7], fleet: ["IN PROGRESS", 5], showroom: ["SHIPPED", -4], syncare: ["IN PROGRESS", 8], ai: ["PUBLISHED", -5] };
const stamp = (slug, cls = "wee") => `<span class="stamp ${slug} ${cls}" style="--a:${MARK[slug][1]}deg" aria-hidden="true"><svg viewBox="0 0 100 100">${EDGE[slug]}</svg><span class="pic">${art(slug)}</span><b${slug === "showroom" ? ' style="bottom:17%"' : slug === "syncare" || slug === "ai" ? ' style="bottom:23%"' : ""}>${MARK[slug][0]}</b></span>`;
$(".list").innerHTML = PROJECTS.filter(p => !p.extra).map(p => `<li><a class="row" href="#${p.slug}">${stamp(p.slug, "")}<span><span class="name">${p.name}</span><span class="say">${p.line}</span><span class="meta">${p.org}</span></span></a></li>`).join("");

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
  const r = leaf("r", id, name, `<div class="in scroll story" tabindex="0" role="region" aria-label="${name}"><div class="body"><div class="${cls} mobile">${info}</div>${p ? p.body : WHY.right}${next ? `<a class="nextup" href="#${next.slug}">${stamp(next.slug, "")}<span><small>${next.extra ? "Next" : "Next project"}</small><span class="name">${next.name}</span></span></a>` : ""}</div></div>`);
  $$(".body > .block img", r).slice(0, 2).forEach(i => { i.loading = "eager"; });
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
  o.text.textContent = o.goal ? o.goal.textContent : $(".nextup", o.s) ? $(".nextup small", o.s).textContent : "More below";
}
const hints = () => { scrolls.forEach(hint); thread.classList.toggle("under", thread.scrollHeight - thread.clientHeight - thread.scrollTop > 13); };

/* ---------- turning a page: a single fold crosses it. Past the fold the paper lies mirrored, and there you see its other side ---------- */
let flip = null, raf = 0;
const clamp = v => Math.min(1, Math.max(0, v));
const clean = () => { flip?.gone(); flip = null; book.classList.remove("turning"); for (const id in pages) for (const e of [pages[id].l, pages[id].r]) { e.classList.toggle("off", id !== key()); e.classList.remove("fold"); e.style.zIndex = e.style.clipPath = e.style.transform = ""; if (e.dim) e.dim.style.opacity = 0; } };
const dim = (e, v) => { if (!e.dim) { e.dim = document.createElement("i"); e.dim.className = "dim"; e.append(e.dim); } e.dim.style.opacity = v; };
const div = (cls, html = "") => { const e = document.createElement("div"); e.className = cls; e.innerHTML = html; e.setAttribute("aria-hidden", "true"); return e; };
function sheet(a, b, back) { // a is the earlier spread, b the later one; t runs from 0 (a showing) to 1 (b showing)
  book.classList.remove("pressed"); clean();
  const A = pages[a], B2 = pages[b], { w, h } = box0, x0 = narrow ? 0 : Math.round(w / 2), way = back && !narrow ? -1 : 1, p = way > 0 ? w - x0 : x0;
  for (const e of [A.l, A.r, B2.l, B2.r]) { e.classList.remove("off"); e.style.zIndex = 1; }
  const front = narrow ? [A.l, A.r].filter(e => e.style.display !== "none") : [way > 0 ? A.r : B2.l], flap = narrow ? div("leaf l blank") : way > 0 ? B2.l : A.r;
  if (narrow) { put(flap, -w, 0, w, h); flap.style.borderRadius = "13px 0 0 13px"; book.append(flap); }
  const gut = div("gut", "<i></i>"), cast = div("cast", "<i></i>"), bow = div("bow");
  put(gut, way > 0 ? x0 : 0, 0, p, h); put(cast, 0, 0, w, h); cast.style.borderRadius = getComputedStyle(flap).borderRadius; book.append(gut, cast); flap.append(bow);
  book.classList.add("turning"); gut.style.zIndex = 2; front.forEach(e => { e.style.zIndex = 3; }); cast.style.zIndex = 4; flap.style.zIndex = 5; [...front, flap].forEach(e => e.classList.add("fold"));
  return { a, b, w, h, x0, p, way, front, flap, gut: gut.firstChild, cast, bow, t: back ? 1 : 0, gone: () => [gut, cast, bow, ...flap.classList.contains("blank") ? [flap] : []].forEach(e => e.remove()) };
}
// The part of a w by h box on the near side of the line that runs from x = a at the top to x = b at the bottom.
function near(w, h, a, b, right) {
  if (right) { a = w - a; b = w - b; }
  const c = [[0, 0], [w, 0], [w, h], [0, h]], d = ([x, y]) => a + (b - a) * y / h - x, out = [];
  c.forEach((p, i) => { const q = c[(i + 1) % 4], u = d(p), v = d(q); if (u >= 0) out.push(p); if (u >= 0 !== v >= 0) { const k = u / (u - v); out.push([p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]); } });
  return out.length > 2 ? `polygon(${out.map(([x, y]) => `${(right ? w - x : x).toFixed(2)}px ${y.toFixed(2)}px`).join(",")})` : "polygon(0 0,0 0,0 0)";
}
function pose(f) {
  const { h, x0, p, way, t } = f, u = way > 0 ? t : 1 - t, out = narrow ? 30 * u : 0; // on a phone the page leaves the screen altogether
  const low = p * (1 - u) - out, high = low + p * .3 * (1 - u) ** 1.4; // the bottom corner leads and the fold straightens before it reaches the spine
  const at = y => high + (low - high) * y / h, box = e => [parseFloat(e.style.left), parseFloat(e.style.top), parseFloat(e.style.width), parseFloat(e.style.height)];
  for (const e of f.front) { const [x, y, w, eh] = box(e), k = v => x0 + way * at(v) - x; e.style.clipPath = near(w, eh, k(y), k(y + eh), way < 0); }
  // Mirror over the spine, then over the fold: together that is a turn and a slide.
  const bx = x0 + way * low, ang = Math.atan2(h, -way * (high - low)), c = Math.cos(2 * ang), s = Math.sin(2 * ang);
  const move = (qx, qy) => { const px = 2 * x0 - qx - bx, py = qy - h; return [bx + c * px + s * py, h + s * px - c * py]; };
  const [fx, fy, fw, fh] = box(f.flap), [mx, my] = move(fx, fy), m = `matrix(${-c},${-s},${s},${-c},${mx - fx},${my - fy})`, v = y => x0 - way * at(y) - fx;
  f.flap.style.transform = m; f.flap.style.clipPath = near(fw, fh, v(0), v(h), way < 0);
  const lift = Math.sin(Math.PI * clamp(u)) ** .7, tilt = Math.atan2(high - low, h);
  const shade = f.cast.firstChild; put(shade, fx, fy, fw, fh); shade.style.transformOrigin = "0 0"; shade.style.transform = m; shade.style.opacity = lift;
  const k = y => x0 + way * at(y), far = 90, edge = way > 0 ? [[-far, -far], [k(-far), -far], [k(h + far), h + far], [-far, h + far]] : [[k(-far), -far], [f.w + far, -far], [f.w + far, h + far], [k(h + far), h + far]];
  f.cast.style.clipPath = `polygon(${edge.map(([x, y]) => `${x.toFixed(2)}px ${y.toFixed(2)}px`).join(",")})`;
  // Shadows lie along the fold.
  const along = (e, x, turn, flipX, size) => Object.assign(e.style, { top: `${-h / 2}px`, height: `${h * 2}px`, transformOrigin: `0 ${h * 1.5}px`, transform: `translateX(${x.toFixed(2)}px) rotate(${turn}rad) scaleX(${flipX * size})` });
  along(f.gut, way > 0 ? low : p - low, way * tilt, way, 1); f.gut.style.opacity = .42 * lift;
  along(f.bow, v(h), -way * tilt, -way, Math.min(1, (p - low) / 260)); f.bow.style.opacity = lift;
  const a = pages[f.a], b = pages[f.b]; if (narrow) { dim(b.l, .16 * (1 - u) * lift); dim(b.r, .16 * (1 - u) * lift); } else dim(way > 0 ? b.r : a.l, .16 * (1 - u) * lift);
}
function play(f, to, done) {
  cancelAnimationFrame(raf); const from = f.t, ms = (narrow ? 820 : 900) * Math.max(.35, Math.abs(to - from) ** .7); let t0 = 0;
  const step = time => { t0 ||= time; const x = clamp((time - t0) / ms), e = x * x * x * (x * (x * 6 - 15) + 10); f.t = from + (to - from) * e; pose(f); x < 1 ? raf = requestAnimationFrame(step) : done(); };
  pose(f); raf = requestAnimationFrame(step);
}
const land = clean;
const after = () => { const i = ORDER.indexOf(key()); return i < ORDER.indexOf("screening") ? ORDER[i + 1] : null; }, before = () => view === "why" ? "home" : ORDER[ORDER.indexOf(key()) - 1] || null;
const section = id => id === "screening" || id === "why" || id === "ai" ? id : "home";
function dress() {
  root.classList.toggle("inside", !!view); $$("[data-tab]").forEach(b => section(key()) === b.dataset.tab ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"));
  on.classList.toggle("gone", !after()); fore.classList.toggle("gone", !after()); aft.classList.toggle("gone", !before()); next.classList.toggle("gone", !after()); prev.classList.toggle("gone", !before());
  view ? about.removeAttribute("aria-current") : about.setAttribute("aria-current", "page");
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
  else { if (!same) { cancelAnimationFrame(raf); if (flip) land(); flip = sheet(a, b, !fwd); } flip.peek = false; play(flip, fwd ? 1 : 0, done); }
  if (!(instant && !id)) aim?.focus({ preventScroll: true });
}

/* ---------- pulling a corner ---------- */
const mk = cls => { const b = document.createElement("button"); b.type = "button"; b.className = `corner ${cls}`; b.tabIndex = -1; b.setAttribute("aria-hidden", "true"); book.append(b); return b; }, fore = mk("fore"), aft = mk("aft");
const arrow = (cls, name, d) => { const b = document.createElement("button"); b.type = "button"; b.className = `step ${cls}`; b.setAttribute("aria-label", name); b.innerHTML = `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${d}"/></svg>`; book.append(b); return b; };
const prev = arrow("prev", "Previous page", "M17 10H4M9 4.500L3.500 10l5.500 5.500"), next = arrow("next", "Next page", "M3 10h13M11 4.500l5.500 5.500-5.500 5.500"), about = $("[data-about]");
const visit = id => id === "home" ? leave() : void (location.hash = id);
let held = null;
// A corner lifts while the mouse is on it. A page that is already on its way over is left alone.
function peek(fwd, t) { const to = fwd ? after() : before(); if (!to || calm.matches) return false; const [a, b] = fwd ? [key(), to] : [to, key()]; if (flip && !(flip.peek && flip.a === a && flip.b === b)) return false; if (!flip) { page(to); flip = sheet(a, b, !fwd); flip.peek = true; } if (t !== undefined) play(flip, t, () => {}); return true; }
const settle = fwd => flip && play(flip, fwd ? 0 : 1, land);
const hover = (e, fwd, t) => { e.addEventListener("pointerenter", v => { if (v.pointerType === "mouse" && !held) peek(fwd, fwd ? t : 1 - t); }); e.addEventListener("pointerleave", () => { if (!held && flip?.peek) settle(flip.a === key()); }); };
for (const [c, fwd] of [[fore, true], [aft, false]]) {
  hover(c, fwd, .13);
  c.addEventListener("pointerdown", e => { if (e.button) return; const to = fwd ? after() : before(); if (!to) return; if (calm.matches) return visit(to); if (!peek(fwd)) return; cancelAnimationFrame(raf); c.setPointerCapture(e.pointerId); held = { fwd, to, x: e.clientX, moved: false }; });
  c.addEventListener("pointermove", e => { if (!held || !flip) return; if (Math.abs(e.clientX - held.x) > 5) held.moved = true; if (!held.moved) return; const r = book.getBoundingClientRect(), span = narrow ? r.width * 1.25 : r.width, t = fwd ? (r.right - e.clientX) / span : 1 - (e.clientX - r.left) / span; flip.t = clamp(Math.min(.97, Math.max(.03, t))); pose(flip); });
  const drop = e => { if (!held) return; const h = held; held = null; if (!flip) return; const far = h.fwd ? flip.t > .3 : flip.t < .7; e.type === "pointerup" && (!h.moved || far) ? visit(h.to) : settle(h.fwd); };
  c.addEventListener("pointerup", drop); c.addEventListener("pointercancel", drop);
}
hover(on, true, .1); hover(next, true, .13); hover(prev, false, .13);
next.addEventListener("click", () => { const n = after(); if (n) visit(n); }); prev.addEventListener("click", () => { const n = before(); if (n) visit(n); });
