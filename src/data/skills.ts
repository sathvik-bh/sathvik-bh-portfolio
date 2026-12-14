export interface SkillItem {
  readonly name: string;
  readonly context: string;
  readonly projectIds: readonly string[];
}

export interface SkillGroup {
  readonly id: string;
  readonly category: string;
  readonly stage: 'build' | 'learning';
  readonly summary: string;
  readonly items: readonly SkillItem[];
}

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: 'languages',
    category: 'Programming Foundations',
    stage: 'build',
    summary: 'Languages used across coursework, algorithmic study, and web applications.',
    items: [
      {
        name: 'TypeScript',
        context: 'Strict-typed component architecture, 3D scene props, and state math.',
        projectIds: ['cosmos'],
      },
      {
        name: 'JavaScript (ES6+)',
        context: 'Interactive DOM visualizers, Express APIs, and zero-bundler web runtimes.',
        projectIds: ['dineos', 'heritagelens', 'dsa-visualizations', 'sentinel'],
      },
      {
        name: 'C',
        context: 'Foundational systems logic and synchronized C algorithm code traces.',
        projectIds: ['dsa-visualizations'],
      },
      {
        name: 'Python',
        context: 'Problem solving, coursework scripting, and AI/ML exploration.',
        projectIds: [],
      },
      {
        name: 'HTML5',
        context: 'Semantic multi-page structures, accessible landmarks, and interactive portals.',
        projectIds: ['dineos', 'heritagelens', 'dsa-visualizations', 'sentinel'],
      },
      {
        name: 'CSS3',
        context: 'Custom editorial design tokens, responsive grids, and print-ready styles.',
        projectIds: ['dineos', 'heritagelens', 'dsa-visualizations', 'sentinel'],
      },
    ],
  },
  {
    id: 'frontend-3d',
    category: 'Interactive Web & 3D',
    stage: 'build',
    summary: 'Tools used to construct responsive interfaces, scroll choreography, and real-time 3D scenes.',
    items: [
      {
        name: 'React',
        context: 'Modular UI composition paired with lazy-loaded 3D views.',
        projectIds: ['cosmos'],
      },
      {
        name: 'Three.js',
        context: 'Procedural geometries, planetary renders, and 5-hall 3D virtual museums.',
        projectIds: ['cosmos', 'heritagelens'],
      },
      {
        name: 'React Three Fiber',
        context: 'Declarative WebGL scene graphs, camera rigs, and frame-loop controls.',
        projectIds: ['cosmos'],
      },
      {
        name: 'Drei',
        context: 'Studio lightformers, environment lighting, and OrbitControls.',
        projectIds: ['cosmos'],
      },
      {
        name: 'GSAP & ScrollTrigger',
        context: 'Scroll-synchronized chapter choreography and masked transitions.',
        projectIds: ['cosmos'],
      },
      {
        name: 'Lenis',
        context: 'Unified smooth wheel scrolling coupled to scroll progress.',
        projectIds: ['cosmos', 'heritagelens'],
      },
      {
        name: 'Tailwind CSS',
        context: 'Design-token driven utility styling for responsive interfaces.',
        projectIds: ['cosmos'],
      },
      {
        name: 'WebGL2 Shaders',
        context: 'Atmospheric procedural fragment shaders with offscreen suspension.',
        projectIds: ['heritagelens'],
      },
      {
        name: 'Vite',
        context: 'Fast TypeScript bundling, manual chunking, and static asset pipelines.',
        projectIds: ['cosmos'],
      },
    ],
  },
  {
    id: 'backend-edge',
    category: 'Systems, APIs & Deployment',
    stage: 'build',
    summary: 'Backend and edge infrastructure powering multi-role web apps and static sites.',
    items: [
      {
        name: 'Node.js',
        context: 'Server-side JavaScript runtime for full-stack prototypes and tooling.',
        projectIds: ['dineos'],
      },
      {
        name: 'Express',
        context: 'Modular REST API routing across auth, orders, tables, and AI heuristics.',
        projectIds: ['dineos'],
      },
      {
        name: 'SQLite',
        context: 'Lightweight relational persistence for restaurant workflows.',
        projectIds: ['dineos'],
      },
      {
        name: 'Cloudflare Pages',
        context: 'Global static edge deployment for fast, zero-backend websites.',
        projectIds: ['heritagelens'],
      },
      {
        name: 'Cloudflare Workers & D1',
        context: 'Edge API endpoints and D1 SQLite persistence for guest QR ticketing.',
        projectIds: ['heritagelens'],
      },
      {
        name: 'REST APIs',
        context: 'Role-authenticated JSON endpoints and live status polling.',
        projectIds: ['dineos', 'heritagelens'],
      },
      {
        name: 'JWT Auth',
        context: 'Role-based access control across Customer, Kitchen, and Admin views.',
        projectIds: ['dineos'],
      },
      {
        name: 'Git & GitHub',
        context: 'Branching, release tagging, and public repository documentation.',
        projectIds: ['cosmos', 'dineos', 'heritagelens', 'dsa-visualizations', 'sentinel'],
      },
    ],
  },
  {
    id: 'aiml-learning',
    category: 'AI, ML & Core CS (Active Study)',
    stage: 'learning',
    summary: 'Academic specialization and areas I am actively studying and deepening through projects.',
    items: [
      {
        name: 'Machine Learning Foundations',
        context: 'Core undergraduate AIML coursework and model intuition.',
        projectIds: [],
      },
      {
        name: 'Artificial Intelligence Systems',
        context: 'Designing rule-based, heuristic, and agentic software workflows.',
        projectIds: ['dineos', 'sentinel'],
      },
      {
        name: 'Agent Reliability & Guardrails',
        context: 'Evaluating tool-risk scenarios, prompt versions, and failure traces.',
        projectIds: ['sentinel'],
      },
      {
        name: 'Data Structures & Algorithms',
        context: 'Visualizing linear, tree, and recursive algorithms alongside LeetCode practice.',
        projectIds: ['dsa-visualizations'],
      },
      {
        name: 'Heuristic Demand Forecasting',
        context: 'Co-occurrence recommendations and trailing-average order forecasting.',
        projectIds: ['dineos'],
      },
      {
        name: '3D Performance & Shader Optimization',
        context: 'Demand rendering, instancing, and WebP/texture memory budgeting.',
        projectIds: ['cosmos', 'heritagelens'],
      },
    ],
  },
];
