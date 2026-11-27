"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Bookmark,
  Briefcase,
  MapPin,
  MessageSquare,
  Star,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  AvailabilityBadge,
  VerificationBadge,
} from "@/components/common/status-badges";
import { EnquiryDialog } from "@/components/dialogs/enquiry-dialog";
import { useLocationStore } from "@/stores/use-location-store";
import { formatCurrency, formatDistance, cn } from "@/lib/utils/cn";
import type { Worker } from "@/types";
import { toast } from "sonner";

function getSkillPillClass(skill: string): string {
  const s = skill.toLowerCase();
  if (s.includes("carpenter") || s.includes("wood")) {
    return "bg-[#FFF3E0] text-orange-800";
  }
  if (s.includes("electric") || s.includes("plumb")) {
    return "bg-[#E9F4FF] text-blue-700";
  }
  if (s.includes("mason") || s.includes("construct") || s.includes("weld")) {
    return "bg-[#FFF7E2] text-amber-800";
  }
  if (s.includes("paint") || s.includes("clean")) {
    return "bg-[#E8F8EE] text-[#008A2F]";
  }
  return "bg-[#E8F8EE] text-[#008A2F]";
}

export function WorkerCard({
  worker,
  carouselLayout = false,
}: {
  worker: Worker;
  carouselLayout?: boolean;
}) {
  const { savedWorkerIds, toggleSavedWorker } = useLocationStore();
  const [enquiryOpen, setEnquiryOpen] = React.useState(false);
  const isSaved = savedWorkerIds.includes(worker.id);
  const skillPillClass = getSkillPillClass(worker.primarySkill);

  return (
    <>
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
              {/* Top Profile Row */}
              <div className="flex items-start justify-between gap-2">
                <Link
                  href={`/workers/${worker.slug}`}
                  className="flex min-w-0 flex-1 items-center gap-2.5"
                >
                  <div className="relative shrink-0">
                    <img
                      src={worker.avatarUrl}
                      alt={worker.name}
                      className="h-12 w-12 rounded-2xl object-cover shadow-sm ring-2 ring-[#E8F8EE]"
                    />
                    {worker.availability === "available" && (
                      <span
                        title="Available Today"
                        className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#00B83F]"
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1">
                      <p className="truncate text-[13px] font-extrabold text-[#062D2B]">
                        {worker.name}
                      </p>
                      {worker.isVerified && (
                        <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[#00B83F]" />
                      )}
                    </div>
                    <span
                      className={cn(
                        "mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-extrabold",
                        skillPillClass
                      )}
                    >
                      {worker.primarySkill}
                    </span>
                  </div>
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    toggleSavedWorker(worker.id);
                    toast.success(
                      isSaved ? "Removed from saved" : `Saved ${worker.name}`
                    );
                  }}
                  aria-label={isSaved ? "Remove from saved" : "Save worker"}
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition active:scale-95",
                    isSaved
                      ? "border-[#00B83F] bg-[#E8F8EE] text-[#008A2F]"
                      : "border-slate-200 bg-slate-50 text-slate-400"
                  )}
                >
                  <Bookmark
                    className={cn("h-3.5 w-3.5", isSaved && "fill-current")}
                  />
                </button>
              </div>

              {/* Metric Chips */}
              <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[10px] font-bold">
                <span className="inline-flex items-center gap-0.5 rounded-full bg-[#FFF7E2] px-2 py-0.5 font-extrabold text-amber-800">
                  <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-500" />
                  {worker.rating.toFixed(1)}
                </span>
                <span className="rounded-full bg-[#F1F5F9] px-2 py-0.5 text-slate-600">
                  {worker.experienceYears} yrs exp
                </span>
                <span className="inline-flex items-center gap-0.5 rounded-full bg-[#E8F8EE] px-2 py-0.5 text-[#008A2F]">
                  <MapPin className="h-2.5 w-2.5" />
                  {worker.distanceKm.toFixed(1)} km
                </span>
              </div>

              <p className="mt-2 truncate text-[11px] font-medium text-slate-500">
                {worker.location.split(",")[0]} &middot; {worker.completedJobs}+
                jobs done
              </p>
            </div>

            {/* Bottom Wage + Book CTA */}
            <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
              <div>
                <p className="text-sm font-black leading-tight text-[#062D2B]">
                  {formatCurrency(worker.dailyWage)}
                  <span className="text-[10px] font-semibold text-slate-500">
                    /day
                  </span>
                </p>
                {worker.availability === "available" && (
                  <p className="text-[10px] font-bold text-[#00B83F]">
                    Available today
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setEnquiryOpen(true)}
                className="inline-flex h-8 items-center gap-1 rounded-xl bg-gradient-to-r from-[#00B83F] to-[#16A34A] px-3 text-[11px] font-extrabold text-white shadow-[0_6px_14px_rgba(0,184,63,0.25)] active:scale-95"
              >
                Book
                <ArrowRight className="h-3 w-3" />
              </button>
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
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="relative shrink-0">
                  <img
                    src={worker.avatarUrl}
                    alt={worker.name}
                    className="h-14 w-14 rounded-2xl object-cover shadow-sm ring-2 ring-primary/20"
                  />
                  {worker.availability === "available" && (
                    <span
                      title="Available Today"
                      className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#00B83F] lg:border-card"
                    />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <Link
                      href={`/workers/${worker.slug}`}
                      className="truncate text-base font-extrabold text-[#062D2B] transition-colors hover:text-[#00B83F] lg:text-foreground lg:hover:text-primary"
                    >
                      {worker.name}
                    </Link>
                    {worker.isVerified && (
                      <BadgeCheck className="h-4 w-4 shrink-0 text-[#00B83F] lg:text-primary" />
                    )}
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-1.5">
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 text-[11px] font-extrabold",
                        skillPillClass
                      )}
                    >
                      {worker.primarySkill}
                    </span>
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-[#FFF7E2] px-2 py-0.5 text-[11px] font-extrabold text-amber-800">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-500" />
                      {worker.rating.toFixed(1)}
                      <span className="font-semibold text-amber-700/80">
                        ({worker.reviewCount})
                      </span>
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  toggleSavedWorker(worker.id);
                  toast.success(
                    isSaved
                      ? `Removed ${worker.name} from saved workers`
                      : `Saved ${worker.name}`
                  );
                }}
                aria-label={isSaved ? "Remove from saved" : "Save worker"}
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition active:scale-95",
                  isSaved
                    ? "border-[#00B83F] bg-[#E8F8EE] text-[#008A2F] lg:border-primary/40 lg:bg-primary/10 lg:text-primary"
                    : "border-slate-200 bg-slate-50 text-slate-500 hover:bg-accent lg:border-border lg:bg-muted/40 lg:text-muted-foreground"
                )}
              >
                <Bookmark
                  className={cn("h-4 w-4", isSaved && "fill-current")}
                />
              </button>
            </div>

            <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
              <VerificationBadge verified={worker.isVerified} />
              <AvailabilityBadge status={worker.availability} />
            </div>

            <div className="mt-3.5 space-y-1.5 rounded-2xl bg-[#F5F8F5] p-3 text-xs text-slate-600 lg:bg-muted/45 lg:text-muted-foreground">
              <p className="flex items-center gap-2 font-semibold">
                <Briefcase className="h-3.5 w-3.5 shrink-0 text-[#00B83F] lg:text-primary" />
                <span>
                  {worker.experienceYears} yrs experience &middot;{" "}
                  {worker.completedJobs} jobs completed
                </span>
              </p>
              <p className="flex items-center gap-2 font-semibold">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#00B83F] lg:text-primary" />
                <span className="truncate">
                  {worker.location} &middot; {formatDistance(worker.distanceKm)}
                </span>
              </p>
            </div>

            <div className="mt-3.5 flex items-baseline justify-between rounded-2xl border border-emerald-200/70 bg-[#F1FBF4] px-3.5 py-2.5 lg:border-primary/20 lg:bg-primary/[0.06]">
              <div>
                <span className="text-base font-black text-[#062D2B] lg:text-foreground">
                  {formatCurrency(worker.dailyWage)}
                </span>
                <span className="text-xs font-semibold text-slate-500 lg:text-muted-foreground">
                  {" "}
                  / day
                </span>
              </div>
              {worker.hourlyRate && (
                <span className="text-xs font-bold text-[#008A2F] lg:text-primary">
                  {formatCurrency(worker.hourlyRate)}/hr
                </span>
              )}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <Button
              variant="outline"
              size="sm"
              className="h-10 rounded-xl font-bold"
              asChild
            >
              <Link href={`/workers/${worker.slug}`}>View Profile</Link>
            </Button>
            <Button
              size="sm"
              className="h-10 rounded-xl bg-gradient-to-r from-[#00B83F] to-[#16A34A] font-extrabold text-white shadow-[0_6px_16px_rgba(0,184,63,0.24)] hover:opacity-95"
              onClick={() => setEnquiryOpen(true)}
            >
              <MessageSquare className="h-3.5 w-3.5" />
              Send Request
            </Button>
          </div>
        </div>
      </Card>

      <EnquiryDialog
        open={enquiryOpen}
        onOpenChange={setEnquiryOpen}
        targetName={worker.name}
        targetType="worker"
        subtitle={`${worker.primarySkill} · ${worker.location}`}
      />
    </>
  );
}
