export interface ProfileData {
  readonly fullName: string;
  readonly initials: string;
  readonly headlineTop: string;
  readonly headlineBottom: string;
  readonly technicalLabel: string;
  readonly subLabel: string;
  readonly heroSupportingText: string;
  readonly location: string;
  readonly hometown: string;
  readonly degree: string;
  readonly specialization: string;
  readonly institution: string;
  readonly university: string;
  readonly aboutLead: string;
  readonly aboutParagraphs: readonly string[];
  readonly interests: readonly string[];
  readonly availabilityNote: string;
  readonly timezone: string;
}

export const PROFILE: ProfileData = {
  fullName: 'Sathvik B H',
  initials: 'SBH',
  headlineTop: 'SATHVIK',
  headlineBottom: 'B H',
  technicalLabel: 'BENGALURU, INDIA',
  subLabel: 'AI & ML ENGINEERING STUDENT',
  heroSupportingText:
    'I build interactive web experiences, explore artificial intelligence, and turn complex ideas into practical software.',
  location: 'Bengaluru, Karnataka, India',
  hometown: 'Shivamogga, Karnataka, India',
  degree: 'B.Tech',
  specialization: 'Artificial Intelligence and Machine Learning',
  institution: 'Global Academy of Technology, Bengaluru',
  university: 'Visvesvaraya Technological University, Belagavi',
  aboutLead:
    'B.Tech Artificial Intelligence & Machine Learning student in Bengaluru—bridging core algorithms, applied AI curiosity, and interactive web engineering.',
  aboutParagraphs: [
    'I am pursuing a B.Tech in Artificial Intelligence and Machine Learning at Global Academy of Technology, Bengaluru (affiliated with Visvesvaraya Technological University, Belagavi), after growing up in Shivamogga, Karnataka.',
    'I learn by building complete systems from first principles—from interactive Data Structures & Algorithms visualizers with synchronized C traces, to multi-role full-stack applications with Node.js and SQLite, to real-time 3D WebGL experiences using React, TypeScript, and Three.js.',
    'Through coursework, hackathons, and independent engineering builds, I focus on writing clean, maintainable code and turning technical ideas into software that is clear, fast, and dependable.',
  ],
  interests: [
    'Artificial Intelligence',
    'Machine Learning',
    'Data Structures and Algorithms',
    'Web Development',
    'Creative Development',
    'Interactive 3D Experiences',
    'Software Engineering',
    'Problem Solving',
  ],
  availabilityNote:
    'Actively seeking software engineering and AI/ML internship opportunities, hackathon teams, and collaborative engineering projects.',
  timezone: 'Asia/Kolkata',
};
