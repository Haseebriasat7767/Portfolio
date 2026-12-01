# Aether — 3D Website & WebGL Development Studio

A design-minded portfolio and lead-generation website for Aether Development. The site is positioned around 3D websites, WebGL experiences, Three.js development, and interactive digital systems for product brands, premium real estate, and digital teams.

## Stack

- React + TypeScript + Vite
- Three.js, loaded dynamically for the interactive WebGL hero
- Responsive CSS with reduced-motion and WebGL fallback support
- Static SEO service and case-study pages in `public/services` and `public/work`

## Development

```bash
npm install
npm run dev
```

## Build and lint

```bash
npm run lint
npm run build
```

## Projects on this site

Featured work (in `src/App.tsx`, rendered in the Selected work section):

- **Aurelia Ridge** — real-time 3D property experience (walkable coastal residence + 20-storey oceanfront tower), Next.js / Three.js / React Three Fiber — https://www.aureliaridge.site/ — case study at `/work/aurelia-ridge/`
- **ComplyLens AI** — SOC 2 / ISO 27001 compliance-readiness software, React / TypeScript / Supabase — https://complense.vercel.app/
- **Kinetic Commerce** — e-commerce storefront system — case study at `/work/kinetic-commerce/`
- **Vertex OS** — SaaS product marketing site — case study at `/work/vertex-os/`

Every other shipped project appears in the "More projects" archive on the same page (`MORE_PROJECTS` in `src/App.tsx`, same list in `src/components/Work.tsx`): Aurelia House, 3D Car Website, AURELIS Watch Customizer, Aurelia Tower, VÉLORA Dubai, Luxury Lead Machine, FinAgent AI, Haseeb AI, Mindeay, ClipGenius AI, LocalProof, PulseTeam (x2 repos), FinEdge, finhub, 3CAT Beverage, Car Garage Auto Service, Primecrest Garage, Open, Localproof, Localproof 1, Haseeb. Each entry links to its live site where one exists, otherwise to its public GitHub repository. The two private codebases (Aurelia, ComplyLens) are linked to their live sites only — never to their repos. No prices or revenue figures appear anywhere on the site.

## SEO routes

- `/services/3d-website-development/`
- `/services/webgl-development/`
- `/services/threejs-development/`
- `/services/usa-3d-website-development/`
- `/work/aurelia-ridge/`
- `/work/kinetic-commerce/`
- `/work/vertex-os/`

## Customize before launch

- Replace the placeholder/demo project copy with verified client work and outcomes.
- Add the CEO headshot as `public/ceo-photo.jpeg`; the CEO section falls back to the initials mark until the file is present.
- Update `hello@aether.dev`, the production canonical domain, and social profile links.
- Add real client testimonials, awards, and performance measurements only when they can be substantiated.
- Submit `public/sitemap.xml` in Google Search Console and Bing Webmaster Tools after the production domain is live.
