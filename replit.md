# Thrive Doctor - Doctor-led Longevity Medicine Platform

## Overview

Thrive Doctor is a longevity medicine platform for a UK-based doctor-led healthcare service. The application serves as a premium lead generation website with consultation booking, newsletter subscriptions, and Calendly integration. The site uses clear, approachable language aligned with UX best practices (Krug, Jakob's Law, Hick's Law, POUR accessibility).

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
- **Typography**: Cormorant Garamond (serif), Montserrat (heading), Inter (body), JetBrains Mono (mono)

The frontend follows a component-based architecture with pages in `client/src/pages/`, reusable components in `client/src/components/`, and UI primitives in `client/src/components/ui/`.

### Key Design Decisions
- **No technical jargon**: CTAs use "Book a Consultation", "Start Longevity Assessment" etc.
- **Visual hierarchy**: Sections use generous padding, rounded cards with shadows, alternating bg tones (#fafaf8/white)
- **Accessibility**: WCAG 4.5:1 contrast ratios, keyboard navigable, aria labels, focus indicators, POUR compliance
- **Brand colors**: Primary #1D5536 (Thrive Green), Secondary #C9A96E (Champagne Gold)
- **Calendly URL**: `calendly.com/thrivedoctor/longevitymasterplan` (matching live site)
- **Pricing**: £50 initial consultation clearly displayed
- **Two conversion paths**: Free assessment and paid consultation (Calendly popup + inline widget)
- **All interactive elements have `data-testid` attributes** for testing

### Page Sections (home.tsx)
1. Hero with two CTAs (Assessment + Book Consultation)
2. Trusted By social proof (Goldman Sachs, McKinsey, Google, NHS, BBC)
3. "Longevity Medicine, done properly" with £50 pricing card
4. As Featured In press mentions (The Lancet, Tatler, Evening Standard, City A.M., Health & Fitness)
5. Why Choose Us (3 cards: Doctor-Led, Data-Driven, Fits Your Lifestyle)
6. About the Doctor (Dr. Gaurav Gupta bio with photo)
7. Five Pillars of Longevity (Metabolic, Heart, Brain, Sleep, Strength)
8. What's Included (8 programme items)
9. How It Works (3-step process)
10. Video Testimonials (placeholder cards)
11. Text Testimonials (6 patient stories with Google reviews badge)
12. Start Your Longevity Journey (dual path: free assessment + paid consultation)
13. FAQ (10 questions, accordion)
14. Corporate Wellness (B2B section with Tom Forrest testimonial)
15. Newsletter signup
16. Booking section (Calendly inline widget + consultation form)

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

### Design Patterns
- **Monorepo Structure**: Client, server, and shared code in single repository
- **Shared Types**: Zod schemas with drizzle-zod for type-safe validation across stack
- **Path Aliases**: `@/` for client code, `@shared/` for shared modules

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
