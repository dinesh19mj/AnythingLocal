"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronRight,
  HardHat,
  LayoutGrid,
  MapPin,
  Search,
  UtensilsCrossed,
  Wrench,
} from "lucide-react";
import { useLocationStore } from "@/stores/use-location-store";
import { cn } from "@/lib/utils/cn";

const MOBILE_PROMO_SLIDES = [
  {
    id: "ad-hardware",
    badge: "Sponsored · Local Offer",
    title: "Flat 15% Off Power Tools & Fittings",
    subtitle: "Sri Lakshmi Hardware · Same-day delivery",
    cta: "View Store",
    href: "/businesses/sri-lakshmi-hardware-and-tools",
    icon: Wrench,
    gradient: "from-[#003B35] via-[#045247] to-[#007A4D]",
    badgeStyle: "bg-brand-lime/20 text-brand-lime border-brand-lime/30",
    ctaStyle: "bg-brand-lime text-[#003B35]",
    accentGlow: "bg-brand-lime/25",
  },
  {
    id: "promo-workers",
    badge: "Verified Local Pros",
    title: "Book Trusted Workers in Minutes",
    subtitle: "Carpenters, electricians & plumbers nearby",
    cta: "Find Workers",
    href: "/workers",
    icon: HardHat,
    gradient: "from-[#008C32] via-[#00B83F] to-[#16A34A]",
    badgeStyle: "bg-white/20 text-white border-white/25",
    ctaStyle: "bg-white text-[#003B35]",
    accentGlow: "bg-brand-lime/30",
  },
  {
    id: "ad-catering",
    badge: "Featured Local Ad",
    title: "Wedding & Housewarming Catering",
    subtitle: "Royal Feast Caterers · Custom veg menus",
    cta: "Get Quote",
    href: "/businesses/royal-feast-caterers-and-events",
    icon: UtensilsCrossed,
    gradient: "from-[#1A2E2B] via-[#28423D] to-[#0F4C3A]",
    badgeStyle: "bg-amber-400/20 text-amber-300 border-amber-400/30",
    ctaStyle: "bg-amber-400 text-[#102B29]",
    accentGlow: "bg-amber-400/20",
  },
] as const;

const MOBILE_CATEGORIES = [
  {
    label: "Home Services",
    href: "/categories/home-services",
    image: "/images/categories/home-care.jpg",
  },
  {
    label: "Skilled Workers",
    href: "/workers",
    image: "/images/categories/workers.jpg",
  },
  {
    label: "Construction",
    href: "/categories/construction",
    image: "/images/categories/construction.jpg",
  },
  {
    label: "Shops & Vendors",
    href: "/businesses",
    image: "/images/categories/shops.jpg",
  },
  {
    label: "Building Materials",
    href: "/categories/building-materials",
    image: "/images/categories/building-materials.jpg",
  },
  {
    label: "Furniture",
    href: "/categories/furniture",
    image: "/images/categories/furniture.jpg",
  },
  {
    label: "Electrical & Plumbing",
    href: "/categories/electrical-and-plumbing",
    image: "/images/categories/electrical-plumbing.jpg",
  },
  {
    label: "Catering",
    href: "/categories/catering",
    image: "/images/categories/catering.jpg",
  },
  {
    label: "Events",
    href: "/categories/event-management",
    image: "/images/categories/events.jpg",
  },
  {
    label: "Transport & Rentals",
    href: "/categories/transportation",
    image: "/images/categories/rentals.jpg",
  },
  {
    label: "Professional",
    href: "/categories/professional-services",
    image: "/images/categories/professional.jpg",
  },
  {
    label: "Other Services",
    href: "/categories/other-services",
    image: "/images/categories/other-services.jpg",
  },
  {
    label: "All Categories",
    href: "/categories",
    isMore: true,
  },
] as const;

const RECENT_OPPORTUNITIES = [
  {
    tag: "Workers",
    tagStyle:
      "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300",
    priceStyle: "text-amber-600 dark:text-amber-400",
    ctaStyle:
      "border-amber-200 bg-amber-50/70 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300",
    image: "/images/categories/construction.jpg",
    time: "2h ago",
    title: "2 Carpenters - 5 Days",
    location: "Koramangala",
    price: "₹1,000",
    unit: "/day",
    href: "/jobs/experienced-carpenters-villa-interior",
  },
  {
    tag: "Service",
    tagStyle:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300",
    priceStyle: "text-emerald-600 dark:text-emerald-400",
    ctaStyle:
      "border-emerald-200 bg-emerald-50/70 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300",
    image: "/images/categories/home-care.jpg",
    time: "4h ago",
    title: "3 BHK House Painting",
    location: "Jayanagar",
    price: "₹18,000",
    unit: "",
    href: "/jobs/interior-painters-3bhk-apartment",
  },
  {
    tag: "Catering",
    tagStyle:
      "bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300",
    priceStyle: "text-orange-600 dark:text-orange-400",
    ctaStyle:
      "border-orange-200 bg-orange-50/70 text-orange-700 dark:border-orange-500/30 dark:bg-orange-500/10 dark:text-orange-300",
    image: "/images/categories/catering.jpg",
    time: "5h ago",
    title: "Engagement Catering (150)",
    location: "HSR Layout",
    price: "₹42,000",
    unit: "",
    href: "/jobs/catering-service-staff-wedding-weekend",
  },
  {
    tag: "Electrical",
    tagStyle:
      "bg-cyan-100 text-cyan-700 dark:bg-cyan-500/20 dark:text-cyan-300",
    priceStyle: "text-cyan-600 dark:text-cyan-400",
    ctaStyle:
      "border-cyan-200 bg-cyan-50/70 text-cyan-700 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-300",
    image: "/images/categories/electrical-plumbing.jpg",
    time: "6h ago",
    title: "Showroom Wiring & Lights",
    location: "Indiranagar",
    price: "₹1,050",
    unit: "/day",
    href: "/jobs/electricians-commercial-showroom-wiring",
  },
  {
    tag: "Materials",
    tagStyle:
      "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
    priceStyle: "text-amber-600 dark:text-amber-400",
    ctaStyle:
      "border-amber-200 bg-amber-50/70 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300",
    image: "/images/categories/building-materials.jpg",
    time: "8h ago",
    title: "Terrace Waterproofing Team",
    location: "Whitefield",
    price: "₹1,000",
    unit: "/day",
    href: "/jobs/masons-and-helpers-apartment-renovation",
  },
] as const;

export function MobileHomeHero() {
  const router = useRouter();
  const { selectedLocation, addRecentSearch } = useLocationStore();
  const [query, setQuery] = React.useState("");
  const [slideIdx, setSlideIdx] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % MOBILE_PROMO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  const activeSlide = MOBILE_PROMO_SLIDES[slideIdx];
  const SlideIcon = activeSlide.icon;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = query.trim();
    if (clean) addRecentSearch(clean);
    const params = new URLSearchParams();
    if (clean) params.set("q", clean);
    if (selectedLocation) params.set("location", selectedLocation);
    router.push(`/search?${params.toString()}`);
  };

  return (
    <div className="space-y-4 px-4 pt-3 lg:hidden">
      {/* HERO PROMO & LOCAL ADVERTISEMENT CAROUSEL */}
      <div
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
      >
        <div className="relative h-[172px] overflow-hidden rounded-2xl shadow-card">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className={cn(
                "relative flex h-full w-full items-center justify-between overflow-hidden bg-gradient-to-br p-5 text-white",
                activeSlide.gradient
              )}
            >
              {/* Subtle ambient glow & orbital rings */}
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full blur-2xl",
                  activeSlide.accentGlow
                )}
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 140 140"
                fill="none"
                className="pointer-events-none absolute -bottom-6 -right-4 h-32 w-32 text-white/10"
              >
                <circle cx="70" cy="70" r="38" stroke="currentColor" strokeWidth="1.5" />
                <circle
                  cx="70"
                  cy="70"
                  r="58"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                />
              </svg>

              {/* Left Copy */}
              <div className="relative z-10 flex max-w-[74%] flex-col justify-between gap-1.5">
                <span
                  className={cn(
                    "inline-flex w-fit items-center rounded-full border px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider",
                    activeSlide.badgeStyle
                  )}
                >
                  {activeSlide.badge}
                </span>

                <div>
                  <h2 className="line-clamp-2 text-[17px] font-extrabold leading-tight text-white">
                    {activeSlide.title}
                  </h2>
                  <p className="mt-1 truncate text-xs text-white/85">
                    {activeSlide.subtitle}
                  </p>
                </div>

                <Link
                  href={activeSlide.href}
                  className={cn(
                    "mt-1 inline-flex w-fit items-center gap-1 rounded-full px-3.5 py-1.5 text-[11px] font-extrabold shadow-sm active:scale-95",
                    activeSlide.ctaStyle
                  )}
                >
                  {activeSlide.cta}
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>

              {/* Right Decorative Icon Medallion */}
              <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md">
                <SlideIcon className="h-8 w-8 text-white" />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* SEARCH BAR (Placed directly below Hero/Ad Banner) */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 rounded-2xl border border-border bg-card px-3.5 py-2.5 shadow-soft focus-within:border-primary/50"
      >
        <Search className="h-4 w-4 shrink-0 text-primary" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search workers, shops, services..."
          aria-label="Search workers, shops, services"
          className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
        />
      </form>

      {/* Single-Row Scrolling Dome-Arch Category Strip (Exact 4 Visible with Proper Gap) */}
      <div className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 pt-1">
        {MOBILE_CATEGORIES.map((item) => {
          const isMore = "isMore" in item && item.isMore;
          return (
            <Link
              key={item.label}
              href={item.href}
              className="group flex w-[calc((100%-2.25rem)/4)] shrink-0 snap-start flex-col items-center text-center active:scale-95"
            >
              {isMore ? (
                <div className="relative flex aspect-square w-full flex-col items-center justify-center overflow-hidden rounded-b-2xl rounded-t-full bg-gradient-to-b from-[#E6F8EC] via-[#D4F3DF] to-[#9CE8B7] shadow-soft dark:from-[#0E3F38] dark:via-[#114A42] dark:to-[#00B83F]/35">
                  <div className="absolute inset-x-0 bottom-0 h-[24%] bg-[#6EE798]/55 dark:bg-primary/25" />
                  <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm transition-transform duration-200 group-hover:scale-105">
                    <LayoutGrid className="h-5 w-5" />
                  </span>
                </div>
              ) : (
                <div className="relative aspect-square w-full overflow-hidden rounded-b-2xl rounded-t-full bg-muted shadow-soft ring-1 ring-black/[0.04] dark:ring-white/10">
                  <img
                    src={item.image}
                    alt={item.label}
                    className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                  />
                </div>
              )}

              <span className="mt-1.5 line-clamp-2 text-[11px] font-extrabold leading-tight tracking-tight text-foreground">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>

      {/* 2 Illustrated Side-by-Side Action Cards (Matches Reference Design) */}
      <div className="grid grid-cols-2 gap-2.5">
        {/* Left: Post Need */}
        <Link
          href="/requirements/new"
          className="group relative flex items-center justify-between gap-1 overflow-hidden rounded-2xl border border-[#BCEFD0] bg-gradient-to-r from-[#E4FAEC] via-[#F2FDF6] to-white px-2 py-2.5 shadow-soft transition-transform active:scale-[0.98] dark:border-emerald-500/25 dark:from-[#0C3831] dark:via-[#102D2A] dark:to-[#102D2A]"
        >
          {/* Decorative bottom-right emerald wave */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 40"
            fill="none"
            className="pointer-events-none absolute bottom-0 right-0 h-8 w-20"
          >
            <path
              d="M25 40C52 34 72 16 100 6V40H25Z"
              fill="#00B83F"
              fillOpacity="0.16"
            />
            <path
              d="M52 40C72 34 86 22 100 15V40H52Z"
              fill="#00B83F"
              fillOpacity="0.28"
            />
          </svg>

          <div className="relative z-10 flex min-w-0 items-center gap-1.5">
            <img
              src="/images/actions/post-need.svg"
              alt="Post Need"
              className="h-9 w-9 shrink-0 object-contain drop-shadow-sm transition-transform duration-200 group-hover:scale-105"
            />
            <p className="whitespace-nowrap text-[11.5px] font-extrabold leading-tight tracking-tight text-[#0B2E2B] dark:text-foreground">
              Post Need
            </p>
          </div>

          <span className="relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-primary">
            <ChevronRight className="h-3 w-3 stroke-[2.6]" />
          </span>
        </Link>

        {/* Right: List Business */}
        <Link
          href="/register?role=business"
          className="group relative flex items-center justify-between gap-1 overflow-hidden rounded-2xl border border-[#C9E1FA] bg-gradient-to-r from-[#E8F2FF] via-[#F4F9FF] to-white px-2 py-2.5 shadow-soft transition-transform active:scale-[0.98] dark:border-sky-500/25 dark:from-[#0E2F3D] dark:via-[#102D2A] dark:to-[#102D2A]"
        >
          {/* Decorative bottom-right sky wave */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 40"
            fill="none"
            className="pointer-events-none absolute bottom-0 right-0 h-8 w-20"
          >
            <path
              d="M25 40C52 34 72 16 100 6V40H25Z"
              fill="#38BDF8"
              fillOpacity="0.18"
            />
            <path
              d="M52 40C72 34 86 22 100 15V40H52Z"
              fill="#38BDF8"
              fillOpacity="0.3"
            />
          </svg>

          <div className="relative z-10 flex min-w-0 items-center gap-1.5">
            <img
              src="/images/actions/list-business.svg"
              alt="List Business"
              className="h-9 w-9 shrink-0 object-contain drop-shadow-sm transition-transform duration-200 group-hover:scale-105"
            />
            <p className="whitespace-nowrap text-[11.5px] font-extrabold leading-tight tracking-tight text-[#0B2E2B] dark:text-foreground">
              List Business
            </p>
          </div>

          <span className="relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-500/15 text-primary">
            <ChevronRight className="h-3 w-3 stroke-[2.6]" />
          </span>
        </Link>
      </div>

      {/* Spacious Illustrated Recent Opportunities Strip */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-extrabold tracking-tight text-foreground">
            Recent Opportunities
          </h2>
          <Link
            href="/jobs"
            className="inline-flex items-center gap-1 text-xs font-bold text-primary"
          >
            See all <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1">
          {RECENT_OPPORTUNITIES.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="flex w-[292px] shrink-0 snap-start items-stretch gap-3 rounded-2xl border border-border/80 bg-card p-3 shadow-soft transition-transform active:scale-[0.98]"
            >
              {/* Left 3D Visual Tile */}
              <div className="h-[96px] w-[86px] shrink-0 overflow-hidden rounded-xl bg-muted ring-1 ring-black/[0.04] dark:ring-white/10">
                <img
                  src={item.image}
                  alt={item.tag}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Right Structured Info Stack */}
              <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${item.tagStyle}`}
                    >
                      {item.tag}
                    </span>
                    <span className="text-[11px] font-medium text-muted-foreground">
                      {item.time}
                    </span>
                  </div>

                  <p className="mt-1.5 truncate text-[13.5px] font-extrabold leading-snug text-foreground">
                    {item.title}
                  </p>

                  <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3 shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </p>
                </div>

                <div className="mt-2 flex items-center justify-between gap-2">
                  <p className={`text-sm font-black leading-none ${item.priceStyle}`}>
                    {item.price}
                    {item.unit && (
                      <span className="text-[11px] font-semibold opacity-80">
                        {item.unit}
                      </span>
                    )}
                  </p>

                  <span
                    className={`inline-flex shrink-0 items-center gap-0.5 rounded-full border px-2.5 py-1 text-[10px] font-bold ${item.ctaStyle}`}
                  >
                    View Details
                    <ChevronRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
