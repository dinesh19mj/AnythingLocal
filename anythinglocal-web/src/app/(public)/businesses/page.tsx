"use client";

import * as React from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  BadgeCheck,
  Bookmark,
  ChevronDown,
  MapPin,
  PhoneCall,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  Store,
  X,
} from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { BusinessCard } from "@/components/cards/business-card";
import { EnquiryDialog } from "@/components/dialogs/enquiry-dialog";
import { EmptyState, LoadingSkeleton } from "@/components/common/states";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { marketplaceService } from "@/services/marketplace.service";
import { useLocationStore } from "@/stores/use-location-store";
import { cn } from "@/lib/utils/cn";
import type { Business } from "@/types";
import { toast } from "sonner";

const BUSINESS_TYPES = [
  { id: "all", label: "All" },
  { id: "shop", label: "Shops" },
  { id: "wholesale", label: "Wholesale" },
  { id: "service", label: "Services" },
  { id: "contractor", label: "Contractors" },
  { id: "builder", label: "Builders" },
];

function MobileBusinessRowCard({ business }: { business: Business }) {
  const { savedBusinessIds, toggleSavedBusiness } = useLocationStore();
  const [enquiryOpen, setEnquiryOpen] = React.useState(false);
  const isSaved = savedBusinessIds.includes(business.id);

  return (
    <>
      <div className="flex gap-3 rounded-2xl border border-border bg-card p-3 shadow-soft active:bg-accent/30">
        {/* Square Thumbnail */}
        <Link
          href={`/businesses/${business.slug}`}
          className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-muted"
        >
          <img
            src={business.coverUrl}
            alt={business.name}
            className="h-full w-full object-cover"
          />
          <span
            className={cn(
              "absolute bottom-1.5 left-1.5 inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[9px] font-bold backdrop-blur-sm",
              business.openStatus === "open"
                ? "bg-emerald-500/90 text-white"
                : "bg-black/65 text-white"
            )}
          >
            {business.openStatus === "open" ? "Open" : "Closed"}
          </span>
        </Link>

        {/* Details Column */}
        <div className="flex min-w-0 flex-1 flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  <span className="truncate text-[11px] font-semibold text-primary">
                    {business.category}
                  </span>
                  {business.isVerified && (
                    <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-primary" />
                  )}
                </div>
                <Link
                  href={`/businesses/${business.slug}`}
                  className="line-clamp-1 text-sm font-extrabold text-foreground"
                >
                  {business.name}
                </Link>
              </div>

              <button
                type="button"
                onClick={() => {
                  toggleSavedBusiness(business.id);
                  toast.success(
                    isSaved ? "Removed from saved" : `Saved ${business.name}`
                  );
                }}
                aria-label={isSaved ? "Remove business" : "Save business"}
                className="shrink-0 rounded-lg p-1 text-muted-foreground"
              >
                <Bookmark
                  className={cn(
                    "h-4 w-4",
                    isSaved && "fill-primary text-primary"
                  )}
                />
              </button>
            </div>

            <div className="mt-1 flex items-center gap-2 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-0.5 font-bold text-foreground">
                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                {business.rating.toFixed(1)}
              </span>
              <span>&middot;</span>
              <span className="inline-flex items-center gap-0.5 truncate">
                <MapPin className="h-3 w-3 shrink-0 text-primary" />
                {business.distanceKm.toFixed(1)} km &middot;{" "}
                {business.location.split(",")[0]}
              </span>
            </div>
          </div>

          <div className="mt-2.5 flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="h-7 flex-1 rounded-lg text-[11px] font-bold"
              asChild
            >
              <Link href={`/businesses/${business.slug}`}>View Store</Link>
            </Button>
            <Button
              size="sm"
              className="h-7 flex-1 rounded-lg text-[11px] font-bold"
              onClick={() => setEnquiryOpen(true)}
            >
              <PhoneCall className="h-3 w-3" />
              Contact
            </Button>
          </div>
        </div>
      </div>

      <EnquiryDialog
        open={enquiryOpen}
        onOpenChange={setEnquiryOpen}
        targetName={business.name}
        targetType="business"
        subtitle={`${business.category} · ${business.location}`}
      />
    </>
  );
}

export default function BusinessesPage() {
  const [q, setQ] = React.useState("");
  const [type, setType] = React.useState("all");
  const [verifiedOnly, setVerifiedOnly] = React.useState(false);
  const [sortBy, setSortBy] = React.useState<
    "relevance" | "nearest" | "highest_rated"
  >("relevance");
  const [filterSheetOpen, setFilterSheetOpen] = React.useState(false);

  const { data: businesses = [], isLoading } = useQuery({
    queryKey: ["businesses", q, type, verifiedOnly, sortBy],
    queryFn: () =>
      marketplaceService.getBusinesses({ q, type, verifiedOnly, sortBy }),
  });

  const activeFiltersCount =
    (verifiedOnly ? 1 : 0) + (sortBy !== "relevance" ? 1 : 0);

  return (
    <>
      {/* DEDICATED MOBILE APP VIEW (< lg) */}
      <div className="space-y-4 px-4 pb-28 pt-3 lg:hidden">
        {/* Search + Filter Trigger */}
        <div className="flex items-center gap-2">
          <div className="flex flex-1 items-center gap-2 rounded-2xl border border-border bg-card px-3.5 py-2.5 shadow-soft focus-within:border-primary/50">
            <Search className="h-4 w-4 shrink-0 text-primary" />
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search shops, hardware, timber..."
              aria-label="Search businesses"
              className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            {q && (
              <button
                type="button"
                onClick={() => setQ("")}
                aria-label="Clear search"
                className="text-muted-foreground"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setFilterSheetOpen(true)}
            aria-label="Filters and sort"
            className={cn(
              "relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border bg-card shadow-soft",
              activeFiltersCount > 0
                ? "border-primary text-primary"
                : "border-border text-foreground"
            )}
          >
            <SlidersHorizontal className="h-4 w-4" />
            {activeFiltersCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground">
                {activeFiltersCount}
              </span>
            )}
          </button>
        </div>

        {/* Single-Row Horizontal Type Filter Pills */}
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-0.5">
          {BUSINESS_TYPES.map((t) => {
            const active = type === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setType(t.id)}
                className={cn(
                  "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground"
                )}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Compact Count + List Business Pill */}
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold text-muted-foreground">
            {businesses.length} nearby{" "}
            {businesses.length === 1 ? "business" : "businesses"}
          </p>
          <Link
            href="/register?role=business"
            className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold text-primary"
          >
            <Store className="h-3 w-3" /> List Business
          </Link>
        </div>

        {/* Compact Native App List */}
        {isLoading ? (
          <LoadingSkeleton count={4} />
        ) : businesses.length === 0 ? (
          <EmptyState
            title="No businesses found"
            description="Try another category or clear your filters."
            actionLabel="Reset"
            onAction={() => {
              setQ("");
              setType("all");
              setVerifiedOnly(false);
              setSortBy("relevance");
            }}
          />
        ) : (
          <div className="space-y-3">
            {businesses.map((biz) => (
              <MobileBusinessRowCard key={biz.id} business={biz} />
            ))}
          </div>
        )}
      </div>

      {/* Mobile Filter & Sort Bottom Sheet */}
      {filterSheetOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-brand-darkBg/60 backdrop-blur-sm"
            onClick={() => setFilterSheetOpen(false)}
          />
          <div className="fixed inset-x-0 bottom-0 rounded-t-3xl border-t border-border bg-card p-5 pb-8 shadow-elevated">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-extrabold">Sort &amp; Filter</h2>
              <button
                type="button"
                onClick={() => setFilterSheetOpen(false)}
                className="rounded-lg p-1.5 text-muted-foreground hover:bg-accent"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Sort By
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: "relevance", label: "Relevance" },
                      { id: "nearest", label: "Nearest" },
                      { id: "highest_rated", label: "Top Rated" },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSortBy(opt.id)}
                      className={cn(
                        "rounded-xl border py-2 text-xs font-bold transition-colors",
                        sortBy === opt.id
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-background text-foreground"
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-border bg-background px-4 py-3">
                <span className="text-sm font-bold text-foreground">
                  Verified Businesses Only
                </span>
                <input
                  type="checkbox"
                  checked={verifiedOnly}
                  onChange={(e) => setVerifiedOnly(e.target.checked)}
                  className="h-4 w-4 accent-primary"
                />
              </label>

              <div className="flex gap-2 pt-1">
                <Button
                  variant="outline"
                  className="flex-1 rounded-xl"
                  onClick={() => {
                    setVerifiedOnly(false);
                    setSortBy("relevance");
                  }}
                >
                  Reset
                </Button>
                <Button
                  className="flex-1 rounded-xl"
                  onClick={() => setFilterSheetOpen(false)}
                >
                  Show {businesses.length} Results
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* REDESIGNED DESKTOP VIEW (>= lg) */}
      <PageContainer className="hidden space-y-7 py-8 lg:block">
        {/* Hero Directory Studio Card */}
        <Card className="overflow-hidden rounded-3xl border-border/80 shadow-soft">
          <div className="bg-gradient-to-r from-rose-500/[0.07] via-primary/[0.05] to-transparent p-7 dark:from-primary/15">
            <div className="flex items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-b-2xl rounded-t-full bg-[#FFF0EE] p-1 shadow-card ring-1 ring-black/[0.05]">
                  <img
                    src="/images/categories/shops.jpg"
                    alt="Local Storefronts & Suppliers"
                    className="h-full w-full rounded-b-xl rounded-t-full object-cover"
                  />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-xs font-extrabold text-primary">
                    <Sparkles className="h-3.5 w-3.5" />
                    Local Storefronts &amp; Suppliers
                  </span>
                  <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground">
                    Discover Businesses &amp; Shops Around You
                  </h1>
                  <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
                    Hardware shops, timber depots, building material
                    wholesalers, furniture showrooms, and trusted local vendors.
                  </p>
                </div>
              </div>

              <Button
                size="lg"
                className="h-12 shrink-0 rounded-2xl bg-gradient-to-r from-[#00B83F] to-[#16A34A] px-6 text-sm font-bold text-white shadow-[0_10px_24px_rgba(0,184,63,0.24)] hover:opacity-95"
                asChild
              >
                <Link href="/register?role=business">
                  <Store className="h-4 w-4" />
                  List Your Business
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            {/* Integrated Type Tabs, Search, Verified & Sort Bar */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-5">
              <div className="flex flex-wrap items-center gap-2">
                {BUSINESS_TYPES.map((t) => {
                  const active = type === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setType(t.id)}
                      className={cn(
                        "rounded-full px-4 py-1.5 text-xs font-bold transition",
                        active
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                      )}
                    >
                      {t.label}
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
                    placeholder="Search shop or category..."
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

                <button
                  type="button"
                  onClick={() => setVerifiedOnly((v) => !v)}
                  className={cn(
                    "inline-flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-xs font-bold transition",
                    verifiedOnly
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-card text-foreground hover:border-primary/40"
                  )}
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Verified Only
                </button>

                <div className="relative">
                  <select
                    aria-label="Sort businesses"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                    className="h-10 appearance-none rounded-xl border border-border bg-card pl-3.5 pr-9 text-xs font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="relevance">Sort: Relevance</option>
                    <option value="nearest">Sort: Nearest</option>
                    <option value="highest_rated">Sort: Highest Rated</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Results Count & Reset */}
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-muted-foreground">
            Showing{" "}
            <span className="font-extrabold text-foreground">
              {businesses.length}
            </span>{" "}
            local {businesses.length === 1 ? "business" : "businesses"}
            {type !== "all"
              ? ` in ${BUSINESS_TYPES.find((t) => t.id === type)?.label ?? type}`
              : ""}
          </p>
          {(q || type !== "all" || verifiedOnly || sortBy !== "relevance") && (
            <button
              type="button"
              onClick={() => {
                setQ("");
                setType("all");
                setVerifiedOnly(false);
                setSortBy("relevance");
              }}
              className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
            >
              <RotateCcw className="h-3 w-3" />
              Reset filters
            </button>
          )}
        </div>

        {/* Business Cards Grid */}
        {isLoading ? (
          <LoadingSkeleton count={6} />
        ) : businesses.length === 0 ? (
          <EmptyState
            title="No businesses found"
            description="Try another category or search term."
            actionLabel="Show All Businesses"
            onAction={() => {
              setQ("");
              setType("all");
              setVerifiedOnly(false);
            }}
          />
        ) : (
          <div className="grid grid-cols-3 gap-6">
            {businesses.map((biz) => (
              <BusinessCard key={biz.id} business={biz} />
            ))}
          </div>
        )}

        {/* Bottom Storefront Owner Callout */}
        <div className="flex items-center justify-between gap-6 rounded-3xl bg-brand-teal p-7 text-white shadow-card">
          <div className="flex items-center gap-5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/10 p-3">
              <img
                src="/images/actions/list-business.svg"
                alt="List your business"
                className="h-11 w-11 object-contain"
              />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-lime">
                0% Commission &middot; Free Storefront
              </span>
              <h2 className="mt-0.5 text-xl font-extrabold text-white">
                Own a local shop or supply store?
              </h2>
              <p className="mt-1 text-sm text-emerald-100/80">
                Showcase your products, hours, and receive direct customer calls
                and bulk quote enquiries.
              </p>
            </div>
          </div>
          <Button
            size="lg"
            className="h-12 shrink-0 rounded-2xl bg-brand-lime px-6 font-extrabold text-[#062D2B] hover:bg-brand-lime/90"
            asChild
          >
            <Link href="/register?role=business">
              List Your Business Free
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </PageContainer>
    </>
  );
}
