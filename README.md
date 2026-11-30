# Md Fazle Azim — Web Developer & Shopify Specialist Portfolio

Black-minimalist developer portfolio built with React, Vite, Tailwind CSS, React Three Fiber (`Three.js`), GSAP ScrollTrigger, Framer Motion, Lenis, and a built-in authenticated Admin CMS.

## Local Development

```bash
npm.cmd install
npm.cmd run dev
```

## Production Build & Preview

```bash
npm.cmd run build
npm.cmd run preview
```

## Admin Authentication & Live Content/Image Editor

Click **Login** in the navbar (or **Admin Login** in the footer, or press `Ctrl+Shift+A`) to open the Admin Portal:

- **Default login (first-time setup):** `admin@fazleazim.dev` / `admin1234`
- **Custom build-time credentials (optional):** set `VITE_ADMIN_EMAIL` and `VITE_ADMIN_PASS` in `.env` before building.
- **Change password anytime:** inside Admin → **Security & Export** tab (stored as a SHA-256 hash).
- **Persistence:** Text edits save to `localStorage` and uploaded images auto-compress to WebP and persist in `IndexedDB`. Use **Export Backup JSON** to back up or transfer your content.

## Image Slots (`public/images/`)

- `nav-avatar.webp` — Navbar circular headshot (editable in Admin → Hero & Photos)
- `hero-portrait.webp` — Hero banner side portrait (editable in Admin → Hero & Photos)
- `about-portrait.webp` — About section portrait (editable in Admin → Hero & Photos)
- `project-khamarbari.webp` — Khamar Bari live site screenshot (`https://khamarbari-e49d.vercel.app/`, editable in Admin → Projects)

## Deploy to Vercel / Netlify

- **Vercel:** Import `fazleazim48-commits/azim-portfolio` — Vite preset auto-detected (`npm run build`, output `dist`).
- **Netlify:** Build command `npm run build`, publish directory `dist` (or drag `dist/` to Netlify Drop).
