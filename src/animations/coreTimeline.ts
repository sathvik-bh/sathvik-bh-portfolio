export interface CoreStage {
  readonly index: number;
  readonly range: readonly [number, number];
  readonly eyebrow: string;
  readonly heading: string;
  readonly summary: string;
  readonly tags: readonly string[];
  readonly activeSubsystems: readonly number[];
}

export const CORE_STAGES: readonly CoreStage[] = [
  {
    index: 0,
    range: [0.0, 0.15],
    eyebrow: 'STAGE 01 // THE ASSEMBLED CORE',
    heading: 'Curiosity drives everything.',
    summary:
      'I enjoy taking complex ideas apart, understanding how they work, and building something useful from them.',
    tags: ['First Principles', 'Systems Thinking', 'Precision Craft'],
    activeSubsystems: [],
  },
  {
    index: 1,
    range: [0.15, 0.35],
    eyebrow: '01 / FOUNDATIONS',
    heading: 'Understanding the fundamentals.',
    summary:
      'C, C++, Python, Data Structures and Algorithms form the foundations of my problem-solving journey—how memory, logic, and efficiency fit together.',
    tags: ['C', 'C++', 'Python', 'Data Structures', 'Algorithms'],
    activeSubsystems: [0, 1],
  },
  {
    index: 2,
    range: [0.35, 0.55],
    eyebrow: '02 / DEVELOPMENT',
    heading: 'Turning ideas into experiences.',
    summary:
      'Web Development, JavaScript, TypeScript, React, Three.js and interactive applications—shaping structured code into responsive software people can touch.',
    tags: ['TypeScript', 'JavaScript', 'React', 'Three.js', 'Full-Stack'],
    activeSubsystems: [1, 2],
  },
  {
    index: 3,
    range: [0.55, 0.75],
    eyebrow: '03 / INTELLIGENCE',
    heading: 'Exploring how machines learn.',
    summary:
      'Artificial Intelligence, Machine Learning, data-driven applications and intelligent systems—developing academic interests and active areas of study.',
    tags: ['Artificial Intelligence', 'Machine Learning', 'Data-Driven Systems'],
    activeSubsystems: [2, 3],
  },
  {
    index: 4,
    range: [0.75, 0.9],
    eyebrow: '04 / CREATION',
    heading: 'Where engineering meets imagination.',
    summary:
      'Creative coding, interactive visualizations, immersive web experiences and deliberate experimentation—uniting all layers into one working system.',
    tags: ['Creative Coding', 'WebGL2', 'Visualizations', 'Experimentation'],
    activeSubsystems: [0, 1, 2, 3],
  },
  {
    index: 5,
    range: [0.9, 1.0],
    eyebrow: 'STAGE 06 // REASSEMBLY',
    heading: 'Always learning. Always building.',
    summary:
      'Every piece locks back into alignment—carrying curiosity from fundamentals into real-world engineering.',
    tags: ['Continuous Growth', 'Open to Internships'],
    activeSubsystems: [],
  },
];

export interface CoreSubsystemInfo {
  readonly id: 'frame' | 'logic' | 'matrix' | 'core';
  readonly code: string;
  readonly label: string;
  readonly materialNote: string;
  readonly interest: string;
  readonly description: string;
}

export const CORE_SUBSYSTEMS: readonly CoreSubsystemInfo[] = [
  {
    id: 'frame',
    code: '01',
    label: 'STRUCTURAL FRAME',
    materialNote: 'Brushed Titanium & Hex Fasteners',
    interest: 'Foundations · C, C++, Python & DSA',
    description:
      'The outer machined titanium chassis with 24 engraved calibration marks and hex fasteners—anchoring the entire assembly in core computer science.',
  },
  {
    id: 'logic',
    code: '02',
    label: 'LOGIC ASSEMBLY',
    materialNote: 'Anodized Graphite & Satin Ceramic',
    interest: 'Software Engineering · TypeScript & React',
    description:
      'Counter-rotating anodized graphite rotor with clamping arcs and burnt-orange ceramic inserts—translating structured logic into interactive interfaces.',
  },
  {
    id: 'matrix',
    code: '03',
    label: 'CONNECTION MATRIX',
    materialNote: 'Machined Copper Conductive Bus',
    interest: 'Systems & WebGL · Three.js & APIs',
    description:
      'Inner gimbal with machined copper bus bridges and axis bearings—routing data and motion cleanly between computation and visual output.',
  },
  {
    id: 'core',
    code: '04',
    label: 'COMPUTATIONAL CORE',
    materialNote: 'Optical Glass & Ceramic Emitter',
    interest: 'AI & Machine Learning (Active Study)',
    description:
      'Layered optical glass shell enclosing a faceted matte-graphite lattice and warm ceramic core—representing ongoing study in artificial intelligence.',
  },
];

export function resolveStageIndex(progress: number): number {
  for (let i = CORE_STAGES.length - 1; i >= 0; i--) {
    const stage = CORE_STAGES[i];
    if (stage && progress >= stage.range[0]) {
      return i;
    }
  }
  return 0;
}
