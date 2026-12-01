# 🌿 Personal Engineering Portfolio — Aprajita Kashyap

A modern, high-performance, and visually engaging personal portfolio website built with **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

🔗 **Live Demo**: [https://personalportfolio.aprajitaworks.workers.dev](https://personalportfolio.aprajitaworks.workers.dev)

Designed with a warm earthy aesthetic (minimalist meets maximalist elegance), custom typography (Outfit, Inter, and Cormorant Garamond), smooth micro-interactions, and responsive components.

---

## ✨ Features

- **⚡ Modern Tech Stack**: Powered by Next.js 15 App Router and React 19 for speed and performance.
- **🎨 Terracotta Studio Design System**: Warm sand and cream surfaces, burnt-terracotta accents, subtle paper grain, and editorial Cormorant serif headings.
- **👑 Editorial Masthead**: Two-tier sticky header with a utility rail, numbered navigation, availability status, and a scroll progress line.
- **🧭 Full-Screen Mobile Menu**: Numbered serif index, direct email/location, social links, and resume request.
- **📐 Structured Homepage**: Overture hero with stats, About/toolkit bento, alternating project spreads, experience ledger, and a full-bleed terracotta contact block.
- **🚀 Full-Viewport Hero Section**: Highlighting engineering profile, availability status badge, sketch portrait, and quick CTA actions.
- **🔄 Infinite Tech Stack Marquee**: Continuous smooth scrolling marquee showcasing technical capabilities.
- **⭐ Featured Flagship Showcase & Gallery**: Browser-framed flagship preview, interactive cards with hover affordances, tech tags, and repository links.
- **💼 Interactive Career Timeline**: Experience section detailing engineering roles, skills, and contributions.
- **🎓 Recognition & Education**: Published research and degree milestones presented as editorial cards.
- **📬 Conversion-Focused Contact**: Two-column layout with copy-email, visible form labels, and clear expectations.
- **📬 Contact & Collaboration Section**: Form for messages, status indication, and direct email connection.
- **📱 Fully Responsive & Accessible**: Optimized for mobile, tablet, and desktop viewports with reduced-motion support.
- **🔒 Hardened by Default**: Strict security headers (CSP, HSTS, frame denial, permissions policy) on both worker responses and static assets.
- **⚡ Optimised Delivery**: Pre-generated responsive AVIF/WebP hero portrait (no runtime transform on the LCP path), Cloudflare image optimisation for project covers, a trimmed Framer Motion runtime, and edge-cached static assets.

---

## 🛠️ Tech Stack

| Category | Technology |
| :--- | :--- |
| **Framework** | [Next.js 15](https://nextjs.org/) (App Router) |
| **Library** | [React 19](https://react.dev/) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS 3](https://tailwindcss.com/) + Custom CSS Variables |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) |
| **Fonts** | Google Fonts (`Outfit`, `Inter`, `Cormorant Garamond`) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **UI Components** | Radix UI Slot, Class Variance Authority (`cva`), `clsx`, `tailwind-merge` |

---

## 📁 Project Structure

```text
PersonalPortfolio/
├── docs/                   # Design and product specifications
├── public/                 # Static assets (images, avatar, resume)
├── src/
│   ├── app/                # Next.js App Router (layout, global styles, root page)
│   ├── components/         # Reusable React components
│   │   ├── common/         # Container, Section, Heading, Cursor, Motion
│   │   ├── layout/         # Navbar, MobileMenu, Footer
│   │   ├── sections/       # Hero, TechMarquee, About, SelectedWork, Experience, Recognition, Contact
│   │   └── ui/             # Radix & primitive UI components (Button, Cards, etc.)
│   ├── config/             # Site configuration, SEO & navigation settings
│   ├── data/               # Project data, experience, technologies, and achievements
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility functions (`cn`, helper logic)
│   ├── styles/             # Global CSS and Tailwind directives (`globals.css`)
│   └── types/              # TypeScript interface definitions
├── package.json            # Project dependencies & scripts
├── tailwind.config.ts      # Tailwind CSS configuration
└── tsconfig.json           # TypeScript configuration
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have **Node.js 18.x** or higher and **npm** installed on your system.

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/aprajitakashyap/PersonalPortfolio.git
   cd PersonalPortfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **View in Browser**:
   Open [http://localhost:3000](http://localhost:3000) to view the live portfolio.

---

## 📜 Available Scripts

In the project directory, you can run:

- `npm run dev`: Runs the app in development mode with Hot Module Replacement (HMR).
- `npm run build`: Builds the application for production to the `.next` folder.
- `npm run start`: Starts the production server after building.
- `npm run lint`: Runs Next.js ESLint checker for code quality and syntax errors.

---

## 📈 Core Web Vitals

Measured against the live deployment (`https://aprajitakashyap.com`) with a
mobile profile (390 px viewport, 4× CPU throttling, Slow 4G):

| Metric | Result |
| :--- | :--- |
| First Contentful Paint | 1.1 s |
| Largest Contentful Paint | 1.1 s |
| Cumulative Layout Shift | 0.003 |
| Total Blocking Time | 0–264 ms* |
| Time to First Byte | 32–127 ms |
| Total transfer | ~423 KB |

\* 0 ms on repeat views; the first view includes Cloudflare Web Analytics.

Desktop Lighthouse (live): **100 Performance · 100 Accessibility · 100 Best Practices · 100 SEO**.

Zone hardening enabled: **Always Use HTTPS**, **minimum TLS 1.2**, **TLS 1.3**.

The hero portrait is served from static variants in `public/images/hero-*`
(AVIF + WebP), preloaded in `<head>`, so it never waits on a runtime image
transform. After changing `public/images/ExtractedmyPhoto.webp`, regenerate
them with:

```bash
npm run optimize:hero
```

---

## ☁️ Deployment

The site is deployed to Cloudflare Workers through OpenNext:

```bash
npx wrangler login   # once
npm run deploy       # builds and deploys
```

Recommended one-time Cloudflare settings:

- Add a **Cache Rule** for `aprajitakashyap.com/` with *Cache eligibility: Eligible for cache* so the prerendered HTML is served from the edge. Worker responses are not cached by default. HTML is sent with `s-maxage=300, stale-while-revalidate=86400`, so edge copies refresh within five minutes (and a deploy can be purged manually for instant updates).
- Keep **Managed robots.txt** enabled if you want Cloudflare's AI-crawler rules; the app also ships `robots.ts` and `sitemap.ts`.
- Verify the `IMAGES` binding is enabled (it powers Next.js image optimisation).

Static assets in `public/` are deployed from the local working tree, so make sure `public/images/*.webp` and `public/projects/*.webp` exist before deploying.

---

## 👤 Author

**Aprajita Kashyap**
- GitHub: [@aprajitakashyap](https://github.com/aprajitakashyap)
- LinkedIn: [Aprajita Kashyap](https://linkedin.com/in/aprajitakashyap)
- Email: [aprajitaworks@gmail.com](mailto:aprajitaworks@gmail.com)

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
