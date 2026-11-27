"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Bookmark,
  MapPin,
  PhoneCall,
  Sparkles,
  Star,
  Store,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { VerificationBadge } from "@/components/common/status-badges";
import { EnquiryDialog } from "@/components/dialogs/enquiry-dialog";
import { useLocationStore } from "@/stores/use-location-store";
import { formatDistance, cn } from "@/lib/utils/cn";
import type { Business } from "@/types";
import { toast } from "sonner";

export function BusinessCard({
  business,
  featuredLayout = false,
}: {
  business: Business;
  featuredLayout?: boolean;
}) {
  const { savedBusinessIds, toggleSavedBusiness } = useLocationStore();
  const [enquiryOpen, setEnquiryOpen] = React.useState(false);
  const isSaved = savedBusinessIds.includes(business.id);

  return (
    <>
      <Card
        className={cn(
          "group flex flex-col overflow-hidden rounded-3xl border-slate-200/80 bg-white shadow-[0_8px_24px_rgba(0,59,53,0.05)] transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card lg:border-border/80 lg:bg-card",
          featuredLayout && "w-[252px] shrink-0 snap-start lg:w-[348px]"
        )}
      >
        {/* Cover Image */}
        <div
          className={cn(
            "relative w-full overflow-hidden bg-slate-100 lg:bg-muted",
            featuredLayout ? "h-32 lg:h-40" : "h-40"
          )}
        >
          <img
            src={business.coverUrl}
            alt={business.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#062D2B]/75 via-[#062D2B]/15 to-black/15" />

          {/* Top Left Status Pills */}
          <div className="absolute left-2.5 top-2.5 flex flex-wrap items-center gap-1.5 lg:left-3 lg:top-3">
            {business.isFeatured && (
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full bg-[#A6EF32] px-2.5 py-0.5 text-[10px] font-extrabold text-[#062D2B] shadow-sm",
                  featuredLayout && "hidden lg:inline-flex"
                )}
              >
                <Sparkles className="h-2.5 w-2.5" />
                Featured
              </span>
            )}
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold shadow-sm backdrop-blur-md",
                business.openStatus === "open"
                  ? "bg-white/95 text-[#008A2F]"
                  : "bg-white/90 text-slate-600"
              )}
            >
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  business.openStatus === "open"
                    ? "bg-[#00B83F]"
                    : "bg-slate-400"
                )}
              />
              {business.openStatus === "open" ? "Open" : "Closed"}
            </span>
          </div>

          {/* Top Right Bookmark */}
          <button
            type="button"
            onClick={() => {
              toggleSavedBusiness(business.id);
              toast.success(
                isSaved
                  ? "Removed from saved businesses"
                  : `Saved ${business.name}`
              );
            }}
            aria-label={isSaved ? "Remove business" : "Save business"}
            className={cn(
              "absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full shadow-sm backdrop-blur-md transition active:scale-95 lg:right-3 lg:top-3 lg:h-8 lg:w-8",
              isSaved
                ? "bg-[#00B83F] text-white"
                : "bg-white/90 text-slate-700 hover:bg-white"
            )}
          >
            <Bookmark
              className={cn("h-3.5 w-3.5", isSaved && "fill-current")}
            />
          </button>

          {/* Bottom Overlay: Shop Logo + Rating/Distance */}
          <div className="absolute inset-x-2.5 bottom-2.5 flex items-end justify-between gap-2 lg:inset-x-3.5 lg:bottom-3">
            <img
              src={business.logoUrl}
              alt={`${business.name} logo`}
              className={cn(
                "rounded-xl border-2 border-white bg-white object-cover shadow-md",
                featuredLayout ? "h-10 w-10 lg:h-12 lg:w-12" : "h-12 w-12"
              )}
            />

            <div className="flex items-center gap-1.5">
              <span className="inline-flex items-center gap-0.5 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-extrabold text-[#062D2B] shadow-sm">
                <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-500" />
                {business.rating.toFixed(1)}
              </span>
              <span className="rounded-full bg-[#062D2B]/75 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
                {business.distanceKm.toFixed(1)} km
              </span>
            </div>
          </div>
        </div>

        {/* COMPACT MOBILE CAROUSEL BODY (< lg) — LIGHT THEME ONLY */}
        {featuredLayout && (
          <div className="flex flex-1 flex-col justify-between p-3.5 lg:hidden">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="truncate rounded-full bg-[#E8F8EE] px-2 py-0.5 text-[10px] font-extrabold text-[#008A2F]">
                  {business.category}
                </span>
                {business.isVerified && (
                  <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[#00B83F]" />
                )}
              </div>
              <Link
                href={`/businesses/${business.slug}`}
                className="mt-2 line-clamp-2 block text-[13px] font-extrabold leading-snug text-[#062D2B]"
              >
                {business.name}
              </Link>
              <p className="mt-1 flex items-center gap-1 truncate text-[11px] font-medium text-slate-500">
                <MapPin className="h-3 w-3 shrink-0 text-[#00B83F]" />
                <span className="truncate">
                  {business.location.split(",")[0]}
                </span>
              </p>
            </div>

            <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
              <Link
                href={`/businesses/${business.slug}`}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:text-[#00B83F]"
              >
                <Store className="h-3 w-3" />
                View Store
              </Link>
              <button
                type="button"
                onClick={() => setEnquiryOpen(true)}
                className="inline-flex h-8 items-center gap-1 rounded-xl bg-gradient-to-r from-[#00B83F] to-[#16A34A] px-3 text-[11px] font-extrabold text-white shadow-[0_6px_14px_rgba(0,184,63,0.25)] active:scale-95"
              >
                Contact
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        )}

        {/* FULL DESKTOP & GRID BODY */}
        <div
          className={cn(
            "flex flex-1 flex-col justify-between p-4 lg:p-5",
            featuredLayout && "hidden lg:flex"
          )}
        >
          <div>
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <span className="inline-block rounded-full bg-[#E8F8EE] px-2.5 py-0.5 text-[11px] font-extrabold text-[#008A2F] lg:bg-primary/10 lg:text-primary">
                  {business.category}
                </span>
                <Link
                  href={`/businesses/${business.slug}`}
                  className="mt-1.5 line-clamp-1 block text-base font-extrabold text-[#062D2B] transition-colors hover:text-[#00B83F] lg:text-foreground lg:hover:text-primary"
                >
                  {business.name}
                </Link>
              </div>
              <VerificationBadge verified={business.isVerified} />
            </div>

            <div className="mt-3 flex items-center justify-between gap-2 rounded-2xl bg-[#F5F8F5] px-3 py-2 text-xs text-slate-600 lg:bg-muted/45 lg:text-muted-foreground">
              <p className="flex min-w-0 items-center gap-1.5 font-semibold">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#00B83F] lg:text-primary" />
                <span className="truncate">{business.location}</span>
              </p>
              <span className="shrink-0 font-bold text-[#062D2B] lg:text-foreground">
                {formatDistance(business.distanceKm)}
              </span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <Button
              variant="outline"
              size="sm"
              className="h-10 rounded-xl font-bold"
              asChild
            >
              <Link href={`/businesses/${business.slug}`}>
                <Store className="h-3.5 w-3.5" />
                View Store
              </Link>
            </Button>
            <Button
              size="sm"
              className="h-10 rounded-xl bg-gradient-to-r from-[#00B83F] to-[#16A34A] font-extrabold text-white shadow-[0_6px_16px_rgba(0,184,63,0.24)] hover:opacity-95"
              onClick={() => setEnquiryOpen(true)}
            >
              <PhoneCall className="h-3.5 w-3.5" />
              Contact
            </Button>
          </div>
        </div>
      </Card>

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
