"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Briefcase,
  Hammer,
  MapPin,
  Sparkles,
  Store,
  Truck,
  Wrench,
} from "lucide-react";
import { useLocationStore } from "@/stores/use-location-store";

const RADAR_NODES = [
  {
    id: "workers",
    label: "Skilled Workers",
    sub: "1.2 km",
    href: "/workers",
    icon: Hammer,
    position: "left-5 top-7",
    spoke: "M210 165 L105 58",
    floatDuration: 4.4,
    floatOffset: -3.5,
    iconStyle:
      "bg-gradient-to-br from-amber-100 to-orange-50 text-amber-600 ring-1 ring-amber-200/80 dark:from-amber-500/20 dark:to-amber-500/5 dark:text-amber-300 dark:ring-amber-400/30",
    delay: 0.08,
  },
  {
    id: "shops",
    label: "Local Shops",
    sub: "0.8 km",
    href: "/businesses",
    icon: Store,
    position: "right-5 top-11",
    spoke: "M210 165 L322 72",
    floatDuration: 5.1,
    floatOffset: 3.5,
    iconStyle:
      "bg-gradient-to-br from-rose-100 to-pink-50 text-rose-600 ring-1 ring-rose-200/80 dark:from-rose-500/20 dark:to-rose-500/5 dark:text-rose-300 dark:ring-rose-400/30",
    delay: 0.14,
  },
  {
    id: "services",
    label: "Home Services",
    sub: "1.5 km",
    href: "/services",
    icon: Wrench,
    position: "left-2 top-[45%]",
    spoke: "M210 165 L78 168",
    floatDuration: 4.8,
    floatOffset: 3,
    iconStyle:
      "bg-gradient-to-br from-sky-100 to-blue-50 text-sky-600 ring-1 ring-sky-200/80 dark:from-sky-500/20 dark:to-sky-500/5 dark:text-sky-300 dark:ring-sky-400/30",
    delay: 0.2,
  },
  {
    id: "jobs",
    label: "Local Jobs",
    sub: "2.1 km",
    href: "/jobs",
    icon: Briefcase,
    position: "right-2 top-[49%]",
    spoke: "M210 165 L344 180",
    floatDuration: 5.4,
    floatOffset: -3,
    iconStyle:
      "bg-gradient-to-br from-emerald-100 to-green-50 text-emerald-600 ring-1 ring-emerald-200/80 dark:from-emerald-500/20 dark:to-emerald-500/5 dark:text-emerald-300 dark:ring-emerald-400/30",
    delay: 0.26,
  },
  {
    id: "events",
    label: "Events & Catering",
    sub: "1.9 km",
    href: "/categories/catering",
    icon: Sparkles,
    position: "bottom-7 left-7",
    spoke: "M210 165 L118 272",
    floatDuration: 4.6,
    floatOffset: -3,
    iconStyle:
      "bg-gradient-to-br from-violet-100 to-purple-50 text-violet-600 ring-1 ring-violet-200/80 dark:from-violet-500/20 dark:to-violet-500/5 dark:text-violet-300 dark:ring-violet-400/30",
    delay: 0.32,
  },
  {
    id: "materials",
    label: "Materials & Logistics",
    sub: "2.4 km",
    href: "/categories/building-materials",
    icon: Truck,
    position: "bottom-7 right-6",
    spoke: "M210 165 L312 272",
    floatDuration: 5.2,
    floatOffset: 3.5,
    iconStyle:
      "bg-gradient-to-br from-lime-100 to-emerald-50 text-lime-700 ring-1 ring-lime-200/80 dark:from-lime-500/20 dark:to-lime-500/5 dark:text-lime-300 dark:ring-lime-400/30",
    delay: 0.38,
  },
] as const;

export function HeroLocalRadar() {
  const { selectedLocation } = useLocationStore();
  const prefersReduced = useReducedMotion();
  const shortArea = selectedLocation.split(",")[0];

  const [activeIdx, setActiveIdx] = React.useState(0);
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);

  // Subtle rotating node spotlight when user isn't hovering
  React.useEffect(() => {
    if (prefersReduced || hoveredIdx !== null) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % RADAR_NODES.length);
    }, 2400);
    return () => clearInterval(timer);
  }, [prefersReduced, hoveredIdx]);

  const highlightedIdx = hoveredIdx !== null ? hoveredIdx : activeIdx;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="relative mx-auto w-full max-w-[470px] py-8"
    >
      {/* Outer Glass Map Card */}
      <div className="relative overflow-hidden rounded-[2rem] border border-primary/15 bg-card/85 p-4 shadow-[0_24px_60px_-18px_rgba(0,59,53,0.16)] backdrop-blur-md dark:border-brand-borderDark dark:bg-card/80">
        {/* Minimal Window Header */}
        <div className="relative z-20 mb-2 flex items-center justify-between px-2">
          <div className="flex items-center gap-2 text-xs font-bold text-foreground">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary/15 text-primary">
              <MapPin className="h-3.5 w-3.5" />
            </span>
            <span>{shortArea}</span>
            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
              5 km radius
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-brand-lime" />
            <span className="h-2 w-2 rounded-full bg-brand-green" />
            <span className="h-2 w-2 rounded-full bg-brand-teal dark:bg-primary/40" />
          </div>
        </div>

        {/* Radar Interactive Stage */}
        <div className="relative h-[330px] w-full overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#F4FBF6] via-[#ECF8F0] to-[#E1F4E8] dark:from-[#072E2C] dark:via-[#0B3834] dark:to-[#0E423B]">
          {/* Rotating Conic Radar Sweep Beam */}
          {!prefersReduced && (
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 dark:opacity-35"
              style={{
                background:
                  "conic-gradient(from 0deg, rgba(0, 184, 63, 0.22) 0deg, rgba(166, 239, 50, 0.08) 42deg, transparent 78deg, transparent 360deg)",
              }}
            />
          )}

          {/* Faint Vector Street Grid + Concentric Radar Rings + Dynamic Spokes */}
          <svg
            aria-hidden="true"
            viewBox="0 0 420 330"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {/* Subtle architectural street lines */}
            <path
              d="M0 95 H420 M0 235 H420 M110 0 V330 M310 0 V330 M45 330 L175 0 M250 330 L385 0"
              stroke="currentColor"
              className="text-brand-teal/[0.06] dark:text-brand-lime/[0.06]"
              strokeWidth="1"
            />

            {/* Inner solid ring */}
            <circle
              cx="210"
              cy="165"
              r="58"
              stroke="currentColor"
              className="text-primary/25"
              strokeWidth="1.25"
            />

            {/* Middle slow-rotating dashed ring */}
            <motion.circle
              cx="210"
              cy="165"
              r="108"
              stroke="currentColor"
              className="text-primary/25"
              strokeWidth="1.3"
              strokeDasharray="6 6"
              style={{ transformOrigin: "210px 165px" }}
              animate={prefersReduced ? undefined : { rotate: 360 }}
              transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
            />

            {/* Outer ring */}
            <circle
              cx="210"
              cy="165"
              r="156"
              stroke="currentColor"
              className="text-primary/15"
              strokeWidth="1.25"
            />

            {/* Animated brand orbital highlight arc */}
            <motion.ellipse
              cx="210"
              cy="165"
              rx="145"
              ry="72"
              transform="rotate(-20 210 165)"
              stroke="url(#radar-orbit-grad)"
              strokeWidth="2.4"
              strokeDasharray="95 250"
              strokeLinecap="round"
              animate={
                prefersReduced
                  ? undefined
                  : { strokeDashoffset: [0, -345] }
              }
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />

            {/* Connector spokes — highlighted spoke glows in emerald */}
            {RADAR_NODES.map((node, idx) => {
              const isHighlighted = highlightedIdx === idx;
              return (
                <motion.path
                  key={node.id}
                  d={node.spoke}
                  stroke="currentColor"
                  className={
                    isHighlighted ? "text-primary" : "text-primary/15"
                  }
                  strokeWidth={isHighlighted ? 2 : 1.2}
                  strokeDasharray={isHighlighted ? "4 3" : "3 4"}
                  animate={{
                    opacity: isHighlighted ? 0.9 : 0.45,
                  }}
                  transition={{ duration: 0.3 }}
                />
              );
            })}

            <defs>
              <linearGradient
                id="radar-orbit-grad"
                x1="70"
                y1="210"
                x2="350"
                y2="115"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#A6EF32" />
                <stop offset="1" stopColor="#00B83F" />
              </linearGradient>
            </defs>
          </svg>

          {/* Center AnythingLocal Hub Emblem with Dual Sonar Ripples */}
          <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
            <div className="relative flex items-center justify-center">
              {!prefersReduced && (
                <>
                  <motion.span
                    aria-hidden="true"
                    className="absolute h-16 w-16 rounded-full border border-primary/40 bg-primary/10"
                    animate={{ scale: [0.95, 2.35], opacity: [0.55, 0] }}
                    transition={{
                      duration: 2.8,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                  />
                  <motion.span
                    aria-hidden="true"
                    className="absolute h-16 w-16 rounded-full border border-brand-lime/50 bg-brand-lime/10"
                    animate={{ scale: [0.95, 2.35], opacity: [0.45, 0] }}
                    transition={{
                      duration: 2.8,
                      delay: 1.4,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                  />
                </>
              )}

              <motion.div
                whileHover={{ scale: 1.07 }}
                transition={{ type: "spring", stiffness: 360, damping: 20 }}
                className="relative flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-primary/25 bg-white shadow-elevated dark:border-primary/40 dark:bg-brand-darkBg"
              >
                <img
                  src="/logos/logo-icon.svg"
                  alt="AnythingLocal Hub"
                  className="h-11 w-11 object-contain"
                />
              </motion.div>
            </div>
          </div>

          {/* 6 Clickable Orbiting Local Discovery Nodes */}
          {RADAR_NODES.map((node, idx) => {
            const Icon = node.icon;
            const isHighlighted = highlightedIdx === idx;
            return (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, scale: 0.88 }}
                animate={
                  prefersReduced
                    ? { opacity: 1, scale: 1 }
                    : {
                        opacity: 1,
                        scale: isHighlighted ? 1.04 : 1,
                        y: [0, node.floatOffset, 0],
                      }
                }
                transition={{
                  opacity: { duration: 0.35, delay: node.delay },
                  scale: { type: "spring", stiffness: 300, damping: 22 },
                  y: {
                    duration: node.floatDuration,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: node.delay,
                  },
                }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`absolute z-20 ${node.position}`}
              >
                <Link
                  href={node.href}
                  className={`group flex items-center gap-2 rounded-2xl border bg-card/95 px-2.5 py-2 backdrop-blur-md transition-all duration-200 dark:border-brand-borderDark ${
                    isHighlighted
                      ? "border-primary/60 shadow-[0_12px_28px_-8px_rgba(0,184,63,0.28)] ring-2 ring-primary/15"
                      : "border-white/90 shadow-card hover:border-primary/50 hover:shadow-elevated"
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-110 ${node.iconStyle}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="pr-1">
                    <p
                      className={`text-[11px] font-extrabold leading-tight transition-colors ${
                        isHighlighted
                          ? "text-primary"
                          : "text-foreground group-hover:text-primary"
                      }`}
                    >
                      {node.label}
                    </p>
                    <p className="text-[10px] font-semibold text-muted-foreground">
                      {node.sub} away
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Subtle Bottom Strip */}
        <div className="mt-2.5 flex items-center justify-between px-2 text-[11px] font-medium text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Click any node to explore nearby
          </span>
          <span className="font-bold text-primary">
            {RADAR_NODES[highlightedIdx]?.label}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
