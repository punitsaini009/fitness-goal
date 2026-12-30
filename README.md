# GOAL FITNESS — Home Training & Freelancing

A modern, dark-athletic, multi-page fitness website built with **Next.js App Router**, **React**, **TypeScript**, **CSS Modules**, **Custom CSS Variables**, **Framer Motion**, and **Lucide React** (zero Tailwind CSS, zero backend/database).

---

## Quick Start (Local Development)

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Quality Checks

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

---

## Project Structure

```text
src/
  app/
    page.tsx                          # Homepage (all 14 sections)
    layout.tsx                        # Fonts, MotionConfig, Navbar, Footer, Floating WhatsApp
    sitemap.ts                        # Dynamic XML sitemap
    robots.ts                         # Robots.txt rules
    not-found.tsx                     # Custom 404 page
    about/page.tsx
    training/
      page.tsx                        # Services & Programmes index
      [slug]/page.tsx                 # Dynamic page per training service (6 routes)
      programmes/[slug]/page.tsx      # Dynamic page per programme (6 routes)
    exercises/
      page.tsx                        # Age-wise overview + interactive search/filter
      [category]/page.tsx             # Dedicated page per age category (5 routes)
    trainers/page.tsx
    pricing/page.tsx
    gallery/page.tsx
    contact/page.tsx
    privacy-policy/page.tsx
    terms/page.tsx
  components/
    layout/                           # Navbar, MobileMenu, Footer, PageHero
    sections/                         # Hero, About, Services, Programmes, ExerciseLibrary, ExerciseExplorer, HowItWorks, Trainers, Pricing, WhyChooseUs, Gallery, Testimonials, FAQ, FinalCTA
    ui/                               # Button, SectionHeading, Reveal, BrandMark, WhatsAppButton, Accordion, ContactLinks
  data/                               # Single source of truth for ALL content & placeholders
    siteConfig.ts
    navigation.ts
    services.ts
    programmes.ts
    exercises.ts
    trainers.ts
    pricing.ts
    gallery.ts
    testimonials.ts
    faqs.ts
    homepage.ts
  styles/
    variables.css                     # Brand colors, typography, spacing, motion tokens
    globals.css                       # Resets, surface rhythm helpers, focus states, reduced motion
    subpages.module.css               # Shared editorial layouts for inner & legal pages
  types/
    index.ts                          # TypeScript interfaces
public/
  images/
    hero/
    training/
    exercises/
    trainers/
    gallery/
    backgrounds/
    logo-placeholder.svg
```

---

## How to Update Content (No Redesign Needed)

### 1. Update WhatsApp, Instagram, Email & Site URL
Open `src/data/siteConfig.ts` and replace the placeholder values:
- `siteUrl` — your final Vercel or custom domain URL (used for canonical URLs, sitemap & robots.txt).
- `contact.whatsappNumber` — digits only with country code, e.g. `"919876543210"` (no `+` or spaces).
- `contact.whatsappDisplay` — readable number shown on the Contact page.
- `contact.instagramUrl` & `contact.instagramHandle`.
- `contact.email`.
- `contact.locationPlaceholder` & `contact.availabilityPlaceholder`.

Every button, Navbar CTA, Mobile Menu link, Footer link, Pricing button, and Floating WhatsApp button reads from `siteConfig.ts` automatically.

### 2. Replace the Logo
Replace `public/images/logo-placeholder.svg` with your final SVG/PNG logo, then update `src/components/ui/BrandMark.tsx` to render `<Image src={siteConfig.logoPath} ... />`.

### 3. Add or Update Exercises
Edit `src/data/exercises.ts`. Add a new object inside the `exercises` array with:
- `id`, `name`, `category` (`"kids" | "teens" | "young-adults" | "adults" | "seniors"`), `subCategory`, `description`, `instructions[]`, `difficulty`, `safetyInfo`, `duration`, `equipment`, `image`, `imageAlt`.

### 4. Add Real Trainers
1. Place trainer portrait photos inside `public/images/trainers/`.
2. Edit `src/data/trainers.ts` with verified names, roles, bios, specialisations, certifications, experience, social URLs, and set `isPlaceholder: false`.

### 5. Update Pricing & Packages
Edit `src/data/pricing.ts` — update `pricePlaceholder`, `billingNote`, `duration`, `features`, and set `isPlaceholder: false`.

### 6. Publish Verified Testimonials
Edit `src/data/testimonials.ts` — replace placeholder slots with genuine feedback (with client permission), set `isPlaceholder: false`, and flip `showPublicTestimonials` to `true`.

### 7. Replace or Add Gallery / Service Images
Save compressed images under `public/images/gallery/`, `public/images/training/`, or `public/images/exercises/` and reference their path inside `src/data/gallery.ts`, `src/data/services.ts`, or `src/data/exercises.ts`. Next.js Image automatically serves optimized AVIF/WebP formats.

### 8. Add New Services or Pages
- **New service**: Add an entry to `trainingServices` in `src/data/services.ts`. The page `/training/<slug>` is generated automatically via `generateStaticParams`.
- **New page**: Create `src/app/<route>/page.tsx` and optionally add its link in `src/data/navigation.ts`.

---

## Deployment to Vercel

1. Push this repository to GitHub / GitLab / Bitbucket.
2. Import the project in [Vercel](https://vercel.com/).
3. Keep default Next.js build settings (`npm run build`).
4. Deploy — no environment variables, database, or backend services are required.
5. After deployment, update `siteUrl` inside `src/data/siteConfig.ts` to your live domain and redeploy so `sitemap.xml` and canonical URLs point to your production domain.

---

## Checklist of Placeholders to Replace Before Launch

- [x] Official WhatsApp number (`+91 63762 03794` in `src/data/siteConfig.ts`)
- [x] Official Email (`goalfitness1111@gmail.com` in `src/data/siteConfig.ts`)
- [x] Original white logo artwork (`goal-fitness-logo-white.png` & `goal-fitness-icon.png` in `src/data/siteConfig.ts`)
- [x] Official Instagram profile URL & handle (`@goal_fitness_vaishalinagar` in `src/data/siteConfig.ts`)
- [ ] Service area & training hours (`src/data/siteConfig.ts`)
- [ ] Live domain URL (`src/data/siteConfig.ts`)
- [ ] Trainer profiles & portraits (`src/data/trainers.ts`)
- [ ] Actual package pricing (`src/data/pricing.ts`)
- [ ] Genuine testimonials with permission (`src/data/testimonials.ts`)
- [ ] Legal review of Privacy Policy & Terms (`src/app/privacy-policy/page.tsx`, `src/app/terms/page.tsx`)
