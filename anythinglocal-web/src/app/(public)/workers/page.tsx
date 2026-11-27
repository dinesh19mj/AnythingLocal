"use client";

import * as React from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { WorkerCard } from "@/components/cards/worker-card";
import { EmptyState, ErrorState, LoadingSkeleton } from "@/components/common/states";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { marketplaceService } from "@/services/marketplace.service";
import { formatCurrency } from "@/lib/utils/cn";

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

  const { data: workers = [], isLoading, isError, refetch } = useQuery({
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

  const filtersPanel = (
    <div className="space-y-5">
      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Skill Category
        </label>
        <select
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
          className="mt-1.5 flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground"
        >
          {SKILLS.map((s) => (
            <option key={s} value={s}>
              {s === "all" ? "All Skills" : s}
            </option>
          ))}
        </select>
      </div>

      <div>
        <div className="flex justify-between text-xs">
          <span className="font-bold text-foreground">Max Distance</span>
          <span className="font-semibold text-primary">{maxDistanceKm} km</span>
        </div>
        <input
          type="range"
          min={1}
          max={15}
          value={maxDistanceKm}
          onChange={(e) => setMaxDistanceKm(Number(e.target.value))}
          className="mt-2 w-full accent-primary"
        />
      </div>

      <div>
        <div className="flex justify-between text-xs">
          <span className="font-bold text-foreground">Max Daily Wage</span>
          <span className="font-semibold text-primary">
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
          className="mt-2 w-full accent-primary"
        />
      </div>

      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Minimum Experience
        </label>
        <select
          value={minExperience}
          onChange={(e) => setMinExperience(Number(e.target.value))}
          className="mt-1.5 flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground"
        >
          <option value={0}>Any Experience</option>
          <option value={3}>3+ Years</option>
          <option value={5}>5+ Years</option>
          <option value={10}>10+ Years</option>
        </select>
      </div>

      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Minimum Rating
        </label>
        <select
          value={minRating}
          onChange={(e) => setMinRating(Number(e.target.value))}
          className="mt-1.5 flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground"
        >
          <option value={0}>Any Rating</option>
          <option value={4}>4.0+ Stars</option>
          <option value={4.5}>4.5+ Stars</option>
          <option value={4.8}>4.8+ Stars</option>
        </select>
      </div>

      <div className="space-y-2">
        <label className="flex cursor-pointer items-center justify-between rounded-xl border border-border bg-background p-3">
          <span className="text-xs font-semibold">Available Today</span>
          <input
            type="checkbox"
            checked={availableOnly}
            onChange={(e) => setAvailableOnly(e.target.checked)}
            className="h-4 w-4 accent-primary"
          />
        </label>
        <label className="flex cursor-pointer items-center justify-between rounded-xl border border-border bg-background p-3">
          <span className="text-xs font-semibold">Verified Only</span>
          <input
            type="checkbox"
            checked={verifiedOnly}
            onChange={(e) => setVerifiedOnly(e.target.checked)}
            className="h-4 w-4 accent-primary"
          />
        </label>
      </div>

      <Button variant="outline" size="sm" className="w-full" onClick={resetFilters}>
        Reset All Filters
      </Button>
    </div>
  );

  return (
    <PageContainer>
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Badge className="mb-2">Local Workforce Directory</Badge>
          <h1 className="text-2xl font-extrabold text-foreground sm:text-3xl">
            Find Skilled Workers Near You
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Compare daily wages, experience, distance, availability, and ratings.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search skill or worker..."
              className="pl-9"
            />
          </div>
          <Button
            variant="outline"
            size="sm"
            className="lg:hidden"
            onClick={() => setDrawerOpen(true)}
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </Button>
          <select
            aria-label="Sort workers"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="h-10 rounded-lg border border-border bg-card px-3 text-xs font-semibold text-foreground"
          >
            <option value="relevance">Relevance</option>
            <option value="nearest">Nearest First</option>
            <option value="highest_rated">Highest Rated</option>
            <option value="wage_low">Daily Wage: Low to High</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24 rounded-2xl border border-border bg-card p-5 shadow-soft">
            {filtersPanel}
          </div>
        </aside>

        <div className="lg:col-span-9">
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
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {workers.map((worker) => (
                <WorkerCard key={worker.id} worker={worker} />
              ))}
            </div>
          )}
        </div>
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-brand-darkBg/60 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="fixed inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-3xl border-t border-border bg-card p-6 shadow-elevated">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-bold">Filter Workers</h3>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="rounded-lg p-1.5 hover:bg-accent"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {filtersPanel}
            <Button className="mt-5 w-full" onClick={() => setDrawerOpen(false)}>
              Show {workers.length} Workers
            </Button>
          </div>
        </div>
      )}
    </PageContainer>
  );
}
