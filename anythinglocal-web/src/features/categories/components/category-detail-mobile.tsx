"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Plus } from "lucide-react";
import { WorkerCard } from "@/components/cards/worker-card";
import { BusinessCard } from "@/components/cards/business-card";
import { ServiceCard } from "@/components/cards/service-card";
import { JobCard } from "@/components/cards/job-card";
import { EmptyState } from "@/components/common/states";
import { cn } from "@/lib/utils/cn";
import type {
  Business,
  Category,
  JobOpportunity,
  LocalService,
  Worker,
} from "@/types";

type MobileTab = "all" | "workers" | "businesses" | "services" | "jobs";

interface CategoryDetailMobileProps {
  category: Category;
  workers: Worker[];
  businesses: Business[];
  services: LocalService[];
  jobs: JobOpportunity[];
}

export function CategoryDetailMobile({
  category,
  workers,
  businesses,
  services,
  jobs,
}: CategoryDetailMobileProps) {
  const [activeTab, setActiveTab] = React.useState<MobileTab>("all");

  const tabs: Array<{ id: MobileTab; label: string; count: number }> = [
    {
      id: "all",
      label: "All",
      count: workers.length + businesses.length + services.length + jobs.length,
    },
    ...(workers.length > 0
      ? [{ id: "workers" as const, label: "Workers", count: workers.length }]
      : []),
    ...(businesses.length > 0
      ? [{ id: "businesses" as const, label: "Shops", count: businesses.length }]
      : []),
    ...(services.length > 0
      ? [{ id: "services" as const, label: "Services", count: services.length }]
      : []),
    ...(jobs.length > 0
      ? [{ id: "jobs" as const, label: "Jobs", count: jobs.length }]
      : []),
  ];

  const totalCount =
    workers.length + businesses.length + services.length + jobs.length;

  return (
    <div className="space-y-4 px-4 pb-28 pt-3 lg:hidden">
      {/* Compact Native Top Bar */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <Link
            href="/categories"
            aria-label="Back to categories"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border bg-card text-foreground shadow-soft"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div className="min-w-0">
            <h1 className="truncate text-lg font-extrabold text-foreground">
              {category.name}
            </h1>
            <p className="text-[11px] font-semibold text-muted-foreground">
              {category.listingsCount.toLocaleString("en-IN")}+ nearby
            </p>
          </div>
        </div>

        <Link
          href="/requirements/new"
          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary px-3 py-1.5 text-xs font-bold text-primary-foreground shadow-sm"
        >
          <Plus className="h-3.5 w-3.5" /> Post
        </Link>
      </div>

      {/* Swipeable Subcategory Pills */}
      {category.subcategories.length > 0 && (
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-0.5">
          {category.subcategories.map((sub) => (
            <Link
              key={sub}
              href={`/search?q=${encodeURIComponent(sub)}`}
              className="shrink-0 rounded-full border border-border bg-card px-3 py-1 text-[11px] font-semibold text-foreground shadow-soft active:bg-accent"
            >
              {sub}
            </Link>
          ))}
        </div>
      )}

      {/* Segmented Section Tabs */}
      {tabs.length > 1 && (
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto rounded-2xl border border-border bg-muted/60 p-1">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold transition-all",
                  active
                    ? "bg-card text-primary shadow-sm"
                    : "text-muted-foreground"
                )}
              >
                {tab.label} ({tab.count})
              </button>
            );
          })}
        </div>
      )}

      {totalCount === 0 ? (
        <EmptyState
          title={`No ${category.name} listings yet`}
          description="Post your requirement to connect with nearby providers."
        />
      ) : (
        <div className="space-y-6">
          {/* Workers */}
          {(activeTab === "all" || activeTab === "workers") &&
            workers.length > 0 && (
              <section>
                <div className="mb-2.5 flex items-center justify-between">
                  <h2 className="text-sm font-extrabold text-foreground">
                    Workers
                  </h2>
                  <Link href="/workers" className="text-xs font-bold text-primary">
                    See all
                  </Link>
                </div>
                <div
                  className={cn(
                    activeTab === "all"
                      ? "no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1"
                      : "grid grid-cols-1 gap-3"
                  )}
                >
                  {workers.map((w) => (
                    <WorkerCard
                      key={w.id}
                      worker={w}
                      carouselLayout={activeTab === "all"}
                    />
                  ))}
                </div>
              </section>
            )}

          {/* Businesses */}
          {(activeTab === "all" || activeTab === "businesses") &&
            businesses.length > 0 && (
              <section>
                <div className="mb-2.5 flex items-center justify-between">
                  <h2 className="text-sm font-extrabold text-foreground">
                    Shops &amp; Suppliers
                  </h2>
                  <Link
                    href="/businesses"
                    className="text-xs font-bold text-primary"
                  >
                    See all
                  </Link>
                </div>
                <div
                  className={cn(
                    activeTab === "all"
                      ? "no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1"
                      : "grid grid-cols-1 gap-3"
                  )}
                >
                  {businesses.map((b) => (
                    <BusinessCard
                      key={b.id}
                      business={b}
                      featuredLayout={activeTab === "all"}
                    />
                  ))}
                </div>
              </section>
            )}

          {/* Services */}
          {(activeTab === "all" || activeTab === "services") &&
            services.length > 0 && (
              <section>
                <div className="mb-2.5 flex items-center justify-between">
                  <h2 className="text-sm font-extrabold text-foreground">
                    Services
                  </h2>
                  <Link
                    href="/services"
                    className="text-xs font-bold text-primary"
                  >
                    See all
                  </Link>
                </div>
                <div
                  className={cn(
                    activeTab === "all"
                      ? "no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1"
                      : "grid grid-cols-1 gap-3"
                  )}
                >
                  {services.map((s) => (
                    <ServiceCard
                      key={s.id}
                      service={s}
                      carouselLayout={activeTab === "all"}
                    />
                  ))}
                </div>
              </section>
            )}

          {/* Jobs */}
          {(activeTab === "all" || activeTab === "jobs") && jobs.length > 0 && (
            <section>
              <div className="mb-2.5 flex items-center justify-between">
                <h2 className="text-sm font-extrabold text-foreground">
                  Local Jobs
                </h2>
                <Link href="/jobs" className="text-xs font-bold text-primary">
                  See all
                </Link>
              </div>
              <div
                className={cn(
                  activeTab === "all"
                    ? "no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1"
                    : "grid grid-cols-1 gap-3"
                )}
              >
                {jobs.map((j) => (
                  <JobCard
                    key={j.id}
                    job={j}
                    carouselLayout={activeTab === "all"}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
