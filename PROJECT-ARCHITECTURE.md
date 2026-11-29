# Portfolio architecture

This portfolio is organized as independent pages and feature modules. Each page owns its component, stylesheet and data file. Shared navigation and footer live in `src/shared/`.

## Pages

- Home: `src/pages/home/`
- Profile: `src/pages/profile/`
- Skills: `src/pages/skills/`
- Experience and education: `src/pages/experience/`
- Certifications: `src/pages/certifications/`
- Writing (Medium and Kaggle): `src/pages/writing/`
- Contact: `src/pages/contact/`

## Projects are independent

The project catalogue, detail pages, data and styles live under `src/features/projects/`. Each project can link to GitHub, a live demo, Kaggle notebook, Kaggle dataset, Medium article, documentation and a video. Empty URLs are not rendered.

Edit `src/features/projects/data/projects.data.ts` to add or update a project. Do not edit the page components just to add a project.

## Central profile and social configuration

Edit `src/config/site.ts` for the profile image, resume, email, phone, WhatsApp and social profile URLs. Place your image at `public/assets/profile.jpg` and resume at `public/resume.pdf`. Empty phone and WhatsApp fields are hidden automatically.

## Future templates

`src/config/future-content.templates.ts` contains examples for future project, experience, certification, education and writing entries. These examples are not shown as real accomplishments.

## Deployment

Cloudflare Pages build command: `npm run build`; output directory: `dist`. `public/_redirects` enables SPA fallback routing. Project applications and APIs can be hosted separately and linked from their project records; their source code is not bundled into this portfolio.
