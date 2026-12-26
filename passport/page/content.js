/* ---------- content, from apoorved.com ---------- */
const shot = (src, w, h, alt, cls = "") => `<button class="shot ${cls}" type="button" aria-label="Enlarge: ${alt}"><img src="/portfolio/passport/img/${src}.jpg" width="${w}" height="${h}" alt="${alt}"></button>`;
const row = (big, small, flip = "") => `<div class="golden ${flip}"><div>${big}</div><div>${small}</div></div>`;
const cap = t => `<p class="cap">${t}</p>`;
const calls = list => `<ul class="calls">${list.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join("")}</ul>`;
const block = (h, inner) => `<section class="block"><h2>${h}</h2>${inner}</section>`;
const NOTE = `<section class="block"><p class="cap">This project is inspired by the work I did at Woven by Toyota. It is not a true copy.</p></section>`;
const PROJECTS = [
  { slug: "coach", study: "woven", name: "Generative Drive Coach", line: "A driving coach that talks, so new drivers don’t have to look", org: "Woven by Toyota",
    facts: [["Company", "Woven by Toyota"], ["Role", "UX Engineer"], ["When", "Nov 2025 to\u00a0Oct\u00a02026"], ["Status", "In progress"]],
    body: block("A screen pulls new drivers’ eyes off the road", `<p>New drivers need guidance while driving. I sorted agency research on 100+ drivers into 22 driving scenarios, then took the coach from voice-enabled Figma flows to a simulator to a physical rig. The rig surfaced timing and tone problems that a screen-only prototype missed.</p>
      ${row(shot("coach-rig", 1600, 1067, "A driver using a simulator with a steering wheel and screens"), shot("coach-alert", 1020, 274, "Coaching tip: Speed limit drops ahead. Ease off now for a smooth transition.", "part"))}`)
      + block("What the studies showed", `<ul class="facts"><li><b>70%</b>of drivers understood the re-timed voice instructions, a 50% improvement (real-car retest)</li><li><b>40%</b>faster to act on the AI’s guidance with the HMI active (25-person simulator study)</li><li><b>80%</b>of 35 participants preferred a quieter, less talkative AI</li></ul>`)
      + block("Three calls that shaped the coach", calls([["Voice over screen", "Gaze studies showed the screen pulled eyes off the road."], ["Timing by speed", "Prompts at a fixed distance reached speeding drivers too late."], ["A quieter coach", "Most participants preferred an AI that talked less."]])) + NOTE },
  { slug: "fleet", study: "fleet-console", name: "Fleet Console", line: "Oversight of an AV test fleet, made visible before it fails", org: "Woven by Toyota",
    facts: [["Company", "Woven by Toyota"], ["Role", "UX Researcher & Designer"], ["When", "Nov 2025 to\u00a0Oct\u00a02026"], ["Status", "In progress"]], note: "Screens recreated with invented data, to respect my NDA.",
    body: block("Test fleets grow faster than their oversight", `<p>Leads can’t see what is overdue, and escalation hangs on one phone call. I organised the console around “what needs me now”, with navigation as verbs and queues instead of lists of data.</p>
      ${row(shot("fleet-now", 1800, 1125, "The Now screen with a re-routed escalation and coverage gaps"), cap("The Now screen: a re-routed escalation and the gaps in cover."))}`)
      + block("Each surface gets the job it’s best at", `<p>In the car, one question and two answer keys, built to a two-second glance. On iPhone, one tap to acknowledge, with Resolve locked until the protocol is done.</p>
      ${row(shot("fleet-car", 1600, 764, "In-vehicle screen asking whether emergency services are needed", "part wide"), shot("fleet-phone", 500, 1056, "iPhone escalation screen with a protocol checklist", "part phone"))}`)
      + block("Three calls that shaped it", calls([["Escalation rota", "It re-routes on timeout, because one fixed on-call field is a single point of failure."], ["Protocol before resolve", "Five steps that can’t be skipped, so a tired lead isn’t left to judge."], ["No green", "Severity uses shape plus a label. Hue never carries meaning alone."]]))
      + block("What’s still unproven", `<p>There are no outcome metrics I can share, and this version hasn’t met a real safety owner. Next I’d run first-click, timed-triage and debt-trust tests with them.</p>`) + NOTE },
  { slug: "showroom", study: "spatialshowroom", name: "Spatial Showroom", line: "A Vision Pro car showroom, live on the App Store", org: "Omnia",
    facts: [["Company", "Omnia"], ["Role", "UX Researcher & Designer"], ["When", "4 months in 2024"], ["Status", "Shipped"]],
    body: block("A demo easy enough to run for about 100 people", `<p>A Tesla showroom event needed an XR demo that took a few minutes each, with almost no setup. We built a virtual showroom where people view cars life-size and change the colour, wheels and interior.</p>
      ${row(shot("showroom-custom", 1800, 1012, "A blue car on a turntable in a living room, with customisation panels"), cap("Customising a life-size car in your own room."))}`)
      + block("Two calls that shaped the showroom", calls([["Place your car first", "The step gives people something to do while the heavy 3D model loads."], ["Configurator depth", "I kept the depth of web car configurators and extended it on Vision Pro."]])
      + row(shot("showroom-pick", 1800, 1012, "Choosing a car model in a floating window"), cap("Choosing a model in a floating window."), "flip"))
      + block("Live on the App Store", `<p>The proof is that it shipped. I have no recorded results from the event itself: “about 100 people” was the requirement, not something I measured.</p>
      ${row(shot("showroom-store", 1600, 900, "The app’s App Store page seen in Vision Pro"), cap(`The store page, seen in the headset.<br><a href="https://apps.apple.com/us/app/omnia-spatial-showroom/id6738360996" target="_blank" rel="noopener">View it on the App Store</a>`))}`) },
  { slug: "syncare", study: "syncare-ai-health", name: "SynCare", line: "Health records that don’t make you work to read them", org: "Patched Reality",
    facts: [["Company", "Patched Reality"], ["Role", "UX Researcher & Designer"], ["When", "10 weeks, then\u00a0phase\u00a02"], ["Status", "In progress"]], note: "Phase 2 is a concept app, running on the simulator only.",
    body: block("Patients work too hard to make sense of their records", `<p>I audited existing health record platforms and interviewed 7 patients and 3 clinicians. SynCare answers with a personal dashboard and an AI chat that explain records in plain language.</p>
      ${row(shot("syncare-screens", 1900, 1033, "Five SynCare phone screens, from welcome to chat and vitals"), cap("High-fidelity screens from the 10-week study."))}`)
      + block("Then I rebuilt it as working software", `<p>A second round of research led to a native app for a phone that unfolds. It reflects your own data back to you. It never diagnoses or gives advice.</p>
      ${row(shot("syncare-duo", 1400, 812, "SynCare open on a folding phone, body view on the left and readings on the right"), cap("Simulator capture with synthetic sample data."), "flip")}`)
      + block("What people asked for", calls([["One place for everything", "The strongest theme, in 6 of 8 interviews."], ["Fewer, calmer alerts", "Alert fatigue is real, and people already feel dismissed."], ["Show the source", "Every number says where it came from and links back."]])
      + row(shot("syncare-body", 1560, 692, "The body view at three sizes, with readings placed on it"), cap("The body view adapts to three sizes.")))
      + block("No measured outcomes yet", `<p>The figures in the study are design targets, not results.</p>`) },
];
const find = slug => PROJECTS.find(p => p.slug === slug);

const WHY = {
  left: `<h1 tabindex="-1">Why the maths?</h1><p class="lead">I don’t have a maths degree, and I don’t think in equations. I’m just particular.</p>
    <p>A handful of simple rules let me settle sizes, gaps and corners once. Then I can spend my attention on the parts that need judgement.</p>`,
  right: `
  <section class="block first"><h2>One number, many decisions</h2><p>The golden ratio isn’t magic, and the evidence that people find it prettier is weak. What helps is picking one ratio and sticking to it. Drag to try others: the card stays coherent because every size moves together.</p>
    <div class="play"><div class="sample"><div class="pic">${art("showroom")}</div><div class="txt"><b>Spatial Showroom</b><span>A Vision Pro car showroom, live on the App Store</span><em>Open</em></div></div></div>
    <div class="ctl"><input type="range" min="1.1" max="2" step="0.001" value="1.618" class="ratio" aria-label="Ratio"><output class="ratio-out"></output></div>
    <div class="pills"><button type="button" data-r="1.25">1.25, calm</button><button type="button" data-r="1.5">1.5, clear</button><button type="button" data-r="1.618">1.618, what I use</button></div></section>
  <section class="block"><h2>Corners that nest</h2><p>When one rounded box sits inside another, the outer corner should equal the inner corner plus the gap. Use the same radius for both and the gap looks fat at the corners.</p>
    <div class="corners"><figure><div class="nest same"><div></div></div><figcaption>Same radius on both</figcaption></figure><figure><div class="nest sum"><div></div></div><figcaption class="sum-cap"></figcaption></figure></div>
    <div class="ctl"><input type="range" min="3" max="34" step="1" value="21" class="gap" aria-label="Gap between the boxes"><output class="gap-out"></output></div></section>
  <section class="block"><h2>Spacing that grows by itself</h2><p>Each step is the sum of the two before it. Small gaps join things, large gaps separate them, and I never have to choose between 18 and 20.</p>
    <ul class="steps">${[[5, "Field edge to its button"], [8, "Button to button"], [13, "Picture to picture"], [21, "Column to column"], [34, "Page edge to text"], [55, "Section to section"]].map(([n, t]) => `<li><i style="width:${n}px"></i><b>${n}</b><span>${t}</span></li>`).join("")}</ul></section>
  <section class="block"><h2>Where people win</h2><p>Some numbers come from hands and eyes. When these disagree with the ratio, the ratio loses.</p>
    ${calls([["48 px", "The smallest height for a main button, so a thumb can hit it."], ["4.5 to 1", "The least contrast between text and its background."], ["45 to 75", "Characters in a line, so your eye finds the next one."], ["4", "Projects on the front page. Fewer choices, faster decisions."]])}</section>`,
};
