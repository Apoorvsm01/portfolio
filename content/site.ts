// Site-wide copy. Story sections are DRAFTS written from Apoorv's resume + Framer site —
// review before publishing. Case-study content lives in content/case-studies/*.json, and
// per-study summaries (claim, facts, outcomes, band colour) in content/study-meta.ts.
//
// Voice (v4): first person, plain words, short sentences. Every claim carries a number or a named
// thing from the resume. Headlines state a point ("…, so drivers don't have to look"), not a topic.

// How far a project got: shown as a small pill on cards and in each case study header.
export type WorkStatus = "Shipped" | "Built" | "Prototype" | "Study" | "Concept" | "In progress";

export type WorkRef = {
  slug: string;
  status: WorkStatus;
  org?: string; // only set where the employer is confirmed
  blurb: string;
  cover?: string; // card image override (public path)
  coverFit?: "contain"; // for tall/logo images that shouldn't be cropped
  domain: "Automotive" | "Spatial" | "Health" | "Personal";
  link?: { label: string; href: string }; // external link shown on the card (personal projects)
};

// Shipped projects that have no case study of their own; shown as cards on the company tabs.
export type ExtraProject = {
  id: string;
  title: string;
  org: string;
  status: WorkStatus;
  blurb: string;
  links: { kind: "appstore" | "metastore" | "github" | "prototype" | "video" | "live"; label: string; href: string }[];
};

export const extraProjects: ExtraProject[] = [
  {
    id: "reach-shoulder-health",
    title: "Reach: Shoulder Health",
    org: "Patched Reality",
    status: "Shipped",
    blurb: "Designed the UI of Reach: Shoulder Health, a Meta Quest VR rehab app at Patched Reality that scaled to 10+ clinics.",
    links: [{ kind: "metastore", label: "Meta Store", href: "https://www.meta.com/experiences/reach-vr/8275868042431005/" }],
  },
];

export const site = {
  name: "Apoorv Mahajan",
  role: "Senior Product Designer and UX Engineer",
  url: "https://apoorvsm01.github.io/portfolio", // GitHub Pages; update with a custom domain
  email: "apoorvsm@gmail.com",
  linkedin: "https://www.linkedin.com/in/apoorvmahajan",
  github: "https://github.com/Apoorvsm01",
  location: "United States · Open to relocation",

  hero: {
    // Display line: the giant name. `headline` is the tagline under it.
    display: "I’m Apoorv",
    headline: "I study how people drive, and then I build what they need.",
    intro:
      "From November 2025 to October 2026 I was the UX engineer behind Drive Coach, an in-car AI driving coach at Woven by Toyota, taking it from raw research on 100+ drivers to a CARLA simulator rig with real steering and pedals. In the Drive Coach real-car retest, 70% of drivers understood its re-timed voice instructions, a 50% improvement on the version before.",
    // One-line proof strip under the home greeting: three real facts, in order.
    proof: ["Ex-Woven by Toyota", "100+ drivers → 22 scenarios", "Shipped on the visionOS App Store"],
    // 1200 px real JPEG (the original portrait.jpeg is a 1.7 MB PNG with the wrong extension)
    image: { src: "/me/portrait-1200.jpg", alt: "Apoorv Mahajan smiling, sitting on a swing at night", width: 1200, height: 1193 },
  },

  // Each intent ("door") has its own flag colour (see `flags` below): the chosen door fills with it,
  // the portrait takes a duotone of it, and the panel's rule, bullets and link underlines use it.
  intents: [
    {
      id: "engineer",
      flag: "amber",
      label: "I’m hiring a UX engineer",
      headline: "I hand engineers code, not pictures.",
      answer:
        "Start with the Generative Drive Coach: a CARLA simulator bridged to an iPad HMI in React and TypeScript, and a design system shared across four Toyota companies. Then The Good Roommate, a SwiftUI app I designed and built on my own for iPhone Duo, Apple's foldable.",
      bullets: [
        "I wrote the Python bridge between the CARLA driving simulator and an iPad HMI in React and TypeScript, and it read faster than the 2-second glance standard.",
        "Engineers get production-ready React, Flutter, SwiftUI or Tailwind from me, not a spec to interpret.",
        "I built the Figma design system Woven, TRI, TMNA and TCNA now share, with tokens and visual regression tests.",
        "On my own time I designed and built The Good Roommate for iPhone Duo: one layout folded, a split camera and task list unfolded, and on-device Vision.",
      ],
      links: ["woven", "good-roommate", "design-crew"],
    },
    {
      id: "researcher",
      flag: "blue",
      label: "I’m hiring a UX researcher",
      headline: "I let the study change the design.",
      answer:
        "Look at how the Drive Coach was validated: agency research with 100+ participants distilled into 22 driving scenarios, Wizard of Oz studies, gaze detection, and real-car tests that changed how voice instructions are timed.",
      bullets: [
        "Drive Coach: I turned raw agency research on 100+ drivers into 22 driving scenarios, the single source of truth for how the AI coach behaves.",
        "Drive Coach, 25-person CARLA simulator study: drivers acted on the AI\u2019s guidance 40% faster with the HMI active, and 80% of 35 participants preferred a quieter, less talkative AI.",
        "Drive Coach, real-car tests: fixed-distance voice prompts reached speeding drivers too late, so I timed them by speed instead. In the real-car retest, 70% of drivers understood them, a 50% improvement.",
      ],
      links: ["woven"],
    },
    {
      id: "curious",
      flag: "lime",
      label: "I’m just curious",
      headline: "I started in headsets, then got into cars.",
      answer:
        "Spatial computing is where I started — Vision Pro tutorials, a spatial showroom, AR glasses for construction inspectors. Browse any of it below.",
      bullets: [
        "At Omnia I designed for Apple Vision Pro and Meta Quest, including How2To, step-by-step tutorials that sit in the room with you.",
        "Before that I ran my own UX consultancy, Crazy Minds, for four years and delivered 25+ projects in fintech, health and e-commerce.",
        "I’ve designed for HoloLens 2, Spectacles, Tilt Five, RealWear and Even Realities G1 too. I haven’t got tired of new hardware yet.",
      ],
      links: ["how2to", "spatialshowroom", "sitelens"],
    },
  ],

  featured: {
    slug: "woven",
    status: "Prototype" as WorkStatus,
    org: "Woven by Toyota",
    headline: "From a product brief to a coach in the car.",
    summary:
      "I took an in-car AI driving experience from a brief and raw research to validated prototypes on a CARLA rig with real steering, pedals, and CAN-bus signals. The same research also led me to propose Fleet Console, a self-initiated concept for overseeing an autonomous test fleet.",
    // Lead paragraphs for the featured band (v4). Plain, first person.
    lede: [
      "Generative Drive Coach talks new drivers through parking, intersections and lane changes while they drive. It started as a product brief and raw agency research on more than 100 drivers.",
      "I owned the experience end to end: the research, the voice and screen design, the simulator rig, and the studies that proved it worked.",
    ],
    // Chapter rows: a short underlined term that links into the case study, and one line about it.
    chapters: [
      { term: "Research", href: "/work/woven/#research", line: "Research on 100+ drivers, sorted into 22 driving scenarios." },
      { term: "Voice first", href: "/work/woven/#features-voice-first-ui", line: "Coaching by voice, after gaze studies showed the screen pulled eyes off the road." },
      { term: "Simulator", href: "/work/woven/#research-simulation-and-testing", line: "A Python bridge from CARLA to an iPad HMI, with real steering, pedals and CAN signals." },
      { term: "Design system", href: "/work/woven/#features-design-system", line: "One Figma system now shared by Woven, TRI, TMNA and TCNA." },
    ],
    related: ["fleet-console"],
  },

  // Personal projects band, right under the Woven feature on the home page.
  personal: {
    personalLabel: "Personal project",
    lead: {
      title: "The Good Roommate",
      status: "In progress" as WorkStatus,
      claim: "A chore app built around a phone that unfolds.",
      // Newest captures, in Apple's Duo bezel (see /personal).
      shots: [
        { src: "/work/good-roommate/process/now-up-next.png", alt: "The Good Roommate on the folded iPhone Duo, Plum and Coral theme in light: Up next with the most overdue chore aimed at by the camera" },
        { src: "/work/good-roommate/process/now-in-progress.png", alt: "The same screen in the Lagoon theme in dark, with a running Dishes stopwatch above the tab bar" },
      ],
      points: [
        "Designed for iPhone Duo from day one, and every other iPhone",
        "SwiftUI and Liquid Glass, with chore animations under 3 seconds",
        "On-device Vision spots the chore; Supabase keeps the house in sync",
      ],
      cta: "See how it was designed",
    },
  },

  // Home page order below the hero. The featured study (Generative Drive Coach) is the first of the top
  // three; `top` are the other two. `pair` shares a half-width row with the personal project; the rest of
  // `work` fills the three-column grid.
  home: {
    top: ["fleet-console", "omniabrowser"],
    pair: "design-crew",
    topKicker: "Also at the top",
    gridHeading: "More work",
  },

  // Domain of the featured study (it isn't in `work`): used by the /work/ index filter.
  featuredDomain: "Automotive" as const,

  work: [
    { slug: "fleet-console", status: "Concept", domain: "Automotive", cover: "/work/fleet-console/02.jpg", org: "Woven by Toyota", blurb: "A concept console that puts coverage gaps and open incidents on the first screen.", link: { label: "Code on GitHub", href: "https://github.com/Apoorvsm01/fleet-console" } },
    { slug: "how2to", status: "Shipped", domain: "Spatial", cover: "/work/how2to/03.png", org: "Omnia", blurb: "AI-powered, step-by-step spatial tutorials on visionOS." },
    { slug: "omniabrowser", status: "Shipped", domain: "Spatial", cover: "/work/omniabrowser/02.png", org: "Omnia", blurb: "A spatial browser for Apple Vision Pro." },
    { slug: "spatialshowroom", status: "Shipped", domain: "Spatial", org: "Omnia", cover: "/work/spatialshowroom/01.png", blurb: "A spatial showroom experience for Vision Pro." },
    { slug: "syncare-ai-health", status: "Study", domain: "Health", cover: "/work/syncare-ai-health/01.png", org: "Patched Reality", blurb: "Making AI-integrated health records easier to read." },
    { slug: "sitelens", status: "Concept", domain: "Spatial", cover: "/work/sitelens/02.png", org: "Omnia", blurb: "AR glasses for on-site construction inspections." },
    // Personal projects: listed after employer work; shown in their own band under the Woven feature.
    { slug: "design-crew", status: "Built", domain: "Personal", cover: "/work/design-crew/pipeline.svg", coverFit: "contain", blurb: "An agent pipeline I built to re-create the Fleet Console concept, with human gates and a logged decision at every step.", link: { label: "Code on GitHub", href: "https://github.com/Apoorvsm01/fleet-console" } },
    { slug: "just-fill-it", status: "Built", domain: "Personal", cover: "/work/just-fill-it/panel-glass-done-light.png", blurb: "A Chrome and Safari extension that tailors a resume to the job page you're on.", link: { label: "Code on GitHub", href: "https://github.com/Apoorvsm01/just-fill-it" } },
  ] satisfies WorkRef[],

  howIWorkIntro:
    "I run the study and I build the interface, so what the research finds and what ships are the same thing.",
  howIWork: [
    {
      title: "Listen first",
      body: "Research before screens. On the drive coach, 100+ drivers’ research became 22 scenarios before I drew anything.",
    },
    {
      title: "Prototype where it runs",
      body: "Voice flows in Figma, then the simulator, then the car. A prototype only counts once it behaves like the product.",
    },
    {
      title: "Let the test win",
      body: "Real-car tests showed my voice prompts reached speeding drivers too late. I re-timed them by speed, and the retest backed it.",
    },
    {
      title: "Ship code, not pictures",
      body: "Engineers get working React, Flutter, SwiftUI or Tailwind, a shared design system, and a written log of every decision.",
    },
  ],

  // At a glance, top of /about/.
  lookingFor: {
    label: "Looking for",
    text: "Senior Product Designer or UX Engineer — automotive HMI, spatial computing and AI products.",
  },

  // Pull quotes from LinkedIn recommendations, shown on the home page.
  testimonials: {
    heading: "What teammates say",
    items: [
      {
        quote:
          "He is quick to turn ideas into tangible designs, bringing concepts to life in the appropriate tools and sharing them with the team for feedback as early as possible.",
        name: "Emily Lerner",
        role: "Manager, Woven by Toyota",
      },
      {
        quote:
          "He definitely learned a lot of tools and methods in a short period of time, and would go above and beyond to get his work done in excellence.",
        name: "Aladdin Hijaz",
        role: "Teammate, Woven by Toyota",
      },
    ],
    source: "From LinkedIn recommendations",
  },

  // Shown with the question on the Ask answer panels, so a long question is never cut off.
  askEchoLabel: "You asked",

  timelineIntro: "Researcher, designer, engineer. Newest first, back to 2019.",
  // Newest first. `flag` colours the org chip.
  timeline: [
    { years: "2025 to 2026", role: "Senior Product Designer and UX Engineer", org: "Woven by Toyota", flag: "amber", note: "In-car AI coaching, autonomous fleet tools, and a design system four Toyota companies share." },
    { years: "2024 to 2025", role: "UI/UX Designer", org: "Omnia", flag: "violet", note: "Apple Vision Pro, Meta Quest and CarPlay." },
    { years: "2024", role: "UX Researcher and UI Designer", org: "Patched Reality", flag: "teal", note: "VR physiotherapy and AI-assisted health records." },
    { years: "2023 to 2025", role: "M.S. in Human-Computer Interaction", org: "DePaul University", flag: "blue" },
    { years: "2019 to 2023", role: "Founder and UX consultant", org: "Crazy Minds", flag: "pink", note: "25+ projects in fintech, health and e-commerce." },
    { years: "2019 to 2023", role: "B.A. in Media and Communication", org: "Symbiosis Centre for Media and Communication", flag: "yellow" },
  ],

  platforms: [
    "Apple Vision Pro",
    "Meta Quest 3",
    "Microsoft HoloLens 2",
    "Snapchat Spectacles",
    "Tilt Five AR",
    "RealWear",
    "Even Realities G1",
    "CarPlay",
  ],
  platformsNote: "Curiosity feeds adaptability. I’ve lost count of the platforms I’ve designed for, and I’m not tired of it yet.",

  // Case-study page furniture (end of page, links).
  caseStudy: {
    nextLabel: "Next project",
    chatLabel: "Let’s chat",
    zoomLabel: "Enlarge image",
    closeLabel: "Close",
  },

  cta: {
    headline: "I’m looking for my next team.",
    body: "I want to work where the person who runs the study also ships the interface. If you’re building for cars, spatial computing or AI, write to me.",
  },

  // Flag palette: one colour per intent and per organisation. tuned for the cool ink ground and
  // the paper bands (each has a readable ink for text on top of it).
  flags: {
    amber: { bg: "#7C9CFF", ink: "#0A0C10" },
    blue: { bg: "#4aa3ff", ink: "#0b1420" },
    lime: { bg: "#b6e05a", ink: "#0A0C10" },
    pink: { bg: "#ee5c96", ink: "#0A0C10" },
    teal: { bg: "#3cc8b4", ink: "#0b1a17" },
    violet: { bg: "#a98cf5", ink: "#0A0C10" },
    yellow: { bg: "#8FD9F0", ink: "#0A0C10" },
  },

  // Physical height of each framed device image's long side as shown, in mm, so devices sit at true relative size. iPhone 18 Pro portrait; iPhone Duo folded (outer) portrait; iPhone Duo unfolded (inner) shown landscape, so its height is the device's short side.
  // Height of each framed device image as shown, in mm, so devices sit at true relative size. Worked out
  // from the screen diagonal (6.3" iPhone 18 Pro, 5.4" Duo outer, 7.6" Duo inner) and the proportions of
  // Apple's product bezels. The unfolded Duo is shown landscape, so its height is the short side.
  deviceHeightsMm: { iphone: 153, "duo-folded": 122, "duo-unfolded": 124 },

  disclaimer:
    "Woven by Toyota logo is a copyright of Woven by Toyota, Inc. ©2026. I did not design or create the logo in any capacity. All Woven by Toyota projects are inspired by the work I did, not true copies.",
};

const statuses: Record<string, WorkStatus> = {
  ...Object.fromEntries(site.work.map((w) => [w.slug, w.status])),
  [site.featured.slug]: site.featured.status,
  "good-roommate": site.personal.lead.status,
};

// Status pill label for a project slug (undefined for slugs with no entry).
export const statusFor = (slug: string): WorkStatus | undefined => statuses[slug];
