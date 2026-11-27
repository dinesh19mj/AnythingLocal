"use client";

import * as React from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Clock,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { WorkerCard } from "@/components/cards/worker-card";
import {
  EmptyState,
  ErrorState,
  LoadingSkeleton,
} from "@/components/common/states";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { marketplaceService } from "@/services/marketplace.service";
import { cn, formatCurrency } from "@/lib/utils/cn";

const SKILLS = [
  "all",
  "Carpenter",
  "Electrician",
  "Plumber",
  "Painter",
  "Mason",
  "Welder",
  "Wood Cutter",
  "Construction Helper",
];

const EXP_OPTIONS = [
  { value: 0, label: "Any" },
  { value: 3, label: "3+ yrs" },
  { value: 5, label: "5+ yrs" },
  { value: 10, label: "10+ yrs" },
];

const RATING_OPTIONS = [
  { value: 0, label: "Any" },
  { value: 4, label: "4.0+" },
  { value: 4.5, label: "4.5+" },
  { value: 4.8, label: "4.8+" },
];

export default function WorkersPage() {
  const [q, setQ] = React.useState("");
  const [skill, setSkill] = React.useState("all");
  const [maxDistanceKm, setMaxDistanceKm] = React.useState(10);
  const [minExperience, setMinExperience] = React.useState(0);
  const [maxDailyWage, setMaxDailyWage] = React.useState(1500);
  const [availableOnly, setAvailableOnly] = React.useState(false);
  const [verifiedOnly, setVerifiedOnly] = React.useState(false);
  const [minRating, setMinRating] = React.useState(0);
  const [sortBy, setSortBy] = React.useState<
    "relevance" | "nearest" | "highest_rated" | "wage_low"
  >("relevance");
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const {
    data: workers = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: [
      "workers",
      q,
      skill,
      maxDistanceKm,
      minExperience,
      maxDailyWage,
      availableOnly,
      verifiedOnly,
      minRating,
      sortBy,
    ],
    queryFn: () =>
      marketplaceService.getWorkers({
        q,
        skill,
        maxDistanceKm,
        minExperience,
        maxDailyWage,
        availableOnly,
        verifiedOnly,
        minRating,
        sortBy,
      }),
  });

  const activeFilterCount =
    (skill !== "all" ? 1 : 0) +
    (maxDistanceKm !== 10 ? 1 : 0) +
    (minExperience > 0 ? 1 : 0) +
    (maxDailyWage !== 1500 ? 1 : 0) +
    (availableOnly ? 1 : 0) +
    (verifiedOnly ? 1 : 0) +
    (minRating > 0 ? 1 : 0);

  const resetFilters = () => {
    setQ("");
    setSkill("all");
    setMaxDistanceKm(10);
    setMinExperience(0);
    setMaxDailyWage(1500);
    setAvailableOnly(false);
    setVerifiedOnly(false);
    setMinRating(0);
    setSortBy("relevance");
  };

  return (
    <PageContainer className="pb-28 pt-3 lg:py-8">
      {/* =========================================================
          DEDICATED MOBILE WORKFORCE HUB (< lg) — LIGHT THEME ONLY
         ========================================================= */}
      <div className="space-y-4 lg:hidden">
        {/* Pastel Hero Card */}
        <div className="relative overflow-hidden rounded-3xl border border-emerald-200/70 bg-gradient-to-br from-[#E8F4FF] via-[#FFFFFF] to-[#E8FAF0] p-4 shadow-[0_12px_30px_rgba(0,59,53,0.06)]">
          <div className="flex items-center gap-3.5">
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-b-2xl rounded-t-full bg-[#E9F3FF] p-0.5 shadow-sm ring-1 ring-black/[0.05]">
              <img
                src="/images/roles/worker.svg"
                alt="Skilled Workers"
                className="h-full w-full rounded-b-xl rounded-t-full object-cover"
              />
            </div>

            <div className="min-w-0 flex-1">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-extrabold text-[#008A2F] shadow-sm ring-1 ring-emerald-200/70">
                <Sparkles className="h-2.5 w-2.5 text-[#00B83F]" />
                Local Workforce Directory
              </span>
              <h1 className="mt-1.5 text-xl font-extrabold leading-tight tracking-tight text-[#062D2B]">
                Skilled Workers Near You
              </h1>
              <p className="mt-0.5 text-xs text-slate-600">
                Compare wages, experience &amp; verified reviews.
              </p>
            </div>
          </div>

          {/* Search + Filter Bar */}
          <div className="mt-3.5 flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#00B83F]" />
              <input
                type="text"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search carpenter, electrician, name..."
                className="h-10 w-full rounded-2xl border border-slate-200/90 bg-white pl-10 pr-9 text-xs font-medium text-[#062D2B] shadow-sm placeholder:text-slate-400 focus:border-[#00B83F] focus:outline-none"
              />
              {q && (
                <button
                  type="button"
                  onClick={() => setQ("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-slate-100 text-slate-500"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open worker filters"
              className={cn(
                "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border shadow-sm transition active:scale-95",
                activeFilterCount > 0
                  ? "border-[#00B83F] bg-[#00B83F] text-white"
                  : "border-slate-200 bg-white text-[#062D2B]"
              )}
            >
              <SlidersHorizontal className="h-4 w-4" />
              {activeFilterCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#A6EF32] text-[9px] font-black text-[#062D2B] ring-2 ring-white">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Swipeable Skill Filter Pills */}
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-0.5">
          {SKILLS.map((s) => {
            const active = skill === s;
            return (
              <button
                key={s}
                type="button"
                onClick={() => setSkill(s)}
                className={cn(
                  "shrink-0 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-all active:scale-95",
                  active
                    ? "bg-[#003B35] text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600"
                )}
              >
                {s === "all" ? "All Skills" : s}
              </button>
            );
          })}
        </div>

        {/* Quick Toggles & Sort Row */}
        <div className="flex items-center justify-between gap-2">
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
            <button
              type="button"
              onClick={() => setAvailableOnly((v) => !v)}
              className={cn(
                "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold transition active:scale-95",
                availableOnly
                  ? "border-[#00B83F] bg-[#E8F8EE] text-[#008A2F]"
                  : "border-slate-200 bg-white text-slate-600"
              )}
            >
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  availableOnly ? "bg-[#00B83F]" : "bg-slate-400"
                )}
              />
              Available
            </button>
            <button
              type="button"
              onClick={() => setVerifiedOnly((v) => !v)}
              className={cn(
                "inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold transition active:scale-95",
                verifiedOnly
                  ? "border-[#00B83F] bg-[#E8F8EE] text-[#008A2F]"
                  : "border-slate-200 bg-white text-slate-600"
              )}
            >
              <ShieldCheck className="h-3 w-3" />
              Verified
            </button>
          </div>

          <div className="relative shrink-0">
            <select
              aria-label="Sort workers"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="h-8 appearance-none rounded-full border border-slate-200 bg-white pl-3 pr-7 text-[11px] font-bold text-[#062D2B] shadow-sm focus:border-[#00B83F] focus:outline-none"
            >
              <option value="relevance">Relevance</option>
              <option value="nearest">Nearest</option>
              <option value="highest_rated">Top Rated</option>
              <option value="wage_low">Wage: Low</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          </div>
        </div>

        {/* Results Count Bar */}
        <div className="flex items-center justify-between px-0.5 text-xs">
          <span className="font-bold text-slate-500">
            Showing{" "}
            <span className="font-extrabold text-[#062D2B]">
              {workers.length}
            </span>{" "}
            skilled {workers.length === 1 ? "worker" : "workers"}
          </span>
          {(activeFilterCount > 0 || q) && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 font-bold text-[#00B83F]"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          )}
        </div>

        {/* Results List */}
        {isLoading ? (
          <LoadingSkeleton count={4} />
        ) : isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : workers.length === 0 ? (
          <EmptyState
            title="No workers match your filters"
            description="Try expanding your max distance, daily wage limit, or skill."
            actionLabel="Clear Filters"
            onAction={resetFilters}
          />
        ) : (
          <div className="grid grid-cols-1 gap-3.5">
            {workers.map((worker) => (
              <WorkerCard key={worker.id} worker={worker} />
            ))}
          </div>
        )}

        {/* Bottom Worker Registration Callout */}
        <div className="flex items-center justify-between gap-3 rounded-3xl bg-[#003B35] p-4 text-white shadow-[0_12px_28px_rgba(0,59,53,0.16)]">
          <div>
            <p className="text-xs font-extrabold text-white">
              Are you a skilled worker?
            </p>
            <p className="mt-0.5 text-[11px] text-emerald-100/80">
              Create a free profile &amp; get direct local jobs
            </p>
          </div>
          <Link
            href="/register?role=worker"
            className="shrink-0 rounded-xl bg-[#A6EF32] px-3.5 py-2 text-xs font-extrabold text-[#062D2B] shadow-sm active:scale-95"
          >
            Join Free
          </Link>
        </div>
      </div>

      {/* =========================================================
          DESKTOP WORKFORCE DIRECTORY (>= lg)
         ========================================================= */}
      <div className="hidden space-y-7 lg:block">
        {/* Hero Directory Card */}
        <Card className="overflow-hidden rounded-3xl border-border/80 shadow-soft">
          <div className="bg-gradient-to-r from-primary/[0.09] via-sky-500/[0.04] to-transparent p-7 dark:from-primary/15">
            <div className="flex items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-b-2xl rounded-t-full bg-[#E9F3FF] p-1 shadow-card ring-1 ring-black/[0.05]">
                  <img
                    src="/images/roles/worker.svg"
                    alt="Local Workforce Directory"
                    className="h-full w-full rounded-b-xl rounded-t-full object-cover"
                  />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-xs font-extrabold text-primary">
                    <Sparkles className="h-3.5 w-3.5" />
                    Local Workforce Directory
                  </span>
                  <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground">
                    Find Skilled Workers Near You
                  </h1>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Compare daily wages, verified experience, distance,
                    availability, and neighborhood ratings.
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2.5">
                <Button
                  variant="outline"
                  className="h-11 rounded-2xl px-4 font-bold"
                  asChild
                >
                  <Link href="/register?role=worker">Join as Worker</Link>
                </Button>
                <Button
                  className="h-11 rounded-2xl bg-gradient-to-r from-[#00B83F] to-[#16A34A] px-5 font-bold text-white shadow-[0_8px_20px_rgba(0,184,63,0.24)] hover:opacity-95"
                  asChild
                >
                  <Link href="/jobs/post">
                    Post a Job
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Integrated Search + Sort + Skill Pills */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-5">
              <div className="flex flex-wrap items-center gap-2">
                {SKILLS.map((s) => {
                  const active = skill === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSkill(s)}
                      className={cn(
                        "rounded-full px-3.5 py-1.5 text-xs font-bold transition",
                        active
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                      )}
                    >
                      {s === "all" ? "All Skills" : s}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2.5">
                <div className="relative w-64">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Search skill or worker..."
                    className="h-10 rounded-xl pl-9 pr-8"
                  />
                  {q && (
                    <button
                      type="button"
                      onClick={() => setQ("")}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <div className="relative">
                  <select
                    aria-label="Sort workers"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                    className="h-10 appearance-none rounded-xl border border-border bg-card pl-3.5 pr-8 text-xs font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="relevance">Sort: Relevance</option>
                    <option value="nearest">Sort: Nearest First</option>
                    <option value="highest_rated">Sort: Highest Rated</option>
                    <option value="wage_low">Sort: Wage Low to High</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* 12-Column Directory Grid */}
        <div className="grid grid-cols-12 gap-7">
          {/* Sticky Filter Sidebar */}
          <aside className="col-span-3">
            <Card className="sticky top-24 space-y-5 rounded-3xl border-border/80 p-5 shadow-soft">
              <div className="flex items-center justify-between border-b border-border/70 pb-3.5">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-extrabold text-foreground">
                    Filters
                  </h2>
                  {activeFilterCount > 0 && (
                    <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-extrabold text-primary">
                      {activeFilterCount}
                    </span>
                  )}
                </div>
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>
                )}
              </div>

              {/* Max Distance */}
              <div>
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-foreground">Max Distance</span>
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 font-extrabold text-primary">
                    {maxDistanceKm} km
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={15}
                  value={maxDistanceKm}
                  onChange={(e) => setMaxDistanceKm(Number(e.target.value))}
                  className="mt-2.5 w-full accent-primary"
                />
              </div>

              {/* Max Daily Wage */}
              <div>
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-foreground">
                    Max Daily Wage
                  </span>
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 font-extrabold text-primary">
                    {formatCurrency(maxDailyWage)}
                  </span>
                </div>
                <input
                  type="range"
                  min={500}
                  max={2000}
                  step={50}
                  value={maxDailyWage}
                  onChange={(e) => setMaxDailyWage(Number(e.target.value))}
                  className="mt-2.5 w-full accent-primary"
                />
              </div>

              {/* Experience Pills */}
              <div>
                <label className="text-xs font-bold text-foreground">
                  Minimum Experience
                </label>
                <div className="mt-2 grid grid-cols-2 gap-1.5">
                  {EXP_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setMinExperience(opt.value)}
                      className={cn(
                        "rounded-xl border py-1.5 text-xs font-bold transition",
                        minExperience === opt.value
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-background text-muted-foreground hover:border-primary/40"
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Rating Pills */}
              <div>
                <label className="text-xs font-bold text-foreground">
                  Minimum Rating
                </label>
                <div className="mt-2 grid grid-cols-2 gap-1.5">
                  {RATING_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setMinRating(opt.value)}
                      className={cn(
                        "inline-flex items-center justify-center gap-1 rounded-xl border py-1.5 text-xs font-bold transition",
                        minRating === opt.value
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-background text-muted-foreground hover:border-primary/40"
                      )}
                    >
                      {opt.value > 0 && (
                        <Star className="h-3 w-3 fill-amber-400 text-amber-500" />
                      )}
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Toggles */}
              <div className="space-y-2 border-t border-border/70 pt-4">
                <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-border/80 bg-muted/30 p-3 transition hover:border-primary/40">
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-foreground">
                    <Clock className="h-3.5 w-3.5 text-primary" />
                    Available Today
                  </span>
                  <input
                    type="checkbox"
                    checked={availableOnly}
                    onChange={(e) => setAvailableOnly(e.target.checked)}
                    className="h-4 w-4 accent-primary"
                  />
                </label>
                <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-border/80 bg-muted/30 p-3 transition hover:border-primary/40">
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-foreground">
                    <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                    Verified Only
                  </span>
                  <input
                    type="checkbox"
                    checked={verifiedOnly}
                    onChange={(e) => setVerifiedOnly(e.target.checked)}
                    className="h-4 w-4 accent-primary"
                  />
                </label>
              </div>
            </Card>
          </aside>

          {/* Results Column */}
          <div className="col-span-9 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-muted-foreground">
                Showing{" "}
                <span className="font-extrabold text-foreground">
                  {workers.length}
                </span>{" "}
                {workers.length === 1 ? "worker" : "workers"}
                {skill !== "all" ? ` in ${skill}` : ""}
              </p>
              {(activeFilterCount > 0 || q) && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-bold text-primary hover:underline"
                >
                  Clear all filters
                </button>
              )}
            </div>

            {isLoading ? (
              <LoadingSkeleton count={6} className="lg:grid-cols-2" />
            ) : isError ? (
              <ErrorState onRetry={() => refetch()} />
            ) : workers.length === 0 ? (
              <EmptyState
                title="No workers match your filters"
                description="Try adjusting your max distance, daily wage ceiling, or skill selection."
                actionLabel="Clear Filters"
                onAction={resetFilters}
              />
            ) : (
              <div className="grid grid-cols-2 gap-5">
                {workers.map((worker) => (
                  <WorkerCard key={worker.id} worker={worker} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* =========================================================
          MOBILE BOTTOM-SHEET FILTER DRAWER (LIGHT THEME ONLY)
         ========================================================= */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#062D2B]/55 backdrop-blur-sm"
              onClick={() => setDrawerOpen(false)}
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed inset-x-0 bottom-0 max-h-[86vh] overflow-y-auto rounded-t-3xl bg-white p-5 pb-7 text-[#062D2B] shadow-2xl"
            >
              <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-slate-200" />
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-extrabold text-[#062D2B]">
                    Filter Workers
                  </h3>
                  {activeFilterCount > 0 && (
                    <span className="rounded-full bg-[#E8F8EE] px-2 py-0.5 text-[11px] font-extrabold text-[#008A2F]">
                      {activeFilterCount} active
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close filters"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-5">
                {/* Distance */}
                <div>
                  <div className="flex justify-between text-xs">
                    <span className="font-bold text-slate-700">
                      Max Distance
                    </span>
                    <span className="rounded-full bg-[#E8F8EE] px-2.5 py-0.5 font-extrabold text-[#008A2F]">
                      {maxDistanceKm} km
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={15}
                    value={maxDistanceKm}
                    onChange={(e) => setMaxDistanceKm(Number(e.target.value))}
                    className="mt-2 w-full accent-[#00B83F]"
                  />
                </div>

                {/* Wage */}
                <div>
                  <div className="flex justify-between text-xs">
                    <span className="font-bold text-slate-700">
                      Max Daily Wage
                    </span>
                    <span className="rounded-full bg-[#E8F8EE] px-2.5 py-0.5 font-extrabold text-[#008A2F]">
                      {formatCurrency(maxDailyWage)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={500}
                    max={2000}
                    step={50}
                    value={maxDailyWage}
                    onChange={(e) => setMaxDailyWage(Number(e.target.value))}
                    className="mt-2 w-full accent-[#00B83F]"
                  />
                </div>

                {/* Experience */}
                <div>
                  <label className="text-xs font-bold text-slate-700">
                    Minimum Experience
                  </label>
                  <div className="mt-2 grid grid-cols-4 gap-1.5">
                    {EXP_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setMinExperience(opt.value)}
                        className={cn(
                          "rounded-xl border py-2 text-xs font-bold",
                          minExperience === opt.value
                            ? "border-[#00B83F] bg-[#E8F8EE] text-[#008A2F]"
                            : "border-slate-200 bg-white text-slate-600"
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Rating */}
                <div>
                  <label className="text-xs font-bold text-slate-700">
                    Minimum Rating
                  </label>
                  <div className="mt-2 grid grid-cols-4 gap-1.5">
                    {RATING_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setMinRating(opt.value)}
                        className={cn(
                          "inline-flex items-center justify-center gap-1 rounded-xl border py-2 text-xs font-bold",
                          minRating === opt.value
                            ? "border-[#00B83F] bg-[#E8F8EE] text-[#008A2F]"
                            : "border-slate-200 bg-white text-slate-600"
                        )}
                      >
                        {opt.value > 0 && (
                          <Star className="h-3 w-3 fill-amber-400 text-amber-500" />
                        )}
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Toggles */}
                <div className="grid grid-cols-2 gap-2.5">
                  <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-3">
                    <span className="text-xs font-bold text-slate-700">
                      Available
                    </span>
                    <input
                      type="checkbox"
                      checked={availableOnly}
                      onChange={(e) => setAvailableOnly(e.target.checked)}
                      className="h-4 w-4 accent-[#00B83F]"
                    />
                  </label>
                  <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-3">
                    <span className="text-xs font-bold text-slate-700">
                      Verified
                    </span>
                    <input
                      type="checkbox"
                      checked={verifiedOnly}
                      onChange={(e) => setVerifiedOnly(e.target.checked)}
                      className="h-4 w-4 accent-[#00B83F]"
                    />
                  </label>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2.5">
                <Button
                  type="button"
                  variant="outline"
                  onClick={resetFilters}
                  className="h-12 rounded-2xl border-slate-200 bg-white px-5 font-bold text-slate-700"
                >
                  Reset
                </Button>
                <Button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="h-12 flex-1 rounded-2xl bg-gradient-to-r from-[#00B83F] to-[#16A34A] text-sm font-extrabold text-white shadow-[0_10px_24px_rgba(0,184,63,0.28)]"
                >
                  Show {workers.length} Workers
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </PageContainer>
  );
}
