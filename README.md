# Lyron Tome — Portfolio

Personal portfolio built with **Nuxt 4**, **Vue 3**, **TypeScript** and **Tailwind CSS v4**, statically generated for fast, free hosting.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

> On Windows PowerShell, if `npm` is blocked by the execution policy, use `npm.cmd` instead.

## Editing content

All text lives in [`app/data/resume.ts`](app/data/resume.ts) — experience, skills, stats, expertise and contact info.

- **Photo:** put an image in `public/` (e.g. `public/photo.jpg`) and set `profile.photo = '/photo.jpg'`.
- **Socials:** uncomment / add entries in `profile.socials` (GitHub, LinkedIn) to show buttons in the Contact section.
- **Availability badge:** toggle `profile.available`.

## Build & deploy

```bash
npm run generate   # static site output in .output/public
npm run preview    # preview the production build locally
```

Deploy `.output/public` to any static host — Netlify, Vercel, Cloudflare Pages or GitHub Pages. Netlify and Vercel auto-detect Nuxt, so you can also just connect the repository.

## Structure

```
app/
├─ app.vue                 # page layout + SEO meta
├─ assets/css/main.css     # Tailwind v4 theme, utilities, animations
├─ components/             # Hero, About, Expertise, Experience, Skills, Contact…
├─ data/resume.ts          # all portfolio content
└─ plugins/reveal.ts       # v-reveal scroll animation directive
public/favicon.svg
```
