export interface SocialLink {
  readonly id: 'github' | 'linkedin' | 'leetcode';
  readonly label: string;
  readonly handle: string;
  readonly url: string;
  readonly description: string;
}

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@sathvik-bh',
    url: 'https://github.com/sathvik-bh',
    description: 'Source repositories, interactive 3D builds, and full-stack prototypes.',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/sathvik-bh',
    url: 'https://www.linkedin.com/in/sathvik-bh/',
    description: 'Academic background, engineering milestones, and professional networking.',
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    handle: 'u/sathvik_bh',
    url: 'https://leetcode.com/u/sathvik_bh/',
    description: 'Ongoing Data Structures & Algorithms practice and problem solving.',
  },
];

export const RESUME_PATH = '/resume/Sathvik_BH_Resume.pdf';

/**
 * Public contact email. Uses VITE_CONTACT_EMAIL when injected at build time,
 * falling back to the verified public email for automated builds.
 */
export const PUBLIC_CONTACT_EMAIL =
  import.meta.env.VITE_CONTACT_EMAIL?.trim() || 'sathvikbh2007@gmail.com';
