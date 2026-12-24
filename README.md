# Karel Jeffrey J — Portfolio

A world-class personal portfolio website with Apple-inspired design language. Built with Next.js, Framer Motion, Lenis smooth scroll, and subtle Three.js backgrounds.

## Design

- **Theme:** Pure black (#000000) with white accents and glassmorphism
- **Typography:** SF Pro Display (system) with Inter fallback
- **Animations:** Spring-based, 60fps, Apple-like easing
- **Effects:** Magnetic buttons, custom cursor, particle background, frosted glass cards

## Tech Stack

- Next.js 15 (App Router)
- React 19 + TypeScript
- Tailwind CSS 4
- Framer Motion
- Lenis Smooth Scroll
- GSAP (available for extended animations)
- Three.js + React Three Fiber
- React Icons

## Getting Started

### Prerequisites

- Node.js 18.18+ (recommended: 20+)
- npm, yarn, or pnpm

### Installation

```bash
cd Projects/karel-jeffrey-portfolio
npm install
```

### Add Your Resume

Place your resume PDF at:

```
public/resume.pdf
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles, glass utilities
│   ├── layout.tsx           # Root layout + SEO metadata
│   └── page.tsx             # Home page entry
├── components/
│   ├── background/          # Particles, blobs, Three.js
│   ├── layout/              # Navbar, Footer, Loader, Cursor
│   ├── sections/            # All page sections
│   ├── ui/                  # Reusable UI components
│   └── PortfolioPage.tsx    # Main page composition
├── data/
│   └── portfolio.ts         # All content data
├── hooks/
│   └── useScrollDirection.ts
└── lib/
    └── utils.ts             # cn(), spring configs
```

## Sections

1. **Hero** — Animated name reveal, typing roles, CTAs
2. **About** — Profile, bio, animated statistics
3. **Education** — Timeline layout
4. **Experience** — Glass cards with responsibilities
5. **Skills** — Animated progress circles
6. **Projects** — Premium project cards with images
7. **Internship** — Elevate Labs highlight
8. **Achievements** — Animated timeline
9. **Certificates** — Apple Wallet-style cards
10. **Resume** — Download section
11. **Contact** — Glass contact card

## Special Features

- Apple-style loading screen with KJ initials
- Hide-on-scroll-down / show-on-scroll-up navbar
- Custom glow cursor (desktop)
- Reading progress bar
- Back to top button
- Scroll reveal animations
- Magnetic buttons with ripple effect
- Card tilt on mouse movement

## Customization

Edit content in `src/data/portfolio.ts` — all personal info, projects, experience, and certificates are centralized there.

Update project images by changing the `image` URLs in the projects array, or add local images to `public/projects/`.

## Deployment

Deploy to [Vercel](https://vercel.com) for optimal Next.js performance:

```bash
npm run build
```

Or connect your GitHub repository to Vercel for automatic deployments.

## License

Private — © Karel Jeffrey J
