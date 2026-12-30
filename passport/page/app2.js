
/* ---------- why the maths: small things to play with ---------- */
function wireWhy({ r }) {
  const ratio = $(".ratio", r), gap = $(".gap", r);
  const a = () => { $(".sample", r).style.setProperty("--r", ratio.value); $(".ratio-out", r).textContent = (+ratio.value).toFixed(3); };
  const b = () => { $(".corners", r).style.setProperty("--gap", `${gap.value}px`); $(".gap-out", r).textContent = `${gap.value} px`; $(".sum-cap", r).textContent = `21 inside + ${gap.value} gap = ${21 + +gap.value} outside`; };
  ratio.oninput = a; gap.oninput = b; $$("[data-r]", r).forEach(x => x.onclick = () => { ratio.value = x.dataset.r; a(); }); a(); b();
}

/* ---------- routes and keys ---------- */
const fromHash = () => { const s = location.hash.slice(1).replace(/^map$/, "screening"); return s !== "home" && ORDER.includes(s) ? s : null; };
addEventListener("hashchange", () => go(fromHash())); addEventListener("popstate", () => go(fromHash()));
const leave = () => { if (!view) return; try { history.pushState(null, "", location.pathname + location.search); } catch { location.hash = ""; } go(null); };
about.addEventListener("click", e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); leave(); });
$$("[data-tab]").forEach(b => b.addEventListener("click", () => visit(b.dataset.tab))); on.addEventListener("click", () => { const n = after(); if (n) location.hash = n; });
addEventListener("keydown", e => {
  if (box) return; const typing = e.target.matches("textarea, input");
  if (e.key === "Escape") return leave();
  if ((e.key === "/" && !typing) || (e.key === "k" && (e.metaKey || e.ctrlKey))) { e.preventDefault(); return view && view !== "screening" ? void (location.hash = "screening") : bars[view ? 1 : 0].focus(); }
  if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === "ArrowRight" && !on.classList.contains("gone")) return on.click();
  if (e.key === "ArrowLeft" && view) { const i = ORDER.indexOf(view) - 1; return view === "why" || i < 1 ? leave() : void (location.hash = ORDER[i]); }
  const s = pages[key()].story; if (!s) return; const pg = s.clientHeight * .85, by = { ArrowDown: 90, ArrowUp: -90, PageDown: pg, PageUp: -pg, " ": e.shiftKey ? -pg : pg, Home: -1e6, End: 1e6 }[e.key];
  if (by === undefined || document.activeElement === s || (e.key === " " && e.target.closest("a,button"))) return;
  e.preventDefault(); s.scrollBy({ top: by, behavior: calm.matches ? "auto" : "smooth" });
});
addEventListener("resize", () => { cancelAnimationFrame(raf); if (flip) land(); held = null; measure(); clean(); });

/* ---------- start ---------- */
tick(); setInterval(tick, 1000); measure(); clean(); dress(); pages.screening.l.inert = pages.screening.r.inert = true;
book.classList.add("pressed"); $$(".row .stamp").forEach((s, i) => s.style.animationDelay = `${180 + i * 90}ms`); setTimeout(() => book.classList.remove("pressed"), 1100);
if (fromHash()) go(fromHash(), true);
// Every spread and its first pictures are ready before anyone turns to it. The rest load as you scroll.
(window.requestIdleCallback || setTimeout)(() => PROJECTS.forEach(p => $$("img", page(p.slug).r).filter(i => i.loading === "eager").forEach(i => i.decode?.().catch(() => {}))));
/* ---------- hidden switch: two quick clicks on the passport photo open the previous site, and this browser remembers it ---------- */
{ let last = 0;
  $(".face-btn").addEventListener("click", e => {
    const twice = e.timeStamp - last < 500; last = e.timeStamp;
    if (e.detail !== 0 && !twice) return; // detail is 0 for Enter and Space
    try { localStorage.setItem("portfolio-home", "classic"); } catch {}
    location.href = "/portfolio/old/";
  }); }
