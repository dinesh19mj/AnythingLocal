import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn, formatCurrency } from "@/lib/utils/cn";
import type { JobOpportunity } from "@/types";

function getJobVisual(workerCategory: string): {
  image: string;
  tintBg: string;
  pillClass: string;
} {
  const cat = workerCategory.toLowerCase();
  if (cat.includes("electric") || cat.includes("plumb") || cat.includes("ac")) {
    return {
      image: "/images/categories/electrical-plumbing.jpg",
      tintBg: "bg-[#E9F4FF]",
      pillClass: "bg-[#E9F4FF] text-blue-700",
    };
  }
  if (cat.includes("mason") || cat.includes("construct") || cat.includes("civil") || cat.includes("tile")) {
    return {
      image: "/images/categories/construction.jpg",
      tintBg: "bg-[#FFF7E2]",
      pillClass: "bg-[#FFF7E2] text-amber-800",
    };
  }
  if (cat.includes("carpenter") || cat.includes("furniture") || cat.includes("wood")) {
    return {
      image: "/images/categories/furniture.jpg",
      tintBg: "bg-[#FFF2E4]",
      pillClass: "bg-[#FFF2E4] text-orange-800",
    };
  }
  if (cat.includes("paint") || cat.includes("clean") || cat.includes("home")) {
    return {
      image: "/images/categories/home-care.jpg",
      tintBg: "bg-[#E8F8EE]",
      pillClass: "bg-[#E8F8EE] text-[#008A2F]",
    };
  }
  if (cat.includes("cater") || cat.includes("cook") || cat.includes("chef")) {
    return {
      image: "/images/categories/catering.jpg",
      tintBg: "bg-[#FFF0EE]",
      pillClass: "bg-[#FFF0EE] text-rose-700",
    };
  }
  return {
    image: "/images/categories/workers.jpg",
    tintBg: "bg-[#E9F3FF]",
    pillClass: "bg-[#E8F8EE] text-[#008A2F]",
  };
}

export function JobCard({
  job,
  carouselLayout = false,
}: {
  job: JobOpportunity;
  carouselLayout?: boolean;
}) {
  const visual = getJobVisual(job.workerCategory);

  const wageSuffix =
    job.wageType === "daily"
      ? "/ day"
      : job.wageType === "hourly"
        ? "/ hour"
        : "project pay";

  const compactSuffix =
    job.wageType === "daily"
      ? "/day"
      : job.wageType === "hourly"
        ? "/hr"
        : "";

  return (
    <Card
      className={cn(
        "group flex flex-col justify-between overflow-hidden rounded-3xl border-slate-200/80 bg-white shadow-[0_8px_24px_rgba(0,59,53,0.05)] transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card lg:border-border/80 lg:bg-card",
        carouselLayout
          ? "w-[252px] shrink-0 snap-start p-3.5 lg:w-[348px] lg:p-5"
          : "p-4 lg:p-5"
      )}
    >
      {/* COMPACT MOBILE CAROUSEL VIEW (< lg) — LIGHT THEME ONLY */}
      {carouselLayout && (
        <div className="flex flex-1 flex-col justify-between lg:hidden">
          <div>
            {/* Top row with 3D dome icon + badges */}
            <div className="flex items-start justify-between gap-2.5">
              <div
                className={cn(
                  "h-12 w-12 shrink-0 overflow-hidden rounded-b-xl rounded-t-full p-0.5 shadow-sm ring-1 ring-black/[0.05]",
                  visual.tintBg
                )}
              >
                <img
                  src={visual.image}
                  alt={job.workerCategory}
                  className="h-full w-full rounded-b-lg rounded-t-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-wrap items-center justify-end gap-1">
                <span
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-[10px] font-extrabold",
                    visual.pillClass
                  )}
                >
                  {job.workerCategory}
                </span>
                {job.isUrgent && (
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-[#A6EF32] px-2 py-0.5 text-[10px] font-extrabold text-[#062D2B]">
                    <Zap className="h-2.5 w-2.5 fill-current" />
                    Urgent
                  </span>
                )}
              </div>
            </div>

            <Link
              href={`/jobs/${job.slug}`}
              className="mt-2.5 line-clamp-2 block text-[13px] font-extrabold leading-snug text-[#062D2B]"
            >
              {job.title}
            </Link>

            <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-medium text-slate-500">
              <span className="inline-flex items-center gap-1 truncate">
                <MapPin className="h-3 w-3 shrink-0 text-[#00B83F]" />
                {job.location.split(",")[0]}
              </span>
              <span className="inline-flex items-center gap-1">
                <Users className="h-3 w-3 shrink-0 text-[#00B83F]" />
                {job.workersRequired} needed
              </span>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
            <div>
              <p className="text-sm font-black leading-tight text-[#062D2B]">
                {formatCurrency(job.wageAmount)}
                <span className="text-[10px] font-semibold text-slate-500">
                  {compactSuffix}
                </span>
              </p>
              <p className="text-[10px] font-semibold text-slate-400">
                {job.duration}
              </p>
            </div>
            <Link
              href={`/jobs/${job.slug}`}
              className="inline-flex h-8 items-center gap-1 rounded-xl bg-gradient-to-r from-[#00B83F] to-[#16A34A] px-3 text-[11px] font-extrabold text-white shadow-[0_6px_14px_rgba(0,184,63,0.25)] active:scale-95"
            >
              Apply
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      )}

      {/* FULL DESKTOP & GRID VIEW */}
      <div
        className={cn(
          "flex flex-1 flex-col justify-between",
          carouselLayout && "hidden lg:flex"
        )}
      >
        <div>
          {/* Header with 3D Dome Icon + Badges */}
          <div className="flex items-start gap-3.5">
            <div
              className={cn(
                "h-14 w-14 shrink-0 overflow-hidden rounded-b-xl rounded-t-full p-0.5 shadow-sm ring-1 ring-black/[0.05]",
                visual.tintBg
              )}
            >
              <img
                src={visual.image}
                alt={job.workerCategory}
                className="h-full w-full rounded-b-lg rounded-t-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 text-[11px] font-extrabold",
                      visual.pillClass
                    )}
                  >
                    {job.workerCategory}
                  </span>
                  {job.isUrgent && (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-[#A6EF32] px-2 py-0.5 text-[10px] font-extrabold text-[#062D2B]">
                      <Zap className="h-2.5 w-2.5 fill-current" />
                      Urgent
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-semibold text-slate-400 lg:text-muted-foreground">
                  {job.applicantsCount} applied
                </span>
              </div>

              <Link
                href={`/jobs/${job.slug}`}
                className="mt-1.5 line-clamp-2 block text-[15px] font-extrabold leading-snug text-[#062D2B] transition-colors hover:text-[#00B83F] lg:text-foreground lg:hover:text-primary"
              >
                {job.title}
              </Link>
              <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-slate-500 lg:text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5 text-[#00B83F] lg:text-primary" />
                <span className="truncate font-semibold text-slate-700 lg:text-foreground">
                  {job.employerName}
                </span>
              </p>
            </div>
          </div>

          {/* 2x2 Key Specs */}
          <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl bg-[#F5F8F5] p-3 text-xs text-slate-600 lg:bg-muted/45 lg:text-muted-foreground">
            <p className="flex items-center gap-1.5 font-semibold">
              <Users className="h-3.5 w-3.5 shrink-0 text-[#00B83F] lg:text-primary" />
              <span className="truncate">{job.workersRequired} needed</span>
            </p>
            <p className="flex items-center gap-1.5 font-semibold">
              <Clock className="h-3.5 w-3.5 shrink-0 text-[#00B83F] lg:text-primary" />
              <span className="truncate">{job.duration}</span>
            </p>
            <p className="flex items-center gap-1.5 font-semibold">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#00B83F] lg:text-primary" />
              <span className="truncate">{job.location.split(",")[0]}</span>
            </p>
            <p className="flex items-center gap-1.5 font-semibold">
              <Calendar className="h-3.5 w-3.5 shrink-0 text-[#00B83F] lg:text-primary" />
              <span className="truncate">{job.startDate}</span>
            </p>
          </div>
        </div>

        {/* Bottom Wage + CTA */}
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-3.5 lg:border-border/70">
          <div>
            <p className="text-base font-black text-[#062D2B] lg:text-foreground">
              {formatCurrency(job.wageAmount)}
              <span className="ml-1 text-[11px] font-semibold text-slate-500 lg:text-muted-foreground">
                {wageSuffix}
              </span>
            </p>
            <p className="text-[11px] font-semibold text-slate-400 lg:text-muted-foreground">
              {job.jobType}
            </p>
          </div>
          <Button
            size="sm"
            className="h-9 rounded-xl bg-gradient-to-r from-[#00B83F] to-[#16A34A] px-4 text-xs font-extrabold text-white shadow-[0_6px_16px_rgba(0,184,63,0.24)] hover:opacity-95"
            asChild
          >
            <Link href={`/jobs/${job.slug}`}>
              Apply Now
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      </div>
    </Card>
  );
}
