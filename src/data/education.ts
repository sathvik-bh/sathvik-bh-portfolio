export interface JourneyMilestone {
  readonly index: string;
  readonly phase: string;
  readonly title: string;
  readonly subtitle: string;
  readonly location: string;
  readonly periodLabel: string;
  readonly description: string;
  readonly artifactLabel?: string;
  readonly artifactUrl?: string;
  readonly coordinates: string;
}

export const EDUCATION_RECORD = {
  degree: 'B.Tech in Artificial Intelligence and Machine Learning',
  institution: 'Global Academy of Technology, Bengaluru',
  university: 'Visvesvaraya Technological University, Belagavi',
  status: 'Undergraduate Engineering Student',
  expectedGraduation: '2029',
  cgpa: '9.00 / 10',
  class12: '90.17%',
  class10: '88.96%',
  hometown: 'Shivamogga, Karnataka',
  currentCity: 'Bengaluru, Karnataka',
} as const;

export const JOURNEY_MILESTONES: readonly JourneyMilestone[] = [
  {
    index: '01',
    phase: 'Origin & Foundations',
    title: 'Shivamogga Roots & C Programming',
    subtitle: 'First principles in memory, control flow, and structured logic',
    location: 'Shivamogga → Bengaluru',
    periodLabel: 'Foundation Stage',
    description:
      'Began building engineering discipline with foundational C programs—learning pointers, loops, arrays, and procedural decomposition before moving into higher-level abstractions.',
    artifactLabel: 'C-PROGRAMS Repository',
    artifactUrl: 'https://github.com/sathvik-bh/C-PROGRAMS',
    coordinates: '13.9299° N, 75.5681° E',
  },
  {
    index: '02',
    phase: 'Academic Track',
    title: 'B.Tech in Artificial Intelligence & Machine Learning',
    subtitle: 'Global Academy of Technology · VTU Belagavi',
    location: 'Bengaluru, Karnataka',
    periodLabel: 'Undergraduate Degree',
    description:
      'Studying mathematics, computer science fundamentals, data structures, and artificial intelligence systems as an undergraduate engineering student in Bengaluru.',
    coordinates: '12.9261° N, 77.5269° E',
  },
  {
    index: '03',
    phase: 'Algorithmic Thinking',
    title: 'DSA Visualizations & Problem Solving',
    subtitle: 'Turning abstract pointer and tree operations into interactive mental models',
    location: 'LeetCode & Web Labs',
    periodLabel: 'Core CS Practice',
    description:
      'Built nine interactive data-structure visualizers with step-by-step playback and synchronized C code tracing while maintaining regular algorithmic problem-solving practice on LeetCode.',
    artifactLabel: 'DSA Visualizations',
    artifactUrl: 'https://github.com/sathvik-bh/sathvik-bh-DSA-VISUALIZATIONS',
    coordinates: 'O(log n) · Interactive Trace',
  },
  {
    index: '04',
    phase: 'Applied Engineering',
    title: 'Full-Stack, AI Systems & 3D Creative Web',
    subtitle: 'Shipping COSMOS, HeritageLens 2.0, DineOS & SENTINEL',
    location: 'Hackathons & Studio Builds',
    periodLabel: 'Current Focus',
    description:
      'Applying software architecture and visual engineering across interactive 3D worlds (COSMOS, HeritageLens 2.0), full-stack operations platforms (DineOS), and AI agent reliability tooling (SENTINEL).',
    artifactLabel: 'Explore Selected Work',
    artifactUrl: '#work',
    coordinates: 'WebGL2 · Workers · TypeScript',
  },
];
