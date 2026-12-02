"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  LayoutGrid,
  Sparkles,
} from "lucide-react";
import { GlobalSearch } from "@/components/search/global-search";
import { DesktopHeroAdPanel } from "@/features/home/components/desktop-hero-ad-panel";
import { MobileHomeHero } from "@/features/home/components/mobile-home-hero";

const QUICK_CATEGORIES = [
  {
    label: "Construction",
    count: "685+ pros",
    href: "/categories/construction",
    image: "/images/categories/construction.jpg",
    domeTint: "bg-[#FFF7E2]",
    hoverGlow:
      "hover:border-amber-300/90 hover:bg-amber-50/40 dark:hover:border-amber-400/40 dark:hover:bg-amber-500/10",
  },
  {
    label: "Home Services",
    count: "1.2k+ pros",
    href: "/categories/home-services",
    image: "/images/categories/home-care.jpg",
    domeTint: "bg-[#E8F8EE]",
    hoverGlow:
      "hover:border-emerald-300/90 hover:bg-emerald-50/40 dark:hover:border-emerald-400/40 dark:hover:bg-emerald-500/10",
  },
  {
    label: "Skilled Workers",
    count: "2.8k+ pros",
    href: "/workers",
    image: "/images/categories/workers.jpg",
    domeTint: "bg-[#E9F3FF]",
    hoverGlow:
      "hover:border-sky-300/90 hover:bg-sky-50/40 dark:hover:border-sky-400/40 dark:hover:bg-sky-500/10",
  },
  {
    label: "Shops & Vendors",
    count: "1.9k+ stores",
    href: "/businesses",
    image: "/images/categories/shops.jpg",
    domeTint: "bg-[#FFF0EE]",
    hoverGlow:
      "hover:border-rose-300/90 hover:bg-rose-50/40 dark:hover:border-rose-400/40 dark:hover:bg-rose-500/10",
  },
  {
    label: "Catering & Food",
    count: "380+ teams",
    href: "/categories/catering",
    image: "/images/categories/catering.jpg",
    domeTint: "bg-[#FFF2E4]",
    hoverGlow:
      "hover:border-orange-300/90 hover:bg-orange-50/40 dark:hover:border-orange-400/40 dark:hover:bg-orange-500/10",
  },
  {
    label: "Events & Decor",
    count: "310+ teams",
    href: "/categories/event-management",
    image: "/images/categories/events.jpg",
    domeTint: "bg-[#F5EEFF]",
    hoverGlow:
      "hover:border-violet-300/90 hover:bg-violet-50/40 dark:hover:border-violet-400/40 dark:hover:bg-violet-500/10",
  },
  {
    label: "Rentals & Move",
    count: "475+ rentals",
    href: "/categories/transportation",
    image: "/images/categories/rentals.jpg",
    domeTint: "bg-[#EEF2FF]",
    hoverGlow:
      "hover:border-indigo-300/90 hover:bg-indigo-50/40 dark:hover:border-indigo-400/40 dark:hover:bg-indigo-500/10",
  },
  {
    label: "All Categories",
    count: "12 verticals",
    href: "/categories",
    isAccent: true,
  },
] as const;

export function HomeHero() {
  return (
    <div>
      {/* DEDICATED MOBILE VIEW (< lg) */}
      <MobileHomeHero />

      {/* DEDICATED DESKTOP VIEW (>= lg) */}
      <div className="hidden space-y-7 lg:block">
        {/* HERO BANNER */}
        <section className="relative overflow-hidden border-b border-border bg-gradient-to-br from-[#F8FCF9] via-[#EDF8F1] to-[#DFF3E6] dark:from-[#062D2B] dark:via-[#083430] dark:to-[#0C3F38]">
          {/* Subtle architectural dot pattern */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.14]"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(0, 184, 63, 0.22) 1px, transparent 1px)",
              backgroundSize: "26px 26px",
            }}
          />

          {/* Ambient emerald & lime glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 h-96 w-96 rounded-full bg-brand-lime/25 blur-3xl dark:bg-primary/15"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
          />

          <div className="container relative">
            <div className="grid grid-cols-12 items-center gap-10">
            {/* Left Content Column */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="py-12 xl:py-16 lg:col-span-7"
            >
              <h1 className="text-[2.85rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0D2A27] dark:text-foreground xl:text-[3.5rem]">
                Find Local Workers,
                <br />
                Services &amp; Businesses
                <br />
                <span className="bg-gradient-to-r from-[#00B83F] via-[#15C251] to-[#007A3D] bg-clip-text text-transparent dark:from-[#20C957] dark:to-[#A6EF32]">
                  Right Near You.
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#425D58] dark:text-muted-foreground xl:text-[1.08rem]">
                From daily-wage workers and skilled technicians to hardware
                shops, caterers, and contractors — discover trusted local talent
                in seconds.
              </p>

              {/* Elevated Location-First Search Bar */}
              <div className="mt-8 max-w-2xl rounded-2xl ring-4 ring-primary/[0.08]">
                <GlobalSearch size="hero" layout="location-first" />
              </div>
            </motion.div>

            {/* Right Sponsored Local Ad Spotlight Panel */}
            <div className="flex items-center justify-end py-8 lg:col-span-5">
              <DesktopHeroAdPanel />
            </div>
          </div>
        </div>
      </section>

      {/* QUICK CATEGORY 3D DOME STRIP (DESKTOP ONLY) */}
      <section className="container">
        <div className="grid grid-cols-8 gap-3">
          {QUICK_CATEGORIES.map((item) => {
            if ("isAccent" in item) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="group relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-emerald-400/25 bg-gradient-to-br from-[#003B35] via-[#054D44] to-[#062D2B] px-3 py-4 text-center text-white shadow-soft transition-all duration-200 hover:-translate-y-1 hover:border-brand-lime/60 hover:shadow-card"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-brand-lime/20 blur-xl"
                  />
                  <span className="relative flex h-14 w-14 items-center justify-center rounded-b-2xl rounded-t-full border border-white/15 bg-white/10 text-brand-lime shadow-sm backdrop-blur-sm transition-transform duration-200 group-hover:scale-105">
                    <LayoutGrid className="h-6 w-6" />
                  </span>
                  <p className="relative mt-2.5 text-xs font-extrabold leading-tight text-white">
                    {item.label}
                  </p>
                  <p className="relative mt-0.5 inline-flex items-center gap-0.5 text-[10px] font-bold text-brand-lime">
                    {item.count}
                    <ArrowRight className="h-2.5 w-2.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </p>
                </Link>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`group relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-border/80 bg-card px-3 py-4 text-center shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-card ${item.hoverGlow}`}
              >
                <div
                  className={`h-14 w-14 overflow-hidden rounded-b-2xl rounded-t-full p-0.5 shadow-sm ring-1 ring-black/[0.05] transition-transform duration-200 group-hover:scale-105 ${item.domeTint}`}
                >
                  <img
                    src={item.image}
                    alt={item.label}
                    className="h-full w-full rounded-b-[14px] rounded-t-full object-cover"
                  />
                </div>

                <p className="mt-2.5 text-xs font-extrabold leading-tight text-foreground transition-colors group-hover:text-primary">
                  {item.label}
                </p>
                <p className="mt-0.5 text-[10px] font-semibold text-muted-foreground">
                  {item.count}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* STYLISH 3-WAY ACTION RIBBON (DESKTOP ONLY) */}
      <section className="container">
        <div className="grid grid-cols-3 gap-5">
          {/* Card 1: Post a Requirement */}
          <Link
            href="/requirements/new"
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-emerald-200/80 bg-gradient-to-br from-[#EAFBF0] via-[#F7FDF9] to-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-elevated dark:border-emerald-500/25 dark:from-[#0C3529] dark:via-card dark:to-card"
          >
            {/* Ambient corner glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#00B83F]/15 blur-2xl transition-opacity duration-300 group-hover:opacity-100 dark:bg-[#00B83F]/20"
            />

            <div className="relative z-10 flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00B83F]" />
                  For Customers
                </span>
                <h2 className="mt-3 text-lg font-extrabold tracking-tight text-foreground">
                  Post a Requirement
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Describe what you need &amp; compare direct quotes from
                  verified local pros.
                </p>
              </div>

              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/80 bg-white/90 p-2.5 shadow-card transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105 dark:border-white/10 dark:bg-white/10">
                <img
                  src="/images/actions/post-need.svg"
                  alt="Post a Requirement"
                  className="h-11 w-11 object-contain"
                />
              </div>
            </div>

            <div className="relative z-10 mt-5 flex items-center justify-between border-t border-emerald-500/15 pt-4">
              <span className="text-[11px] font-semibold text-emerald-700/85 dark:text-emerald-300/80">
                Avg. 3 quotes in 15 min
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#00B83F] px-3.5 py-2 text-xs font-extrabold text-white shadow-[0_6px_16px_rgba(0,184,63,0.25)] transition-all duration-200 group-hover:bg-[#009E36]">
                Get Quotes
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>

          {/* Card 2: Flagship Spotlight — List Your Business */}
          <Link
            href="/register?role=business"
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-emerald-400/25 bg-gradient-to-br from-[#003B35] via-[#044A42] to-[#062D2B] p-6 text-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-lime/50 hover:shadow-elevated"
          >
            {/* Subtle dot pattern & lime glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
                backgroundSize: "18px 18px",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 -right-10 h-40 w-40 rounded-full bg-brand-lime/20 blur-2xl"
            />

            <div className="relative z-10 flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-lime/30 bg-brand-lime/15 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-brand-lime">
                  <Sparkles className="h-2.5 w-2.5" />
                  For Shops &amp; Pros
                </span>
                <h2 className="mt-3 text-lg font-extrabold tracking-tight text-white">
                  List Your Business
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-emerald-100/80">
                  Launch a free digital storefront, showcase your catalog &amp;
                  get local leads.
                </p>
              </div>

              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 p-2.5 shadow-sm backdrop-blur-sm transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105">
                <img
                  src="/images/actions/list-business.svg"
                  alt="List Your Business"
                  className="h-11 w-11 object-contain"
                />
              </div>
            </div>

            <div className="relative z-10 mt-5 flex items-center justify-between border-t border-white/10 pt-4">
              <span className="text-[11px] font-semibold text-emerald-100/80">
                0% commission &middot; Free forever
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-brand-lime px-3.5 py-2 text-xs font-extrabold text-[#062D2B] shadow-sm transition-all duration-200 group-hover:bg-[#b5f54c]">
                List Free
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>

          {/* Card 3: Post a Local Job */}
          <Link
            href="/jobs/post"
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-amber-200/80 bg-gradient-to-br from-[#FFF8E6] via-[#FFFDF7] to-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/60 hover:shadow-elevated dark:border-amber-500/25 dark:from-[#33240D] dark:via-card dark:to-card"
          >
            {/* Warm corner glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-amber-400/15 blur-2xl dark:bg-amber-500/15"
            />

            <div className="relative z-10 flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-amber-800 dark:bg-amber-400/15 dark:text-amber-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                  For Contractors
                </span>
                <h2 className="mt-3 text-lg font-extrabold tracking-tight text-foreground">
                  Post a Local Job
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Hire verified daily-wage workers or skilled project crews near
                  your site.
                </p>
              </div>

              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-b-2xl rounded-t-full border border-white/80 bg-[#FFF7E2] p-0.5 shadow-card transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105 dark:border-white/10">
                <img
                  src="/images/roles/employer.svg"
                  alt="Post a Local Job"
                  className="h-full w-full rounded-b-xl rounded-t-full object-cover"
                />
              </div>
            </div>

            <div className="relative z-10 mt-5 flex items-center justify-between border-t border-amber-500/15 pt-4">
              <span className="text-[11px] font-semibold text-amber-800/80 dark:text-amber-300/80">
                Instant local crew match
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-3.5 py-2 text-xs font-extrabold text-white shadow-[0_6px_16px_rgba(245,158,11,0.28)] transition-all duration-200 group-hover:opacity-95">
                Post Job
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        </div>
      </section>
      </div>
    </div>
  );
}
