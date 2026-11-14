# My Web Portfolio

Personal portfolio of Hanzeel Villa: a single-page site with work experience, projects, talks, tech stack and education.

## Tech stack

- **App:** React 19, TypeScript 7, Vite 8
- **Styling:** Tailwind CSS v4, shadcn/ui (Base UI), `react-icons`
- **Tooling:** pnpm, React Compiler, ESLint (flat config), Prettier
- **Hosting:** Azure Storage (static website) with the custom domain served through Cloudflare

## Requirements

- [Node.js](https://nodejs.org/en) (v22.18 or higher)
- [pnpm](https://pnpm.io/) (v12 or higher)
- [ffmpeg](https://ffmpeg.org/) on your PATH (only needed to optimize videos)

## Setup and Configuration

1. Clone the repository

```bash
git clone git@github.com:hanzeelvilla/web-portfolio.git
```

2. Navigate to the project directory

```bash
cd web-portfolio
```

3. Install dependencies

```bash
pnpm install
```

4. Start the development server

```bash
pnpm dev
```

## Scripts

| Command                     | What it does                                     |
| --------------------------- | ------------------------------------------------ |
| `pnpm dev`                  | Start the Vite dev server                        |
| `pnpm build`                | Type-check and build for production into `dist/` |
| `pnpm preview`              | Preview the production build locally             |
| `pnpm lint`                 | Run ESLint                                       |
| `pnpm format`               | Format `src/` with Prettier                      |
| `pnpm format:check`         | Check formatting without writing                 |
| `pnpm optimize <src> <out>` | Convert images/videos to the repo's media specs  |

## Project structure

```
src/
├── components/
│   ├── layout/     # Navbar, Footer
│   ├── sections/   # Hero, Experience, Projects, Talks, Stack, Education
│   └── ui/         # Cards, pills and shadcn primitives
├── data/           # All portfolio content (*.data.ts)
├── types/          # TypeScript interfaces
├── assets/images/  # Media imported by the data files
└── WebPortfolioApp.tsx
scripts/            # Dev tooling (optimize-media.mjs)
```

## Where to update the content

All content lives in `src/data/`; components only change if the data shape changes.

| I want to change...                       | Edit...                                                        | Assets go in...                              |
| ----------------------------------------- | -------------------------------------------------------------- | -------------------------------------------- |
| A project                                 | `src/data/projects.data.ts`                                    | `src/assets/images/projects/<slug>/`         |
| A talk                                    | `src/data/talks.data.ts` (new event: also `src/types/talk.ts`) | `src/assets/images/talks/<slug>/banner.webp` |
| Work experience                           | `src/data/workExperience.data.ts`                              | —                                            |
| Education / certifications                | `src/data/education.data.ts` / `certifications.data.ts`        | —                                            |
| Tech stack                                | `src/data/techStack.data.ts`                                   | —                                            |
| A technology logo (used by stack, talks…) | `src/data/techLogos.data.ts`                                   | —                                            |

Talks are shown newest first (sorted by their ISO `date`), so the order inside `talks.data.ts` doesn't matter.

## Media

Source files at full resolution should never enter the repo. Optimize them first:

```bash
pnpm optimize <source-file-or-folder> <output-folder>
# e.g. pnpm optimize ~/Downloads/banner.png src/assets/images/talks/my-talk
```

- Images become WebP, at most 1200px wide (never upscaled).
- Videos become 720p H.264 (`-crf 28 -movflags +faststart -an`) plus a `-poster.webp` frame.

## Deployment

The site is a static build hosted on an Azure Storage account (static website hosting), with the custom domain served through Cloudflare. Deployment is manual:

1. Run `pnpm build` to generate `dist/`.
2. In the Azure Portal, open the storage account and upload the contents of `dist/` to the static website container (`$web`), replacing the existing files.
3. If the change doesn't show up, purge the cache in Cloudflare.
