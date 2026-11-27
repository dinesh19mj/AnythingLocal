"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  Bookmark,
  Briefcase,
  CheckCircle2,
  Globe,
  MapPin,
  Phone,
  Share2,
} from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  AvailabilityBadge,
  RatingDisplay,
  VerificationBadge,
} from "@/components/common/status-badges";
import { EmptyState, LoadingSkeleton } from "@/components/common/states";
import { marketplaceService } from "@/services/marketplace.service";
import { useLocationStore } from "@/stores/use-location-store";
import { formatCurrency, formatDistance, cn } from "@/lib/utils/cn";
import { toast } from "sonner";

export default function WorkerProfilePage() {
  const params = useParams<{ slug: string }>();
  const { savedWorkerIds, toggleSavedWorker } = useLocationStore();

  const [bookingName, setBookingName] = React.useState("");
  const [bookingPhone, setBookingPhone] = React.useState("");
  const [bookingDate, setBookingDate] = React.useState("");
  const [bookingNotes, setBookingNotes] = React.useState("");

  const { data: worker, isLoading } = useQuery({
    queryKey: ["worker-detail", params.slug],
    queryFn: () => marketplaceService.getWorkerBySlug(params.slug),
  });

  if (isLoading) {
    return (
      <PageContainer>
        <LoadingSkeleton count={2} className="lg:grid-cols-2" />
      </PageContainer>
    );
  }

  if (!worker) {
    return (
      <PageContainer>
        <EmptyState
          title="Worker profile not found"
          description="This worker profile may have been updated or moved."
        />
      </PageContainer>
    );
  }

  const isSaved = savedWorkerIds.includes(worker.id);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName || !bookingPhone || !bookingNotes) {
      toast.error("Please fill in your name, phone number, and work details.");
      return;
    }
    toast.success(`Work request sent to ${worker.name}!`, {
      description: "You will receive a confirmation call shortly.",
    });
    setBookingName("");
    setBookingPhone("");
    setBookingDate("");
    setBookingNotes("");
  };

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard?.writeText(window.location.href);
      toast.success("Profile link copied to clipboard!");
    }
  };

  return (
    <PageContainer className="space-y-8">
      <Link
        href="/workers"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Skilled Workers
      </Link>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Main Profile */}
        <div className="space-y-6 lg:col-span-8">
          <Card className="p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <img
                  src={worker.avatarUrl}
                  alt={worker.name}
                  className="h-20 w-20 rounded-2xl object-cover ring-2 ring-primary/25 sm:h-24 sm:w-24"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-2xl font-extrabold text-foreground">
                      {worker.name}
                    </h1>
                    <VerificationBadge verified={worker.isVerified} />
                  </div>
                  <p className="mt-0.5 text-base font-bold text-primary">
                    {worker.primarySkill}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <RatingDisplay
                      rating={worker.rating}
                      reviewCount={worker.reviewCount}
                    />
                    <AvailabilityBadge status={worker.availability} />
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    toggleSavedWorker(worker.id);
                    toast.success(
                      isSaved ? "Removed from saved workers" : "Worker saved!"
                    );
                  }}
                >
                  <Bookmark
                    className={cn("h-4 w-4", isSaved && "fill-primary text-primary")}
                  />
                  {isSaved ? "Saved" : "Save"}
                </Button>
                <Button variant="outline" size="sm" onClick={handleShare}>
                  <Share2 className="h-4 w-4" />
                  Share
                </Button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl bg-muted/60 p-4 sm:grid-cols-4">
              <div>
                <p className="text-xs text-muted-foreground">Daily Wage</p>
                <p className="text-lg font-extrabold text-foreground">
                  {formatCurrency(worker.dailyWage)}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Experience</p>
                <p className="text-lg font-extrabold text-foreground">
                  {worker.experienceYears} Years
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Completed</p>
                <p className="text-lg font-extrabold text-foreground">
                  {worker.completedJobs} Jobs
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Distance</p>
                <p className="text-lg font-extrabold text-foreground">
                  {formatDistance(worker.distanceKm)}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3 text-sm text-muted-foreground">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>{worker.location}</span>
              </p>
              <p className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-primary" />
                <span>Speaks: {worker.languages.join(", ")}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <span>
                  {worker.phoneMasked}{" "}
                  <span className="text-xs">(Revealed after sending request)</span>
                </span>
              </p>
            </div>
          </Card>

          {/* About & Skills */}
          <Card className="p-6 space-y-5">
            <div>
              <h2 className="text-lg font-bold text-foreground">About</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {worker.about}
              </p>
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground">
                Skills &amp; Specialties
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                <Badge variant="solid">{worker.primarySkill}</Badge>
                {worker.otherSkills.map((s) => (
                  <Badge key={s} variant="secondary">
                    {s}
                  </Badge>
                ))}
              </div>
            </div>
          </Card>

          {/* Portfolio */}
          <Card className="p-6">
            <h2 className="text-lg font-bold text-foreground">
              Work Portfolio &amp; Previous Projects
            </h2>
            {worker.portfolio.length === 0 ? (
              <p className="mt-3 text-sm text-muted-foreground">
                No portfolio photos uploaded yet. Contact {worker.name} directly
                for work samples.
              </p>
            ) : (
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {worker.portfolio.map((item) => (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-xl border border-border bg-background"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-44 w-full object-cover"
                    />
                    <div className="p-3.5">
                      <h3 className="text-sm font-bold">{item.title}</h3>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {item.description}
                      </p>
                      <p className="mt-2 text-[11px] font-medium text-primary">
                        {item.location} &middot; {item.completedDate}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Reviews */}
          <Card className="p-6">
            <h2 className="text-lg font-bold text-foreground">
              Customer Ratings &amp; Reviews ({worker.reviewCount})
            </h2>
            {worker.reviews.length === 0 ? (
              <p className="mt-3 text-sm text-muted-foreground">
                Rated {worker.rating}/5 across {worker.reviewCount} verified
                local jobs.
              </p>
            ) : (
              <div className="mt-4 space-y-4">
                {worker.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-xl border border-border bg-background p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-foreground">
                          {rev.authorName}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {rev.authorLocation} &middot; {rev.createdAt}
                        </p>
                      </div>
                      <RatingDisplay rating={rev.rating} />
                    </div>
                    <p className="mt-2.5 text-sm text-muted-foreground">
                      {rev.comment}
                    </p>
                    {rev.verifiedBooking && (
                      <p className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-primary">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Verified Local
                        Booking
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Right Sticky Booking / Request Form */}
        <aside className="lg:col-span-4">
          <Card className="sticky top-24 p-6 shadow-card">
            <div className="mb-4 flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-bold text-foreground">
                Book / Send Work Request
              </h2>
            </div>
            <p className="mb-5 text-xs text-muted-foreground">
              Share your requirement directly with {worker.name}. No platform
              commission on direct local bookings.
            </p>

            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="bk-name">Your Name</Label>
                <Input
                  id="bk-name"
                  value={bookingName}
                  onChange={(e) => setBookingName(e.target.value)}
                  placeholder="Enter your name"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="bk-phone">Mobile Number</Label>
                <Input
                  id="bk-phone"
                  value={bookingPhone}
                  onChange={(e) => setBookingPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  maxLength={10}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="bk-date">Preferred Start Date</Label>
                <Input
                  id="bk-date"
                  type="date"
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="bk-notes">Work Description</Label>
                <Textarea
                  id="bk-notes"
                  value={bookingNotes}
                  onChange={(e) => setBookingNotes(e.target.value)}
                  placeholder="Describe the work, duration, and locality..."
                  required
                />
              </div>

              <Button type="submit" size="lg" className="w-full">
                Send Work Request
              </Button>
            </form>
          </Card>
        </aside>
      </div>
    </PageContainer>
  );
}
