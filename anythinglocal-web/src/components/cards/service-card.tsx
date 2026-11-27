"use client";

import * as React from "react";
import { BadgeCheck, MapPin, MessageSquare, Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  RatingDisplay,
  VerificationBadge,
} from "@/components/common/status-badges";
import { EnquiryDialog } from "@/components/dialogs/enquiry-dialog";
import { cn, formatCurrency, formatDistance } from "@/lib/utils/cn";
import type { LocalService } from "@/types";

export function ServiceCard({
  service,
  carouselLayout = false,
}: {
  service: LocalService;
  carouselLayout?: boolean;
}) {
  const [enquiryOpen, setEnquiryOpen] = React.useState(false);

  return (
    <>
      <Card
        className={cn(
          "group flex flex-col overflow-hidden hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card",
          carouselLayout && "w-[225px] shrink-0 snap-start lg:w-[340px]"
        )}
      >
        {/* Image Header */}
        <div
          className={cn(
            "relative w-full overflow-hidden bg-muted",
            carouselLayout ? "h-28 lg:h-40" : "h-40"
          )}
        >
          <img
            src={service.imageUrl}
            alt={service.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent lg:hidden" />

          <div className="absolute left-2.5 top-2.5 lg:left-3 lg:top-3">
            <Badge className="bg-card/90 px-2 py-0.5 text-[10px] text-foreground backdrop-blur-sm lg:px-2.5 lg:text-xs">
              {service.category}
            </Badge>
          </div>

          {/* Mobile compact rating & distance pill overlay */}
          {carouselLayout && (
            <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between lg:hidden">
              <span className="inline-flex items-center gap-1 rounded-full bg-card/95 px-2 py-0.5 text-[10px] font-bold text-foreground shadow-sm">
                <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
                {service.rating.toFixed(1)}
              </span>
              <span className="rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                {service.distanceKm.toFixed(1)} km
              </span>
            </div>
          )}
        </div>

        {/* Mobile Compact Body (carouselLayout on < lg) */}
        {carouselLayout && (
          <div className="flex flex-1 flex-col justify-between p-3 lg:hidden">
            <div>
              <div className="flex items-center gap-1">
                <span className="truncate text-[11px] font-semibold text-primary">
                  {service.providerName}
                </span>
                {service.isVerified && (
                  <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-primary" />
                )}
              </div>

              <h3 className="mt-1 line-clamp-2 text-xs font-extrabold leading-snug text-foreground">
                {service.title}
              </h3>
            </div>

            <div className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-2.5">
              <div className="min-w-0">
                <p className="text-[10px] text-muted-foreground">From</p>
                <p className="truncate text-sm font-black leading-tight text-foreground">
                  {formatCurrency(service.startingPrice)}
                </p>
              </div>
              <Button
                size="sm"
                className="h-7 shrink-0 rounded-lg px-2.5 text-[11px] font-bold"
                onClick={() => setEnquiryOpen(true)}
              >
                Quote
              </Button>
            </div>
          </div>
        )}

        {/* Full Desktop / Grid Body */}
        <div
          className={cn(
            "flex flex-1 flex-col justify-between p-5",
            carouselLayout && "hidden lg:flex"
          )}
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-primary">
                {service.providerName}
              </span>
              <VerificationBadge verified={service.isVerified} />
            </div>

            <h3 className="mt-1.5 line-clamp-2 text-base font-bold text-foreground">
              {service.title}
            </h3>

            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
              {service.description}
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {service.highlights.slice(0, 2).map((h) => (
                <Badge key={h} variant="secondary" className="text-[11px] font-medium">
                  {h}
                </Badge>
              ))}
            </div>
          </div>

          <div className="mt-4 border-t border-border pt-3.5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] text-muted-foreground">Starting from</p>
                <p className="text-base font-extrabold text-foreground">
                  {formatCurrency(service.startingPrice)}{" "}
                  <span className="text-xs font-normal text-muted-foreground">
                    {service.priceUnit}
                  </span>
                </p>
              </div>
              <div className="text-right">
                <RatingDisplay
                  rating={service.rating}
                  reviewCount={service.reviewCount}
                  compact
                />
                <p className="mt-0.5 flex items-center justify-end gap-1 text-[11px] text-muted-foreground">
                  <MapPin className="h-3 w-3 text-primary" />
                  {formatDistance(service.distanceKm)}
                </p>
              </div>
            </div>

            <Button
              size="sm"
              className="mt-3.5 w-full"
              onClick={() => setEnquiryOpen(true)}
            >
              <MessageSquare className="h-3.5 w-3.5" />
              Request Quotation
            </Button>
          </div>
        </div>
      </Card>

      <EnquiryDialog
        open={enquiryOpen}
        onOpenChange={setEnquiryOpen}
        targetName={service.providerName}
        targetType="service"
        subtitle={`${service.title} · Starting ${formatCurrency(service.startingPrice)}`}
      />
    </>
  );
}
