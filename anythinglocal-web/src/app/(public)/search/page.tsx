"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  ChevronDown,
  HardHat,
  Layers,
  MapPin,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Store,
  TrendingUp,
  Wrench,
  X,
} from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { GlobalSearch } from "@/components/search/global-search";
import { WorkerCard } from "@/components/cards/worker-card";
import { BusinessCard } from "@/components/cards/business-card";
import { ServiceCard } from "@/components/cards/service-card";
import { JobCard } from "@/components/cards/job-card";
import { EmptyState, LoadingSkeleton } from "@/components/common/states";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { marketplaceService } from "@/services/marketplace.service";
import { cn } from "@/lib/utils/cn";

type ResultTab = "all" | "workers" | "businesses" | "services" | "jobs";
type SortOption = "relevance" | "nearest" | "highest_rated" | "recent";

const TRENDING_QUERIES = [
  "Carpenter",
  "Electrician",
  "Hardware",
  "Plumber",
  "Painting",
  "AC Repair",
  "Furniture",
];

function SearchResultsInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const location = searchParams.get("location") ?? "";

  const [mobileInput, setMobileInput] = React.useState(q);
  const [tab, setTab] = React.useState<ResultTab>("all");
  const [sortBy, setSortBy] = React.useState<SortOption>("relevance");
  const [verifiedOnly, setVerifiedOnly] = React.useState(false);
  const [maxDistance, setMaxDistance] = React.useState(10);
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  React.useEffect(() => {
    setMobileInput(q);
  }, [q]);

  const { data, isLoading } = useQuery({
    queryKey: ["global-search", q],
    queryFn: () => marketplaceService.globalSearch(q),
  });

  const workers = React.useMemo(() => {
    let list = [...(data?.workers ?? [])];
    if (verifiedOnly) list = list.filter((w) => w.isVerified);
    list = list.filter((w) => w.distanceKm <= maxDistance);
    if (sortBy === "nearest") list.sort((a, b) => a.distanceKm - b.distanceKm);
    if (sortBy === "highest_rated") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [data?.workers, verifiedOnly, maxDistance, sortBy]);

  const businesses = React.useMemo(() => {
    let list = [...(data?.businesses ?? [])];
    if (verifiedOnly) list = list.filter((b) => b.isVerified);
    list = list.filter((b) => b.distanceKm <= maxDistance);
    if (sortBy === "nearest") list.sort((a, b) => a.distanceKm - b.distanceKm);
    if (sortBy === "highest_rated") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [data?.businesses, verifiedOnly, maxDistance, sortBy]);

  const services = React.useMemo(() => {
    let list = [...(data?.services ?? [])];
    if (verifiedOnly) list = list.filter((s) => s.isVerified);
    list = list.filter((s) => s.distanceKm <= maxDistance);
    if (sortBy === "nearest") list.sort((a, b) => a.distanceKm - b.distanceKm);
    if (sortBy === "highest_rated") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [data?.services, verifiedOnly, maxDistance, sortBy]);

  const jobs = React.useMemo(() => {
    let list = [...(data?.jobs ?? [])];
    list = list.filter((j) => j.distanceKm <= maxDistance);
    if (sortBy === "nearest") list.sort((a, b) => a.distanceKm - b.distanceKm);
    return list;
  }, [data?.jobs, maxDistance, sortBy]);

  const totalCount =
    workers.length + businesses.length + services.length + jobs.length;

  const activeFilterCount =
    (tab !== "all" ? 1 : 0) +
    (verifiedOnly ? 1 : 0) +
    (maxDistance !== 10 ? 1 : 0);

  const runSearch = (nextQuery: string) => {
    const trimmed = nextQuery.trim();
    const params = new URLSearchParams();
    if (trimmed) params.set("q", trimmed);
    if (location) params.set("location", location);
    const qs = params.toString();
    router.push(qs ? `/search?${qs}` : "/search");
  };

  const resetFilters = () => {
    setTab("all");
    setVerifiedOnly(false);
    setMaxDistance(10);
    setSortBy("relevance");
  };

  const tabItems: Array<{
    id: ResultTab;
    label: string;
    shortLabel: string;
    count: number;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
      {
        id: "all",
        label: "All Results",
        shortLabel: "All",
        count: totalCount,
        icon: Layers,
      },
      {
        id: "workers",
        label: "Skilled Workers",
        shortLabel: "Workers",
        count: workers.length,
        icon: HardHat,
      },
      {
        id: "businesses",
        label: "Businesses & Shops",
        shortLabel: "Shops",
        count: businesses.length,
        icon: Store,
      },
      {
        id: "services",
        label: "Local Services",
        shortLabel: "Services",
        count: services.length,
        icon: Wrench,
      },
      {
        id: "jobs",
        label: "Jobs & Openings",
        shortLabel: "Jobs",
        count: jobs.length,
        icon: Briefcase,
      },
    ];

  return (
    <PageContainer className="pb-28 pt-3 lg:py-8">
      {/* =========================================================
          DEDICATED MOBILE SEARCH HUB (< lg) — LIGHT THEME ONLY
         ========================================================= */}
      <div className="space-y-4 lg:hidden">
        {/* Pastel Search Hero */}
        <div className="rounded-3xl border border-emerald-200/70 bg-gradient-to-br from-[#E6FAF0] via-[#FFFFFF] to-[#EDF6FF] p-4 shadow-[0_12px_30px_rgba(0,59,53,0.06)]">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-extrabold text-[#008A2F] shadow-sm ring-1 ring-emerald-200/70">
                <Sparkles className="h-2.5 w-2.5 text-[#00B83F]" />
                {totalCount} local {totalCount === 1 ? "match" : "matches"}
              </span>
              <h1 className="mt-1.5 text-lg font-extrabold leading-tight text-[#062D2B]">
                {q ? `Results for "${q}"` : "Explore AnythingLocal"}
              </h1>
            </div>
            {location && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-slate-600 shadow-sm ring-1 ring-slate-200">
                <MapPin className="h-3 w-3 text-[#00B83F]" />
                {location.split(",")[0]}
              </span>
            )}
          </div>

          {/* Search Form + Filter Trigger */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              runSearch(mobileInput);
            }}
            className="mt-3 flex items-center gap-2"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#00B83F]" />
              <input
                type="text"
                value={mobileInput}
                onChange={(e) => setMobileInput(e.target.value)}
                placeholder="Search workers, shops, services, jobs..."
                className="h-11 w-full rounded-2xl border border-slate-200/90 bg-white pl-10 pr-9 text-xs font-medium text-[#062D2B] shadow-sm placeholder:text-slate-400 focus:border-[#00B83F] focus:outline-none"
              />
              {mobileInput && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileInput("");
                    runSearch("");
                  }}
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
              aria-label="Open search filters"
              className={cn(
                "relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border shadow-sm transition active:scale-95",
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
          </form>

          {/* Trending Quick Chips */}
          <div className="no-scrollbar -mx-1 mt-3 flex items-center gap-1.5 overflow-x-auto px-1">
            <span className="inline-flex shrink-0 items-center gap-1 text-[10px] font-bold text-slate-400">
              <TrendingUp className="h-3 w-3 text-[#00B83F]" />
              Trending:
            </span>
            {TRENDING_QUERIES.map((term) => {
              const isCurrent = q.toLowerCase() === term.toLowerCase();
              return (
                <button
                  key={term}
                  type="button"
                  onClick={() => runSearch(isCurrent ? "" : term)}
                  className={cn(
                    "shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold transition active:scale-95",
                    isCurrent
                      ? "bg-[#00B83F] text-white shadow-sm"
                      : "border border-slate-200/80 bg-white/90 text-slate-600"
                  )}
                >
                  {term}
                </button>
              );
            })}
          </div>
        </div>

        {/* Modern Pill Result Tabs */}
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-0.5">
          {tabItems.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-all active:scale-95",
                  active
                    ? "bg-[#003B35] text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600"
                )}
              >
                <span>{item.shortLabel}</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 text-[10px] font-extrabold",
                    active
                      ? "bg-white/20 text-[#A6EF32]"
                      : "bg-slate-100 text-slate-500"
                  )}
                >
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Quick Toggles & Sort Row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setVerifiedOnly((v) => !v)}
              className={cn(
                "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold transition active:scale-95",
                verifiedOnly
                  ? "border-[#00B83F] bg-[#E8F8EE] text-[#008A2F]"
                  : "border-slate-200 bg-white text-slate-600"
              )}
            >
              <ShieldCheck className="h-3 w-3" />
              Verified
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-600 active:scale-95"
            >
              <MapPin className="h-3 w-3 text-[#00B83F]" />
              {maxDistance} km
            </button>
          </div>

          <div className="relative shrink-0">
            <select
              aria-label="Sort search results"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="h-8 appearance-none rounded-full border border-slate-200 bg-white pl-3 pr-7 text-[11px] font-bold text-[#062D2B] shadow-sm focus:border-[#00B83F] focus:outline-none"
            >
              <option value="relevance">Relevance</option>
              <option value="nearest">Nearest</option>
              <option value="highest_rated">Top Rated</option>
              <option value="recent">Recent</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          </div>
        </div>

        {/* Results */}
        {isLoading ? (
          <LoadingSkeleton count={4} />
        ) : totalCount === 0 ? (
          <EmptyState
            title="No matching local listings found"
            description="Try expanding your distance radius, clearing filters, or posting a custom requirement."
            actionLabel="Reset Filters"
            onAction={() => {
              resetFilters();
              setMaxDistance(15);
            }}
          />
        ) : (
          <div className="space-y-6">
            {(tab === "all" || tab === "workers") && workers.length > 0 && (
              <section>
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#E9F3FF] text-blue-600">
                      <HardHat className="h-3.5 w-3.5" />
                    </span>
                    <h2 className="text-sm font-extrabold text-[#062D2B]">
                      Skilled Workers ({workers.length})
                    </h2>
                  </div>
                  {tab === "all" && (
                    <button
                      type="button"
                      onClick={() => setTab("workers")}
                      className="inline-flex items-center gap-0.5 text-xs font-extrabold text-[#00B83F]"
                    >
                      See all <ArrowRight className="h-3 w-3" />
                    </button>
                  )}
                </div>
                <div
                  className={cn(
                    tab === "all"
                      ? "no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1"
                      : "grid grid-cols-1 gap-3"
                  )}
                >
                  {workers.map((w) => (
                    <WorkerCard
                      key={w.id}
                      worker={w}
                      carouselLayout={tab === "all"}
                    />
                  ))}
                </div>
              </section>
            )}

            {(tab === "all" || tab === "businesses") &&
              businesses.length > 0 && (
                <section>
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#FFF0EE] text-rose-600">
                        <Store className="h-3.5 w-3.5" />
                      </span>
                      <h2 className="text-sm font-extrabold text-[#062D2B]">
                        Businesses &amp; Shops ({businesses.length})
                      </h2>
                    </div>
                    {tab === "all" && (
                      <button
                        type="button"
                        onClick={() => setTab("businesses")}
                        className="inline-flex items-center gap-0.5 text-xs font-extrabold text-[#00B83F]"
                      >
                        See all <ArrowRight className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                  <div
                    className={cn(
                      tab === "all"
                        ? "no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1"
                        : "grid grid-cols-1 gap-3"
                    )}
                  >
                    {businesses.map((b) => (
                      <BusinessCard
                        key={b.id}
                        business={b}
                        featuredLayout={tab === "all"}
                      />
                    ))}
                  </div>
                </section>
              )}

            {(tab === "all" || tab === "services") && services.length > 0 && (
              <section>
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#E8F8EE] text-[#008A2F]">
                      <Wrench className="h-3.5 w-3.5" />
                    </span>
                    <h2 className="text-sm font-extrabold text-[#062D2B]">
                      Local Services ({services.length})
                    </h2>
                  </div>
                  {tab === "all" && (
                    <button
                      type="button"
                      onClick={() => setTab("services")}
                      className="inline-flex items-center gap-0.5 text-xs font-extrabold text-[#00B83F]"
                    >
                      See all <ArrowRight className="h-3 w-3" />
                    </button>
                  )}
                </div>
                <div
                  className={cn(
                    tab === "all"
                      ? "no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1"
                      : "grid grid-cols-1 gap-3"
                  )}
                >
                  {services.map((s) => (
                    <ServiceCard
                      key={s.id}
                      service={s}
                      carouselLayout={tab === "all"}
                    />
                  ))}
                </div>
              </section>
            )}

            {(tab === "all" || tab === "jobs") && jobs.length > 0 && (
              <section>
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#FFF7E2] text-amber-600">
                      <Briefcase className="h-3.5 w-3.5" />
                    </span>
                    <h2 className="text-sm font-extrabold text-[#062D2B]">
                      Jobs &amp; Openings ({jobs.length})
                    </h2>
                  </div>
                  {tab === "all" && (
                    <button
                      type="button"
                      onClick={() => setTab("jobs")}
                      className="inline-flex items-center gap-0.5 text-xs font-extrabold text-[#00B83F]"
                    >
                      See all <ArrowRight className="h-3 w-3" />
                    </button>
                  )}
                </div>
                <div
                  className={cn(
                    tab === "all"
                      ? "no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1"
                      : "grid grid-cols-1 gap-3"
                  )}
                >
                  {jobs.map((j) => (
                    <JobCard
                      key={j.id}
                      job={j}
                      carouselLayout={tab === "all"}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/* Bottom Custom Requirement CTA */}
        <div className="flex items-center justify-between gap-3 rounded-3xl bg-[#003B35] p-4 text-white shadow-[0_12px_28px_rgba(0,59,53,0.16)]">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 p-2">
              <img
                src="/images/actions/post-need.svg"
                alt="Post need"
                className="h-8 w-8 object-contain"
              />
            </div>
            <div>
              <p className="text-xs font-extrabold text-white">
                Didn&apos;t find an exact match?
              </p>
              <p className="mt-0.5 text-[11px] text-emerald-100/80">
                Post your need &amp; let local pros quote you
              </p>
            </div>
          </div>
          <Link
            href="/requirements/new"
            className="shrink-0 rounded-xl bg-[#A6EF32] px-3.5 py-2 text-xs font-extrabold text-[#062D2B] shadow-sm active:scale-95"
          >
            Post Free
          </Link>
        </div>
      </div>

      {/* =========================================================
          DESKTOP SEARCH STUDIO (>= lg)
         ========================================================= */}
      <div className="hidden space-y-7 lg:block">
        {/* Hero Search Card */}
        <Card className="overflow-hidden rounded-3xl border-border/80 shadow-soft">
          <div className="bg-gradient-to-r from-primary/[0.09] via-emerald-500/[0.04] to-transparent p-7 dark:from-primary/15">
            <div className="flex items-end justify-between gap-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-xs font-extrabold text-primary">
                  <Sparkles className="h-3.5 w-3.5" />
                  Universal Local Discovery
                </span>
                <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-foreground">
                  {q
                    ? `Search results for "${q}"`
                    : "Explore Everything Around You"}
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  Showing{" "}
                  <span className="font-bold text-foreground">{totalCount}</span>{" "}
                  verified matches
                  {location ? ` near ${location}` : ""} across workers, shops,
                  services &amp; jobs.
                </p>
              </div>

              <div className="relative shrink-0">
                <select
                  aria-label="Sort results"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="h-10 appearance-none rounded-xl border border-border bg-card pl-3.5 pr-9 text-xs font-bold text-foreground shadow-sm focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="relevance">Sort: Relevance</option>
                  <option value="nearest">Sort: Nearest</option>
                  <option value="highest_rated">Sort: Highest Rated</option>
                  <option value="recent">Sort: Recently Added</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              </div>
            </div>

            <div className="mt-5">
              <GlobalSearch size="compact" initialQuery={q} />
            </div>

            {/* Trending Chips */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-muted-foreground">
                <TrendingUp className="h-3.5 w-3.5 text-primary" />
                Trending:
              </span>
              {TRENDING_QUERIES.map((term) => {
                const isCurrent = q.toLowerCase() === term.toLowerCase();
                return (
                  <button
                    key={term}
                    type="button"
                    onClick={() => runSearch(isCurrent ? "" : term)}
                    className={cn(
                      "rounded-full px-3 py-1 text-xs font-bold transition",
                      isCurrent
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                    )}
                  >
                    {term}
                  </button>
                );
              })}
            </div>
          </div>
        </Card>

        {/* 12-Column Results Layout */}
        <div className="grid grid-cols-12 gap-7">
          {/* Desktop Sidebar */}
          <aside className="col-span-3">
            <Card className="sticky top-24 space-y-5 rounded-3xl border-border/80 p-5 shadow-soft">
              <div className="flex items-center justify-between border-b border-border/70 pb-3.5">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-extrabold text-foreground">
                    Refine Results
                  </h2>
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

              {/* Listing Type Nav */}
              <div className="space-y-1.5">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-muted-foreground">
                  Listing Type
                </p>
                {tabItems.map((item) => {
                  const Icon = item.icon;
                  const active = tab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTab(item.id)}
                      className={cn(
                        "flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-xs font-bold transition",
                        active
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "text-foreground hover:bg-muted/60"
                      )}
                    >
                      <span className="inline-flex items-center gap-2">
                        <Icon className="h-3.5 w-3.5" />
                        {item.label}
                      </span>
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[10px] font-extrabold",
                          active
                            ? "bg-white/20 text-white"
                            : "bg-muted text-muted-foreground"
                        )}
                      >
                        {item.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Distance Slider */}
              <div className="border-t border-border/70 pt-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-foreground">Max Distance</span>
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 font-extrabold text-primary">
                    {maxDistance} km
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={15}
                  value={maxDistance}
                  onChange={(e) => setMaxDistance(Number(e.target.value))}
                  className="mt-2.5 w-full accent-primary"
                />
              </div>

              {/* Verified Only */}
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
            </Card>
          </aside>

          {/* Desktop Results Column */}
          <div className="col-span-9 space-y-9">
            {isLoading ? (
              <LoadingSkeleton count={6} className="lg:grid-cols-2" />
            ) : totalCount === 0 ? (
              <EmptyState
                title="No matching local listings found"
                description="Try expanding your distance radius, clearing filters, or posting a custom requirement so local providers can reach out."
                actionLabel="Reset Filters"
                onAction={() => {
                  resetFilters();
                  setMaxDistance(15);
                }}
              />
            ) : (
              <>
                {(tab === "all" || tab === "workers") && workers.length > 0 && (
                  <section className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                          <HardHat className="h-4 w-4" />
                        </span>
                        <h2 className="text-lg font-extrabold text-foreground">
                          Skilled Workers
                        </h2>
                        <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-bold text-muted-foreground">
                          {workers.length}
                        </span>
                      </div>
                      {tab === "all" && (
                        <button
                          type="button"
                          onClick={() => setTab("workers")}
                          className="text-xs font-bold text-primary hover:underline"
                        >
                          Focus Workers &rarr;
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-5">
                      {workers.map((w) => (
                        <WorkerCard key={w.id} worker={w} />
                      ))}
                    </div>
                  </section>
                )}

                {(tab === "all" || tab === "businesses") &&
                  businesses.length > 0 && (
                    <section className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400">
                            <Store className="h-4 w-4" />
                          </span>
                          <h2 className="text-lg font-extrabold text-foreground">
                            Businesses &amp; Shops
                          </h2>
                          <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-bold text-muted-foreground">
                            {businesses.length}
                          </span>
                        </div>
                        {tab === "all" && (
                          <button
                            type="button"
                            onClick={() => setTab("businesses")}
                            className="text-xs font-bold text-primary hover:underline"
                          >
                            Focus Shops &rarr;
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-5">
                        {businesses.map((b) => (
                          <BusinessCard key={b.id} business={b} />
                        ))}
                      </div>
                    </section>
                  )}

                {(tab === "all" || tab === "services") &&
                  services.length > 0 && (
                    <section className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <Wrench className="h-4 w-4" />
                          </span>
                          <h2 className="text-lg font-extrabold text-foreground">
                            Local Services
                          </h2>
                          <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-bold text-muted-foreground">
                            {services.length}
                          </span>
                        </div>
                        {tab === "all" && (
                          <button
                            type="button"
                            onClick={() => setTab("services")}
                            className="text-xs font-bold text-primary hover:underline"
                          >
                            Focus Services &rarr;
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-5">
                        {services.map((s) => (
                          <ServiceCard key={s.id} service={s} />
                        ))}
                      </div>
                    </section>
                  )}

                {(tab === "all" || tab === "jobs") && jobs.length > 0 && (
                  <section className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                          <Briefcase className="h-4 w-4" />
                        </span>
                        <h2 className="text-lg font-extrabold text-foreground">
                          Jobs &amp; Opportunities
                        </h2>
                        <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-bold text-muted-foreground">
                          {jobs.length}
                        </span>
                      </div>
                      {tab === "all" && (
                        <button
                          type="button"
                          onClick={() => setTab("jobs")}
                          className="text-xs font-bold text-primary hover:underline"
                        >
                          Focus Jobs &rarr;
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-5">
                      {jobs.map((j) => (
                        <JobCard key={j.id} job={j} />
                      ))}
                    </div>
                  </section>
                )}
              </>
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
              className="fixed inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-white p-5 pb-7 text-[#062D2B] shadow-2xl"
            >
              <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-slate-200" />
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-base font-extrabold text-[#062D2B]">
                  Filter Search Results
                </h3>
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
                {/* Listing Type */}
                <div>
                  <p className="text-xs font-bold text-slate-700">
                    Listing Type
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {tabItems.map((item) => {
                      const active = tab === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setTab(item.id)}
                          className={cn(
                            "flex items-center justify-between rounded-2xl border px-3 py-2.5 text-xs font-bold",
                            active
                              ? "border-[#00B83F] bg-[#E8F8EE] text-[#008A2F]"
                              : "border-slate-200 bg-white text-slate-600"
                          )}
                        >
                          <span>{item.shortLabel}</span>
                          <span className="text-[11px] font-extrabold">
                            {item.count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Max Distance */}
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-700">
                      Max Distance
                    </span>
                    <span className="rounded-full bg-[#E8F8EE] px-2.5 py-0.5 font-extrabold text-[#008A2F]">
                      {maxDistance} km
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={15}
                    value={maxDistance}
                    onChange={(e) => setMaxDistance(Number(e.target.value))}
                    className="mt-2 w-full accent-[#00B83F]"
                  />
                </div>

                {/* Verified Toggle */}
                <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5">
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-slate-700">
                    <ShieldCheck className="h-4 w-4 text-[#00B83F]" />
                    Verified Providers Only
                  </span>
                  <input
                    type="checkbox"
                    checked={verifiedOnly}
                    onChange={(e) => setVerifiedOnly(e.target.checked)}
                    className="h-4 w-4 accent-[#00B83F]"
                  />
                </label>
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
                  Show {totalCount} Results
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </PageContainer>
  );
}

export default function SearchPage() {
  return (
    <React.Suspense
      fallback={
        <PageContainer>
          <LoadingSkeleton count={6} />
        </PageContainer>
      }
    >
      <SearchResultsInner />
    </React.Suspense>
  );
}
