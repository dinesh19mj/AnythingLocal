"use client";

import * as React from "react";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  MapPin,
  MessageSquare,
  Star,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { VerificationBadge } from "@/components/common/status-badges";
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
          "group flex flex-col overflow-hidden rounded-3xl border-slate-200/80 bg-white shadow-[0_8px_24px_rgba(0,59,53,0.05)] transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card lg:border-border/80 lg:bg-card",
          carouselLayout && "w-[252px] shrink-0 snap-start lg:w-[348px]"
        )}
      >
        {/* Image Header */}
        <div
          className={cn(
            "relative w-full overflow-hidden bg-slate-100 lg:bg-muted",
            carouselLayout ? "h-32 lg:h-42" : "h-40"
          )}
        >
          <img
            src={service.imageUrl}
            alt={service.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#062D2B]/75 via-[#062D2B]/15 to-black/15" />

          {/* Top Left Category Pill */}
          <div className="absolute left-2.5 top-2.5 lg:left-3 lg:top-3">
            <span className="inline-block rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-extrabold text-[#062D2B] shadow-sm backdrop-blur-md lg:text-[11px]">
              {service.category}
            </span>
          </div>

          {/* Bottom Rating & Distance Overlay Pills */}
          <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-2 lg:inset-x-3 lg:bottom-3">
            <span className="inline-flex items-center gap-0.5 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-extrabold text-[#062D2B] shadow-sm lg:text-[11px]">
              <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-500 lg:h-3 lg:w-3" />
              {service.rating.toFixed(1)}
              <span className="hidden font-semibold text-slate-500 lg:inline">
                ({service.reviewCount})
              </span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#062D2B]/75 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm lg:text-[11px]">
              <MapPin className="h-2.5 w-2.5 text-[#A6EF32]" />
              {formatDistance(service.distanceKm)}
            </span>
          </div>
        </div>

        {/* Mobile Compact Body (carouselLayout on < lg) — LIGHT THEME ONLY */}
        {carouselLayout && (
          <div className="flex flex-1 flex-col justify-between p-3.5 lg:hidden">
            <div>
              <div className="flex items-center gap-1">
                <span className="truncate text-[11px] font-extrabold text-[#008A2F]">
                  {service.providerName}
                </span>
                {service.isVerified && (
                  <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[#00B83F]" />
                )}
              </div>

              <h3 className="mt-1 line-clamp-2 text-[13px] font-extrabold leading-snug text-[#062D2B]">
                {service.title}
              </h3>

              {service.highlights[0] && (
                <p className="mt-1.5 inline-flex max-w-full items-center gap-1 truncate rounded-full bg-[#F2FBF5] px-2 py-0.5 text-[10px] font-bold text-slate-600">
                  <CheckCircle2 className="h-2.5 w-2.5 shrink-0 text-[#00B83F]" />
                  <span className="truncate">{service.highlights[0]}</span>
                </p>
              )}
            </div>

            <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold text-slate-400">
                  Starting from
                </p>
                <p className="truncate text-sm font-black leading-tight text-[#062D2B]">
                  {formatCurrency(service.startingPrice)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEnquiryOpen(true)}
                className="inline-flex h-8 shrink-0 items-center gap-1 rounded-xl bg-gradient-to-r from-[#00B83F] to-[#16A34A] px-3 text-[11px] font-extrabold text-white shadow-[0_6px_14px_rgba(0,184,63,0.25)] active:scale-95"
              >
                Quote
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        )}

        {/* Full Desktop & Grid Body */}
        <div
          className={cn(
            "flex flex-1 flex-col justify-between p-4 lg:p-5",
            carouselLayout && "hidden lg:flex"
          )}
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-xs font-extrabold text-[#008A2F] lg:text-primary">
                {service.providerName}
              </span>
              <VerificationBadge verified={service.isVerified} />
            </div>

            <h3 className="mt-1.5 line-clamp-2 text-base font-extrabold leading-snug text-[#062D2B] lg:text-foreground">
              {service.title}
            </h3>

            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-500 lg:text-muted-foreground">
              {service.description}
            </p>

            {service.highlights.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {service.highlights.slice(0, 2).map((h) => (
                  <span
                    key={h}
                    className="inline-flex items-center gap-1 rounded-full bg-[#F2FBF5] px-2.5 py-1 text-[11px] font-bold text-[#062D2B] ring-1 ring-emerald-200/70 lg:bg-muted/60 lg:text-foreground lg:ring-0"
                  >
                    <CheckCircle2 className="h-3 w-3 text-[#00B83F] lg:text-primary" />
                    {h}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="mt-4 space-y-3 border-t border-slate-100 pt-3.5 lg:border-border/70">
            <div className="flex items-baseline justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 lg:text-muted-foreground">
                  Starting from
                </p>
                <p className="text-base font-black text-[#062D2B] lg:text-foreground">
                  {formatCurrency(service.startingPrice)}{" "}
                  <span className="text-xs font-semibold text-slate-500 lg:text-muted-foreground">
                    {service.priceUnit}
                  </span>
                </p>
              </div>
              <span className="text-[11px] font-semibold text-slate-500 lg:text-muted-foreground">
                {service.location.split(",")[0]}
              </span>
            </div>

            <Button
              size="sm"
              className="h-10 w-full rounded-xl bg-gradient-to-r from-[#00B83F] to-[#16A34A] text-xs font-extrabold text-white shadow-[0_6px_16px_rgba(0,184,63,0.24)] hover:opacity-95"
              onClick={() => setEnquiryOpen(true)}
            >
              <MessageSquare className="h-3.5 w-3.5" />
              Request Quotation
              <ArrowRight className="h-3.5 w-3.5" />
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
