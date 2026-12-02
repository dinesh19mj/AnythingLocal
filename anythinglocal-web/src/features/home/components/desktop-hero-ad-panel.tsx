"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Megaphone,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface DesktopAdSlide {
  id: string;
  tag: string;
  advertiser: string;
  location: string;
  rating?: string;
  offerPill: string;
  headline: string;
  description: string;
  ctaLabel: string;
  href: string;
  image: string;
  isSvg?: boolean;
  gradient: string;
  accentPill: string;
  ctaClass: string;
}

const DESKTOP_AD_SLIDES: DesktopAdSlide[] = [
  {
    id: "sri-lakshmi-hardware",
    tag: "Sponsored",
    advertiser: "Sri Lakshmi Hardware & Tools",
    location: "Koramangala · 1.1 km",
    rating: "4.8",
    offerPill: "FLAT 15% OFF BULK ORDERS",
    headline: "Bosch, Makita & Site Hardware at Wholesale Rates",
    description:
      "Same-day site delivery for contractors, carpenters & homeowners across Bengaluru.",
    ctaLabel: "Visit Storefront",
    href: "/businesses/sri-lakshmi-hardware-and-tools",
    image: "/images/categories/shops.jpg",
    gradient: "from-[#003B35] via-[#045247] to-[#062D2B]",
    accentPill: "bg-[#A6EF32] text-[#062D2B]",
    ctaClass: "bg-[#A6EF32] text-[#062D2B] hover:bg-[#b5f54c]",
  },
  {
    id: "home-care-fest",
    tag: "Featured Promo",
    advertiser: "AnythingLocal Home Care",
    location: "Doorstep Service · 60 Min",
    rating: "4.9",
    offerPill: "STARTING AT ₹499",
    headline: "Deep Home Cleaning, Painting & AC Servicing",
    description:
      "Background-verified technicians with transparent upfront pricing and zero hidden charges.",
    ctaLabel: "Explore Packages",
    href: "/categories/home-services",
    image: "/images/categories/home-care.jpg",
    gradient: "from-[#007A33] via-[#00A33B] to-[#005C2B]",
    accentPill: "bg-white text-[#007A33]",
    ctaClass: "bg-white text-[#062D2B] hover:bg-emerald-50",
  },
  {
    id: "greenwood-timber",
    tag: "Sponsored",
    advertiser: "GreenWood Timber & Plywood",
    location: "Indiranagar · 1.8 km",
    rating: "4.9",
    offerPill: "FACTORY DIRECT PRICING",
    headline: "BWP Marine Plywood, Veneers & Custom Teak",
    description:
      "Free cutting list estimates & priority dispatch for interior designers and builders.",
    ctaLabel: "Request Quote",
    href: "/businesses",
    image: "/images/categories/furniture.jpg",
    gradient: "from-[#4A2508] via-[#7C3A0B] to-[#2E1605]",
    accentPill: "bg-[#FDE047] text-[#2E1605]",
    ctaClass: "bg-[#FDE047] text-[#2E1605] hover:bg-[#fef08a]",
  },
  {
    id: "advertise-here",
    tag: "Ad Spotlight",
    advertiser: "Promote Your Local Business",
    location: "12,400+ Active Local Shoppers",
    offerPill: "FEATURED HERO SLOT",
    headline: "Put Your Shop Front & Center in Your Neighborhood",
    description:
      "Get 4x more direct calls, storefront visits, and bulk quote enquiries with local ads.",
    ctaLabel: "Advertise With Us",
    href: "/register?role=business",
    image: "/images/actions/list-business.svg",
    isSvg: true,
    gradient: "from-[#0B2942] via-[#0F3F5C] to-[#062D2B]",
    accentPill: "bg-[#A6EF32] text-[#062D2B]",
    ctaClass: "bg-[#A6EF32] text-[#062D2B] hover:bg-[#b5f54c]",
  },
];

const AUTOPLAY_MS = 5500;

export function DesktopHeroAdPanel() {
  const [index, setIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % DESKTOP_AD_SLIDES.length);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  const active = DESKTOP_AD_SLIDES[index];

  const handlePrev = () => {
    setIndex(
      (prev) => (prev - 1 + DESKTOP_AD_SLIDES.length) % DESKTOP_AD_SLIDES.length
    );
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % DESKTOP_AD_SLIDES.length);
  };

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full max-w-[470px]"
    >
      {/* Outer Glass Frame */}
      <div className="overflow-hidden rounded-[28px] border border-border/80 bg-card/95 p-2.5 shadow-elevated backdrop-blur-md">
        {/* Top Ad Header Bar */}
        <div className="mb-2 flex items-center justify-between px-2 pt-0.5">
          <div className="flex items-center gap-1.5">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-primary/15 text-primary">
              <Megaphone className="h-3 w-3" />
            </span>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-foreground">
              Local Spotlight
            </span>
            <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold text-muted-foreground">
              {active.tag}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous ad"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-border/80 bg-background text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next ad"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-border/80 bg-background text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Animated Ad Canvas */}
        <div className="relative h-[278px] overflow-hidden rounded-[22px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className={cn(
                "relative flex h-full flex-col justify-between overflow-hidden bg-gradient-to-br p-5 text-white",
                active.gradient
              )}
            >
              {/* Subtle architectural dot matrix */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.08]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
                  backgroundSize: "18px 18px",
                }}
              />

              {/* Ambient glow orb */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -right-12 h-48 w-48 rounded-full bg-white/15 blur-3xl"
              />

              {/* Top Row: Offer Pill + Rating */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-wider shadow-sm",
                    active.accentPill
                  )}
                >
                  <Sparkles className="h-2.5 w-2.5" />
                  {active.offerPill}
                </span>

                {active.rating && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/25 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-300 backdrop-blur-sm">
                    <Star className="h-3 w-3 fill-amber-300 text-amber-300" />
                    {active.rating}
                  </span>
                )}
              </div>

              {/* Middle Content + 3D Artwork */}
              <div className="relative z-10 my-auto flex items-center justify-between gap-4 py-2">
                <div className="min-w-0 flex-1">
                  <p className="inline-flex items-center gap-1 text-[11px] font-bold text-white/85">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#A6EF32]" />
                    <span className="truncate">{active.advertiser}</span>
                  </p>
                  <h2 className="mt-1.5 text-xl font-extrabold leading-snug tracking-tight text-white">
                    {active.headline}
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/80">
                    {active.description}
                  </p>
                </div>

                {/* 3D Showcase Dome */}
                <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-b-2xl rounded-t-full border-2 border-white/25 bg-white/15 p-1 shadow-lg backdrop-blur-sm">
                  <img
                    src={active.image}
                    alt={active.advertiser}
                    className={cn(
                      "h-full w-full",
                      active.isSvg
                        ? "object-contain p-2.5"
                        : "rounded-b-xl rounded-t-full object-cover"
                    )}
                  />
                </div>
              </div>

              {/* Bottom Bar: Location + Primary CTA */}
              <div className="relative z-10 flex items-center justify-between gap-3 border-t border-white/15 pt-3">
                <span className="inline-flex min-w-0 items-center gap-1 text-[11px] font-semibold text-white/80">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#A6EF32]" />
                  <span className="truncate">{active.location}</span>
                </span>

                <Link
                  href={active.href}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold shadow-sm transition-all",
                    active.ctaClass
                  )}
                >
                  {active.ctaLabel}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Animated Autoplay Progress Bar */}
          {!paused && (
            <motion.div
              key={`progress-${active.id}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
              style={{ transformOrigin: "left" }}
              className="pointer-events-none absolute bottom-0 left-0 right-0 h-[3px] bg-[#A6EF32]"
            />
          )}
        </div>

        {/* Footer Controls: Slide Dots + Advertise CTA */}
        <div className="mt-2.5 flex items-center justify-between px-2 pb-0.5">
          <div className="flex items-center gap-1.5">
            {DESKTOP_AD_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={`View ad ${idx + 1}: ${slide.advertiser}`}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  idx === index
                    ? "w-6 bg-primary"
                    : "w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                )}
              />
            ))}
          </div>

          <Link
            href="/register?role=business"
            className="inline-flex items-center gap-1 text-[11px] font-bold text-muted-foreground transition hover:text-primary"
          >
            Advertise your business
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
