# Rahul Kumar — Developer & Data Analytics Portfolio

Personal portfolio website for **Rahul Kumar** (Web Developer · Python Developer · Data Enthusiast · AI/ML Explorer), built with React, TypeScript, Vite, Tailwind CSS v4, GSAP (ScrollTrigger), Framer Motion, Lenis, Lucide React, and Simple Icons.

## Key Features

- **Signature Scroll-Triggered Portrait Interaction**: Uses the supplied professional headshot (`public/images/rahul-profile.png`) framed in an orange circular outline with floating technology badges. Connected directly to scroll progress via GSAP ScrollTrigger for smooth rotation, subtle scaling, and parallax.
- **Interactive Technical Arsenal**: Technology logo marquee (verified Simple Icons SVG marks), interactive dual-ring orbital constellation, category tab switcher (Programming, Data Analytics, Web Development, Developer Tools, AI/ML), and subtle 3D hover cards — without fabricated skill percentages.
- **Verified Projects Showcase**: Includes all 6 featured projects plus 6 additional genuine repositories discovered on [github.com/RahulTechExplorer](https://github.com/RahulTechExplorer), with category filters, detail modals, and crisp bespoke UI previews.
- **Authentic Resume Download**: Serves the original supplied resume PDF (`public/resume/Rahul-Kumar-Resume.pdf`).
- **Complete Sections**: Preloader, sticky active-indicator Navbar, Hero, Beyond the Code (About + animated counters), Technical Arsenal (Skills), Experience timeline, Featured Projects, Certifications, Achievements & Leadership, mailto-powered Contact form, Footer, back-to-top button, and desktop-only custom cursor.
- **Performance & Accessibility**: Lenis + GSAP ticker synchronization, `prefers-reduced-motion` support, responsive desktop/tablet/mobile layouts, SEO/Open Graph metadata, and code-split production bundles.

## Local Development

```bash
npm install
npm run dev
```

## Type Checking & Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

## Deployment

This is a static Vite build outputting to `dist/`:

- **Vercel**: Import the repo, framework preset **Vite**, build command `npm run build`, output directory `dist`.
- **Netlify**: Build command `npm run build`, publish directory `dist`.
- **GitHub Pages**: Deploy `dist/` via GitHub Actions (`vite-plugin` or official `actions/deploy-pages`), setting `base` in `vite.config.ts` if hosted under a repository subpath.

## Contact

- Email: `rahul2468ji@gmail.com`
- LinkedIn: [linkedin.com/in/rahulkumarsinghsharma](https://www.linkedin.com/in/rahulkumarsinghsharma/)
- GitHub: [github.com/RahulTechExplorer](https://github.com/RahulTechExplorer)
