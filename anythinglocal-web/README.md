# AnythingLocal — Web Application

**Tagline:** *Your Local World, One Platform.*

A modern, scalable, responsive, mobile-first local services, workforce, and business discovery marketplace built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **shadcn/ui**, **Framer Motion**, **Zustand**, **TanStack Query**, **Axios**, **React Hook Form + Zod**, **Recharts**, **next-themes**, and **PWA** support.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

Copy `.env.example` to `.env.local`:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api/v1
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_USE_MOCK_DATA=true
```

Set `NEXT_PUBLIC_USE_MOCK_DATA=false` when connecting to your live backend API. All data fetching is abstracted behind `src/services/marketplace.service.ts` and `src/services/auth.service.ts`.

## Brand Logo Assets

Replace the SVG assets in `public/logos/` and `public/icons/` with your final exported brand files if needed:
- `public/logos/logo-light.svg`
- `public/logos/logo-dark.svg`
- `public/logos/logo-icon.svg`
- `public/icons/favicon.svg`
- `public/icons/splash-screen.svg`
