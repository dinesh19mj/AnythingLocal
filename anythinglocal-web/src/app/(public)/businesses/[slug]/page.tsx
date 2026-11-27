"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Copy,
  MapPin,
  MessageSquare,
  Navigation,
  Package,
  Phone,
  Share2,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { EnquiryDialog } from "@/components/dialogs/enquiry-dialog";
import { EmptyState, LoadingSkeleton } from "@/components/common/states";
import { marketplaceService } from "@/services/marketplace.service";
import { cn, formatCurrency, formatDistance } from "@/lib/utils/cn";
import { toast } from "sonner";

export default function BusinessStorefrontPage() {
  const params = useParams<{ slug: string }>();
  const [enquiryOpen, setEnquiryOpen] = React.useState(false);
  const [enquirySubtitle, setEnquirySubtitle] = React.useState<string | undefined>(
    undefined
  );
  const [saved, setSaved] = React.useState(false);
  const [lightboxImage, setLightboxImage] = React.useState<string | null>(null);

  const { data: business, isLoading } = useQuery({
    queryKey: ["business-detail", params.slug],
    queryFn: () => marketplaceService.getBusinessBySlug(params.slug),
  });

  if (isLoading) {
    return (
      <PageContainer>
        <LoadingSkeleton count={3} />
      </PageContainer>
    );
  }

  if (!business) {
    return (
      <PageContainer>
        <EmptyState
          title="Storefront not found"
          description="This business listing may have been removed."
        />
      </PageContainer>
    );
  }

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${business.name} ${business.address}`
  )}`;

  const openGeneralEnquiry = () => {
    setEnquirySubtitle(`${business.category} · ${business.location}`);
    setEnquiryOpen(true);
  };

  const openProductEnquiry = (productName: string) => {
    setEnquirySubtitle(`Product enquiry: ${productName}`);
    setEnquiryOpen(true);
  };

  const handleToggleSave = () => {
    setSaved((prev) => {
      const next = !prev;
      toast.success(
        next ? `Saved ${business.name}` : `Removed ${business.name} from saved`
      );
      return next;
    });
  };

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (navigator.share) {
        await navigator.share({ title: business.name, url });
      } else if (url) {
        await navigator.clipboard.writeText(url);
        toast.success("Storefront link copied!");
      }
    } catch {
      // User dismissed share sheet
    }
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(business.address);
      toast.success("Address copied to clipboard");
    } catch {
      toast.info(business.address);
    }
  };

  const handleCallNotice = () => {
    toast.success(`Contact ${business.name}`, {
      description: `Phone: ${business.phoneMasked}`,
    });
  };

  return (
    <>
      <PageContainer className="pb-28 pt-3 lg:py-8">
        {/* =========================================================
            DEDICATED MOBILE STOREFRONT (< lg) — LIGHT THEME ONLY
           ========================================================= */}
        <div className="space-y-4 lg:hidden">
          {/* Hero Storefront Card */}
          <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_12px_32px_rgba(0,59,53,0.07)]">
            {/* Cover Image */}
            <div className="relative h-48 w-full bg-slate-100">
              <img
                src={business.coverUrl}
                alt={business.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#062D2B]/75 via-[#062D2B]/15 to-black/25" />

              {/* Top Overlay Controls */}
              <div className="absolute inset-x-3 top-3 flex items-center justify-between">
                <Link
                  href="/businesses"
                  className="inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-[#062D2B] shadow-sm backdrop-blur-md active:scale-95"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Shops
                </Link>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleToggleSave}
                    aria-label={saved ? "Unsave shop" : "Save shop"}
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-full shadow-sm backdrop-blur-md active:scale-95",
                      saved
                        ? "bg-[#00B83F] text-white"
                        : "bg-white/90 text-slate-700"
                    )}
                  >
                    <Bookmark className={cn("h-3.5 w-3.5", saved && "fill-current")} />
                  </button>
                  <button
                    type="button"
                    onClick={handleShare}
                    aria-label="Share shop"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-sm backdrop-blur-md active:scale-95"
                  >
                    <Share2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Bottom Right Status Badges */}
              <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
                {business.isFeatured && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#A6EF32] px-2.5 py-1 text-[10px] font-extrabold text-[#062D2B] shadow-sm">
                    <Sparkles className="h-2.5 w-2.5" />
                    Featured
                  </span>
                )}
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-extrabold shadow-sm backdrop-blur-md",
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
                  {business.openStatus === "open" ? "Open Now" : "Closed"}
                </span>
              </div>
            </div>

            {/* Identity & Quick Actions */}
            <div className="px-4 pb-4 pt-0">
              <div className="flex items-end justify-between gap-3">
                <img
                  src={business.logoUrl}
                  alt={`${business.name} logo`}
                  className="relative z-10 -mt-9 h-16 w-16 rounded-2xl border-[3px] border-white bg-white object-cover shadow-md"
                />
                <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#FFF7E2] px-2.5 py-1 text-xs font-extrabold text-amber-700 ring-1 ring-amber-200/80">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                  <span>{business.rating.toFixed(1)}</span>
                  <span className="font-semibold text-amber-600/80">
                    ({business.reviewCount})
                  </span>
                </div>
              </div>

              <div className="mt-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <h1 className="text-xl font-extrabold leading-tight tracking-tight text-[#062D2B]">
                    {business.name}
                  </h1>
                  {business.isVerified && (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-[#E8F8EE] px-2 py-0.5 text-[10px] font-extrabold text-[#008A2F]">
                      <ShieldCheck className="h-3 w-3 text-[#00B83F]" />
                      Verified
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs font-bold text-[#008A2F]">
                  {business.category} &middot;{" "}
                  <span className="font-semibold text-slate-500">
                    {formatDistance(business.distanceKm)} away
                  </span>
                </p>
              </div>

              {/* 3-Button Quick Action Row */}
              <div className="mt-4 flex items-center gap-2">
                <Button
                  type="button"
                  onClick={openGeneralEnquiry}
                  className="h-11 flex-1 rounded-2xl bg-gradient-to-r from-[#00B83F] to-[#16A34A] text-xs font-extrabold text-white shadow-[0_8px_20px_rgba(0,184,63,0.26)] hover:opacity-95"
                >
                  <MessageSquare className="h-4 w-4" />
                  Send Enquiry
                </Button>
                <button
                  type="button"
                  onClick={handleCallNotice}
                  aria-label="Call business"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-emerald-200 bg-[#E8F8EE] text-[#008A2F] active:scale-95"
                >
                  <Phone className="h-4 w-4" />
                </button>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Get directions"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-slate-700 active:scale-95"
                >
                  <Navigation className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Store Details Card */}
          <div className="space-y-3 rounded-3xl border border-slate-200/80 bg-white p-4 shadow-[0_6px_20px_rgba(0,59,53,0.04)]">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E8F8EE] text-[#008A2F]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Address
                  </p>
                  <p className="text-xs font-semibold leading-snug text-slate-800">
                    {business.address}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyAddress}
                aria-label="Copy address"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 active:scale-95"
              >
                <Copy className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-3">
              <div className="flex items-start gap-2">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00B83F]" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Hours
                  </p>
                  <p className="text-[11px] font-semibold text-slate-700">
                    {business.openingHours}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00B83F]" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Contact
                  </p>
                  <p className="text-[11px] font-semibold text-slate-700">
                    {business.phoneMasked}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Products & Catalogue (2-Column Mobile Grid) */}
          <section className="space-y-3">
            <div className="flex items-center justify-between px-0.5">
              <div className="flex items-center gap-2">
                <h2 className="text-base font-extrabold text-[#062D2B]">
                  Products &amp; Catalogue
                </h2>
                <span className="rounded-full bg-[#E8F8EE] px-2 py-0.5 text-[10px] font-extrabold text-[#008A2F]">
                  {business.products.length}
                </span>
              </div>
              <button
                type="button"
                onClick={openGeneralEnquiry}
                className="text-xs font-extrabold text-[#00B83F]"
              >
                Bulk Quote &rarr;
              </button>
            </div>

            {business.products.length === 0 ? (
              <div className="rounded-3xl border border-slate-200/80 bg-white p-5 text-center text-xs text-slate-600 shadow-sm">
                Contact {business.name} directly for their latest product price
                list and bulk quotations.
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {business.products.map((prod) => (
                  <div
                    key={prod.id}
                    className="flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_6px_18px_rgba(0,59,53,0.04)]"
                  >
                    <div className="relative h-28 bg-slate-100">
                      <img
                        src={prod.imageUrl}
                        alt={prod.name}
                        className="h-full w-full object-cover"
                      />
                      <span
                        className={cn(
                          "absolute right-2 top-2 rounded-full px-2 py-0.5 text-[9px] font-extrabold shadow-sm backdrop-blur-sm",
                          prod.inStock
                            ? "bg-white/95 text-[#008A2F]"
                            : "bg-white/90 text-slate-600"
                        )}
                      >
                        {prod.inStock ? "In Stock" : "On Order"}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-3">
                      <div>
                        <h3 className="line-clamp-2 text-xs font-extrabold leading-snug text-[#062D2B]">
                          {prod.name}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-[10px] leading-snug text-slate-500">
                          {prod.description}
                        </p>
                      </div>

                      <div className="mt-2.5 space-y-2 border-t border-slate-100 pt-2">
                        <p className="text-xs font-black text-[#062D2B]">
                          {formatCurrency(prod.price)}
                          <span className="text-[10px] font-medium text-slate-500">
                            {" "}
                            / {prod.unit}
                          </span>
                        </p>
                        <button
                          type="button"
                          onClick={() => openProductEnquiry(prod.name)}
                          className="w-full rounded-xl bg-[#E8F8EE] py-1.5 text-[11px] font-extrabold text-[#008A2F] transition active:scale-95"
                        >
                          Enquire
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* About & Services Card */}
          <div className="space-y-4 rounded-3xl border border-slate-200/80 bg-white p-4 shadow-[0_6px_20px_rgba(0,59,53,0.04)]">
            <div>
              <h2 className="text-sm font-extrabold text-[#062D2B]">
                About {business.name}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {business.description}
              </p>
            </div>

            {business.servicesOffered.length > 0 && (
              <div className="border-t border-slate-100 pt-3.5">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                  Services &amp; Facilities
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {business.servicesOffered.map((srv) => (
                    <span
                      key={srv}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F2FBF5] px-3 py-1.5 text-[11px] font-bold text-[#062D2B] ring-1 ring-emerald-200/70"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#00B83F]" />
                      {srv}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Horizontal Photo Gallery */}
          {business.gallery.length > 0 && (
            <section className="space-y-2.5">
              <h2 className="px-0.5 text-base font-extrabold text-[#062D2B]">
                Storefront Gallery
              </h2>
              <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1">
                {business.gallery.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setLightboxImage(img)}
                    className="h-36 w-56 shrink-0 snap-start overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-sm active:scale-[0.98]"
                  >
                    <img
                      src={img}
                      alt={`${business.name} photo ${i + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Customer Reviews */}
          <div className="space-y-3.5 rounded-3xl border border-slate-200/80 bg-white p-4 shadow-[0_6px_20px_rgba(0,59,53,0.04)]">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-extrabold text-[#062D2B]">
                  Customer Reviews
                </h2>
                <p className="text-[11px] text-slate-500">
                  Based on {business.reviewCount} verified ratings
                </p>
              </div>
              <div className="flex items-center gap-1 rounded-2xl bg-[#FFF7E2] px-3 py-1.5 text-sm font-black text-amber-700">
                <Star className="h-4 w-4 fill-amber-400 text-amber-500" />
                {business.rating.toFixed(1)}
              </div>
            </div>

            {business.reviews.length === 0 ? (
              <p className="text-xs text-slate-600">
                Rated {business.rating}/5 by {business.reviewCount} local
                customers.
              </p>
            ) : (
              <div className="space-y-2.5">
                {business.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-2xl border border-slate-100 bg-[#F8FAF8] p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#003B35] text-xs font-extrabold text-[#A6EF32]">
                          {rev.authorName.charAt(0).toUpperCase()}
                        </span>
                        <p className="text-xs font-extrabold text-[#062D2B]">
                          {rev.authorName}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-0.5 rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-amber-700 ring-1 ring-amber-200/70">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-500" />
                        {rev.rating.toFixed(1)}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {rev.comment}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* =========================================================
            DESKTOP STOREFRONT STUDIO (>= lg)
           ========================================================= */}
        <div className="hidden space-y-7 lg:block">
          {/* Top Breadcrumb & Actions */}
          <div className="flex items-center justify-between">
            <Link
              href="/businesses"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-bold text-muted-foreground shadow-sm transition hover:border-primary/40 hover:text-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Businesses &amp; Shops
            </Link>

            <div className="flex items-center gap-2.5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleToggleSave}
                className={cn(
                  "rounded-full px-4 font-semibold",
                  saved && "border-primary/50 bg-primary/10 text-primary"
                )}
              >
                <Bookmark className={cn("h-3.5 w-3.5", saved && "fill-current")} />
                {saved ? "Saved" : "Save Shop"}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleShare}
                className="rounded-full px-4 font-semibold"
              >
                <Share2 className="h-3.5 w-3.5" />
                Share
              </Button>
            </div>
          </div>

          {/* Cinematic Hero Banner */}
          <Card className="overflow-hidden rounded-3xl border-border/80 shadow-soft">
            <div className="relative h-64 w-full bg-muted xl:h-72">
              <img
                src={business.coverUrl}
                alt={business.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#062D2B]/90 via-[#062D2B]/30 to-transparent" />

              {/* Top Left Badges */}
              <div className="absolute left-6 top-5 flex items-center gap-2">
                {business.isFeatured && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand-lime px-3 py-1 text-xs font-extrabold text-[#062D2B] shadow-sm">
                    <Sparkles className="h-3.5 w-3.5" />
                    Featured Business
                  </span>
                )}
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold shadow-sm backdrop-blur-md",
                    business.openStatus === "open"
                      ? "bg-white/95 text-[#008A2F]"
                      : "bg-white/90 text-slate-600"
                  )}
                >
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full",
                      business.openStatus === "open"
                        ? "bg-[#00B83F]"
                        : "bg-slate-400"
                    )}
                  />
                  {business.openStatus === "open" ? "Open Now" : "Closed"}
                </span>
              </div>

              {/* Bottom Hero Identity Overlay */}
              <div className="absolute inset-x-6 bottom-5 flex items-end justify-between gap-6">
                <div className="flex items-end gap-5">
                  <img
                    src={business.logoUrl}
                    alt={`${business.name} logo`}
                    className="h-24 w-24 rounded-2xl border-4 border-white/95 bg-white object-cover shadow-lg"
                  />
                  <div className="pb-0.5 text-white">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h1 className="text-3xl font-extrabold tracking-tight text-white">
                        {business.name}
                      </h1>
                      {business.isVerified && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-brand-lime/40 bg-brand-lime/20 px-2.5 py-0.5 text-xs font-bold text-brand-lime backdrop-blur-sm">
                          <ShieldCheck className="h-3.5 w-3.5" />
                          Verified
                        </span>
                      )}
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-3 text-sm text-emerald-100/90">
                      <span className="font-semibold text-white">
                        {business.category}
                      </span>
                      <span>&middot;</span>
                      <span>{formatDistance(business.distanceKm)} away</span>
                      <span>&middot;</span>
                      <span className="inline-flex items-center gap-1 font-bold text-amber-300">
                        <Star className="h-4 w-4 fill-amber-300 text-amber-300" />
                        {business.rating.toFixed(1)}
                        <span className="font-normal text-emerald-100/80">
                          ({business.reviewCount} reviews)
                        </span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                  <Button
                    size="lg"
                    onClick={openGeneralEnquiry}
                    className="rounded-2xl bg-gradient-to-r from-[#00B83F] to-[#16A34A] px-6 font-bold text-white shadow-[0_10px_24px_rgba(0,184,63,0.3)] hover:opacity-95"
                  >
                    <MessageSquare className="h-4 w-4" />
                    Send Enquiry
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-2xl border-white/25 bg-white/15 font-bold text-white backdrop-blur-md hover:bg-white/25 hover:text-white"
                    asChild
                  >
                    <a href={mapsUrl} target="_blank" rel="noreferrer">
                      <Navigation className="h-4 w-4" />
                      Directions
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* 12-Column Asymmetric Content + Sticky Sidebar */}
          <div className="grid grid-cols-12 gap-7">
            {/* Left Main Content */}
            <div className="col-span-8 space-y-7">
              {/* Products & Catalogue */}
              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Package className="h-4 w-4" />
                    </span>
                    <div>
                      <h2 className="text-xl font-extrabold text-foreground">
                        Products &amp; Catalogue
                      </h2>
                      <p className="text-xs text-muted-foreground">
                        {business.products.length} items listed &middot; Direct
                        store pricing
                      </p>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={openGeneralEnquiry}
                    className="rounded-full px-4 font-bold"
                  >
                    Request Bulk Quote
                  </Button>
                </div>

                {business.products.length === 0 ? (
                  <Card className="rounded-3xl p-6 text-sm text-muted-foreground">
                    Contact {business.name} directly for their latest product
                    price list and bulk quotations.
                  </Card>
                ) : (
                  <div className="grid grid-cols-2 gap-4">
                    {business.products.map((prod) => (
                      <Card
                        key={prod.id}
                        className="group flex flex-col overflow-hidden rounded-3xl border-border/80 shadow-soft transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card"
                      >
                        <div className="relative h-40 overflow-hidden bg-muted">
                          <img
                            src={prod.imageUrl}
                            alt={prod.name}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <span
                            className={cn(
                              "absolute right-3 top-3 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold shadow-sm backdrop-blur-sm",
                              prod.inStock
                                ? "bg-white/95 text-[#008A2F]"
                                : "bg-white/90 text-slate-600"
                            )}
                          >
                            {prod.inStock ? "In Stock" : "On Order"}
                          </span>
                        </div>
                        <div className="flex flex-1 flex-col justify-between p-4">
                          <div>
                            <h3 className="text-sm font-extrabold text-foreground">
                              {prod.name}
                            </h3>
                            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                              {prod.description}
                            </p>
                          </div>
                          <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3">
                            <p className="text-base font-black text-foreground">
                              {formatCurrency(prod.price)}{" "}
                              <span className="text-xs font-medium text-muted-foreground">
                                / {prod.unit}
                              </span>
                            </p>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => openProductEnquiry(prod.name)}
                              className="rounded-xl font-bold hover:border-primary hover:bg-primary/10 hover:text-primary"
                            >
                              Enquire
                            </Button>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </section>

              {/* About & Services */}
              <Card className="space-y-6 rounded-3xl border-border/80 p-7 shadow-soft">
                <div>
                  <h2 className="text-lg font-extrabold text-foreground">
                    About {business.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {business.description}
                  </p>
                </div>

                {business.servicesOffered.length > 0 && (
                  <div className="border-t border-border/70 pt-6">
                    <h3 className="text-sm font-extrabold uppercase tracking-wider text-muted-foreground">
                      Services &amp; Facilities
                    </h3>
                    <div className="mt-3.5 grid grid-cols-2 gap-3">
                      {business.servicesOffered.map((srv) => (
                        <div
                          key={srv}
                          className="flex items-center gap-2.5 rounded-2xl border border-border/70 bg-muted/30 px-3.5 py-2.5 text-sm font-medium text-foreground"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                          <span>{srv}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </Card>

              {/* Storefront Gallery */}
              {business.gallery.length > 0 && (
                <section className="space-y-4">
                  <h2 className="text-xl font-extrabold text-foreground">
                    Storefront Gallery
                  </h2>
                  <div className="grid grid-cols-3 gap-4">
                    {business.gallery.map((img, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setLightboxImage(img)}
                        className="group overflow-hidden rounded-2xl border border-border/80 bg-muted shadow-sm"
                      >
                        <img
                          src={img}
                          alt={`${business.name} photo ${i + 1}`}
                          className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {/* Customer Reviews */}
              <Card className="space-y-5 rounded-3xl border-border/80 p-7 shadow-soft">
                <div className="flex items-center justify-between border-b border-border/70 pb-5">
                  <div>
                    <h2 className="text-lg font-extrabold text-foreground">
                      Customer Reviews
                    </h2>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Rated by {business.reviewCount} local shoppers &amp;
                      contractors
                    </p>
                  </div>
                  <div className="flex items-center gap-2 rounded-2xl border border-amber-200/70 bg-amber-50/80 px-4 py-2 dark:border-amber-500/30 dark:bg-amber-500/10">
                    <Star className="h-5 w-5 fill-amber-400 text-amber-500" />
                    <span className="text-xl font-black text-foreground">
                      {business.rating.toFixed(1)}
                    </span>
                    <span className="text-xs text-muted-foreground">/ 5.0</span>
                  </div>
                </div>

                {business.reviews.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    Rated {business.rating}/5 by {business.reviewCount} local
                    customers.
                  </p>
                ) : (
                  <div className="space-y-3.5">
                    {business.reviews.map((rev) => (
                      <div
                        key={rev.id}
                        className="rounded-2xl border border-border/70 bg-muted/25 p-4"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-teal text-xs font-extrabold text-brand-lime">
                              {rev.authorName.charAt(0).toUpperCase()}
                            </span>
                            <p className="text-sm font-bold text-foreground">
                              {rev.authorName}
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1 rounded-full bg-background px-2.5 py-0.5 text-xs font-bold text-amber-600 ring-1 ring-border">
                            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                            {rev.rating.toFixed(1)}
                          </span>
                        </div>
                        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                          {rev.comment}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            </div>

            {/* Right Sticky Sidebar */}
            <aside className="col-span-4">
              <Card className="sticky top-24 overflow-hidden rounded-3xl border-border/80 shadow-card">
                <div className="flex items-center gap-3.5 border-b border-border/70 bg-gradient-to-r from-primary/[0.09] to-transparent px-6 py-5 dark:from-primary/15">
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-b-xl rounded-t-full bg-[#FFF0EE] p-0.5 shadow-sm">
                    <img
                      src="/images/categories/shops.jpg"
                      alt={business.name}
                      className="h-full w-full rounded-b-lg rounded-t-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-primary">
                      Direct Store Contact
                    </p>
                    <p className="truncate text-sm font-extrabold text-foreground">
                      {business.name}
                    </p>
                  </div>
                </div>

                <div className="space-y-5 p-6">
                  {/* Info List */}
                  <div className="space-y-3.5 text-xs">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <div>
                          <p className="font-bold text-foreground">Address</p>
                          <p className="mt-0.5 leading-relaxed text-muted-foreground">
                            {business.address}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyAddress}
                        aria-label="Copy address"
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/50 text-muted-foreground hover:text-foreground"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="flex items-start gap-2.5 border-t border-border/60 pt-3.5">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <div>
                        <p className="font-bold text-foreground">
                          Opening Hours
                        </p>
                        <p className="mt-0.5 text-muted-foreground">
                          {business.openingHours}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 border-t border-border/60 pt-3.5">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <div>
                        <p className="font-bold text-foreground">Phone</p>
                        <p className="mt-0.5 text-muted-foreground">
                          {business.phoneMasked}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Primary & Secondary CTAs */}
                  <div className="space-y-2.5 pt-1">
                    <Button
                      type="button"
                      size="lg"
                      onClick={openGeneralEnquiry}
                      className="h-12 w-full rounded-2xl bg-gradient-to-r from-[#00B83F] to-[#16A34A] text-sm font-bold text-white shadow-[0_10px_24px_rgba(0,184,63,0.24)] hover:opacity-95"
                    >
                      <MessageSquare className="h-4 w-4" />
                      Send Enquiry / Bulk Quote
                      <ArrowRight className="h-4 w-4" />
                    </Button>

                    <div className="grid grid-cols-2 gap-2.5">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleCallNotice}
                        className="h-10 rounded-xl font-bold"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        Call Store
                      </Button>
                      <Button
                        variant="outline"
                        className="h-10 rounded-xl font-bold"
                        asChild
                      >
                        <a href={mapsUrl} target="_blank" rel="noreferrer">
                          <Navigation className="h-3.5 w-3.5" />
                          Directions
                        </a>
                      </Button>
                    </div>
                  </div>

                  <p className="flex items-center justify-center gap-1.5 border-t border-border/60 pt-4 text-[11px] text-muted-foreground">
                    <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                    Verified local shop &middot; Zero commission
                  </p>
                </div>
              </Card>
            </aside>
          </div>
        </div>
      </PageContainer>

      {/* Photo Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] max-w-3xl overflow-hidden rounded-3xl bg-black shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close photo preview"
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md hover:bg-black/80"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={lightboxImage}
                alt={business.name}
                className="max-h-[85vh] w-full object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <EnquiryDialog
        open={enquiryOpen}
        onOpenChange={setEnquiryOpen}
        targetName={business.name}
        targetType="business"
        subtitle={
          enquirySubtitle ?? `${business.category} · ${business.location}`
        }
      />
    </>
  );
}
