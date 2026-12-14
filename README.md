# Sathvik B H — Personal Developer Portfolio

Interactive developer portfolio for **Sathvik B H**, an undergraduate **B.Tech Artificial Intelligence & Machine Learning** student at **Global Academy of Technology, Bengaluru** (affiliated with **Visvesvaraya Technological University, Belagavi**, Expected Graduation: **2029**, CGPA: **9.00/10**).

Built around **Digital Craftsmanship**: editorial typography, a studio-lit interactive Three.js **Computational Core**, a 6-stage scroll-synchronized exploded-view sequence, expandable project case studies, an interactive skill-to-project connection matrix, and static-first delivery ready for Cloudflare Pages.

- **Email**: [sathvikbh2007@gmail.com](mailto:sathvikbh2007@gmail.com)
- **GitHub**: [github.com/sathvik-bh](https://github.com/sathvik-bh)
- **LinkedIn**: [linkedin.com/in/sathvik-bh](https://www.linkedin.com/in/sathvik-bh/)
- **LeetCode**: [leetcode.com/u/sathvik_bh](https://leetcode.com/u/sathvik_bh/)

---

## Previews

| Desktop Hero & 3D Core | Exploded Core Sequence |
|---|---|
| ![Desktop Hero](screenshots/phase-4/01-desktop-hero.png) | ![Exploded Core](screenshots/phase-4/04-core-exploded.png) |

| COSMOS | HeritageLens 2.0 | DSA Visualizations |
|---|---|---|
| ![COSMOS](public/projects/cosmos-opening.webp) | ![HeritageLens 2.0](public/projects/heritagelens-home.webp) | ![DSA Visualizations](public/projects/dsa-linked-list.webp) |

---

## Features

- **Custom `SBH` Monogram Identity**: Geometric SVG monogram across favicon, Apple Touch icon, social sharing card (`1200×630`), intro reveal, navigation, portrait plate, and footer wordmark.
- **Interactive 3D Computational Core**: Procedural 4-subsystem mechanical assembly (`01 Structural Frame`, `02 Logic Assembly`, `03 Connection Matrix`, `04 Computational Core`) with brushed titanium, anodized graphite, machined copper, satin ceramic, and optical-glass materials.
- **6-Stage Scroll-Driven Disassembly**: Synchronized GSAP `ScrollTrigger` + Lenis choreography with world-to-screen SVG blueprint annotations and an interactive 3D **Inspection Mode** (`OrbitControls`, separation slider, subsystem selection, `Escape` restore).
- **Selected Work & Expandable Case Studies**: Verified engineering showcases for **COSMOS**, **DineOS**, **HeritageLens 2.0**, **DSA Visualizations**, and **SENTINEL** with responsive WebP imagery and expandable Architecture / Challenges / Solutions drawers.
- **Interactive Technical Skills Matrix**: Filterable skills (`All`, `In Practice`, `Active Study`) linked directly to their implementing repositories.
- **Performance & Accessibility**: `LOW` / `BALANCED` / `HIGH` adaptive quality profiles, explicit **Low-Power (`ECO`)** mode toggle, `frameloop="demand"` with GPU idle sleep + tab/offscreen suspension, dark (`#101010`) & light (`#F4F1E9`) theme persistence, `prefers-reduced-motion` support, and custom `404` page.

---

## Tech Stack

- **Core**: React 19, TypeScript (strict), Vite 8, Tailwind CSS v4
- **3D Graphics**: Three.js, React Three Fiber, Drei
- **Motion & Scroll**: GSAP, GSAP ScrollTrigger, Lenis
- **Icons & Local Fonts**: Lucide React, `@fontsource/space-grotesk`, `@fontsource/instrument-serif`, `@fontsource/ibm-plex-mono`

---

## Local Development

```bash
npm install
cp .env.example .env    # optional: set VITE_CONTACT_EMAIL
npm run dev             # http://127.0.0.1:5173
```

### Verification Commands

```bash
npm run typecheck       # tsc --noEmit
npm run lint            # eslint .
npm run build           # tsc -b && vite build -> dist/
npm run preview         # http://127.0.0.1:4173
```

---

## Environment Configuration

See `.env.example`:

- `VITE_CONTACT_EMAIL` *(optional)* — Public contact email displayed in the Contact section. Leave empty if you prefer visitors to connect via LinkedIn / GitHub.

---

## Optional Personal Assets

- **Personal Portrait**: Place `sathvik.webp` (or `me1.webp`) inside `public/images/sathvik.webp`.
- **Resume PDF**: Place `Sathvik_BH_Resume.pdf` inside `public/resume/Sathvik_BH_Resume.pdf` to enable both the **Download Resume (PDF)** and **View Resume** buttons in Contact.

---

## Deploying to Cloudflare Pages

This portfolio compiles to a static site in `dist/` with no backend required:

1. Push the repository to GitHub (`.gitignore` excludes `node_modules/`, `dist/`, `.env*`, and recordings).
2. In the Cloudflare Dashboard, open **Workers & Pages → Create → Pages → Connect to Git**.
3. Configure build settings:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Environment variable**: `NODE_VERSION=20` (or `22` / `24`)
4. Deploy. `public/_headers` configures immutable asset caching and security headers, and `public/404.html` serves the branded 404 fallback.
5. Once your production domain is confirmed, uncomment and update the `Sitemap:` URL in `public/robots.txt` and add a canonical link in `index.html`.
