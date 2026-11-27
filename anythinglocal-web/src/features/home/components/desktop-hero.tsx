"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  HardHat,
  Home,
  LayoutGrid,
  Megaphone,
  Sparkles,
  Store,
  Truck,
  UserCheck,
  UtensilsCrossed,
} from "lucide-react";
import { GlobalSearch } from "@/components/search/global-search";
import { HeroLocalRadar } from "@/features/home/components/hero-local-radar";
import { MobileHomeHero } from "@/features/home/components/mobile-home-hero";

const QUICK_CATEGORIES = [
  {
    label: "Construction & Building",
    count: "685+ pros",
    href: "/categories/construction",
    icon: HardHat,
    iconBox:
      "bg-gradient-to-br from-amber-100 to-orange-50 text-amber-600 ring-1 ring-amber-200/80 dark:from-amber-500/20 dark:to-amber-500/5 dark:text-amber-300 dark:ring-amber-400/25",
    hoverGlow: "group-hover:border-amber-300/80 dark:group-hover:border-amber-400/40",
  },
  {
    label: "Home Services",
    count: "1.2k+ listings",
    href: "/categories/home-services",
    icon: Home,
    iconBox:
      "bg-gradient-to-br from-emerald-100 to-green-50 text-emerald-600 ring-1 ring-emerald-200/80 dark:from-emerald-500/20 dark:to-emerald-500/5 dark:text-emerald-300 dark:ring-emerald-400/25",
    hoverGlow: "group-hover:border-emerald-300/80 dark:group-hover:border-emerald-400/40",
  },
  {
    label: "Skilled Workers",
    count: "2.8k+ workers",
    href: "/workers",
    icon: UserCheck,
    iconBox:
      "bg-gradient-to-br from-sky-100 to-blue-50 text-sky-600 ring-1 ring-sky-200/80 dark:from-sky-500/20 dark:to-sky-500/5 dark:text-sky-300 dark:ring-sky-400/25",
    hoverGlow: "group-hover:border-sky-300/80 dark:group-hover:border-sky-400/40",
  },
  {
    label: "Shops & Materials",
    count: "1.9k+ stores",
    href: "/businesses",
    icon: Store,
    iconBox:
      "bg-gradient-to-br from-rose-100 to-pink-50 text-rose-600 ring-1 ring-rose-200/80 dark:from-rose-500/20 dark:to-rose-500/5 dark:text-rose-300 dark:ring-rose-400/25",
    hoverGlow: "group-hover:border-rose-300/80 dark:group-hover:border-rose-400/40",
  },
  {
    label: "Catering & Food",
    count: "380+ caterers",
    href: "/categories/catering",
    icon: UtensilsCrossed,
    iconBox:
      "bg-gradient-to-br from-orange-100 to-amber-50 text-orange-600 ring-1 ring-orange-200/80 dark:from-orange-500/20 dark:to-orange-500/5 dark:text-orange-300 dark:ring-orange-400/25",
    hoverGlow: "group-hover:border-orange-300/80 dark:group-hover:border-orange-400/40",
  },
  {
    label: "Events & Decor",
    count: "310+ teams",
    href: "/categories/event-management",
    icon: Sparkles,
    iconBox:
      "bg-gradient-to-br from-violet-100 to-purple-50 text-violet-600 ring-1 ring-violet-200/80 dark:from-violet-500/20 dark:to-violet-500/5 dark:text-violet-300 dark:ring-violet-400/25",
    hoverGlow: "group-hover:border-violet-300/80 dark:group-hover:border-violet-400/40",
  },
  {
    label: "Rentals & Equipment",
    count: "475+ rentals",
    href: "/categories/transportation",
    icon: Truck,
    iconBox:
      "bg-gradient-to-br from-lime-100 to-emerald-50 text-lime-700 ring-1 ring-lime-200/80 dark:from-lime-500/20 dark:to-lime-500/5 dark:text-lime-300 dark:ring-lime-400/25",
    hoverGlow: "group-hover:border-lime-300/80 dark:group-hover:border-lime-400/40",
  },
  {
    label: "All Categories",
    count: "12 verticals",
    href: "/categories",
    icon: LayoutGrid,
    iconBox:
      "bg-primary text-primary-foreground shadow-sm ring-1 ring-primary/30",
    hoverGlow: "group-hover:border-primary",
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

            {/* Right Interactive Local Radar Visual (No Photos) */}
            <div className="flex items-center justify-center lg:col-span-5">
              <HeroLocalRadar />
            </div>
          </div>
        </div>
      </section>

      {/* QUICK CATEGORY ICON STRIP */}
      <section className="container">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
          {QUICK_CATEGORIES.map((item) => {
            const Icon = item.icon;
            const isAccent = "isAccent" in item && item.isAccent;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`group relative flex flex-col items-center justify-center overflow-hidden rounded-xl border px-2.5 py-3 text-center shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card ${
                  isAccent
                    ? "border-primary/25 bg-gradient-to-b from-primary/10 via-card to-card dark:from-primary/15"
                    : "border-border/90 bg-card"
                } ${item.hoverGlow}`}
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${item.iconBox}`}
                >
                  <Icon className="h-[18px] w-[18px]" />
                </span>

                <p className="mt-2 text-[11px] font-bold leading-tight text-foreground transition-colors group-hover:text-primary">
                  {item.label}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* STYLISH 3-WAY ACTION RIBBON */}
      <section className="container">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {[
            {
              eyebrow: "For Customers",
              title: "Post a Requirement",
              subtitle: "Describe what you need & receive local quotes",
              cta: "Get Quotes",
              href: "/requirements/new",
              icon: Megaphone,
              surface:
                "bg-gradient-to-br from-emerald-50/80 via-card to-card dark:from-emerald-500/10 dark:via-card dark:to-card",
              iconBox:
                "bg-gradient-to-br from-brand-green to-brand-emerald text-white shadow-sm",
              eyebrowColor: "text-emerald-600 dark:text-emerald-400",
              ctaStyle:
                "bg-emerald-500/10 text-emerald-700 group-hover:bg-primary group-hover:text-white dark:text-emerald-300",
            },
            {
              eyebrow: "For Shops & Pros",
              title: "List Your Business",
              subtitle: "Showcase your storefront, products & services",
              cta: "List Free",
              href: "/register?role=business",
              icon: Store,
              surface:
                "bg-gradient-to-br from-teal-50/80 via-card to-card dark:from-teal-500/10 dark:via-card dark:to-card",
              iconBox:
                "bg-gradient-to-br from-brand-teal to-teal-700 text-brand-lime shadow-sm",
              eyebrowColor: "text-teal-700 dark:text-teal-300",
              ctaStyle:
                "bg-teal-500/10 text-teal-800 group-hover:bg-brand-teal group-hover:text-white dark:text-teal-300 dark:group-hover:bg-primary",
            },
            {
              eyebrow: "For Contractors",
              title: "Post a Local Job",
              subtitle: "Hire daily-wage workers or project crews fast",
              cta: "Post Job",
              href: "/jobs/post",
              icon: Briefcase,
              surface:
                "bg-gradient-to-br from-amber-50/80 via-card to-card dark:from-amber-500/10 dark:via-card dark:to-card",
              iconBox:
                "bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-sm",
              eyebrowColor: "text-amber-700 dark:text-amber-300",
              ctaStyle:
                "bg-amber-500/10 text-amber-800 group-hover:bg-amber-500 group-hover:text-white dark:text-amber-300",
            },
          ].map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.title}
                href={action.href}
                className={`group relative overflow-hidden rounded-2xl border border-border/90 px-5 py-4 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card ${action.surface}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span
                      className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:-rotate-3 group-hover:scale-105 ${action.iconBox}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>

                    <div className="min-w-0">
                      <p
                        className={`text-[10px] font-extrabold uppercase tracking-wider ${action.eyebrowColor}`}
                      >
                        {action.eyebrow}
                      </p>
                      <h2 className="mt-0.5 text-sm font-extrabold text-foreground sm:text-[15px]">
                        {action.title}
                      </h2>
                      <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                        {action.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-3.5 flex items-center justify-end">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold transition-all duration-200 ${action.ctaStyle}`}
                  >
                    {action.cta}
                    <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
      </div>
    </div>
  );
}
