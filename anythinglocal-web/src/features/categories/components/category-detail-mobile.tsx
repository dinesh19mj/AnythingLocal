"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  HardHat,
  Plus,
  Search,
  Sparkles,
  Store,
  Wrench,
  X,
} from "lucide-react";
import { WorkerCard } from "@/components/cards/worker-card";
import { BusinessCard } from "@/components/cards/business-card";
import { ServiceCard } from "@/components/cards/service-card";
import { JobCard } from "@/components/cards/job-card";
import { EmptyState } from "@/components/common/states";
import { CATEGORY_IMAGES } from "@/config/category-images";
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

const CATEGORY_GRADIENTS: Record<string, string> = {
  "home-services": "from-[#E6FAF0] via-[#FFFFFF] to-[#EEF8FF]",
  "skilled-workers": "from-[#E8F3FF] via-[#FFFFFF] to-[#ECFAF2]",
  construction: "from-[#FFF8E4] via-[#FFFFFF] to-[#ECFAF2]",
  "shops-and-vendors": "from-[#FFF0EE] via-[#FFFFFF] to-[#FFF9EC]",
  "building-materials": "from-[#FFF3E6] via-[#FFFFFF] to-[#F3F8FF]",
  furniture: "from-[#FFF4E8] via-[#FFFFFF] to-[#ECFAF2]",
  "electrical-and-plumbing": "from-[#E9F5FF] via-[#FFFFFF] to-[#FFF9E6]",
  catering: "from-[#FFF0EE] via-[#FFFFFF] to-[#FFF7E2]",
  "event-management": "from-[#F5EEFF] via-[#FFFFFF] to-[#FFF0F6]",
  transportation: "from-[#EEF2FF] via-[#FFFFFF] to-[#E8FAF0]",
  "professional-services": "from-[#EDF5FF] via-[#FFFFFF] to-[#F4F0FF]",
  "other-services": "from-[#ECFAF2] via-[#FFFFFF] to-[#F5F8F5]",
  "jewellery-work": "from-[#FFF3E8] via-[#FFFFFF] to-[#FFF8EC]",
  "property-sale-land": "from-[#E6FAF0] via-[#FFFFFF] to-[#F0FBF4]",
};

export function CategoryDetailMobile({
  category,
  workers,
  businesses,
  services,
  jobs,
}: CategoryDetailMobileProps) {
  const [activeTab, setActiveTab] = React.useState<MobileTab>("all");
  const [query, setQuery] = React.useState("");

  const q = query.trim().toLowerCase();

  const filteredWorkers = React.useMemo(
    () =>
      !q
        ? workers
        : workers.filter(
            (w) =>
              w.name.toLowerCase().includes(q) ||
              w.primarySkill.toLowerCase().includes(q) ||
              w.location.toLowerCase().includes(q)
          ),
    [workers, q]
  );

  const filteredBusinesses = React.useMemo(
    () =>
      !q
        ? businesses
        : businesses.filter(
            (b) =>
              b.name.toLowerCase().includes(q) ||
              b.category.toLowerCase().includes(q) ||
              b.location.toLowerCase().includes(q)
          ),
    [businesses, q]
  );

  const filteredServices = React.useMemo(
    () =>
      !q
        ? services
        : services.filter(
            (s) =>
              s.title.toLowerCase().includes(q) ||
              s.providerName.toLowerCase().includes(q) ||
              s.location.toLowerCase().includes(q)
          ),
    [services, q]
  );

  const filteredJobs = React.useMemo(
    () =>
      !q
        ? jobs
        : jobs.filter(
            (j) =>
              j.title.toLowerCase().includes(q) ||
              j.workerCategory.toLowerCase().includes(q) ||
              j.location.toLowerCase().includes(q)
          ),
    [jobs, q]
  );

  const totalCount =
    filteredWorkers.length +
    filteredBusinesses.length +
    filteredServices.length +
    filteredJobs.length;

  const tabs: Array<{ id: MobileTab; label: string; count: number }> = [
    { id: "all", label: "All", count: totalCount },
    ...(filteredWorkers.length > 0
      ? [{ id: "workers" as const, label: "Workers", count: filteredWorkers.length }]
      : []),
    ...(filteredBusinesses.length > 0
      ? [{ id: "businesses" as const, label: "Shops", count: filteredBusinesses.length }]
      : []),
    ...(filteredServices.length > 0
      ? [{ id: "services" as const, label: "Services", count: filteredServices.length }]
      : []),
    ...(filteredJobs.length > 0
      ? [{ id: "jobs" as const, label: "Jobs", count: filteredJobs.length }]
      : []),
  ];

  const categoryImg =
    CATEGORY_IMAGES[category.slug] ?? "/images/categories/home-care.jpg";
  const heroGradient =
    CATEGORY_GRADIENTS[category.slug] ??
    "from-[#E6FAF0] via-[#FFFFFF] to-[#EEF8FF]";

  return (
    <div className="space-y-4 px-4 pb-28 pt-3 lg:hidden">
      {/* Compact Top Bar */}
      <div className="flex items-center justify-between gap-2">
        <Link
          href="/categories"
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-[#062D2B] shadow-sm active:scale-95"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Categories
        </Link>

        <Link
          href="/requirements/new"
          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gradient-to-r from-[#00B83F] to-[#16A34A] px-3.5 py-1.5 text-xs font-extrabold text-white shadow-[0_6px_16px_rgba(0,184,63,0.28)] active:scale-95"
        >
          <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
          Post Need
        </Link>
      </div>

      {/* Pastel Hero Banner with 3D Dome Artwork */}
      <div
        className={cn(
          "relative overflow-hidden rounded-3xl border border-emerald-200/70 bg-gradient-to-br p-4 shadow-[0_12px_30px_rgba(0,59,53,0.06)]",
          heroGradient
        )}
      >
        <div className="flex items-center gap-3.5">
          <div className="h-[74px] w-[74px] shrink-0 overflow-hidden rounded-b-2xl rounded-t-full bg-white p-1 shadow-sm ring-1 ring-black/[0.05]">
            <img
              src={categoryImg}
              alt={category.name}
              className="h-full w-full rounded-b-xl rounded-t-full object-cover"
            />
          </div>

          <div className="min-w-0 flex-1">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-extrabold text-[#008A2F] shadow-sm ring-1 ring-emerald-200/70">
              <Sparkles className="h-2.5 w-2.5 text-[#00B83F]" />
              {category.listingsCount.toLocaleString("en-IN")}+ nearby
            </span>
            <h1 className="mt-1.5 text-xl font-extrabold leading-tight tracking-tight text-[#062D2B]">
              {category.name}
            </h1>
            <p className="mt-1 line-clamp-2 text-xs leading-snug text-slate-600">
              {category.shortDescription}
            </p>
          </div>
        </div>

        {/* Inline Live Filter Search */}
        <div className="relative mt-3.5">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#00B83F]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${category.name.toLowerCase()} pros, shops...`}
            className="h-10 w-full rounded-2xl border border-slate-200/90 bg-white/95 pl-10 pr-9 text-xs font-medium text-[#062D2B] shadow-sm placeholder:text-slate-400 focus:border-[#00B83F] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-slate-100 text-slate-500"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Swipeable Subcategory Pills */}
      {category.subcategories.length > 0 && (
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-0.5">
          {category.subcategories.map((sub) => (
            <Link
              key={sub}
              href={`/search?q=${encodeURIComponent(sub)}`}
              className="shrink-0 rounded-full border border-slate-200/90 bg-white px-3.5 py-1.5 text-[11px] font-bold text-slate-700 shadow-sm active:border-[#00B83F] active:bg-[#E8F8EE] active:text-[#008A2F]"
            >
              {sub}
            </Link>
          ))}
        </div>
      )}

      {/* Modern Pill Section Tabs */}
      {tabs.length > 1 && (
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-0.5">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-all active:scale-95",
                  active
                    ? "bg-[#003B35] text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600"
                )}
              >
                <span>{tab.label}</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.2 text-[10px] font-extrabold",
                    active
                      ? "bg-white/20 text-[#A6EF32]"
                      : "bg-slate-100 text-slate-500"
                  )}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {totalCount === 0 ? (
        <EmptyState
          title={
            query
              ? `No matches for "${query}"`
              : `No ${category.name} listings yet`
          }
          description="Post your requirement to receive direct quotes from nearby verified pros."
        />
      ) : (
        <div className="space-y-6">
          {/* Workers */}
          {(activeTab === "all" || activeTab === "workers") &&
            filteredWorkers.length > 0 && (
              <section>
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#E9F3FF] text-blue-600">
                      <HardHat className="h-3.5 w-3.5" />
                    </span>
                    <h2 className="text-sm font-extrabold text-[#062D2B]">
                      Skilled Workers
                    </h2>
                  </div>
                  <Link
                    href="/workers"
                    className="inline-flex items-center gap-0.5 text-xs font-extrabold text-[#00B83F]"
                  >
                    See all <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
                <div
                  className={cn(
                    activeTab === "all"
                      ? "no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1"
                      : "grid grid-cols-1 gap-3"
                  )}
                >
                  {filteredWorkers.map((w) => (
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
            filteredBusinesses.length > 0 && (
              <section>
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#FFF0EE] text-rose-600">
                      <Store className="h-3.5 w-3.5" />
                    </span>
                    <h2 className="text-sm font-extrabold text-[#062D2B]">
                      Shops &amp; Suppliers
                    </h2>
                  </div>
                  <Link
                    href="/businesses"
                    className="inline-flex items-center gap-0.5 text-xs font-extrabold text-[#00B83F]"
                  >
                    See all <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
                <div
                  className={cn(
                    activeTab === "all"
                      ? "no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1"
                      : "grid grid-cols-1 gap-3"
                  )}
                >
                  {filteredBusinesses.map((b) => (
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
            filteredServices.length > 0 && (
              <section>
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#E8F8EE] text-[#008A2F]">
                      <Wrench className="h-3.5 w-3.5" />
                    </span>
                    <h2 className="text-sm font-extrabold text-[#062D2B]">
                      Services
                    </h2>
                  </div>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-0.5 text-xs font-extrabold text-[#00B83F]"
                  >
                    See all <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
                <div
                  className={cn(
                    activeTab === "all"
                      ? "no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1"
                      : "grid grid-cols-1 gap-3"
                  )}
                >
                  {filteredServices.map((s) => (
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
          {(activeTab === "all" || activeTab === "jobs") &&
            filteredJobs.length > 0 && (
              <section>
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#FFF7E2] text-amber-600">
                      <Briefcase className="h-3.5 w-3.5" />
                    </span>
                    <h2 className="text-sm font-extrabold text-[#062D2B]">
                      Local Jobs
                    </h2>
                  </div>
                  <Link
                    href="/jobs"
                    className="inline-flex items-center gap-0.5 text-xs font-extrabold text-[#00B83F]"
                  >
                    See all <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
                <div
                  className={cn(
                    activeTab === "all"
                      ? "no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1"
                      : "grid grid-cols-1 gap-3"
                  )}
                >
                  {filteredJobs.map((j) => (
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

      {/* Bottom Post Requirement CTA Card */}
      <div className="flex items-center justify-between gap-3 rounded-3xl bg-[#003B35] p-4 text-white shadow-[0_12px_28px_rgba(0,59,53,0.16)]">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 p-2">
            <img
              src="/images/actions/post-need.svg"
              alt="Post requirement"
              className="h-9 w-9 object-contain"
            />
          </div>
          <div>
            <p className="text-xs font-extrabold text-white">
              Need custom {category.name} quotes?
            </p>
            <p className="mt-0.5 text-[11px] text-emerald-100/80">
              Post once &amp; get offers from verified local pros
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
  );
}
