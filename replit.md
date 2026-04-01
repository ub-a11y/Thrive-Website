# Thrive Doctor - Doctor-led Longevity Medicine Platform

## Overview

Thrive Doctor is a longevity medicine platform for a UK-based doctor-led healthcare service. The application serves as a premium lead generation website with consultation booking, newsletter subscriptions, and Calendly integration. The site uses an editorial magazine aesthetic (Editorial Tightened design) with clear, approachable language aligned with UX best practices (Krug, Jakob's Law, Hick's Law, POUR accessibility).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS v4 with CSS variables for theming
- **UI Components**: shadcn/ui component library (New York style variant)
- **Animations**: Framer Motion for smooth page transitions
- **Build Tool**: Vite with custom plugins for Replit integration
- **Typography**: Cormorant Garamond (serif headings), Montserrat (labels/nav), Inter (body), JetBrains Mono (mono)

The frontend follows a component-based architecture with pages in `client/src/pages/`, reusable components in `client/src/components/`, and UI primitives in `client/src/components/ui/`.

### Design Direction: Editorial Tightened
- **Aesthetic**: Premium editorial magazine feel — oversized serif headings, generous whitespace, asymmetric layouts, gold accent dividers
- **Background**: Cream #F9F8F6 (primary bg), White (card/section alternation)
- **Brand colors**: Primary #1D5536 (Thrive Green), Secondary #C9A96E (Champagne Gold), Dark green #163f28 (footer/dark sections)
- **Foreground text**: #1A1A1A (near-black for body), #F9F8F6 (light text on dark sections)
- **Nav style**: Transparent → cream on scroll, underline hover effects, Montserrat uppercase labels
- **Editorial images**: `editorial-hero.png`, `editorial-doctor.png`, `editorial-abstract.png` in `attached_assets/`

### Key Design Decisions
- **No technical jargon**: CTAs use "Book a Consultation", "Start Assessment" etc.
- **Visual hierarchy**: Sections alternate between cream (#F9F8F6), white, and dark green (#1D5536) backgrounds for editorial contrast
- **Accessibility**: WCAG 4.5:1 contrast ratios, keyboard navigable, aria labels, focus indicators (gold ring), POUR compliance
- **Calendly URL**: `calendly.com/thrivedoctor/initialconsultation` with params `hide_event_type_details=1`, `hide_gdpr_banner=1`, `primary_color=2d5439`
- **Booking page**: Dedicated `/book` page with inline Calendly embed — all "Initial Consultation" buttons across the site link here instead of opening a popup. This avoids the 2-3s popup load delay.
- **Two conversion paths**: Free assessment and Initial Consultation (dedicated booking page)
- **Final CTA**: Vertically stacked — Initial Consultation (dominant, green) above Longevity Assessment (grey)
- **All interactive elements have `data-testid` attributes** for testing
- **Smooth scroll**: `scroll-behavior: smooth` on html element for nav anchor links
- **Contrast**: All text meets WCAG AA (4.5:1 normal, 3:1 large) — no text-gray-400 on cream, footer text bumped to /70, dark-on-green text at /85
- **Button signifiers**: "Consultation — £50" and "View Pricing" use visible bordered button styles (not just underlined text)
- **Section borders removed**: No border-y or border-t between sections — background color shifts provide separation
- **Booking OR separator**: Visual "Or" divider between Calendly widget and consultation form
- **Video testimonial YouTube IDs**: PH46jaLvsps, 8HMBMsGqv7U, ellTN5oEjjU (from thrivedoctor.health)

### Assessment Flow (assessment.tsx)
- **Route**: `/assessment` — full-page multi-step form replacing external Google Form
- **7 sections**: Personal Details, Medical History, Lifestyle & Routine, Mental Fitness, Substance Use, Additional Questions, Consent & Preferences
- **Plus review step** (step 8 of 8) with edit-back-to-section buttons
- **Features**: Progress bar, animated step transitions (Framer Motion), card-style radio selectors, visual satisfaction scale (1-5), frequency scales, conditional follow-up fields with smooth reveal, client-side validation, GDPR consent enforcement
- **API**: POST `/api/assessments` saves to `assessment_submissions` table
- **All "Start Assessment" buttons** on home page link to `/assessment` via wouter `<Link>`

### Longevity Assessment (longevity-assessment.tsx)
- **Route**: `/longevity-assessment` — private page (not linked from nav/header/footer), accessible only via direct URL
- **21 questions** across 7 step sections: Contact Info, Medical History, Lifestyle & Routine, Mental Fitness, Substance Use, Additional + Consent, Closing
- **Features**: Same UX as `/assessment` — progress bar, animated step transitions (Framer Motion), conditional follow-up fields with smooth reveal, client-side + server-side validation
- **API**: POST `/api/longevity-assessments` saves to `longevity_assessments` table, syncs to Notion database "21 Q Health Assessment" via `NOTION_LONGEVITY_DB_ID` env var (DB ID: `335f33a4-c51c-81c8-a2f6-e5f6e72eb735`)
- **Intro text**: "Your responses will be reviewed by a doctor, not support staff. Please set aside at least 10–20 minutes…"

### Page Sections (home.tsx)
1. Hero with oversized serif typography + two CTAs (Initial Consultation primary + Begin Assessment secondary) + floating testimonial card + "One dedicated doctor. Total clarity." tagline
2. Trusted By social proof (Goldman Sachs, McKinsey, Google, NHS, BBC) — greyscale/desaturated style
3. "Who We Work Best With" — 4 cards (2×2 desktop, stacked mobile) with icons describing ideal patient profiles
4. Video Testimonials + Google Reviews (one proof block, dark green bg) — portrait video placeholders with mobile peek carousel + 5-review Google reviews carousel (gold stars #C8A96A, 3 visible desktop, 1 visible mobile)
5. Five Pillars of Longevity (reordered: Metabolic Health, Heart Health, Strength & Muscle, Sleep & Recovery, Brain & Mood)
6. "What Working Together Looks Like" — 3 steps: Initial Consultation, 2-Week Metabolic Assessment, Doctor-Led Programme
7. The Medical Director (Dr. Gaurav Gupta with updated bio about University of Nottingham, The High Achiever's Trap)
8. FAQ (trimmed to 4 questions including "Do I need to live in London?") + link to full /faq page
9. Final CTA — vertically stacked: Initial Consultation (green, dominant) on top, Longevity Assessment (grey) below. No £50
10. WhatsApp floating button (bottom-right, green, placeholder URL)
11. Sticky "Initial Consultation" button appears in navbar when scrolled past hero

### FitnessGenes Landing Page (/fitnessgenes)
- Private co-branded landing page for FitnessGenes partnership — not linked from navbar or footer
- Single-column conversion page: hero with co-branded logos (FitnessGenes × Thrive Doctor), offer block, 6 content sections, embedded Calendly booking, FAQ
- Calendly URL: `calendly.com/thrivedoctor/fitnessgenes` (separate from main consultation)
- Price: £60 for 30-minute Genetic Review Consultation (credited towards further programmes)
- Uses its own minimal layout (slim top bar + minimal footer) — no full site navbar
- FitnessGenes logo: `attached_assets/fitness_genes_logo_1775031194281.jpg` imported via `@assets/`

### FAQ Page (/faq)
- Dedicated page with all 11 FAQ questions (including homepage ones)
- Registered in router at `/faq`
- Back to Home link, consultation CTA at bottom

### Removed Sections (kept as unused code for potential future use)
- Corporate Wellness, "As Featured In", Newsletter, "What's Included", About/Pricing block, Approach section, Booking/Calendly+Form section (consultation triggers via Calendly popup buttons instead)

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful endpoints under `/api/` prefix
- **Build Process**: esbuild for production bundling

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts` (shared between frontend and backend)
- **Migrations**: Drizzle Kit with `db:push` command
- **Tables**: 
  - `users` - Basic user authentication
  - `consultation_requests` - Lead capture for healthcare consultations
  - `newsletter_subscribers` - Email list management (with duplicate detection)
  - `assessment_submissions` - Multi-step health assessment form submissions (21 questions across 7 sections)

### Design Patterns
- **Monorepo Structure**: Client, server, and shared code in single repository
- **Shared Types**: Zod schemas with drizzle-zod for type-safe validation across stack
- **Path Aliases**: `@/` for client code, `@shared/` for shared modules, `@assets/` for attached_assets

### Post-Merge Setup
- **Script**: `scripts/post-merge.sh` (runs `npm install` + `drizzle-kit push`)
- **Configured in**: `.replit` postMerge section

## External Dependencies

### Third-Party Services
- **Calendly**: Popup widget (CalendlyButton) + inline widget (CalendlyEmbed) for appointment booking
- **PostgreSQL**: Database provisioned via `DATABASE_URL` environment variable
- **Notion**: Form submissions sync to three Notion databases via Replit connector proxy (`@replit/connectors-sdk`). Database IDs stored in env vars: `NOTION_CONSULTATION_DB_ID`, `NOTION_ASSESSMENT_DB_ID`, `NOTION_NEWSLETTER_DB_ID`. Integration file: `server/notion.ts`. The Notion connector must be authorized with the client's own Notion workspace account (not a developer/test account)

### Notion Database Structure
Each database was created with specific property names and types that match the code in `server/notion.ts`:

**Consultation Requests** (`NOTION_CONSULTATION_DB_ID`):
- Name (title) — first + last name combined
- Email (email)
- Phone (phone_number)
- Interest (select: Weight Loss, Muscle Building, General Health, Nutrition, Other)
- Message (rich text)
- Status (select: New, Contacted, Booked, Converted)
- Submitted (date)

**Health Assessments** (`NOTION_ASSESSMENT_DB_ID`):
- Name (title) — full name
- Email (email)
- Phone (phone_number)
- Age Range (select: 18-24, 25-34, 35-44, 45-54, 55-64, 65+)
- Help With (multi_select: Weight Loss, Muscle Building, Energy, Sleep, Stress, Nutrition, Pain Management, General Wellness)
- Success Outcome (rich text)
- Diagnosed Conditions (multi_select: None, Diabetes, Heart Disease, High Blood Pressure, Thyroid, Arthritis, Autoimmune, Other)
- Prescription Medication (select: Yes, No)
- Medications List (rich text, optional)
- Lifestyle (select: Sedentary, Lightly Active, Moderately Active, Very Active)
- Sleep Quality (select: Poor, Fair, Good, Excellent)
- Weekly Activity (select: None, 1-2 days, 3-4 days, 5+ days)
- Support Type (select: 1-on-1 Coaching, Group Program, Online Course, Not Sure)
- Readiness (select: Ready Now, Within a Month, Just Exploring, Not Sure)
- Doctor Notes (rich text, optional)
- Submitted (date)

**Newsletter Subscribers** (`NOTION_NEWSLETTER_DB_ID`):
- Email (title)
- Subscribed (date)

### Key Libraries
- **Radix UI**: Accessible component primitives for shadcn/ui
- **Zod**: Runtime validation with TypeScript inference
- **Drizzle ORM**: Type-safe database queries and migrations
- **Framer Motion**: Animation library for UI transitions

### Development Tools
- **Replit Plugins**: Cartographer, dev banner, and runtime error overlay
- **Custom Vite Plugin**: Meta images plugin for OpenGraph tag management

### Performance Optimizations
- **Gzip/Brotli compression**: `compression` middleware in `server/index.ts` compresses all text responses
- **Static asset caching**: Hashed assets (`/assets/*`) get 1-year immutable cache; `index.html` uses `no-cache`
- **Route code splitting**: Secondary pages (Assessment, FAQ, Privacy, Terms, Complaints, Events) use `React.lazy()` with `Suspense` in `App.tsx`
- **Vendor chunk splitting**: `vite.config.ts` splits framer-motion, recharts, radix-ui, and embla-carousel into separate cached chunks
- **Image optimization**: Large PNGs (logo 3.8MB, doctor 4.7MB) converted to WebP (21KB, 28KB) with appropriate max dimensions
- **Video optimization**: `preload="none"` on all testimonial videos; ffmpeg compression step in build script compresses MP4s to ~720p CRF 28
- **Optimized images**: `attached_assets/naked_logo_optimized.webp` (logo), `attached_assets/Medical_Director_Picture_optimized.webp` (doctor photo)

### Production Build Notes
- **esbuild pg-native shim**: The build script (`script/build.ts`) includes a plugin that shims `pg-native` to `null`. Without this, esbuild mangles `pg`'s try/catch around `require("pg-native")` into `catch(t){throw t}`, causing a crash in deployment when `pg-native` isn't installed. This is a known esbuild bundling issue with the `pg` package.
- **rollup**: Must stay in `devDependencies` — it's a build tool used by Vite, not needed at runtime
- **Video compression**: Build script (`script/build.ts`) runs ffmpeg to compress testimonial MP4s after Vite build. Requires ffmpeg on the build system; gracefully degrades if unavailable.
