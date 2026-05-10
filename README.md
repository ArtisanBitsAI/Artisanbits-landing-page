# ArtisanBits.ai — Marketing Site

Static marketing site for **ArtisanBits AI** — an AI consultancy for HVAC, plumbing, electrical,
lawn care, restaurants, and small professional offices.

Built with [Astro](https://astro.build) + Tailwind CSS. Deploys cleanly to Netlify (preferred) or
SiteGround (manual upload fallback).

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs static site to dist/
npm run preview    # serve the built site locally
```

Requirements: Node.js 20+.

---

## Project structure

```
.
├── public/                 # Static assets served at /
│   ├── favicon.svg
│   ├── og-image.svg        # 1200x630 OG share image (placeholder)
│   └── robots.txt
├── src/
│   ├── components/         # All section + UI components
│   │   ├── Nav.astro
│   │   ├── Footer.astro
│   │   ├── Hero.astro
│   │   ├── About.astro
│   │   ├── Services.astro
│   │   ├── HowItWorks.astro
│   │   ├── WhoWeHelp.astro
│   │   ├── Pricing.astro
│   │   ├── FAQ.astro
│   │   ├── Contact.astro
│   │   └── CTAButton.astro
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro     # Homepage (composes all sections)
│   │   ├── 404.astro
│   │   ├── privacy.astro
│   │   └── terms.astro
│   └── styles/
│       └── global.css      # Tailwind base + design tokens
├── astro.config.mjs
├── tailwind.config.cjs
├── netlify.toml
├── package.json
└── README.md
```

---

## Where to edit each section

| Section            | File |
|--------------------|------|
| Page meta / SEO    | `src/layouts/BaseLayout.astro` |
| Navigation         | `src/components/Nav.astro` |
| Hero / headline    | `src/components/Hero.astro` |
| About + founder    | `src/components/About.astro` |
| Service cards      | `src/components/Services.astro` |
| How It Works steps | `src/components/HowItWorks.astro` |
| Industry segments  | `src/components/WhoWeHelp.astro` |
| Pricing tiers      | `src/components/Pricing.astro` |
| FAQ entries        | `src/components/FAQ.astro` |
| Contact form / booking | `src/components/Contact.astro` |
| Footer             | `src/components/Footer.astro` |

### Updating the booking link

Open `src/components/Contact.astro` and replace the `bookingUrl` constant near the top. To embed
Cal.com or Calendly instead of a button, replace the contents of `<div id="booking-embed">` with
the provider's embed snippet (instructions are in a comment in that file).

### Updating the contact form

The form is wired for **Netlify Forms** out of the box — no backend required. Netlify auto-detects
the form because of the `data-netlify="true"` attribute and the hidden `<form>` element in
`src/pages/index.astro`. Form submissions appear in your Netlify dashboard under
**Forms → Submissions**.

For SiteGround or any non-Netlify host, swap the form `action` to a service like
[Formspree](https://formspree.io) (a comment in `Contact.astro` shows where).

### Enabling analytics

`BaseLayout.astro` has a commented-out block near the top of `<head>` for Plausible and Fathom.
Uncomment whichever you choose and fill in your domain / site ID. No cookies, no GDPR banner needed.

---

## Design tokens

Color palette and fonts live in `tailwind.config.cjs`:

| Token        | Value      | Tailwind class |
|--------------|------------|----------------|
| Background   | `#0E1116`  | `bg-bg`        |
| Surface      | `#171B22`  | `bg-surface`   |
| Text         | `#F2EFE9`  | `text-text`    |
| Text muted   | `#9CA3AF`  | `text-text-muted` |
| Amber accent | `#E89F2D`  | `text-amber`, `bg-amber` |
| Sage accent  | `#7BA098`  | `text-sage`    |
| Border       | `#262B34`  | `border-border` |

Fonts: **Fraunces** (display) + **Inter** (body), loaded from Google Fonts in `BaseLayout.astro`.

---

## Deployment

### Option A — Netlify (recommended)

1. Push this repo to GitHub.
2. Sign in at [netlify.com](https://netlify.com), click **Add new site → Import an existing project**.
3. Connect GitHub and pick `artisanbits-landing-page` (or whatever you named the repo).
4. Netlify auto-detects the settings from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: 20
5. Click **Deploy site**. First deploy takes ~1 minute.
6. **Custom domain** — Site settings → Domain management → Add custom domain `artisanbits.ai`.
   - Easiest: switch nameservers to Netlify's (registrar → DNS settings).
   - Or keep your DNS provider and add a CNAME pointing the apex/`www` to the Netlify subdomain.
7. SSL is auto-provisioned via Let's Encrypt within a few minutes. Done.

Every `git push` to the main branch triggers an automatic rebuild and deploy. Pull requests get
preview deploys at unique URLs.

**Contact form:** works automatically. Submissions appear in **Forms → contact → Submissions**.
Configure email notifications under **Forms → Settings & usage → Form notifications**.

### Option B — SiteGround (manual upload fallback)

1. Build locally: `npm run build`. This produces a `dist/` folder.
2. Log into SiteGround → Site Tools → **File Manager**.
3. Navigate to `public_html` (or the directory mapped to `artisanbits.ai`).
4. **Back up first.** Download anything currently there before making changes.
5. Empty `public_html` (or move contents to a backup folder).
6. Upload the entire contents of your local `dist/` folder into `public_html`.
   - Drag-and-drop in File Manager works for small uploads.
   - For larger or repeated uploads, use FTP (FileZilla works well). Get FTP credentials from
     Site Tools → Site → **FTP Accounts**.
7. Visit `artisanbits.ai` — you should see the new site.
8. SSL: usually already enabled. If not, Site Tools → Security → **SSL Manager** → Let's Encrypt.

**Important caveats for SiteGround:**
- **Contact form will not work** out of the box. Options:
  - **(a) Formspree (free tier):** Set `action="https://formspree.io/f/YOUR_ID"` and
    `method="POST"` on the form in `Contact.astro`. Remove the Netlify-specific attributes.
  - **(b) PHP handler:** A small PHP script in `public_html` can accept POST and send via
    `mail()`. Available on request.
  - **(c) Mailto fallback:** Replace the form with a `mailto:matt@artisanbits.ai` link.
- Every content change requires a local rebuild + re-upload. No automatic deploy.
- Performance is fine but slower than Netlify globally (single data center vs. global CDN).

---

## Adding a blog later (Astro Content Collections)

When you're ready to add `/blog`:

1. Create `src/content/config.ts`:
   ```ts
   import { defineCollection, z } from 'astro:content';
   const blog = defineCollection({
     schema: z.object({
       title: z.string(),
       description: z.string(),
       pubDate: z.coerce.date(),
       draft: z.boolean().default(false),
     }),
   });
   export const collections = { blog };
   ```
2. Add Markdown posts in `src/content/blog/your-post.md` with frontmatter matching the schema.
3. Create `src/pages/blog/index.astro` to list posts and `src/pages/blog/[...slug].astro` to render
   each one. Follow the [Astro Content Collections guide](https://docs.astro.build/en/guides/content-collections/).
4. Posts are automatically included in the sitemap thanks to `@astrojs/sitemap`.

---

## Accessibility & performance notes

- All interactive elements are keyboard-focusable; focus rings use the amber accent.
- Skip-to-content link at the top of every page.
- Hero copy honors `prefers-reduced-motion`.
- Fonts use `font-display: swap` via Google Fonts.
- No client-side framework JS in the critical path — only a small inline IntersectionObserver
  for scroll reveals.
- Images are SVG placeholders for now; replace with optimized assets when ready.

Target: Lighthouse 95+ across Performance, Accessibility, Best Practices, SEO.

---

## Brand voice cheat sheet

> "A small shop that helps small shops."

- Plain, specific, slightly understated.
- Trade publication tone, not Silicon Valley.
- No "transformative solutions", no "synergy", no AI hype.
- Always proudly local (Northern Kentucky).
- When in doubt: shorter sentences, concrete dollar amounts, specific tools by name.
