"use client";

import * as React from "react";
import Link from "next/link";
import {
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
  RatingDisplay,
  VerificationBadge,
} from "@/components/common/status-badges";
import { EnquiryDialog } from "@/components/dialogs/enquiry-dialog";
import { useLocationStore } from "@/stores/use-location-store";
import { formatCurrency, formatDistance, cn } from "@/lib/utils/cn";
import type { Worker } from "@/types";
import { toast } from "sonner";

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

  return (
    <>
      <Card
        className={cn(
          "group flex flex-col justify-between hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card",
          carouselLayout
            ? "w-[225px] shrink-0 snap-start p-3 lg:w-[340px] lg:p-5"
            : "p-5"
        )}
      >
        {/* COMPACT MOBILE CAROUSEL VIEW (< lg) */}
        {carouselLayout && (
          <div className="flex flex-1 flex-col justify-between lg:hidden">
            <div>
              <div className="flex items-start justify-between gap-2">
                <Link
                  href={`/workers/${worker.slug}`}
                  className="flex min-w-0 items-center gap-2.5"
                >
                  <div className="relative shrink-0">
                    <img
                      src={worker.avatarUrl}
                      alt={worker.name}
                      className="h-11 w-11 rounded-xl object-cover ring-1 ring-border"
                    />
                    {worker.availability === "available" && (
                      <span
                        title="Available Today"
                        className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-card bg-emerald-500"
                      />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1">
                      <p className="truncate text-xs font-extrabold text-foreground">
                        {worker.name}
                      </p>
                      {worker.isVerified && (
                        <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-primary" />
                      )}
                    </div>
                    <p className="truncate text-[11px] font-semibold text-primary">
                      {worker.primarySkill}
                    </p>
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
                    "rounded-lg p-1",
                    isSaved ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  <Bookmark
                    className={cn("h-3.5 w-3.5", isSaved && "fill-primary")}
                  />
                </button>
              </div>

              <div className="mt-3 flex items-center gap-1.5 text-[10px] font-semibold text-muted-foreground">
                <span className="inline-flex items-center gap-0.5 rounded-full bg-muted px-2 py-0.5 text-foreground">
                  <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
                  {worker.rating.toFixed(1)}
                </span>
                <span className="rounded-full bg-muted px-2 py-0.5">
                  {worker.experienceYears} yrs
                </span>
                <span className="rounded-full bg-muted px-2 py-0.5">
                  {worker.distanceKm.toFixed(1)} km
                </span>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-2.5">
              <div>
                <p className="text-sm font-black leading-tight text-foreground">
                  {formatCurrency(worker.dailyWage)}
                  <span className="text-[10px] font-medium text-muted-foreground">
                    /day
                  </span>
                </p>
              </div>
              <Button
                size="sm"
                className="h-7 rounded-lg px-2.5 text-[11px] font-bold"
                onClick={() => setEnquiryOpen(true)}
              >
                Book
              </Button>
            </div>
          </div>
        )}

        {/* FULL DESKTOP / GRID VIEW */}
        <div
          className={cn(
            "flex flex-1 flex-col justify-between",
            carouselLayout && "hidden lg:flex"
          )}
        >
          <div>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <img
                  src={worker.avatarUrl}
                  alt={worker.name}
                  className="h-14 w-14 rounded-2xl object-cover ring-2 ring-border"
                />
                <div>
                  <Link
                    href={`/workers/${worker.slug}`}
                    className="text-base font-bold text-foreground transition-colors hover:text-primary"
                  >
                    {worker.name}
                  </Link>
                  <p className="text-sm font-semibold text-primary">
                    {worker.primarySkill}
                  </p>
                  <div className="mt-1">
                    <RatingDisplay
                      rating={worker.rating}
                      reviewCount={worker.reviewCount}
                      compact
                    />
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
                  "rounded-lg p-2 transition-colors hover:bg-accent",
                  isSaved ? "text-primary" : "text-muted-foreground"
                )}
              >
                <Bookmark
                  className={cn("h-4 w-4", isSaved && "fill-primary")}
                />
              </button>
            </div>

            <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
              <VerificationBadge verified={worker.isVerified} />
              <AvailabilityBadge status={worker.availability} />
            </div>

            <div className="mt-4 space-y-1.5 text-xs text-muted-foreground">
              <p className="flex items-center gap-1.5">
                <Briefcase className="h-3.5 w-3.5 text-primary" />
                <span>
                  {worker.experienceYears} yrs experience &middot;{" "}
                  {worker.completedJobs} jobs done
                </span>
              </p>
              <p className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-primary" />
                <span className="truncate">
                  {worker.location} &middot; {formatDistance(worker.distanceKm)}
                </span>
              </p>
            </div>

            <div className="mt-4 flex items-baseline justify-between rounded-xl bg-muted/60 px-3.5 py-2.5">
              <div>
                <span className="text-base font-extrabold text-foreground">
                  {formatCurrency(worker.dailyWage)}
                </span>
                <span className="text-xs text-muted-foreground"> / day</span>
              </div>
              {worker.hourlyRate && (
                <span className="text-xs font-medium text-muted-foreground">
                  or {formatCurrency(worker.hourlyRate)}/hr
                </span>
              )}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link href={`/workers/${worker.slug}`}>View Profile</Link>
            </Button>
            <Button size="sm" onClick={() => setEnquiryOpen(true)}>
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
