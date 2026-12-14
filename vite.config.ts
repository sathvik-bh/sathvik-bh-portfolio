import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(() => {
  const candidates = [
    { file: 'public/images/sathvik.webp', url: '/images/sathvik.webp' },
    { file: 'public/images/me1.webp', url: '/images/me1.webp' },
    { file: 'sathvik.webp', url: '/sathvik.webp' },
    { file: 'me1.webp', url: '/me1.webp' },
  ];
  const matchedPortrait = candidates.find((c) =>
    fs.existsSync(path.resolve(ROOT_DIR, c.file))
  );
  const resumeExists = fs.existsSync(
    path.resolve(ROOT_DIR, 'public/resume/Sathvik_BH_Resume.pdf')
  );

  return {
    plugins: [react(), tailwindcss()],
    define: {
      __HAS_PORTRAIT__: JSON.stringify(Boolean(matchedPortrait)),
      __PORTRAIT_SRC__: JSON.stringify(matchedPortrait?.url ?? '/images/sathvik.webp'),
      __HAS_RESUME__: JSON.stringify(resumeExists),
    },
    build: {
      target: 'es2022',
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (
              id.includes('node_modules/three') ||
              id.includes('@react-three/')
            ) {
              return 'three';
            }
            if (
              id.includes('node_modules/gsap') ||
              id.includes('node_modules/lenis')
            ) {
              return 'motion';
            }
            return undefined;
          },
        },
      },
    },
  };
});
