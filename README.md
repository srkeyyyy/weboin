
# Weboin Design Agency Homepage

Modern landing page for Weboin, built with the Next.js App Router. The page includes a hero, services, portfolio, and contact section with responsive styling, SEO metadata, lightweight animations, and optimized local imagery.

## Tech Stack

- Next.js 16 with App Router
- React 19
- TypeScript
- Tailwind CSS 4
- `next/image` for local visual assets

## Getting Started

Install dependencies:

```bash
npm install
```

Run the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

Build for production:

```bash
npm run build
```

Run linting:

```bash
npm run lint
```

## Folder Structure

```text
app/
  components/
    ContactSection.tsx
    HeroSection.tsx
    PortfolioSection.tsx
    ServicesSection.tsx
    SiteHeader.tsx
  globals.css
  layout.tsx
  page.tsx
docs/
  design-brief.md
public/
  images/
```

## Features

- Four required homepage sections.
- Separate functional components for each section.
- SEO metadata in `app/layout.tsx`.
- Responsive layout for mobile and desktop.
- Manual light/dark theme toggle.
- Frontend contact form validation with success state.
- Local generated images for fast, stable rendering.
- CSS animations with reduced-motion support.

## Assumptions

- The contact form is frontend-only in this version.
- Portfolio titles are based on Weboin's public portfolio naming, while thumbnails are local generated visuals for this build.
