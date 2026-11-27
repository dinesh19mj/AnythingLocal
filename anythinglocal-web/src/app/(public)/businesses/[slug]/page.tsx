"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  MapPin,
  MessageSquare,
  Navigation,
  Phone,
  Sparkles,
} from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/cards/product-card";
import {
  RatingDisplay,
  VerificationBadge,
} from "@/components/common/status-badges";
import { EnquiryDialog } from "@/components/dialogs/enquiry-dialog";
import { EmptyState, LoadingSkeleton } from "@/components/common/states";
import { marketplaceService } from "@/services/marketplace.service";
import { formatDistance } from "@/lib/utils/cn";

export default function BusinessStorefrontPage() {
  const params = useParams<{ slug: string }>();
  const [enquiryOpen, setEnquiryOpen] = React.useState(false);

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

  return (
    <>
      <PageContainer className="space-y-8">
        <Link
          href="/businesses"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Businesses &amp; Shops
        </Link>

        {/* Storefront Banner */}
        <Card className="overflow-hidden">
          <div className="relative h-52 w-full bg-muted sm:h-64">
            <img
              src={business.coverUrl}
              alt={business.name}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-darkBg/80 via-brand-darkBg/20 to-transparent" />
            <div className="absolute left-5 top-5 flex flex-wrap gap-2">
              {business.isFeatured && (
                <Badge variant="lime">
                  <Sparkles className="h-3 w-3" /> Featured Business
                </Badge>
              )}
              <Badge
                variant={business.openStatus === "open" ? "success" : "secondary"}
                className="bg-card/90"
              >
                {business.openStatus === "open" ? "Open Now" : "Closed"}
              </Badge>
            </div>
          </div>

          <div className="relative p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                <img
                  src={business.logoUrl}
                  alt={`${business.name} logo`}
                  className="-mt-16 h-20 w-20 rounded-2xl border-4 border-card bg-card object-cover shadow-card sm:h-24 sm:w-24"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-2xl font-extrabold text-foreground sm:text-3xl">
                      {business.name}
                    </h1>
                    <VerificationBadge verified={business.isVerified} />
                  </div>
                  <p className="mt-0.5 text-sm font-semibold text-primary">
                    {business.category} &middot;{" "}
                    {formatDistance(business.distanceKm)}
                  </p>
                  <div className="mt-2">
                    <RatingDisplay
                      rating={business.rating}
                      reviewCount={business.reviewCount}
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button onClick={() => setEnquiryOpen(true)}>
                  <MessageSquare className="h-4 w-4" />
                  Send Enquiry
                </Button>
                <Button variant="outline" asChild>
                  <a href={mapsUrl} target="_blank" rel="noreferrer">
                    <Navigation className="h-4 w-4" />
                    Get Directions
                  </a>
                </Button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 border-t border-border pt-5 text-sm text-muted-foreground md:grid-cols-3">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{business.address}</span>
              </p>
              <p className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{business.openingHours}</span>
              </p>
              <p className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{business.phoneMasked}</span>
              </p>
            </div>
          </div>
        </Card>

        {/* Description & Services */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="p-6 lg:col-span-2">
            <h2 className="text-lg font-bold text-foreground">
              About {business.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {business.description}
            </p>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-bold text-foreground">
              Services &amp; Facilities
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
              {business.servicesOffered.map((srv) => (
                <li key={srv} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                  <span>{srv}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Products Catalog */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-foreground">
              Products &amp; Catalogue
            </h2>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setEnquiryOpen(true)}
            >
              Request Bulk Quote
            </Button>
          </div>
          {business.products.length === 0 ? (
            <Card className="p-6 text-sm text-muted-foreground">
              Contact {business.name} directly for their latest product price
              list and bulk quotations.
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {business.products.map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  businessName={business.name}
                />
              ))}
            </div>
          )}
        </section>

        {/* Photo Gallery */}
        {business.gallery.length > 0 && (
          <section>
            <h2 className="mb-4 text-xl font-extrabold text-foreground">
              Storefront Gallery
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {business.gallery.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`${business.name} photo ${i + 1}`}
                  className="h-48 w-full rounded-2xl border border-border object-cover"
                />
              ))}
            </div>
          </section>
        )}

        {/* Reviews */}
        <Card className="p-6">
          <h2 className="text-lg font-bold text-foreground">
            Customer Reviews ({business.reviewCount})
          </h2>
          {business.reviews.length === 0 ? (
            <p className="mt-2 text-sm text-muted-foreground">
              Rated {business.rating}/5 by {business.reviewCount} local
              customers.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {business.reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-xl border border-border bg-background p-4"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold">{rev.authorName}</p>
                    <RatingDisplay rating={rev.rating} />
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {rev.comment}
                  </p>
                </div>
              ))}
            </div>
          )}
        </Card>
      </PageContainer>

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
