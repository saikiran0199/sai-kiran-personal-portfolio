# Sai Kiran — Personal Portfolio

A premium, fully responsive personal portfolio website for **Sai Kiran**, Frontend Developer and 2nd-year B.E. Computer Science Engineering student at Panimalar Engineering College.

Built with **React + TypeScript + Vite + Tailwind CSS + Framer Motion**, backed by **Supabase** (database + image storage).

## Features

- Sticky navigation with active-section highlighting and mobile menu
- Animated hero with gradient background and social links
- About section with animated statistics (verified facts only)
- Skills grouped into categories with honest level badges
- Featured projects (FoodBridge, Zen Path) with preview images and live-site links
- Education timeline
- Certification gallery with upload support (title, issuer, date, verification link, image)
- Achievements / hackathon cards with upload support
- Working contact form (messages stored in the database)
- Fully responsive: desktop, laptop, tablet, mobile

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Configure Supabase

Create a `.env` file in the project root (see `.env.example`) with your own Supabase project values:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

You can create a free project at [supabase.com](https://supabase.com). Then run the SQL migrations in `supabase/migrations/` (in filename order) in the Supabase SQL editor — they create the tables, security policies, and the `portfolio-media` storage bucket used for certificate/achievement image uploads.

### 3. Personalize

Edit `src/lib/data.ts`:

- `email`, `linkedin`, `github` — your real contact details
- `resumeUrl` — link to your resume PDF (enables the Download Resume button)

### 4. Run

```bash
npm run dev
```

### Build for production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── core/          # Shared building blocks (Section, Modal, Reveal, uploader…)
│   └── sections/      # Navbar, Hero, About, Skills, Projects, Education,
│                      # Certifications, Achievements, Contact, Footer
├── lib/               # Data (editable content), types, Supabase client
├── App.tsx            # Page assembly
├── index.css          # Tailwind + global styles
└── main.tsx           # Entry point
supabase/
└── migrations/        # Database schema + storage bucket setup
```

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build |
| `npm run typecheck` | TypeScript checks |
| `npm run lint` | ESLint |

## License

Personal portfolio of Sai Kiran. All rights reserved.
