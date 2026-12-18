# e_resume

Personal resume / portfolio site: [faridnis.github.io/e_resume](https://faridnis.github.io/e_resume/)

Built with **Vite + React + Tailwind CSS v4 + Framer Motion**.

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
```

## Edit content

All resume content (profile, skills, experience, projects) is in `src/data/resume.js`.
Replace the CV at `public/assets/Sample Resume.pdf` with your own (keep the name, or update `cv` in that file).

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and publishes to GitHub Pages.
In the repo: **Settings → Pages → Source → GitHub Actions** (one-time).

## Phase 2 (planned): Supabase

Supabase (Postgres + Auth) for an admin dashboard and contact form. `src/data/resume.js` keeps the same shape the
database tables will have, so the UI only needs to swap the data source. Never commit secret keys; only the public
anon key belongs in the frontend, protected by Row Level Security.
