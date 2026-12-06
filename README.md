# BuiltByEmmanuel — Developer Portfolio

Personal portfolio website for **Emmanuel** (`BuiltByEmmanuel`), showcasing full-stack web applications, interactive frontends, APIs & architecture, and services.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4
- **Animations & Icons:** Motion, Lucide React

## Features

- **Multi-Page Navigation:** Clean client-side routes for Home (`/`), About (`/about`), Projects (`/projects`), Services (`/services`), and Contact (`/contact`).
- **Project Showcase:** Filterable projects by discipline (`Web & App Development`, `Interactive Frontend`, `APIs & Architecture`) with detailed case-study modals.
- **Services & Experience:** Service pillars, career path, certifications, and testimonials.
- **Vercel-Ready:** Includes `vercel.json` SPA rewrites so direct route refreshes work cleanly in production.

## Project Structure

```text
├── public/                 # Static assets and brand SVGs
├── src/
│   ├── components/         # Page views, sections, and UI components
│   ├── data/
│   │   └── portfolioData.ts # Service pillars and project showcase data
│   ├── App.tsx             # Root component and client-side routing
│   ├── index.css           # Global styles and Tailwind CSS entry
│   └── main.tsx            # Application mount
├── index.html              # HTML entry point
├── package.json            # Dependencies and scripts
├── vercel.json             # Vercel SPA rewrite configuration
└── vite.config.ts          # Vite configuration
```

## Run Locally

**Prerequisites:** Node.js (v18+)

```bash
# Install dependencies
npm install

# Start development server (http://localhost:3000)
npm run dev
```

## Scripts

- `npm run dev` — Start the Vite dev server on port `3000`
- `npm run lint` — Run TypeScript type-checking (`tsc --noEmit`)
- `npm run build` — Build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally

## Deployment (Vercel)

1. Push this repository to GitHub (`BuiltByEmmanuel/builtbyemmanuel`).
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Vercel automatically detects **Vite** (`npm run build` → `dist/`) and uses `vercel.json` for SPA routing.
