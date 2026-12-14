import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';

const DIST_HTML_PATH = path.resolve('dist/index.html');

async function main() {
  if (!fs.existsSync(DIST_HTML_PATH)) {
    throw new Error('dist/index.html not found; run vite build before prerender.');
  }

  const vite = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
    optimizeDeps: { noDiscovery: true },
  });

  try {
    const mod = await vite.ssrLoadModule('/src/entry-ssr.tsx');
    const appHtml = mod.render();
    const template = fs.readFileSync(DIST_HTML_PATH, 'utf8');
    const target = '<div id="root"></div>';

    if (!template.includes(target)) {
      throw new Error('Mount target <div id="root"></div> not found in dist/index.html');
    }

    const finalHtml = template.replace(target, `<div id="root">${appHtml}</div>`);
    fs.writeFileSync(DIST_HTML_PATH, finalHtml, 'utf8');
    console.log(`Prerendered ${appHtml.length} chars into dist/index.html`);
  } finally {
    await vite.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
