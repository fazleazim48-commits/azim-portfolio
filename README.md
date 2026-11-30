# Md Fazle Azim — Web Developer & Shopify Specialist Portfolio

Single-page developer portfolio built with React, Vite, Tailwind CSS, React Three Fiber (`Three.js` + `@react-three/drei`), GSAP ScrollTrigger, Framer Motion, and Lenis.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Preview

```bash
npm run build
npm run preview
```

## Deploy to Vercel / Netlify

- **Vercel:** Import the repository; framework preset is auto-detected as `Vite`, build command `npm run build`, output directory `dist`. No extra configuration required.
- **Netlify:** Connect repository; build command `npm run build`, publish directory `dist`. No extra configuration required.

## Placeholder Replacement Checklist

Search for `REPLACE:` across `src/data.js` and components, and swap the following items before publishing:

- [ ] **Email address** in `src/data.js` (`CONTACT_INFO.email` and `CONTACT_INFO.emailHref`, e.g. `mailto:you@domain.com`)
- [ ] **GitHub profile URL** in `src/data.js` (`CONTACT_INFO.githubLabel` and `CONTACT_INFO.githubHref`)
- [ ] **Contact form endpoint** in `src/data.js` (`SITE_CONFIG.formspreeEndpoint` — create a Formspree form or wire EmailJS in `src/components/Contact.jsx`)
- [ ] **CV PDF file** at `public/cv.pdf` (replace the placeholder PDF with your real CV)
- [ ] **Navbar circular headshot** at `public/images/nav-avatar.webp` (1:1 ratio, ~80x80+ WebP)
- [ ] **About section portrait** at `public/images/about-portrait.webp` (separate image/crop from the navbar headshot)
- [ ] **Project card mockups (3 unique WebP files)**:
  - `public/images/project-shopify-main.webp`
  - `public/images/project-agri.webp`
  - `public/images/project-fitness.webp`
- [ ] **Shopify modal carousel screenshots (3 unique WebP files)**:
  - `public/images/shopify-slide-1.webp`
  - `public/images/shopify-slide-2.webp`
  - `public/images/shopify-slide-3.webp`
- [ ] **Project live & repo links** in `src/data.js` (`Smart Agriculture Platform` and `Fitness Tracker (MERN)` `[LIVE URL]` and `[GITHUB URL]`)
- [ ] **Testimonials (optional)**: replace `TESTIMONIALS_PLACEHOLDER` in `src/data.js` with real verified quotes and set `SHOW_TESTIMONIALS = true`
