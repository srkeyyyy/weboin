# Weboin Homepage Design Brief

## Project Goal

Build a modern, professional home page for Weboin, a design agency serving ambitious startup and SaaS-style brands. The page should feel unique, polished, and optimized without becoming heavy or template-like.

## Direction

- Brand feel: premium, clean, modern studio.
- Audience: startups, SaaS teams, and growing digital-first companies.
- Palette: white, near-black, zinc grays, electric blue, and restrained mint accents.
- Design language: editorial layout, strong typography, clean spacing, sharp imagery, and lightweight card surfaces.
- Motion: smooth but noticeable enough to feel designed, with reduced-motion support.
- Theme: light-first interface with a manual dark mode toggle.
- Primary CTA: View Work.
- Hero tagline: Design, development, and strategy for ambitious brands.

## Page Structure

1. Hero Section
   - First-viewport brand signal with `Weboin` as the main headline.
   - Supporting tagline and short value proposition.
   - Primary CTA to portfolio and secondary CTA to contact.
   - Local generated hero background image optimized with `next/image`.
   - Blinking green agency-status dot beside the eyebrow label.

2. Services Section
   - Four focused services: UI/UX Design, Web Development, Branding, and SEO Optimization.
   - Each service card includes a lightweight inline icon, title, and short description.

3. Portfolio Section
   - Four real Weboin portfolio-inspired case study titles from Weboin's public portfolio pages:
     - Acko Paid Ads: Conversion Growth
     - Casagrand Lead Generation: Conversion Flow
     - Nithya Amirtham: Sweet Success
     - Belford England: Digital Renaissance
   - Each project uses a local generated thumbnail with `next/image`.
   - Hover states add motion without requiring extra JavaScript.

4. Contact Section
   - Name, email, and message fields.
   - Frontend validation and a success message.
   - Kept as the only Client Component so the rest of the page can stay server-rendered.

## SEO And Performance Notes

- Use App Router metadata in `app/layout.tsx`.
- Keep local images in `public/images` to avoid runtime dependency on remote image hosts.
- Use `next/image` for visual stability and optimized delivery.
- Avoid large animation libraries; use CSS transitions and keyframes.
- Respect `prefers-reduced-motion`.
- Use a small Client Component for the theme toggle and keep the main sections server-rendered where possible.

## Assumptions

- Portfolio thumbnails are generated local visuals, while titles are based on Weboin's public portfolio naming.
- The contact form is frontend-only for now and can later be connected to email, CRM, or an API route.
