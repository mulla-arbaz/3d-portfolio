# Arbaz Mulla — Production Portfolio

Production-ready, frontend-only portfolio built with React, TypeScript, GSAP, Framer Motion and a modular Sass architecture. It has no Python backend, no Tailwind, no runtime CSS injection and no plain `.css` source files.

## Requirements

- Node.js 20+
- npm 10+

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Windows users can double-click `start.bat`. macOS/Linux users can run `./start.sh`.

## Production build

```bash
npm run typecheck
npm run build
npm run preview
```

The optimized production output is generated in `dist/`.

## Architecture

```text
src/
├── app/                       # Application composition
├── components/
│   ├── common/                # Shared SVG/icon primitives
│   ├── layout/                # Header and page-level layout
│   ├── sections/              # Independent portfolio sections
│   └── ui/                    # Reusable interactive UI
├── data/                      # Typed portfolio content
├── hooks/                     # Animation, cursor and form hooks
├── services/                  # Browser persistence layer
├── styles/
│   ├── abstracts/             # Sass variables and mixins
│   ├── base/                  # Global and responsive rules
│   ├── components/            # Shared component styles
│   ├── layout/                # Structural layout styles
│   ├── sections/              # Section-specific styles
│   └── main.scss              # Sass entry point
├── types/                     # Shared TypeScript interfaces
├── utils/                     # Small framework-independent helpers
└── main.tsx                   # React entry point
```

## Contact form

The frontend-only contact form sends inquiries through Web3Forms, making it compatible with Netlify, GoDaddy, Vercel and other static hosts. Copy `.env.example` to `.env`, add your free Web3Forms access key, and restart or rebuild the project. Complete instructions are in `FORM_SETUP.md`.

No Python server or custom backend is required. Never expose SMTP or email-account passwords in frontend code.

## Styling policy

All authored styles live in `.scss` files. Components contain semantic class names only. Sass variables, mixins, nesting and partials are compiled by Vite during development and production builds.
