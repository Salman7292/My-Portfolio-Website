# Muhammad Salman — AI Researcher & Academic Portfolio

An academic and research portfolio for **Muhammad Salman** (AI Researcher | Explainable AI (XAI) | Trustworthy AI | Medical AI | Agentic AI), migrated from a static Bootstrap/HTML site to **Next.js 15 App Router**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **MDX**, while preserving all original portfolio projects, screenshots, GitHub links, and live Streamlit demonstrations.

---

## Technology Stack

- **Framework:** Next.js 15 (App Router, Static Site Generation where applicable)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS + `@tailwindcss/typography` + CSS custom properties (`#0B1E3B` Deep Navy, `#14B8A6` Teal, `#F8FAFC` Soft Off-White)
- **Animations:** Framer Motion + custom HTML5 Canvas neural-network background
- **Icons:** Lucide React
- **Typography:** `next/font/google` (`Inter` for body, `Playfair Display` for headings)
- **Theme System:** `next-themes` (dark mode default, persistent, no FOUC)
- **Forms & Validation:** React Hook Form + Zod + Web3Forms (`/api/contact`)
- **Blog:** MDX (`next-mdx-remote`, `gray-matter`, `reading-time`)
- **Deployment:** Vercel

---

## Prerequisites

- **Node.js** 20+ (tested on Node v26.15.1)
- **npm** 10+

---

## Installation & Development

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
cp .env.example .env.local

# 3. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Production Build & Verification

```bash
# Typecheck
npm run typecheck

# Production build
npm run build

# Start production server
npm start
```

---

## Environment Variables

Configure these in `.env.local` (for local development) and in **Vercel Project Settings → Environment Variables** (for production):

| Variable | Description | Required |
| --- | --- | --- |
| `WEB3FORMS_ACCESS_KEY` | Server-side Web3Forms access key for `/api/contact` | Yes (for contact form delivery) |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Optional public fallback key | Optional |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL (e.g. `https://muhammadsalman.dev`) | Recommended |

---

## How to Update Content

All personal, academic, and project data is separated from UI components:

- **Biography, Contact Info, Skills & Social Links:** Edit `src/config/site.ts` (`SITE_CONFIG` and `SKILLS_DATABASE`).
- **Research Interests, Methodologies & Future Directions:** Edit `src/data/research.ts`.
- **Publications (Published, Accepted, Software):** Edit `src/data/publications.ts`.
- **Projects & Live Demos:** Edit `src/data/projects.ts`.
- **Experience:** Edit `src/data/experience.ts`.
- **Education:** Edit `src/data/education.ts`.
- **Certifications:** Edit `src/data/certifications.ts`.
- **Collaborators & References:** Edit `src/data/collaborators.ts`.
- **Blog Articles (MDX):** Add `.mdx` files to `src/content/blog/` with frontmatter (`title`, `description`, `date`, `tags`, `featured`).
- **CV PDF:** Place your final CV file at `public/documents/Muhammad_Salman_CV.pdf` (matches `SITE_CONFIG.cv`).

---

## Deploying on Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Add `WEB3FORMS_ACCESS_KEY` and `NEXT_PUBLIC_SITE_URL` in **Environment Variables**.
4. Deploy — Vercel will automatically run `next build` and serve static + dynamic routes.
