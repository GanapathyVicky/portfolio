# Ganapathy Sundaram G — Portfolio

A single-page developer portfolio built with Next.js App Router, TypeScript, and Tailwind CSS. Includes a print-ready resume route, a downloadable PDF resume, SEO metadata, sitemap, robots, and a generated Open Graph image.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- PDFKit (resume PDF generation)
- Vercel (hosting)
- GitHub (source control and automatic deployments)

## Getting started

```bash
npm install
npm run resume:pdf
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm run start
```

## Customize

All content lives in `lib/data.ts`:

- Name, role, tagline, email, phone, location
- LinkedIn URL and GitHub URL
- Skills, experience, projects, education
- Stats, focus areas, marquee technologies

Important:

1. Set `NEXT_PUBLIC_SITE_URL` in production (for example `https://your-domain.vercel.app`).
2. Update the resume route and regenerate the PDF if your details change. Both are generated from `lib/data.ts`.

## Resume

The `/resume` route is a light, print-friendly version of the resume. The Hero, Navbar, and resume-page buttons download `public/Ganapathy-Sundaram-G-Resume.pdf`, the curated one-page resume.

After editing `lib/data.ts`, you can regenerate the optional online version:

```bash
npm run resume:pdf
```

That writes `public/resume-online.pdf` and does not overwrite the curated resume.

## Deploy to GitHub and Vercel

```bash
git init
git add .
git commit -m "Build portfolio"
git branch -M main
git remote add origin https://github.com/GanapathyVicky/portfolio.git
git push -u origin main
```

Then:

1. Go to https://vercel.com/new
2. Import the GitHub repository
3. Keep the default Next.js settings
4. Add `NEXT_PUBLIC_SITE_URL` with your production URL
5. Deploy

Every push to `main` will trigger an automatic deployment.

## Project structure

```text
app/
  layout.tsx           Root layout, fonts, metadata
  page.tsx             Home page composition
  globals.css          Tailwind layers, theme, animations, print styles
  resume/page.tsx      Print-ready resume
  opengraph-image.tsx  Generated social preview
  icon.svg             Favicon
  sitemap.ts           Sitemap
  robots.ts            Robots rules
  manifest.ts          Web app manifest
components/
  Navbar.tsx
  Hero.tsx
  Marquee.tsx
  About.tsx
  Skills.tsx
  Experience.tsx
  Projects.tsx
  Education.tsx
  Contact.tsx
  Footer.tsx
  SectionHeading.tsx
  Reveal.tsx           Scroll reveal wrapper
  PrintButton.tsx
  icons.tsx            Inline SVG icon set
lib/
  data.ts              Single source of truth for content
scripts/
  generate-resume.ts   Builds the optional online PDF from lib/data.ts
public/
  Ganapathy-Sundaram-G-Resume.pdf   Curated downloadable resume
  resume-online.pdf                 Generated from lib/data.ts
```

## Notes

- No UI framework or icon package is used. Icons are inline SVGs.
- Animations respect `prefers-reduced-motion`.
- Run `npm run resume:pdf` after changing resume content, then commit the updated PDF.
