"use client";

import * as React from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  Plus,
  PlusCircle,
  Search,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { JobCard } from "@/components/cards/job-card";
import { EmptyState, LoadingSkeleton } from "@/components/common/states";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { marketplaceService } from "@/services/marketplace.service";
import { cn } from "@/lib/utils/cn";

const JOB_TYPES = [
  "all",
  "Daily Wage",
  "Contract",
  "Project Workforce",
  "Full-Time",
];

export default function JobsPage() {
  const [q, setQ] = React.useState("");
  const [jobType, setJobType] = React.useState("all");
  const [urgentOnly, setUrgentOnly] = React.useState(false);

  const { data: jobs = [], isLoading } = useQuery({
    queryKey: ["jobs", q, jobType, urgentOnly],
    queryFn: () => marketplaceService.getJobs({ q, jobType, urgentOnly }),
  });

  const resetFilters = () => {
    setQ("");
    setJobType("all");
    setUrgentOnly(false);
  };

  return (
    <PageContainer className="pb-28 pt-3 lg:py-8">
      {/* =========================================================
          DEDICATED MOBILE JOBS HUB (< lg) — LIGHT THEME ONLY
         ========================================================= */}
      <div className="space-y-4 lg:hidden">
        {/* Pastel Hero Card */}
        <div className="rounded-3xl border border-emerald-200/70 bg-gradient-to-br from-[#FFF8E4] via-[#FFFFFF] to-[#E8FAF0] p-4 shadow-[0_12px_30px_rgba(0,59,53,0.06)]">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-b-xl rounded-t-full bg-[#FFF7E2] p-0.5 shadow-sm ring-1 ring-black/[0.05]">
                <img
                  src="/images/roles/employer.svg"
                  alt="Local Jobs"
                  className="h-full w-full rounded-b-lg rounded-t-full object-cover"
                />
              </div>
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-extrabold text-[#008A2F] shadow-sm ring-1 ring-emerald-200/70">
                  <Sparkles className="h-2.5 w-2.5 text-[#00B83F]" />
                  {jobs.length} active openings
                </span>
                <h1 className="mt-1 text-lg font-extrabold leading-tight text-[#062D2B]">
                  Local Jobs &amp; Crews
                </h1>
              </div>
            </div>

            <Link
              href="/jobs/post"
              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gradient-to-r from-[#00B83F] to-[#16A34A] px-3 py-1.5 text-xs font-extrabold text-white shadow-sm active:scale-95"
            >
              <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
              Post
            </Link>
          </div>

          {/* Search Bar */}
          <div className="relative mt-3.5">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#00B83F]" />
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search electrician, mason, location..."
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
        </div>

        {/* Swipeable Job Type Pills + Urgent Toggle */}
        <div className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-0.5">
          <button
            type="button"
            onClick={() => setUrgentOnly((v) => !v)}
            className={cn(
              "inline-flex shrink-0 items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition active:scale-95",
              urgentOnly
                ? "bg-[#A6EF32] text-[#062D2B] shadow-sm"
                : "border border-slate-200 bg-white text-slate-600"
            )}
          >
            <Zap className="h-3 w-3 fill-current" />
            Urgent Only
          </button>

          {JOB_TYPES.map((jt) => {
            const active = jobType === jt;
            return (
              <button
                key={jt}
                type="button"
                onClick={() => setJobType(jt)}
                className={cn(
                  "shrink-0 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition active:scale-95",
                  active
                    ? "bg-[#003B35] text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600"
                )}
              >
                {jt === "all" ? "All Types" : jt}
              </button>
            );
          })}
        </div>

        {/* Jobs List */}
        {isLoading ? (
          <LoadingSkeleton count={4} />
        ) : jobs.length === 0 ? (
          <EmptyState
            title="No matching jobs right now"
            description="Try clearing your filters or check back shortly for new openings."
            actionLabel="Reset Filters"
            onAction={resetFilters}
          />
        ) : (
          <div className="grid grid-cols-1 gap-3.5">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>

      {/* =========================================================
          DESKTOP JOBS STUDIO (>= lg)
         ========================================================= */}
      <div className="hidden space-y-7 lg:block">
        <Card className="overflow-hidden rounded-3xl border-border/80 shadow-soft">
          <div className="bg-gradient-to-r from-amber-500/[0.08] via-primary/[0.05] to-transparent p-7 dark:from-primary/15">
            <div className="flex items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-b-2xl rounded-t-full bg-[#FFF7E2] p-1 shadow-card ring-1 ring-black/[0.05]">
                  <img
                    src="/images/roles/employer.svg"
                    alt="Local Jobs & Workforce"
                    className="h-full w-full rounded-b-xl rounded-t-full object-cover"
                  />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-xs font-extrabold text-primary">
                    <Sparkles className="h-3.5 w-3.5" />
                    Local Jobs &amp; Workforce
                  </span>
                  <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground">
                    Local Jobs &amp; Work Opportunities
                  </h1>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Direct daily-wage, contract, and project-based hiring from
                    local contractors, builders, and businesses.
                  </p>
                </div>
              </div>

              <Button
                size="lg"
                className="h-12 shrink-0 rounded-2xl bg-gradient-to-r from-[#00B83F] to-[#16A34A] px-6 text-sm font-bold text-white shadow-[0_10px_24px_rgba(0,184,63,0.24)] hover:opacity-95"
                asChild
              >
                <Link href="/jobs/post">
                  <PlusCircle className="h-4 w-4" />
                  Post a Job
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            {/* Filter & Search Bar */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-5">
              <div className="flex flex-wrap items-center gap-2">
                {JOB_TYPES.map((jt) => (
                  <button
                    key={jt}
                    type="button"
                    onClick={() => setJobType(jt)}
                    className={cn(
                      "rounded-full px-3.5 py-1.5 text-xs font-bold transition",
                      jobType === jt
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                    )}
                  >
                    {jt === "all" ? "All Types" : jt}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2.5">
                <div className="relative w-64">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Search trade or location..."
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
                  onClick={() => setUrgentOnly((v) => !v)}
                  className={cn(
                    "inline-flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-xs font-bold transition",
                    urgentOnly
                      ? "border-brand-lime bg-brand-lime text-[#062D2B] shadow-sm"
                      : "border-border bg-card text-foreground hover:border-primary/40"
                  )}
                >
                  <Zap className="h-3.5 w-3.5 fill-current" />
                  Urgent Only
                </button>
              </div>
            </div>
          </div>
        </Card>

        {isLoading ? (
          <LoadingSkeleton count={6} />
        ) : jobs.length === 0 ? (
          <EmptyState
            title="No matching jobs right now"
            description="Try clearing your filters or check back shortly for new openings."
            actionLabel="Reset Filters"
            onAction={resetFilters}
          />
        ) : (
          <div className="grid grid-cols-3 gap-5">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>
    </PageContainer>
  );
}
