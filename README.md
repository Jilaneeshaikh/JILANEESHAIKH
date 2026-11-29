# Jilanee Shaikh — Portfolio

A responsive, static portfolio built with React, TypeScript, Vite, Tailwind CSS 4, Framer Motion and Lucide icons. No backend or admin dashboard is required.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`.

## Update portfolio content

Edit `src/data/portfolio.ts`:

- `projects`: project title, category, description, technologies, status and published URLs.
- `academicWork`: assignments, labs and coursework.
- `skills`: skill groups and technologies.
- `profile`: display name, introduction and public contact/profile links.

Only add GitHub, demo, documentation and certificate URLs once they are published and verified. Cards without URLs intentionally show that the repository link still needs to be added.

## Add your resume

Place your current PDF at `public/resume.pdf`. The resume buttons link to `/resume.pdf`. Do not commit a draft or outdated resume.

## Add certificates and evidence

Place public certificate PDFs or screenshots in `public/assets/`, then add their metadata and links to the credentials section in `src/App.tsx` or move them into `src/data/portfolio.ts` as the collection grows. Check that each document is intended for public sharing.

## Hosting compatibility

The Vite build uses `base: './'` so generated assets resolve from the current site path. This supports a GitHub Pages project URL as well as root deployments on Cloudflare Pages and Netlify, without maintaining separate build configurations.

A GitHub Actions workflow is included at `.github/workflows/deploy.yml`. In GitHub, open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions** (not Deploy from a branch). Push to `main` to build the Vite app and deploy the generated `dist/` folder.

For Cloudflare Pages or Netlify, configure the build command as `npm run build` and the output directory as `dist`.

## Deployment checklist

1. Confirm the public resume and links are current.
2. Run `npm run build` and `npm run lint`.
3. Commit and push to `main`.
4. Confirm the hosting provider builds the `dist` directory successfully.
5. Test the published URL on mobile and desktop.
