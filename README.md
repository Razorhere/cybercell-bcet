# CyberCell BCET — Official Club Website (v2)

Modern, high-contrast **Editorial Security Terminal** redesign for **CyberCell BCET** (Bengal College of Engineering and Technology, Durgapur), preserving all original club routes, rosters, events, alumni archives, and contact workflows.

## Stack

- **Vite 6** + **React 19** + **TypeScript**
- **React Router 7** client-side routing (`/`, `/about`, `/events`, `/team`, `/alumni`, `/contact`)
- **Lucide React** icons + custom CSS token architecture (Dark Terminal default + Light Editorial toggle)

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to Vercel

`vercel.json` is preconfigured for Vite (`dist/` output + SPA history rewrite).

- **Git integration:** Import the GitHub repository into [Vercel](https://vercel.com/new) — framework, build command, and output directory are auto-configured.
- **CLI deploy:**
  ```bash
  npx vercel
  ```
