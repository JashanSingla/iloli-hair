<p align="center">
  <a href="https://iloli-hair.com/">
    <img src="public/images/ogp.png" alt="ILOLI HAIR — https://iloli-hair.com/" width="760" />
  </a>
</p>

<h1 align="center">ILOLI HAIR</h1>

<p align="center">
  <strong>The complete source code behind <a href="https://iloli-hair.com/">iloli-hair.com</a> — perfectly replicated.</strong>
</p>

<p align="center">
  <a href="https://iloli-hair.com/"><img alt="Live site" src="https://img.shields.io/badge/live-iloli--hair.com-8a8a8a?style=flat-square&logo=googlechrome&logoColor=white"></a>
  <a href="https://nextjs.org/"><img alt="Next.js 16.5" src="https://img.shields.io/badge/Next.js-16.5-000000?style=flat-square&logo=nextdotjs&logoColor=white"></a>
  <a href="https://react.dev/"><img alt="React 19.3" src="https://img.shields.io/badge/React-19.3-087EA4?style=flat-square&logo=react&logoColor=white"></a>
  <a href="https://www.typescriptlang.org/"><img alt="TypeScript 5.9" src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white"></a>
  <a href="https://tailwindcss.com/"><img alt="Tailwind CSS 4.3" src="https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white"></a>
  <a href="https://motion.dev/"><img alt="Framer Motion 15" src="https://img.shields.io/badge/Framer_Motion-15-0055FF?style=flat-square&logo=framer&logoColor=white"></a>
  <a href="https://pixijs.com/"><img alt="PixiJS 5.3" src="https://img.shields.io/badge/PixiJS-5.3-E72264?style=flat-square&logo=pixijs&logoColor=white"></a>
</p>

<p align="center">
  <a href="https://iloli-hair.com/">Live website</a> ·
  <a href="#getting-started">Getting started</a> ·
  <a href="#project-structure">Project structure</a> ·
  <a href="#editing-content">Editing content</a> ·
  <a href="#how-the-motion-works">How the motion works</a>
</p>

---

> **Live site:** **[https://iloli-hair.com/](https://iloli-hair.com/)**
>
> This repository is a faithful, full-code replication of the live ILOLI HAIR website. Every page, section, animation, style, asset, and line of copy has been reproduced one-to-one — running this project gives you exactly the site that is live at **iloli-hair.com**.

## About

**ILOLI HAIR** is a hair salon in Gifu, Japan. The site is a single-page, Japanese-first experience built around a cinematic intro, a full-screen slideshow, and WebGL image-displacement transitions that reveal each section as you scroll.

> 私達にできることは、常に美を追求し、お客様の美しく在りたいという願いを叶えること。
> お客様の色と私達の色が、このサロンで色とりどり、美しく輝くように。
> スタッフ一人一人が真剣に美に向き合い、最高の技術・知識を提供します。

*What we can do is always pursue beauty and make our guests' wish to stay beautiful come true. May our guests' colors and ours shine brightly, in every hue, in this salon. Every member of our staff faces beauty seriously and offers the finest skill and knowledge.*

| | |
|---|---|
| **Address** | 〒501-6104 岐阜市柳津町本郷 3-187-1, Gifu, Japan |
| **Tel** | 058-260-8220 |
| **Open** | 9:00 – 19:00 · last reception: cut 19:00 / perm 18:00 |
| **Closed** | Mondays · 1st & 3rd Tuesdays |
| **Reservations** | [Hot Pepper Beauty](https://beauty.hotpepper.jp/CSP/bt/reserve/?storeId=H000480990) |

## Tech stack

| Layer | Technology |
|---|---|
| Framework | **Next.js 16.5** — App Router, Turbopack, Cache Components, partial prefetching |
| UI | **React 19.3** + **TypeScript 5.9** (strict) |
| Styling | **Tailwind CSS 4.3** + a hand-authored site stylesheet (`app/site.css`) |
| Motion | **Framer Motion 15** for the intro mask and UI transitions |
| Image effects | **PixiJS 5.3** with a custom WebGL displacement engine |
| Typography | **EB Garamond** loaded via `next/font/google` |
| Linting | **ESLint 10** + `eslint-config-next` |

## What's inside

| # | Section | Component | Content |
|---|---|---|---|
| — | Intro | `IntroMask` | Logo preloader that waits for fonts and imagery before revealing the site |
| — | Hero | `FirstView` | Full-screen slideshow of five photographs with displacement transitions |
| 1 | Concept | `Concept` | The salon's philosophy alongside a displacement-revealed photo |
| 2 | Features | `Features` | Space, order-made treatment & aroma head spa, technique, and the "dream shampoo" facility |
| — | Eyecatch | `Eyecatch` | Full-width interstitial image |
| 3 | Menu | `Menu` | Cut, Color, Other, Treatment, Perm, Spa & Esthe price lists |
| 4 | Staff | `Staff` | Three stylists with portraits and profiles |
| 5 | Access | `Access` | Address, opening hours, phone, and an embedded Google Map |
| — | Asides | `Asides` | Blog, Styling, and Instagram cards |
| — | Footer | `Footer` | Salon details and copyright |

**Highlights**

- Cinematic logo intro that waits for `document.fonts.ready` and every preloaded image.
- WebGL slideshow hero with a displacement shader driven by PixiJS.
- Scroll-triggered displacement reveals on every image section.
- Custom anchor smooth scrolling (750 ms, `easeOutExpo`) with responsive offsets.
- Slide-out navigation with a persistent reservation call-to-action.
- Fully data-driven content: navigation, features, menus, staff, links, and map data live in one file.
- Japanese-first, fully responsive layout; touch devices get a dedicated `touch` class.
- SEO metadata, Open Graph tags, and a production `metadataBase` for `https://iloli-hair.com/`.

## Getting started

**Requirements:** Node.js **>= 20.9** (required by Next.js 16) and npm.

```bash
git clone https://github.com/JashanSingla/iloli-hair.git
cd iloli-hair
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server with Turbopack |
| `npm run build` | Create the production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Project structure

```
.
├── app/
│   ├── layout.tsx          # Root layout, SEO metadata, EB Garamond font
│   ├── page.tsx            # Renders the single-page site
│   ├── globals.css         # Base / reset styles
│   └── site.css            # Complete site stylesheet
├── components/
│   ├── Site.tsx            # Page shell: preloading, intro, section order
│   ├── IntroMask.tsx       # Logo preloader
│   ├── Header.tsx          # Fixed header, slide-out nav, reserve CTA
│   ├── FirstView.tsx       # Hero slideshow
│   ├── Concept.tsx         # Section 1 — Concept
│   ├── Features.tsx        # Section 2 — Features
│   ├── Eyecatch.tsx        # Full-width interstitial image
│   ├── Menu.tsx            # Section 3 — Menu / price lists
│   ├── Staff.tsx           # Section 4 — Staff
│   ├── Access.tsx          # Section 5 — Access / Google Map
│   ├── Asides.tsx          # Blog, Styling, Instagram cards
│   ├── Footer.tsx          # Footer
│   ├── GradientBar.tsx     # Signature rainbow gradient accent
│   └── SectionLabel.tsx    # Numbered section headings
├── hooks/
│   ├── useScrollFx.ts      # Scroll-appearance detection (.scrollFx)
│   ├── useDisplacement.ts  # Lazily boots a PixiJS displacement image
│   └── useFxSection.ts     # Combines scroll detection + displacement reveal
├── lib/
│   ├── content.ts          # All copy, menus, staff, links, and map data
│   ├── displacement.ts     # PixiJS displacement & slideshow engine
│   ├── smoothScroll.ts     # Custom anchor smooth scrolling
│   └── tween.ts            # Minimal tween helper + easeOutExpo
└── public/images/          # Photography, logo, labels, noise, OGP image
```

## Editing content

Nearly everything visible on the page is defined in **[`lib/content.ts`](lib/content.ts)**:

- `navItems` — header navigation and section anchors
- `reserveUrl` — Hot Pepper reservation link
- `features` — the four feature blocks (copy + images)
- `menuBlocks` — every price list and menu section
- `staff` — stylist names, photos, and profiles
- `asides` — Blog / Styling / Instagram cards
- `mapEmbedUrl` and `mapUrl` — Google Maps embed and link

Images live in `public/images/`. The site metadata (title, description, Open Graph, canonical domain) is defined in `app/layout.tsx`.

## How the motion works

- **Intro** — `Site.tsx` preloads every image and waits for `document.fonts.ready`, then adds `open` after 500 ms. `IntroMask` slides the logo away while the hero starts 1.5 s later.
- **Hero slideshow** — five photos cycle every 8 s through a PixiJS displacement filter with a distortion strength of `2500`.
- **Section reveals** — `useScrollFx` reveals a section once its top passes the viewport threshold (half the viewport, tightened to a quarter after the initial layout/resize). `useFxSection` then starts a `1500`-strength displacement transition on the image.
- **Smooth scroll** — anchor clicks are intercepted and tweened over 750 ms with `easeOutExpo`, using a 120 px desktop offset and a 20 px mobile offset.
- **Navigation** — the fixed header switches states on scroll; the slide-out menu and intro animations are driven by Framer Motion.

## Deployment

```bash
npm run build
npm run start
```

Deploy to any platform that supports Next.js 16 (for example Vercel) and point the domain **iloli-hair.com** at it. The production domain is already configured as `metadataBase` in `app/layout.tsx`.

## Links

- **Website:** [https://iloli-hair.com/](https://iloli-hair.com/)
- **Reservations:** [Hot Pepper Beauty](https://beauty.hotpepper.jp/CSP/bt/reserve/?storeId=H000480990)
- **Blog:** [beauty.hotpepper.jp/slnH000480990/blog](https://beauty.hotpepper.jp/slnH000480990/blog/)
- **Styling:** [beauty.hotpepper.jp/slnH000480990/style](https://beauty.hotpepper.jp/slnH000480990/style/)
- **Instagram:** [@\_\_iloli.hair\_\_](https://www.instagram.com/__iloli.hair__/)
- **Google Maps:** [View on Google Map](https://goo.gl/maps/3tVaYJDV2Q4htBRY8)

## Credits

All salon content, photography, logo, and branding are the property of **ILOLI HAIR**.
Website code replicated and maintained by [@JashanSingla](https://github.com/JashanSingla).

<p align="center"><sub>Built with Next.js, React, Tailwind CSS, Framer Motion, and PixiJS.</sub></p>
