"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  IndianRupee,
  MapPin,
  Share2,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { EmptyState, LoadingSkeleton } from "@/components/common/states";
import { marketplaceService } from "@/services/marketplace.service";
import {
  jobApplicationSchema,
  type JobApplicationValues,
} from "@/lib/validations/schemas";
import { cn, formatCurrency } from "@/lib/utils/cn";
import { toast } from "sonner";

function getJobArtwork(workerCategory: string): {
  image: string;
  accentBg: string;
} {
  const cat = workerCategory.toLowerCase();
  if (cat.includes("carpenter") || cat.includes("furniture") || cat.includes("wood")) {
    return { image: "/images/categories/furniture.jpg", accentBg: "bg-[#FFF3E0]" };
  }
  if (cat.includes("electric") || cat.includes("plumb") || cat.includes("ac")) {
    return { image: "/images/categories/electrical-plumbing.jpg", accentBg: "bg-[#E8F4FF]" };
  }
  if (cat.includes("mason") || cat.includes("construct") || cat.includes("civil") || cat.includes("tile")) {
    return { image: "/images/categories/construction.jpg", accentBg: "bg-[#FFF7E2]" };
  }
  if (cat.includes("clean") || cat.includes("paint") || cat.includes("home")) {
    return { image: "/images/categories/home-care.jpg", accentBg: "bg-[#E8F8EE]" };
  }
  if (cat.includes("cater") || cat.includes("cook") || cat.includes("chef")) {
    return { image: "/images/categories/catering.jpg", accentBg: "bg-[#FFF0EE]" };
  }
  if (cat.includes("driver") || cat.includes("delivery") || cat.includes("transport")) {
    return { image: "/images/categories/rentals.jpg", accentBg: "bg-[#EEF2FF]" };
  }
  return { image: "/images/categories/workers.jpg", accentBg: "bg-[#E9F3FF]" };
}

export default function JobDetailPage() {
  const params = useParams<{ slug: string }>();
  const [applied, setApplied] = React.useState(false);
  const [saved, setSaved] = React.useState(false);

  const { data: job, isLoading } = useQuery({
    queryKey: ["job-detail", params.slug],
    queryFn: () => marketplaceService.getJobBySlug(params.slug),
  });

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<JobApplicationValues>({
    resolver: zodResolver(jobApplicationSchema),
    defaultValues: {
      expectedWage: 1000,
      experienceYears: 3,
      availableFrom: "2026-12-01",
    },
  });

  React.useEffect(() => {
    if (job?.wageAmount) {
      setValue("expectedWage", job.wageAmount);
    }
  }, [job?.wageAmount, setValue]);

  const watchedWage = Number(watch("expectedWage") || 0);
  const watchedDate = watch("availableFrom");

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (navigator.share && job) {
        await navigator.share({ title: job.title, url });
      } else if (url) {
        await navigator.clipboard.writeText(url);
        toast.success("Job link copied to clipboard!");
      }
    } catch {
      // User dismissed share sheet
    }
  };

  const handleToggleSave = () => {
    setSaved((prev) => {
      const next = !prev;
      toast.success(next ? "Saved to your job bookmarks" : "Removed from bookmarks");
      return next;
    });
  };

  const scrollToMobileApply = () => {
    const el = document.getElementById("mobile-apply-section");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const onApply = async () => {
    await new Promise((r) => setTimeout(r, 350));
    setApplied(true);
    toast.success("Application submitted!", {
      description: "The employer has received your worker profile and quote.",
    });
  };

  if (isLoading) {
    return (
      <PageContainer>
        <LoadingSkeleton count={2} className="lg:grid-cols-2" />
      </PageContainer>
    );
  }

  if (!job) {
    return (
      <PageContainer>
        <EmptyState
          title="Job not found"
          description="This job posting may have been closed or filled."
        />
      </PageContainer>
    );
  }

  const artwork = getJobArtwork(job.workerCategory);
  const wageUnitLabel =
    job.wageType === "daily"
      ? "per day"
      : job.wageType === "hourly"
        ? "per hour"
        : "total project";
  const wagePresets = [
    { label: "Match Pay", value: job.wageAmount },
    { label: "+₹100", value: job.wageAmount + 100 },
    { label: "+₹200", value: job.wageAmount + 200 },
  ];

  return (
    <PageContainer className="pb-28 pt-4 lg:py-8">
      {/* =========================================================
          DEDICATED MOBILE VIEW (< lg) — LIGHT THEME ONLY
         ========================================================= */}
      <div className="space-y-4 lg:hidden">
        {/* Top Action Bar */}
        <div className="flex items-center justify-between gap-2">
          <Link
            href="/jobs"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-sm active:scale-95"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Local Jobs
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleSave}
              aria-label={saved ? "Unsave job" : "Save job"}
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-full border shadow-sm transition active:scale-95",
                saved
                  ? "border-[#00B83F] bg-[#E8F8EE] text-[#008A2F]"
                  : "border-slate-200 bg-white text-slate-600"
              )}
            >
              <Bookmark className={cn("h-4 w-4", saved && "fill-current")} />
            </button>
            <button
              type="button"
              onClick={handleShare}
              aria-label="Share job"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm active:scale-95"
            >
              <Share2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Hero Showcase Card */}
        <div
          className={cn(
            "relative overflow-hidden rounded-3xl border border-emerald-200/70 bg-gradient-to-br p-4 shadow-[0_12px_30px_rgba(0,59,53,0.06)]",
            job.isUrgent
              ? "from-[#FFF9EA] via-[#FFFFFF] to-[#ECFBF1]"
              : "from-[#ECFBF1] via-[#FFFFFF] to-[#EEF6FF]"
          )}
        >
          <div className="flex items-start gap-3.5">
            <div
              className={cn(
                "h-16 w-16 shrink-0 overflow-hidden rounded-b-xl rounded-t-full p-0.5 shadow-sm ring-1 ring-black/[0.05]",
                artwork.accentBg
              )}
            >
              <img
                src={artwork.image}
                alt={job.workerCategory}
                className="h-full w-full rounded-b-lg rounded-t-full object-cover"
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="rounded-full bg-[#00B83F]/10 px-2.5 py-0.5 text-[10px] font-extrabold text-[#008A2F]">
                  {job.workerCategory}
                </span>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold text-slate-600">
                  {job.jobType}
                </span>
                {job.isUrgent && (
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-[#A6EF32] px-2 py-0.5 text-[10px] font-extrabold text-[#062D2B]">
                    <Zap className="h-2.5 w-2.5 fill-current" />
                    Urgent
                  </span>
                )}
              </div>

              <h1 className="mt-2 text-lg font-extrabold leading-snug tracking-tight text-[#062D2B]">
                {job.title}
              </h1>
            </div>
          </div>

          {/* Employer + Applicants Strip */}
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-3 text-xs">
            <span className="inline-flex items-center gap-1.5 font-bold text-slate-800">
              <ShieldCheck className="h-4 w-4 text-[#00B83F]" />
              {job.employerName}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-slate-600 ring-1 ring-slate-200/80">
              <Users className="h-3 w-3 text-[#00B83F]" />
              {job.applicantsCount} applied
            </span>
          </div>

          {/* Highlight Wage & Quick Apply Bar */}
          <div className="mt-3.5 flex items-center justify-between gap-3 rounded-2xl bg-[#003B35] p-3.5 text-white shadow-sm">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-200/80">
                Offered Wage
              </p>
              <div className="mt-0.5 flex items-baseline gap-1.5">
                <span className="text-xl font-black text-[#A6EF32]">
                  {formatCurrency(job.wageAmount)}
                </span>
                <span className="text-xs font-medium text-emerald-100/80">
                  {wageUnitLabel}
                </span>
              </div>
            </div>

            {!applied ? (
              <button
                type="button"
                onClick={scrollToMobileApply}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#00B83F] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm active:scale-95"
              >
                Apply Now
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-xl bg-white/15 px-3 py-2 text-xs font-bold text-[#A6EF32]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Applied
              </span>
            )}
          </div>
        </div>

        {/* 2x2 Bento Key Specs */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-[0_6px_18px_rgba(0,59,53,0.04)]">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#E8F8EE] text-[#008A2F]">
              <Users className="h-4 w-4" />
            </span>
            <p className="mt-2 text-[11px] font-medium text-slate-500">
              Openings
            </p>
            <p className="text-sm font-extrabold text-[#062D2B]">
              {job.workersRequired} Workers
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-[0_6px_18px_rgba(0,59,53,0.04)]">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#E9F3FF] text-blue-600">
              <Clock className="h-4 w-4" />
            </span>
            <p className="mt-2 text-[11px] font-medium text-slate-500">
              Duration
            </p>
            <p className="text-sm font-extrabold text-[#062D2B]">
              {job.duration}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-[0_6px_18px_rgba(0,59,53,0.04)]">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFF7E2] text-amber-600">
              <Calendar className="h-4 w-4" />
            </span>
            <p className="mt-2 text-[11px] font-medium text-slate-500">
              Start Date
            </p>
            <p className="text-sm font-extrabold text-[#062D2B]">
              {job.startDate}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-[0_6px_18px_rgba(0,59,53,0.04)]">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#F3E8FF] text-purple-600">
              <Briefcase className="h-4 w-4" />
            </span>
            <p className="mt-2 text-[11px] font-medium text-slate-500">
              Experience
            </p>
            <p className="text-sm font-extrabold text-[#062D2B]">
              {job.requiredExperience}
            </p>
          </div>
        </div>

        {/* Site Location & Hours Card */}
        <div className="space-y-2.5 rounded-3xl border border-slate-200/80 bg-white p-4 shadow-[0_6px_20px_rgba(0,59,53,0.04)]">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E8F8EE] text-[#008A2F]">
              <MapPin className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Work Site Location
              </p>
              <p className="text-sm font-bold text-[#062D2B]">{job.location}</p>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Clock className="h-3.5 w-3.5 text-[#00B83F]" />
              {job.workingHours}
            </span>
            <span className="text-[11px] text-slate-400">
              Posted {job.postedAt}
            </span>
          </div>
        </div>

        {/* Job Scope & Requirements */}
        <div className="space-y-4 rounded-3xl border border-slate-200/80 bg-white p-4 shadow-[0_6px_20px_rgba(0,59,53,0.04)]">
          <div>
            <h2 className="text-sm font-extrabold text-[#062D2B]">
              Job Description
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              {job.description}
            </p>
          </div>

          <div className="border-t border-slate-100 pt-3.5">
            <h2 className="text-sm font-extrabold text-[#062D2B]">
              Requirements &amp; Tools
            </h2>
            <ul className="mt-2.5 space-y-2">
              {job.requirements.map((req) => (
                <li
                  key={req}
                  className="flex items-start gap-2 rounded-xl bg-[#F5F8F5] px-3 py-2 text-xs font-medium text-slate-700"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00B83F]" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mobile Apply Form Card */}
        <div
          id="mobile-apply-section"
          className="scroll-mt-20 overflow-hidden rounded-3xl border border-emerald-200/80 bg-white shadow-[0_12px_32px_rgba(0,59,53,0.08)]"
        >
          {applied ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-3 p-6 text-center"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8F8EE] text-[#00B83F]">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h2 className="text-lg font-extrabold text-[#062D2B]">
                Application Sent!
              </h2>
              <p className="text-xs leading-relaxed text-slate-600">
                <span className="font-bold text-slate-800">
                  {job.employerName}
                </span>{" "}
                received your quote of{" "}
                <span className="font-bold text-[#008A2F]">
                  {formatCurrency(watchedWage)}
                </span>{" "}
                starting {watchedDate}.
              </p>
              <Button
                variant="outline"
                className="h-11 w-full rounded-xl border-slate-200 bg-white font-bold text-[#062D2B]"
                asChild
              >
                <Link href="/worker">Go to Worker Dashboard</Link>
              </Button>
            </motion.div>
          ) : (
            <>
              <div className="flex items-center gap-3 border-b border-emerald-100 bg-gradient-to-r from-[#E8F8EE] to-[#F5FBF7] px-4 py-3.5">
                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-b-lg rounded-t-full bg-[#E9F3FF] p-0.5 shadow-sm">
                  <img
                    src="/images/roles/worker.svg"
                    alt="Apply as worker"
                    className="h-full w-full rounded-b-md rounded-t-full object-cover"
                  />
                </div>
                <div>
                  <h2 className="text-sm font-extrabold text-[#062D2B]">
                    Apply for this Job
                  </h2>
                  <p className="text-[11px] text-slate-600">
                    Send your wage quote &amp; availability directly
                  </p>
                </div>
              </div>

              <form
                onSubmit={handleSubmit(onApply)}
                className="space-y-3.5 p-4"
              >
                <div className="space-y-1.5">
                  <Label
                    htmlFor="m-app-wage"
                    className="text-xs font-bold text-slate-700"
                  >
                    Expected Wage (₹)
                  </Label>
                  <div className="relative">
                    <IndianRupee className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#00B83F]" />
                    <Input
                      id="m-app-wage"
                      type="number"
                      className="h-11 rounded-xl border-slate-200 bg-slate-50/70 pl-9 font-bold text-slate-900 focus:bg-white"
                      {...register("expectedWage")}
                    />
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {wagePresets.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() =>
                          setValue("expectedWage", preset.value, {
                            shouldValidate: true,
                          })
                        }
                        className={cn(
                          "rounded-full border px-2.5 py-1 text-[11px] font-bold transition active:scale-95",
                          watchedWage === preset.value
                            ? "border-[#00B83F] bg-[#E8F8EE] text-[#008A2F]"
                            : "border-slate-200 bg-white text-slate-600"
                        )}
                      >
                        {preset.label} ({formatCurrency(preset.value)})
                      </button>
                    ))}
                  </div>
                  {errors.expectedWage && (
                    <p className="text-[11px] font-medium text-rose-600">
                      {errors.expectedWage.message}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="m-app-exp"
                      className="text-xs font-bold text-slate-700"
                    >
                      Experience (Yrs)
                    </Label>
                    <Input
                      id="m-app-exp"
                      type="number"
                      className="h-11 rounded-xl border-slate-200 bg-slate-50/70 text-slate-900 focus:bg-white"
                      {...register("experienceYears")}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="m-app-date"
                      className="text-xs font-bold text-slate-700"
                    >
                      Available From
                    </Label>
                    <Input
                      id="m-app-date"
                      type="date"
                      className="h-11 rounded-xl border-slate-200 bg-slate-50/70 text-slate-900 focus:bg-white"
                      {...register("availableFrom")}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="m-app-msg"
                    className="text-xs font-bold text-slate-700"
                  >
                    Message to Employer
                  </Label>
                  <Textarea
                    id="m-app-msg"
                    rows={3}
                    placeholder="Mention your tools, crew size, or relevant villa/interior sites..."
                    className="rounded-xl border-slate-200 bg-slate-50/70 text-slate-900 placeholder:text-slate-400 focus:bg-white"
                    {...register("message")}
                  />
                  {errors.message && (
                    <p className="text-[11px] font-medium text-rose-600">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="h-12 w-full rounded-2xl bg-gradient-to-r from-[#00B83F] to-[#16A34A] text-sm font-bold text-white shadow-[0_10px_24px_rgba(0,184,63,0.28)] hover:opacity-95"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit Application"}
                  {!isSubmitting && <ArrowRight className="h-4 w-4" />}
                </Button>
              </form>
            </>
          )}
        </div>
      </div>

      {/* =========================================================
          DESKTOP VIEW (>= lg) — MODERN STUDIO JOB DETAIL
         ========================================================= */}
      <div className="hidden space-y-6 lg:block">
        {/* Top Breadcrumb & Actions */}
        <div className="flex items-center justify-between">
          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-bold text-muted-foreground shadow-sm transition hover:border-primary/40 hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Local Jobs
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
              {saved ? "Saved" : "Save Job"}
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

        <div className="grid grid-cols-12 gap-7">
          {/* Main Content Column */}
          <div className="col-span-8 space-y-6">
            {/* Hero Header Card */}
            <Card className="overflow-hidden rounded-3xl border-border/80 shadow-soft">
              <div className="border-b border-border/70 bg-gradient-to-r from-primary/[0.08] via-emerald-500/[0.03] to-transparent p-7 dark:from-primary/15">
                <div className="flex items-start gap-5">
                  <div
                    className={cn(
                      "h-20 w-20 shrink-0 overflow-hidden rounded-b-2xl rounded-t-full p-0.5 shadow-sm ring-1 ring-black/[0.05]",
                      artwork.accentBg
                    )}
                  >
                    <img
                      src={artwork.image}
                      alt={job.workerCategory}
                      className="h-full w-full rounded-b-xl rounded-t-full object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-extrabold text-primary">
                        {job.workerCategory}
                      </span>
                      <span className="rounded-full bg-muted px-3 py-1 text-xs font-bold text-muted-foreground">
                        {job.jobType}
                      </span>
                      {job.isUrgent && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-brand-lime px-3 py-1 text-xs font-extrabold text-[#062D2B]">
                          <Zap className="h-3 w-3 fill-current" />
                          Urgent Hiring
                        </span>
                      )}
                    </div>

                    <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-foreground">
                      {job.title}
                    </h1>

                    <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5 font-bold text-foreground">
                        <ShieldCheck className="h-4 w-4 text-primary" />
                        {job.employerName}
                      </span>
                      <span>&middot;</span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3.5 w-3.5 text-primary" />
                        {job.applicantsCount} workers applied
                      </span>
                      <span>&middot;</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-primary" />
                        Posted {job.postedAt}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 4-Column Bento Metrics */}
              <div className="p-7">
                <div className="grid grid-cols-4 gap-3.5">
                  <div className="rounded-2xl border border-primary/25 bg-primary/[0.07] p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-primary">
                      Wage / Pay
                    </p>
                    <p className="mt-1 text-2xl font-black text-primary">
                      {formatCurrency(job.wageAmount)}
                    </p>
                    <p className="text-[11px] font-medium text-muted-foreground">
                      {wageUnitLabel}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-border/80 bg-muted/40 p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                      Openings
                    </p>
                    <p className="mt-1 text-xl font-extrabold text-foreground">
                      {job.workersRequired}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Workers needed
                    </p>
                  </div>

                  <div className="rounded-2xl border border-border/80 bg-muted/40 p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                      Duration
                    </p>
                    <p className="mt-1 text-xl font-extrabold text-foreground">
                      {job.duration}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Estimated scope
                    </p>
                  </div>

                  <div className="rounded-2xl border border-border/80 bg-muted/40 p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                      Start Date
                    </p>
                    <p className="mt-1 text-xl font-extrabold text-foreground">
                      {job.startDate}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Target reporting
                    </p>
                  </div>
                </div>

                {/* Site & Schedule Strip */}
                <div className="mt-5 grid grid-cols-3 gap-3 rounded-2xl border border-border/70 bg-background/70 p-4 text-xs">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <div>
                      <p className="font-bold text-foreground">Site Location</p>
                      <p className="mt-0.5 text-muted-foreground">
                        {job.location}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <div>
                      <p className="font-bold text-foreground">Working Hours</p>
                      <p className="mt-0.5 text-muted-foreground">
                        {job.workingHours}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <div>
                      <p className="font-bold text-foreground">Experience</p>
                      <p className="mt-0.5 text-muted-foreground">
                        {job.requiredExperience}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Job Description & Requirements */}
            <Card className="space-y-6 rounded-3xl border-border/80 p-7 shadow-soft">
              <div>
                <h2 className="text-lg font-extrabold text-foreground">
                  Job Overview &amp; Scope
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {job.description}
                </p>
              </div>

              <div className="border-t border-border/70 pt-6">
                <h2 className="text-lg font-extrabold text-foreground">
                  Key Requirements &amp; Tools
                </h2>
                <ul className="mt-3.5 grid grid-cols-2 gap-3">
                  {job.requirements.map((req) => (
                    <li
                      key={req}
                      className="flex items-start gap-2.5 rounded-2xl border border-border/70 bg-muted/30 p-3.5 text-sm text-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="leading-snug">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>

            {/* Employer Trust Card */}
            <Card className="flex items-center justify-between gap-4 rounded-3xl border-border/80 p-5 shadow-soft">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-b-xl rounded-t-full bg-[#FFF7E2] p-0.5 ring-1 ring-black/[0.05]">
                  <img
                    src="/images/roles/employer.svg"
                    alt={job.employerName}
                    className="h-full w-full rounded-b-lg rounded-t-full object-cover"
                  />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-primary">
                    <Sparkles className="h-3 w-3" />
                    Verified Local Employer
                  </span>
                  <h3 className="text-base font-extrabold text-foreground">
                    {job.employerName}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Direct hiring &middot; Zero agency commission &middot; Transparent site wages
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary">
                Fast Response
              </span>
            </Card>
          </div>

          {/* Sticky Apply Sidebar */}
          <aside className="col-span-4">
            <Card className="sticky top-24 overflow-hidden rounded-3xl border-border/80 shadow-card">
              {applied ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-4 p-7 text-center"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <div>
                    <h2 className="text-xl font-extrabold text-foreground">
                      Application Submitted
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      <span className="font-bold text-foreground">
                        {job.employerName}
                      </span>{" "}
                      has received your profile, expected wage of{" "}
                      <span className="font-bold text-primary">
                        {formatCurrency(watchedWage)}
                      </span>
                      , and availability from {watchedDate}.
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    className="h-11 w-full rounded-xl font-bold"
                    asChild
                  >
                    <Link href="/worker">Go to Worker Dashboard</Link>
                  </Button>
                </motion.div>
              ) : (
                <>
                  <div className="flex items-center gap-3.5 border-b border-border/70 bg-gradient-to-r from-primary/[0.09] to-transparent px-6 py-5 dark:from-primary/15">
                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-b-xl rounded-t-full bg-[#E9F3FF] p-0.5 shadow-sm">
                      <img
                        src="/images/roles/worker.svg"
                        alt="Worker application"
                        className="h-full w-full rounded-b-lg rounded-t-full object-cover"
                      />
                    </div>
                    <div>
                      <h2 className="text-base font-extrabold text-foreground">
                        Apply for this Job
                      </h2>
                      <p className="text-xs text-muted-foreground">
                        {job.applicantsCount} workers applied &middot; Quick review
                      </p>
                    </div>
                  </div>

                  <form
                    onSubmit={handleSubmit(onApply)}
                    className="space-y-4 p-6"
                  >
                    <div className="space-y-1.5">
                      <Label htmlFor="app-wage" className="text-xs font-bold">
                        Expected Wage (₹)
                      </Label>
                      <div className="relative">
                        <IndianRupee className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
                        <Input
                          id="app-wage"
                          type="number"
                          className="h-10 rounded-xl pl-9 font-bold"
                          {...register("expectedWage")}
                        />
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {wagePresets.map((preset) => (
                          <button
                            key={preset.label}
                            type="button"
                            onClick={() =>
                              setValue("expectedWage", preset.value, {
                                shouldValidate: true,
                              })
                            }
                            className={cn(
                              "rounded-full border px-2.5 py-0.5 text-[11px] font-bold transition",
                              watchedWage === preset.value
                                ? "border-primary bg-primary/10 text-primary"
                                : "border-border bg-background text-muted-foreground hover:border-primary/40"
                            )}
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                      {errors.expectedWage && (
                        <p className="text-xs text-destructive">
                          {errors.expectedWage.message}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <Label htmlFor="app-exp" className="text-xs font-bold">
                          Experience (Yrs)
                        </Label>
                        <Input
                          id="app-exp"
                          type="number"
                          className="h-10 rounded-xl"
                          {...register("experienceYears")}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="app-date" className="text-xs font-bold">
                          Available From
                        </Label>
                        <Input
                          id="app-date"
                          type="date"
                          className="h-10 rounded-xl"
                          {...register("availableFrom")}
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="app-msg" className="text-xs font-bold">
                        Message to Employer
                      </Label>
                      <Textarea
                        id="app-msg"
                        rows={4}
                        placeholder="Mention your tools, team size, or relevant past sites..."
                        className="rounded-xl"
                        {...register("message")}
                      />
                      {errors.message && (
                        <p className="text-xs text-destructive">
                          {errors.message.message}
                        </p>
                      )}
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="h-12 w-full rounded-2xl bg-gradient-to-r from-[#00B83F] to-[#16A34A] text-sm font-bold text-white shadow-[0_10px_24px_rgba(0,184,63,0.24)] hover:opacity-95"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Submitting..." : "Submit Application"}
                      {!isSubmitting && <ArrowRight className="h-4 w-4" />}
                    </Button>

                    <p className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
                      <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                      Free to apply &middot; Direct employer contact
                    </p>
                  </form>
                </>
              )}
            </Card>
          </aside>
        </div>
      </div>
    </PageContainer>
  );
}
