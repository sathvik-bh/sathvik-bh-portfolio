export type ProjectVisualKind = 'image' | 'dineos-diagram' | 'sentinel-diagram';

export interface ProjectCaseStudy {
  readonly architecture: string;
  readonly challenges: readonly string[];
  readonly solutions: readonly string[];
}

export interface ProjectItem {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly subtitle: string;
  readonly category: string;
  readonly featured: boolean;
  readonly summary: string;
  readonly engineeringFocus: readonly string[];
  readonly stack: readonly string[];
  readonly caseStudy: ProjectCaseStudy;
  readonly repoUrl: string;
  readonly liveUrl?: string;
  readonly visualKind: ProjectVisualKind;
  readonly imageSrc?: string;
  readonly imageAlt?: string;
  readonly secondaryImageSrc?: string;
}

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'cosmos',
    index: '01',
    title: 'COSMOS',
    subtitle: 'Interactive 3D Universe Exploration',
    category: 'Creative 3D / WebGL',
    featured: true,
    summary:
      'An interactive, scroll-driven 3D journey from Earth to the edge of the observable universe. Pairs six scroll-choreographed chapters with a Solar System Explorer, a gravitational Cosmic Laboratory sandbox, and procedural Web Audio—running completely client-side.',
    engineeringFocus: [
      'Six scroll-choreographed 3D chapters synchronized with Lenis and GSAP ScrollTrigger',
      'Adaptive quality tiers and particle budgets with WebGL resource disposal',
      'Interactive gravity sandbox, relative planetary scale comparisons, and procedural audio',
    ],
    stack: [
      'React',
      'TypeScript',
      'Three.js',
      'React Three Fiber',
      'GSAP ScrollTrigger',
      'Lenis',
      'Web Audio API',
    ],
    caseStudy: {
      architecture:
        'Client-only React + TypeScript + R3F runtime with Zustand state, lazy-loaded below-the-fold modules, and Vitest unit coverage for gravity integration and scroll math.',
      challenges: [
        'Keeping six continuous 3D chapters, planetary textures, and starfields responsive on ordinary laptops without frame drops.',
        'Preventing scroll-animation drift between Lenis smooth wheel input and GSAP ScrollTrigger chapter boundaries.',
      ],
      solutions: [
        'Implemented adaptive quality tiers, capped particle budgets, lazy-loaded secondary sections, and explicit WebGL geometry/material disposal.',
        'Coupled Lenis directly to ScrollTrigger updates with deterministic progress math and reduced-motion fallbacks.',
      ],
    },
    repoUrl: 'https://github.com/sathvik-bh/COSMOS',
    liveUrl: 'https://cosmos-sathvik-bh.web.app',
    visualKind: 'image',
    imageSrc: '/projects/cosmos-opening.png',
    imageAlt: 'COSMOS interactive 3D spiral galaxy opening view',
    secondaryImageSrc: '/projects/cosmos-explorer.png',
  },
  {
    id: 'dineos',
    index: '02',
    title: 'DineOS',
    subtitle: 'AI-Assisted Restaurant Operating System',
    category: 'Full-Stack / Applied AI',
    featured: true,
    summary:
      'A multi-role restaurant operations platform built inside the dineos workspace—uniting a customer table-ordering app, a live kitchen display board, and an administrative analytics console backed by Express, SQLite, and JWT auth.',
    engineeringFocus: [
      'Three synchronized interfaces: Customer ordering, Kitchen preparation board, and Admin console',
      'Heuristic AI routes for co-occurrence dish recommendations and dessert nudges',
      'Trailing-average daily sales & peak-hour forecasting plus a rule-based support assistant',
    ],
    stack: ['Node.js', 'Express', 'SQLite', 'JWT', 'HTML5', 'CSS3', 'JavaScript'],
    caseStudy: {
      architecture:
        'Modular Node.js + Express backend inside dineos/server/ backed by SQLite, JWT role-based auth (customer, kitchen, admin), and three static frontends.',
      challenges: [
        'Coordinating real-time order state transitions across Customer, Kitchen, and Admin views with minimal setup overhead.',
        'Delivering dish recommendations and operational forecasts reliably offline without external paid LLM API latency.',
      ],
      solutions: [
        'Structured clean REST endpoints across auth, menu, tables, orders, admin, and polling status trackers.',
        'Built deterministic heuristic engines in server/routes/ai.js using SQL co-occurrence queries, trailing-average forecasting, and keyword-matched support responses.',
      ],
    },
    repoUrl: 'https://github.com/sathvik-bh/DineOS',
    visualKind: 'dineos-diagram',
  },
  {
    id: 'heritagelens',
    index: '03',
    title: 'HeritageLens 2.0',
    subtitle: 'Digital Heritage Museum of Karnataka & India',
    category: 'Edge Full-Stack / 3D Storytelling',
    featured: true,
    summary:
      'A 15-page regional digital heritage museum celebrating Karnataka and Indian cultural heritage. Combines a 6-layer Hampi parallax opening, a 120-frame architectural flythrough, a 5-hall 3D virtual museum, and Cloudflare Workers + D1 guest QR ticketing.',
    engineeringFocus: [
      'Zero-bundler frontend combining Three.js 3D halls, WebGL2 atmospheric shaders, and Lenis',
      '35 curated artifact exhibits with Web Speech audio narration and a 56-question quiz',
      'Cloudflare Pages frontend paired with Cloudflare Workers & D1 SQLite booking API',
    ],
    stack: [
      'ES6+ JavaScript',
      'Three.js',
      'WebGL2 Shaders',
      'Lenis',
      'Cloudflare Pages',
      'Cloudflare Workers & D1',
    ],
    caseStudy: {
      architecture:
        'Zero-bundler static multi-page frontend hosted on Cloudflare Pages connected to a Cloudflare Workers + D1 SQLite API for guest/account QR ticket booking.',
      challenges: [
        'Allowing visitors to enter exhibitions, 3D halls, audio narration, and QR ticket booking immediately without mandatory login walls.',
        'Scrubbing a 120-frame architectural flythrough and multi-layer parallax cleanly across desktop and portrait mobile screens.',
      ],
      solutions: [
        'Designed a public-first guest flow backed by optional D1 accounts and edge API validation.',
        'Used decoded frame-sequence canvases with separate desktop/mobile cuts, Fritsch–Carlson speed curves, and offscreen-pausing WebGL2 shaders.',
      ],
    },
    repoUrl: 'https://github.com/sathvik-bh/HERITAGELENES',
    liveUrl: 'https://heritagelens.pages.dev/',
    visualKind: 'image',
    imageSrc: '/projects/heritagelens-home.png',
    imageAlt: 'HeritageLens 2.0 cinematic Vijayanagara Hampi homepage',
    secondaryImageSrc: '/projects/heritagelens-museum.png',
  },
  {
    id: 'dsa-visualizations',
    index: '04',
    title: 'DSA Visualizations',
    subtitle: 'Interactive Data Structures & Algorithms Platform',
    category: 'CS Education / Algorithms',
    featured: true,
    summary:
      'A unified educational platform helping engineering students understand core data structures through interactive visualizers—spanning Linked Lists, Sparse Matrices, Binary & AVL Trees, Stacks, Queues, and 3D Tower of Hanoi with live C code tracing.',
    engineeringFocus: [
      'Nine standalone interactive visualization modules under a unified portal',
      'Step-by-step execution controls with timeline scrubbing and variable speed playback',
      'Line-by-line synchronized C code highlighting and projector-ready College Presentation Mode',
    ],
    stack: ['JavaScript', 'HTML5', 'CSS3', 'SVG', 'C Code Tracing'],
    caseStudy: {
      architecture:
        'Unified frontend portal indexing nine self-contained interactive visualizers with category search, theme switching, and independent fallback folders.',
      challenges: [
        'Bridging abstract pointer manipulation and recursive call stacks with the exact C lines taught in engineering coursework.',
        'Keeping diagrams legible both on student laptops and classroom projectors.',
      ],
      solutions: [
        'Built timeline-scrubbable step engines that highlight synchronized C implementation lines per operation.',
        'Designed a projector-friendly light theme default paired with a full-screen College Presentation Mode.',
      ],
    },
    repoUrl: 'https://github.com/sathvik-bh/sathvik-bh-DSA-VISUALIZATIONS',
    liveUrl: 'https://sathvik-bh.github.io/sathvik-bh-DSA-VISUALIZATIONS/',
    visualKind: 'image',
    imageSrc: '/projects/dsa-linked-list.png',
    imageAlt: 'DSA Visualizations Singly Linked List module with synchronized C code trace',
    secondaryImageSrc: '/projects/dsa-hanoi.png',
  },
  {
    id: 'sentinel',
    index: '05',
    title: 'SENTINEL',
    subtitle: 'AI Agent Reliability & Guardrail Console',
    category: 'AI Engineering / Tooling',
    featured: false,
    summary:
      'A standalone browser-based reliability console for testing and auditing AI agent configurations, tool-risk profiles, guardrail edge cases, and version regressions—complete with exportable Markdown and printable reliability reports.',
    engineeringFocus: [
      'Evaluates configured agents and tool risk tiers across Test Lab and Guardrail Tester views',
      'Generates risk heatmaps, AI recommendations, and side-by-side version comparisons',
      'Zero-dependency single-file architecture exporting structured Markdown reliability reports',
    ],
    stack: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'Agent Evaluation'],
    caseStudy: {
      architecture:
        'Single-file client application (index.html) organizing state across Reliability Dashboard, Agents, Test Lab, Guardrail Tester, Risk Heatmap, Version Compare, and Reports.',
      challenges: [
        'Making agent tool-risk auditing, prompt forking, and regression checks reproducible in a browser without backend setup.',
      ],
      solutions: [
        'Implemented in-browser agent versioning, automated scenario generation per declared tool risk tier, and instant Markdown/print report exports.',
      ],
    },
    repoUrl: 'https://github.com/sathvik-bh/AI-agent',
    visualKind: 'sentinel-diagram',
  },
];
