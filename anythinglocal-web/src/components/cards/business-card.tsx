"use client";

import * as React from "react";
import Link from "next/link";
import {
  BadgeCheck,
  Bookmark,
  MapPin,
  PhoneCall,
  Sparkles,
  Star,
  Store,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  RatingDisplay,
  VerificationBadge,
} from "@/components/common/status-badges";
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
          "group flex flex-col overflow-hidden hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card",
          featuredLayout && "w-[225px] shrink-0 snap-start lg:w-[340px]"
        )}
      >
        {/* Cover Image */}
        <div
          className={cn(
            "relative w-full overflow-hidden bg-muted",
            featuredLayout ? "h-28 lg:h-36" : "h-36"
          )}
        >
          <img
            src={business.coverUrl}
            alt={business.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-darkBg/65 via-transparent to-transparent" />

          <div className="absolute left-2.5 top-2.5 flex flex-wrap gap-1 lg:left-3 lg:top-3 lg:gap-1.5">
            {business.isFeatured && (
              <Badge
                variant="lime"
                className={cn("shadow-sm", featuredLayout && "hidden lg:inline-flex")}
              >
                <Sparkles className="h-3 w-3" /> Featured
              </Badge>
            )}
            <Badge
              variant={business.openStatus === "open" ? "success" : "secondary"}
              className="bg-card/90 px-2 py-0.5 text-[10px] backdrop-blur-sm lg:px-2.5 lg:text-xs"
            >
              {business.openStatus === "open" ? "Open" : "Closed"}
            </Badge>
          </div>

          <button
            type="button"
            onClick={() => {
              toggleSavedBusiness(business.id);
              toast.success(
                isSaved ? "Removed from saved businesses" : `Saved ${business.name}`
              );
            }}
            aria-label={isSaved ? "Remove business" : "Save business"}
            className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-card/90 text-foreground backdrop-blur-sm transition-colors hover:bg-card lg:right-3 lg:top-3 lg:h-8 lg:w-8"
          >
            <Bookmark
              className={cn(
                "h-3.5 w-3.5 lg:h-4 lg:w-4",
                isSaved && "fill-primary text-primary"
              )}
            />
          </button>

          {/* Mobile rating & distance overlay pills */}
          {featuredLayout && (
            <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between lg:hidden">
              <span className="inline-flex items-center gap-1 rounded-full bg-card/95 px-2 py-0.5 text-[10px] font-bold text-foreground shadow-sm">
                <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
                {business.rating.toFixed(1)}
              </span>
              <span className="rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                {business.distanceKm.toFixed(1)} km
              </span>
            </div>
          )}

          {/* Desktop overlapping logo */}
          <img
            src={business.logoUrl}
            alt={`${business.name} logo`}
            className={cn(
              "absolute -bottom-5 left-4 h-12 w-12 rounded-xl border-2 border-card bg-card object-cover shadow-soft",
              featuredLayout && "hidden lg:block"
            )}
          />
        </div>

        {/* COMPACT MOBILE CAROUSEL BODY (< lg) */}
        {featuredLayout && (
          <div className="flex flex-1 flex-col justify-between p-3 lg:hidden">
            <div>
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
                className="mt-1 line-clamp-2 text-xs font-extrabold leading-snug text-foreground"
              >
                {business.name}
              </Link>
            </div>

            <div className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-2.5">
              <Link
                href={`/businesses/${business.slug}`}
                className="text-[11px] font-bold text-muted-foreground hover:text-primary"
              >
                View Store
              </Link>
              <Button
                size="sm"
                className="h-7 rounded-lg px-2.5 text-[11px] font-bold"
                onClick={() => setEnquiryOpen(true)}
              >
                Contact
              </Button>
            </div>
          </div>
        )}

        {/* FULL DESKTOP / GRID BODY */}
        <div
          className={cn(
            "flex flex-1 flex-col justify-between p-5 pt-7",
            featuredLayout && "hidden lg:flex"
          )}
        >
          <div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <Link
                  href={`/businesses/${business.slug}`}
                  className="line-clamp-1 text-base font-bold text-foreground transition-colors hover:text-primary"
                >
                  {business.name}
                </Link>
                <p className="text-xs font-semibold text-primary">
                  {business.category}
                </p>
              </div>
              <VerificationBadge verified={business.isVerified} />
            </div>

            <div className="mt-2.5 flex items-center justify-between">
              <RatingDisplay
                rating={business.rating}
                reviewCount={business.reviewCount}
                compact
              />
              <span className="text-xs font-medium text-muted-foreground">
                {formatDistance(business.distanceKm)}
              </span>
            </div>

            <p className="mt-2.5 flex items-center gap-1.5 text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" />
              <span className="truncate">{business.location}</span>
            </p>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link href={`/businesses/${business.slug}`}>
                <Store className="h-3.5 w-3.5" />
                View Store
              </Link>
            </Button>
            <Button size="sm" onClick={() => setEnquiryOpen(true)}>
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
