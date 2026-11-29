# Jilanee Shaikh — Modular Portfolio

A multi-page React + TypeScript portfolio designed so each page can be maintained independently.

## Local development

- Install dependencies with `npm ci`
- Start development server with `npm run dev`
- Build production files with `npm run build`

## Cloudflare Pages

- Build command: `npm run build`
- Build output directory: `dist`
- Production branch: `main`
- `public/_redirects` provides SPA route fallback for individual page URLs.

## Edit content without editing page components

- Profile, email, phone, WhatsApp, profile image, resume, GitHub, LinkedIn, Medium and Kaggle: `src/config/site.ts`
- Projects and per-project external URLs: `src/features/projects/data/projects.data.ts`
- Profile story: `src/pages/profile/profile.data.ts`
- Skills: `src/pages/skills/skills.data.ts`
- Experience and education: `src/pages/experience/experience.data.ts`
- Certifications: `src/pages/certifications/certifications.data.ts`
- Medium articles and Kaggle notebooks/datasets: `src/pages/writing/writing.data.ts`
- Contact method display logic: `src/pages/contact/contact.data.ts`

Add your profile image at `public/assets/profile.jpg` and resume at `public/resume.pdf`. These are optional.

See `PROJECT-ARCHITECTURE.md` for the module map and future content templates.
