"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Users,
  Zap,
} from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
import { formatCurrency } from "@/lib/utils/cn";
import { toast } from "sonner";

export default function JobDetailPage() {
  const params = useParams<{ slug: string }>();
  const [applied, setApplied] = React.useState(false);

  const { data: job, isLoading } = useQuery({
    queryKey: ["job-detail", params.slug],
    queryFn: () => marketplaceService.getJobBySlug(params.slug),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<JobApplicationValues>({
    resolver: zodResolver(jobApplicationSchema),
    defaultValues: {
      expectedWage: 1000,
      experienceYears: 3,
      availableFrom: "2026-12-01",
    },
  });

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

  return (
    <PageContainer className="space-y-6">
      <Link
        href="/jobs"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Local Jobs
      </Link>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <Card className="p-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="default">{job.workerCategory}</Badge>
              <Badge variant="secondary">{job.jobType}</Badge>
              {job.isUrgent && (
                <Badge variant="lime" className="gap-1">
                  <Zap className="h-3 w-3" /> Urgent Hiring
                </Badge>
              )}
            </div>

            <h1 className="mt-3 text-2xl font-extrabold text-foreground sm:text-3xl">
              {job.title}
            </h1>
            <p className="mt-1 text-sm font-medium text-muted-foreground">
              Posted by{" "}
              <span className="font-bold text-foreground">
                {job.employerName}
              </span>{" "}
              &middot; {job.applicantsCount} workers applied
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl bg-muted/60 p-4 sm:grid-cols-4">
              <div>
                <p className="text-xs text-muted-foreground">Wage / Pay</p>
                <p className="text-lg font-extrabold text-primary">
                  {formatCurrency(job.wageAmount)}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {job.wageType === "daily" ? "per day" : job.wageType}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Openings</p>
                <p className="text-lg font-extrabold text-foreground">
                  {job.workersRequired} Workers
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Duration</p>
                <p className="text-lg font-extrabold text-foreground">
                  {job.duration}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Start Date</p>
                <p className="text-lg font-extrabold text-foreground">
                  {job.startDate}
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 text-sm text-muted-foreground sm:grid-cols-2">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                {job.location}
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                Hours: {job.workingHours}
              </p>
              <p className="flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" />
                Experience: {job.requiredExperience}
              </p>
              <p className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                Posted on {job.postedAt}
              </p>
            </div>
          </Card>

          <Card className="p-6 space-y-5">
            <div>
              <h2 className="text-lg font-bold">Job Description</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {job.description}
              </p>
            </div>
            <div>
              <h2 className="text-lg font-bold">Additional Requirements</h2>
              <ul className="mt-2.5 space-y-2 text-sm text-muted-foreground">
                {job.requirements.map((req) => (
                  <li key={req} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                    {req}
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </div>

        {/* Apply Sidebar */}
        <aside className="lg:col-span-4">
          <Card className="sticky top-24 p-6 shadow-card">
            {applied ? (
              <div className="space-y-3 py-4 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h2 className="text-lg font-bold">Application Submitted</h2>
                <p className="text-xs text-muted-foreground">
                  {job.employerName} has received your profile and expected wage.
                  Track status from your Worker Dashboard.
                </p>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/worker">Go to Worker Dashboard</Link>
                </Button>
              </div>
            ) : (
              <>
                <h2 className="text-lg font-bold">Apply for this Job</h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  Share your expected wage, experience, and start availability.
                </p>

                <form
                  onSubmit={handleSubmit(onApply)}
                  className="mt-5 space-y-4"
                >
                  <div className="space-y-1.5">
                    <Label htmlFor="app-wage">Expected Wage (₹)</Label>
                    <Input
                      id="app-wage"
                      type="number"
                      {...register("expectedWage")}
                    />
                    {errors.expectedWage && (
                      <p className="text-xs text-destructive">
                        {errors.expectedWage.message}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="app-exp">Experience (Yrs)</Label>
                      <Input
                        id="app-exp"
                        type="number"
                        {...register("experienceYears")}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="app-date">Available From</Label>
                      <Input
                        id="app-date"
                        type="date"
                        {...register("availableFrom")}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="app-msg">Message to Employer</Label>
                    <Textarea
                      id="app-msg"
                      placeholder="Mention your tools, team size, or relevant past sites..."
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
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Submit Application"}
                  </Button>
                </form>
              </>
            )}
          </Card>
        </aside>
      </div>
    </PageContainer>
  );
}
