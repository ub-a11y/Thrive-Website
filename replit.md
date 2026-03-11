# Thrive Doctor - Doctor-led Longevity Medicine Platform

## Overview

Thrive Doctor is a longevity medicine platform for a UK-based doctor-led healthcare service. The application serves as a marketing and lead generation website with consultation booking, newsletter subscriptions, and Calendly integration. The site uses clear, approachable language aligned with UX best practices (Krug, Jakob's Law, Hick's Law, POUR accessibility).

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

The frontend follows a component-based architecture with pages in `client/src/pages/`, reusable components in `client/src/components/`, and UI primitives in `client/src/components/ui/`.

### Key Design Decisions
- **No technical jargon**: CTAs use "Book a Consultation", "Start Longevity Assessment" etc. instead of code-style language
- **Visual hierarchy**: Sections separated by spacing, shadows, and background color shifts (not borders)
- **Accessibility**: WCAG 4.5:1 contrast ratios, keyboard navigable, aria labels, focus indicators
- **Calendly URL**: `calendly.com/thrivedoctor/longevitymasterplan` (matching live site)
- **Pricing**: £50 initial consultation clearly displayed
- **Two conversion paths**: Free assessment (Google Form link) and paid consultation (Calendly)

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful endpoints under `/api/` prefix
- **Build Process**: esbuild for production bundling with selective dependency bundling

The server handles consultation requests, newsletter subscriptions, and serves the static frontend in production.

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts` (shared between frontend and backend)
- **Migrations**: Drizzle Kit with `db:push` command
- **Tables**: 
  - `users` - Basic user authentication
  - `consultation_requests` - Lead capture for healthcare consultations
  - `newsletter_subscribers` - Email list management

### Design Patterns
- **Monorepo Structure**: Client, server, and shared code in single repository
- **Shared Types**: Zod schemas with drizzle-zod for type-safe validation across stack
- **Path Aliases**: `@/` for client code, `@shared/` for shared modules

## External Dependencies

### Third-Party Services
- **Calendly**: Embedded scheduling widget for appointment booking
- **PostgreSQL**: Database provisioned via `DATABASE_URL` environment variable

### Key Libraries
- **Radix UI**: Accessible component primitives for shadcn/ui
- **Zod**: Runtime validation with TypeScript inference
- **Drizzle ORM**: Type-safe database queries and migrations
- **Framer Motion**: Animation library for UI transitions

### Development Tools
- **Replit Plugins**: Cartographer, dev banner, and runtime error overlay for Replit-specific features
- **Custom Vite Plugin**: Meta images plugin for OpenGraph tag management
