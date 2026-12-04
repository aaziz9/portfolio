# Abdulaziz Al Badi — Portfolio

Personal portfolio site for Abdulaziz Al Badi, data engineer at Omantel. The visual direction is an engineering "mission manual": red cover, numbered sections, technical plates and survey drawings.

## Stack

- React 19 + Vite
- Tailwind CSS v4
- GSAP (ScrollTrigger, SplitText) and Lenis for scroll-driven motion, with a reduced-motion fallback
- Framer Motion for SVG line drawing

## Run locally

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # static output in dist/
npm run lint
```

## Editing content

Most copy (experience, projects, skills, education, links) lives in `src/data/content.js`. The downloadable CV is `public/cv/Abdulaziz_Al_Badi_CV.pdf`. The design system is documented in `DESIGN.md`.
