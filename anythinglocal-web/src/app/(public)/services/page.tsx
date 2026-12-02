"use client";

import * as React from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  ChevronDown,
  LayoutGrid,
  PlusCircle,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { ServiceCard } from "@/components/cards/service-card";
import { EmptyState, LoadingSkeleton } from "@/components/common/states";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { marketplaceService } from "@/services/marketplace.service";
import { cn } from "@/lib/utils/cn";

const SERVICE_CATS = [
  {
    slug: "all",
    label: "All Services",
    shortLabel: "All Services",
    image: null,
    tint: "bg-primary/10",
  },
  {
    slug: "professional-services",
    label: "Interior & Architects",
    shortLabel: "Interiors & Design",
    image: "/images/categories/professional.jpg",
    tint: "bg-[#EDF5FF]",
  },
  {
    slug: "construction",
    label: "Construction & Renovation",
    shortLabel: "Renovation & Civil",
    image: "/images/categories/construction.jpg",
    tint: "bg-[#FFF7E2]",
  },
  {
    slug: "event-management",
    label: "Events & Photography",
    shortLabel: "Events & Decor",
    image: "/images/categories/events.jpg",
    tint: "bg-[#F5EEFF]",
  },
  {
    slug: "home-services",
    label: "Home Care & Cleaning",
    shortLabel: "Home Care",
    image: "/images/categories/home-care.jpg",
    tint: "bg-[#E8F8EE]",
  },
] as const;

type DesktopSort = "relevance" | "highest_rated" | "price_low" | "nearest";

export default function ServicesPage() {
  const [q, setQ] = React.useState("");
  const [cat, setCat] = React.useState("all");
  const [verifiedOnly, setVerifiedOnly] = React.useState(false);
  const [sortBy, setSortBy] = React.useState<DesktopSort>("relevance");

  const { data: services = [], isLoading } = useQuery({
    queryKey: ["services", q, cat],
    queryFn: () => marketplaceService.getServices(q, cat),
  });

  const desktopServices = React.useMemo(() => {
    let list = [...services];
    if (verifiedOnly) list = list.filter((s) => s.isVerified);
    if (sortBy === "highest_rated") list.sort((a, b) => b.rating - a.rating);
    if (sortBy === "price_low") {
      list.sort((a, b) => a.startingPrice - b.startingPrice);
    }
    if (sortBy === "nearest") list.sort((a, b) => a.distanceKm - b.distanceKm);
    return list;
  }, [services, verifiedOnly, sortBy]);

  const resetDesktopFilters = () => {
    setQ("");
    setCat("all");
    setVerifiedOnly(false);
    setSortBy("relevance");
  };

  return (
    <PageContainer>
      {/* =========================================================
          MOBILE VIEW (< lg) — UNCHANGED
         ========================================================= */}
      <div className="lg:hidden">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Badge className="mb-2">Trusted Local Services</Badge>
            <h1 className="text-2xl font-extrabold text-foreground sm:text-3xl">
              Professional Services for Every Need
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Compare packages and request free quotations from verified local
              professionals.
            </p>
          </div>
          <Button asChild>
            <Link href="/requirements/new">
              <PlusCircle className="h-4 w-4" />
              Post Custom Requirement
            </Link>
          </Button>
        </div>

        <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 shadow-soft md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {SERVICE_CATS.map((c) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => setCat(c.slug)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  cat === c.slug
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-foreground hover:border-primary/40"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="relative sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search services..."
              className="pl-9"
            />
          </div>
        </div>

        {isLoading ? (
          <LoadingSkeleton count={6} />
        ) : services.length === 0 ? (
          <EmptyState
            title="No services matched"
            description="Try clearing your search or post a custom requirement."
            actionLabel="Show All Services"
            onAction={() => {
              setQ("");
              setCat("all");
            }}
          />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        )}
      </div>

      {/* =========================================================
          REDESIGNED DESKTOP SERVICES STUDIO (>= lg)
         ========================================================= */}
      <div className="hidden space-y-7 lg:block">
        {/* Hero Studio Banner */}
        <Card className="overflow-hidden rounded-3xl border-border/80 shadow-soft">
          <div className="relative bg-gradient-to-r from-primary/[0.09] via-emerald-500/[0.04] to-transparent p-7 dark:from-primary/15">
            <div className="flex items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-b-2xl rounded-t-full bg-[#EDF5FF] p-1 shadow-card ring-1 ring-black/[0.05]">
                  <img
                    src="/images/categories/professional.jpg"
                    alt="Trusted Local Services"
                    className="h-full w-full rounded-b-xl rounded-t-full object-cover"
                  />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-xs font-extrabold text-primary">
                    <Sparkles className="h-3.5 w-3.5" />
                    Trusted Local Services
                  </span>
                  <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground">
                    Professional Services for Every Need
                  </h1>
                  <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
                    Compare transparent packages, check verified ratings, and
                    request free quotations from top-rated local teams.
                  </p>
                </div>
              </div>

              <Button
                size="lg"
                className="h-12 shrink-0 rounded-2xl bg-gradient-to-r from-[#00B83F] to-[#16A34A] px-6 text-sm font-bold text-white shadow-[0_10px_24px_rgba(0,184,63,0.24)] hover:opacity-95"
                asChild
              >
                <Link href="/requirements/new">
                  <PlusCircle className="h-4 w-4" />
                  Post Custom Requirement
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            {/* Visual 3D Service Category Selector */}
            <div className="mt-6 grid grid-cols-5 gap-3 border-t border-border/70 pt-5">
              {SERVICE_CATS.map((c) => {
                const active = cat === c.slug;
                return (
                  <button
                    key={c.slug}
                    type="button"
                    onClick={() => setCat(c.slug)}
                    className={cn(
                      "group flex items-center gap-3 rounded-2xl border px-3.5 py-2.5 text-left transition-all",
                      active
                        ? "border-primary bg-primary/[0.09] shadow-sm ring-1 ring-primary/25"
                        : "border-border/80 bg-card/90 hover:border-primary/40 hover:bg-card"
                    )}
                  >
                    {c.image ? (
                      <div
                        className={cn(
                          "h-11 w-11 shrink-0 overflow-hidden rounded-b-xl rounded-t-full p-0.5 ring-1 ring-black/[0.05]",
                          c.tint
                        )}
                      >
                        <img
                          src={c.image}
                          alt={c.label}
                          className="h-full w-full rounded-b-lg rounded-t-full object-cover"
                        />
                      </div>
                    ) : (
                      <span
                        className={cn(
                          "flex h-11 w-11 shrink-0 items-center justify-center rounded-b-xl rounded-t-full",
                          active
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                        )}
                      >
                        <LayoutGrid className="h-5 w-5" />
                      </span>
                    )}
                    <div className="min-w-0">
                      <p
                        className={cn(
                          "truncate text-xs font-extrabold",
                          active ? "text-primary" : "text-foreground"
                        )}
                      >
                        {c.shortLabel}
                      </p>
                      <p className="truncate text-[10px] font-medium text-muted-foreground">
                        {c.slug === "all" ? "Browse all" : "Verified pros"}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Search, Verified Toggle & Sort Toolbar */}
            <div className="mt-4 flex items-center justify-between gap-4">
              <div className="relative w-80">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search interior, renovation, events, cleaning..."
                  className="h-10 rounded-xl pl-10 pr-8"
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

              <div className="flex items-center gap-2.5">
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
                    aria-label="Sort services"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as DesktopSort)}
                    className="h-10 appearance-none rounded-xl border border-border bg-card pl-3.5 pr-9 text-xs font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="relevance">Sort: Relevance</option>
                    <option value="highest_rated">Sort: Highest Rated</option>
                    <option value="price_low">Sort: Price Low to High</option>
                    <option value="nearest">Sort: Nearest First</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Results Meta Bar */}
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-muted-foreground">
            Showing{" "}
            <span className="font-extrabold text-foreground">
              {desktopServices.length}
            </span>{" "}
            {desktopServices.length === 1 ? "service" : "services"}
            {cat !== "all"
              ? ` in ${SERVICE_CATS.find((c) => c.slug === cat)?.label ?? cat}`
              : ""}
          </p>
          {(q || cat !== "all" || verifiedOnly || sortBy !== "relevance") && (
            <button
              type="button"
              onClick={resetDesktopFilters}
              className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
            >
              <RotateCcw className="h-3 w-3" />
              Reset filters
            </button>
          )}
        </div>

        {/* Services Grid */}
        {isLoading ? (
          <LoadingSkeleton count={6} />
        ) : desktopServices.length === 0 ? (
          <EmptyState
            title="No services matched"
            description="Try clearing your search or post a custom requirement to receive tailored local quotes."
            actionLabel="Show All Services"
            onAction={resetDesktopFilters}
          />
        ) : (
          <div className="grid grid-cols-3 gap-6">
            {desktopServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        )}

        {/* Bottom Custom Quotation Banner */}
        <div className="flex items-center justify-between gap-6 rounded-3xl bg-brand-teal p-7 text-white shadow-card">
          <div className="flex items-center gap-5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/10 p-3">
              <img
                src="/images/actions/post-need.svg"
                alt="Post custom requirement"
                className="h-11 w-11 object-contain"
              />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-lime">
                Free Local Quotations
              </span>
              <h2 className="mt-0.5 text-xl font-extrabold text-white">
                Need a custom service package?
              </h2>
              <p className="mt-1 text-sm text-emerald-100/80">
                Describe your project once and compare direct quotes from
                verified neighborhood specialists.
              </p>
            </div>
          </div>
          <Button
            size="lg"
            className="h-12 shrink-0 rounded-2xl bg-brand-lime px-6 font-extrabold text-[#062D2B] hover:bg-brand-lime/90"
            asChild
          >
            <Link href="/requirements/new">
              Post Requirement Free
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </PageContainer>
  );
}
