# Nikhil Nandakumar — Portfolio

A dark, modern developer portfolio built with **Next.js (App Router)**, **React**, **TypeScript** and **Tailwind CSS v4**.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve the production build
```

## Where to edit content

| What | Where |
| --- | --- |
| Name, email, GitHub, LinkedIn, résumé path | `src/lib/data.ts` → `site` |
| Projects (titles, highlights, tech, links) | `src/lib/data.ts` → `projects` |
| Hero copy & code card | `src/components/Hero.tsx` |
| About, education, leadership | `src/components/About.tsx` |
| Skills / toolkit | `src/components/Stack.tsx` |
| Personality & interests | `src/components/Beyond.tsx` |
| Contact section | `src/components/Contact.tsx` |
| Colours, fonts, animations | `src/app/globals.css` |
| Page title, description, SEO | `src/app/layout.tsx` |
| Résumé PDF | `public/Nikhil_Nandakumar_CV.pdf` |
| Favicon | `src/app/icon.svg` |

## Deploying

The project is ready for [Vercel](https://vercel.com):

1. Push this folder to a GitHub repository.
2. Import the repo in Vercel — the Next.js preset is detected automatically.
3. Every push to `main` redeploys the site.

## Notes

- Contact details come from the verified CV (`Nikhil_Nandakumar_CV.pdf`). Phone number is intentionally not shown publicly.
- Fonts are loaded through `next/font/google` (Space Grotesk, Inter, JetBrains Mono).
- Palette: **Burgundy Noir** — deep wine-black base (`#070204`), panels `#100609`, claret accent (`#d94a64`), semantic status badges (green / sky / amber). Tokens live in `src/app/globals.css`.
- Live deployment: [nikhil-portfolio-blue.vercel.app](https://nikhil-portfolio-blue.vercel.app)
