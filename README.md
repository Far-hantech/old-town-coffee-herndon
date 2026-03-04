# Old Town Coffee Herndon — Premium Rebrand Demo

A **5-page Next.js + Tailwind** rebrand demo for Old Town Coffee Herndon. Modern Heritage aesthetic: rich espresso brown, burnt sienna, cream background, and gold accents.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Pages

- **Home** — Hero (full-bleed from `Old Town Images`), tagline *"Tradition in Every Pour. Heart in Every Cup."*, featured section with 315 Spring St and "Visit Us" CTA.
- **Menu** — Visual grid by category (Specialty Lattes, Food, Dubai Chocolates), "Local Favorite" badges on Old Town Sandwich and Dubai Chocolates, Retail Corner (Big Spoon Roasters, French press, house beans). Prices use tabular numbers.
- **Experience** — Masonry-style gallery with polaroid/fine-art framing, images from `Old Town Images`.
- **About** — Old Town identity, contact: (571) 752-6051, Oldtowncoffeeherndon@gmail.com.
- **Visit** — Hours of operation card and stylized map (315 Spring St, Herndon, VA 20170).

## Assets

Images are in `public/Old Town Images/` (copied from `./Old Town Images`). Logo is a styled text lockup (serif “Old Town” + sans “Coffee Herndon”).

## Features

- Sticky header that gains background and shrinks on scroll
- Smooth scroll (`scroll-behavior: smooth`)
- Responsive layout; menu readable on mobile
- Footer with low-opacity logo watermark
- Cormorant Garamond + Source Sans 3
