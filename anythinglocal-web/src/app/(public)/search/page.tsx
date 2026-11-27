"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { SlidersHorizontal, X } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { GlobalSearch } from "@/components/search/global-search";
import { WorkerCard } from "@/components/cards/worker-card";
import { BusinessCard } from "@/components/cards/business-card";
import { ServiceCard } from "@/components/cards/service-card";
import { JobCard } from "@/components/cards/job-card";
import { EmptyState, LoadingSkeleton } from "@/components/common/states";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { marketplaceService } from "@/services/marketplace.service";

type ResultTab = "all" | "workers" | "businesses" | "services" | "jobs";
type SortOption = "relevance" | "nearest" | "highest_rated" | "recent";

function SearchResultsInner() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const location = searchParams.get("location") ?? "";

  const [tab, setTab] = React.useState<ResultTab>("all");
  const [sortBy, setSortBy] = React.useState<SortOption>("relevance");
  const [verifiedOnly, setVerifiedOnly] = React.useState(false);
  const [maxDistance, setMaxDistance] = React.useState(10);
  const [drawerOpen, setDrawerOpen] = React.useState(false);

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

  const filterControls = (
    <div className="space-y-5">
      <div>
        <h3 className="text-sm font-bold text-foreground">Listing Type</h3>
        <div className="mt-2.5 space-y-1.5">
          {(
            [
              { id: "all", label: `All Results (${totalCount})` },
              { id: "workers", label: `Workers (${workers.length})` },
              { id: "businesses", label: `Businesses & Shops (${businesses.length})` },
              { id: "services", label: `Services (${services.length})` },
              { id: "jobs", label: `Jobs (${jobs.length})` },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`block w-full rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors ${
                tab === item.id
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-accent"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-foreground">Max Distance</h3>
          <span className="text-xs font-semibold text-primary">
            {maxDistance} km
          </span>
        </div>
        <input
          type="range"
          min={1}
          max={15}
          value={maxDistance}
          onChange={(e) => setMaxDistance(Number(e.target.value))}
          className="mt-2 w-full accent-primary"
        />
      </div>

      <label className="flex cursor-pointer items-center justify-between rounded-xl border border-border bg-background p-3">
        <span className="text-xs font-semibold text-foreground">
          Verified Only
        </span>
        <input
          type="checkbox"
          checked={verifiedOnly}
          onChange={(e) => setVerifiedOnly(e.target.checked)}
          className="h-4 w-4 accent-primary"
        />
      </label>

      <Button
        variant="outline"
        size="sm"
        className="w-full"
        onClick={() => {
          setTab("all");
          setVerifiedOnly(false);
          setMaxDistance(10);
          setSortBy("relevance");
        }}
      >
        Reset Filters
      </Button>
    </div>
  );

  return (
    <PageContainer>
      <div className="mb-6">
        <GlobalSearch size="compact" initialQuery={q} />
      </div>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold text-foreground sm:text-2xl">
            {q ? `Search results for "${q}"` : "Explore Everything Around You"}
          </h1>
          <p className="text-xs text-muted-foreground">
            Showing {totalCount} matches{location ? ` near ${location}` : ""}
          </p>
        </div>

        <div className="flex items-center gap-2">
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
            aria-label="Sort results"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="h-9 rounded-lg border border-border bg-card px-3 text-xs font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="relevance">Sort: Relevance</option>
            <option value="nearest">Sort: Nearest</option>
            <option value="highest_rated">Sort: Highest Rated</option>
            <option value="recent">Sort: Recently Added</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24 rounded-2xl border border-border bg-card p-5 shadow-soft">
            {filterControls}
          </div>
        </aside>

        {/* Results */}
        <div className="space-y-10 lg:col-span-9">
          {isLoading ? (
            <LoadingSkeleton count={6} />
          ) : totalCount === 0 ? (
            <EmptyState
              title="No matching local listings found"
              description="Try expanding your distance radius, clearing filters, or posting a custom requirement so local providers can reach out."
              actionLabel="Reset Filters"
              onAction={() => {
                setTab("all");
                setVerifiedOnly(false);
                setMaxDistance(15);
              }}
            />
          ) : (
            <>
              {(tab === "all" || tab === "workers") && workers.length > 0 && (
                <section>
                  <div className="mb-4 flex items-center gap-2">
                    <h2 className="text-lg font-extrabold">Skilled Workers</h2>
                    <Badge variant="secondary">{workers.length}</Badge>
                  </div>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {workers.map((w) => (
                      <WorkerCard key={w.id} worker={w} />
                    ))}
                  </div>
                </section>
              )}

              {(tab === "all" || tab === "businesses") &&
                businesses.length > 0 && (
                  <section>
                    <div className="mb-4 flex items-center gap-2">
                      <h2 className="text-lg font-extrabold">
                        Businesses &amp; Shops
                      </h2>
                      <Badge variant="secondary">{businesses.length}</Badge>
                    </div>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {businesses.map((b) => (
                        <BusinessCard key={b.id} business={b} />
                      ))}
                    </div>
                  </section>
                )}

              {(tab === "all" || tab === "services") && services.length > 0 && (
                <section>
                  <div className="mb-4 flex items-center gap-2">
                    <h2 className="text-lg font-extrabold">Local Services</h2>
                    <Badge variant="secondary">{services.length}</Badge>
                  </div>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {services.map((s) => (
                      <ServiceCard key={s.id} service={s} />
                    ))}
                  </div>
                </section>
              )}

              {(tab === "all" || tab === "jobs") && jobs.length > 0 && (
                <section>
                  <div className="mb-4 flex items-center gap-2">
                    <h2 className="text-lg font-extrabold">
                      Jobs &amp; Opportunities
                    </h2>
                    <Badge variant="secondary">{jobs.length}</Badge>
                  </div>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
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

      {/* Mobile Full-screen Filter Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-brand-darkBg/60 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="fixed inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-3xl border-t border-border bg-card p-6 shadow-elevated">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-bold">Filter Search Results</h3>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="rounded-lg p-1.5 hover:bg-accent"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {filterControls}
            <Button
              className="mt-5 w-full"
              onClick={() => setDrawerOpen(false)}
            >
              Show {totalCount} Results
            </Button>
          </div>
        </div>
      )}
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
