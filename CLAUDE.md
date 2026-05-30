# Personal Website — 姚运祺

## Overview

Personal website for Yao Yunqi (姚运祺), built with Vite + React 18 + Tailwind CSS 4.
Swiss International Style design with IKB blue (#002FA7) as accent color.

- **Live URL**: https://yaowankei0429.github.io/
- **Repo**: https://github.com/YaoWanKei0429/YaoWanKei0429.github.io

## Branch Structure

| Branch | Purpose |
|--------|---------|
| `source` | Source code (this branch) — edit here |
| `main` | Built static files — deployed to GitHub Pages |

## Project Structure

```
src/
  app/
    App.tsx          ← All page content is here (single-page, multi-section)
    components/
      ui/             ← shadcn/ui component library (auto-generated)
      figma/          ← Figma asset helper
  styles/
    theme.css         ← CSS variables and Tailwind theme config
    globals.css       ← Base styles
    index.css         ← Import aggregator
    tailwind.css      ← Tailwind imports
    fonts.css         ← Web fonts
  main.tsx            ← React entry point
public/
  photos/             ← Personal photos displayed in Life section
index.html            ← HTML entry point
vite.config.ts        ← Vite config (React + Tailwind plugins)
```

## Key Design Tokens

- **IKB Blue**: `#002FA7` (primary accent)
- **Ink Black**: `#0A0A0A` (text)
- **Paper White**: `#FAFAF8` (background)
- **Light Gray**: `#F5F5F3` (alternate bg)
- **Border**: `#D4D4D2`

## Development

```bash
npm install          # Install dependencies
npm run dev          # Start dev server (http://localhost:5173)
npm run build        # Build to dist/
```

## Deployment

After making changes on `source` branch:

```bash
npm run build
git checkout main
cp -r dist/* . && touch .nojekyll && git add -A && git commit -m "Deploy" && git push origin main
git checkout source
```

Then trigger rebuild: `gh api repos/YaoWanKei0429/YaoWanKei0429.github.io/pages/builds -X POST`

## Page Sections (src/app/App.tsx)

1. **Hero** (01) — Full-screen IKB blue with ASCII matrix animation, name, tagline
2. **About** (02) — Two-column: dark panel (positioning) + light panel (tags, bio, contact)
3. **Education** (03) — Timeline (JHU + DUFE) + KPI row (GPA, IELTS, GMAT)
4. **Experience** (04) — 4-column cards for internships (申投, 上期所, 江西金控, 招商银行)
5. **Skills** (05) — Two-column: Technical (bars) + Soft Skills (bars)
6. **Life** (06) — 3-column photo grid with hover overlay
7. **Projects** (07) — 3-column expandable module cards
8. **Closing** (08) — Two-column: IKB contact + Paper takeaways

## Key Components

- `AsciiMatrix` — Canvas-based animated ASCII background (Hero section)
- `SkillBar` — Animated horizontal bar with percentage
- `Nav` — Fixed top nav with scroll spy, shows section numbers (02-08)
- `Label` — Section label component (uppercase, mono font)

## Dependencies

- `motion` (framer-motion) — Scroll animations (whileInView)
- `lucide-react` — Icons (Mail, Phone, BookOpen, etc.)
- `@radix-ui/*` — UI primitives (accordion, dialog, etc.)
- `tailwindcss` 4.x — Utility-first CSS via Vite plugin
