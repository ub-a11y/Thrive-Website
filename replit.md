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
- **Calendly URL**: `calendly.com/thrivedoctor/longevitymasterplan` (matching live site)
- **Pricing**: £50 initial consultation clearly displayed in pricing card and dual-path section
- **Two conversion paths**: Free assessment and paid consultation (Calendly popup + inline widget)
- **All interactive elements have `data-testid` attributes** for testing
- **CalendlyButton** composes onClick handlers so additional callbacks (e.g. close mobile menu) work alongside the Calendly popup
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

### Page Sections (home.tsx)
1. Hero with oversized serif typography + two CTAs (Assessment + Book Consultation) + floating testimonial card
2. Trusted By social proof (Goldman Sachs, McKinsey, Google, NHS, BBC)
3. "Longevity Medicine, done properly" with £50 pricing card
4. As Featured In press mentions (The Lancet, Tatler, Evening Standard, City A.M., Health & Fitness)
5. "Medicine, elevated" approach section (dark green bg) with stats
6. Five Pillars of Longevity (card grid: Metabolic, Heart, Brain, Sleep, Strength)
7. How It Works (3-step numbered process)
8. What's Included (8 programme items in 2-column grid)
9. Doctor Profile (Dr. Gaurav Gupta with photo + bio)
10. Video Testimonials (3 real YouTube embeds: "Tremendous Progress in 30 Days", "London 2012 Olympian", "A Patient's Longevity Journey")
11. Corporate Wellness (dark green section with Tom Forrest quote)
12. Text Testimonials (6 patient stories with Google reviews badge)
13. Start Your Longevity Journey (dual path: free assessment + paid consultation)
14. FAQ (10 questions, accordion)
15. Newsletter signup (dark green "The Longevity Briefing" section)
16. Booking section (side-by-side: info panel + Calendly inline widget + "OR" separator + consultation form)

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

### Key Libraries
- **Radix UI**: Accessible component primitives for shadcn/ui
- **Zod**: Runtime validation with TypeScript inference
- **Drizzle ORM**: Type-safe database queries and migrations
- **Framer Motion**: Animation library for UI transitions

### Development Tools
- **Replit Plugins**: Cartographer, dev banner, and runtime error overlay
- **Custom Vite Plugin**: Meta images plugin for OpenGraph tag management

### Production Build Notes
- **esbuild pg-native shim**: The build script (`script/build.ts`) includes a plugin that shims `pg-native` to `null`. Without this, esbuild mangles `pg`'s try/catch around `require("pg-native")` into `catch(t){throw t}`, causing a crash in deployment when `pg-native` isn't installed. This is a known esbuild bundling issue with the `pg` package.
- **rollup**: Must stay in `devDependencies` — it's a build tool used by Vite, not needed at runtime
