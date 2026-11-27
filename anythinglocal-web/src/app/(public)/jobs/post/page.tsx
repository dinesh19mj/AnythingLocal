"use client";

import * as React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Plus, Trash2 } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { jobPostSchema, type JobPostValues } from "@/lib/validations/schemas";
import { POPULAR_LOCATIONS } from "@/config/site";
import { toast } from "sonner";

const WORKER_CATEGORIES = [
  "Carpenter",
  "Electrician",
  "Plumber",
  "Painter",
  "Mason",
  "Welder",
  "Wood Cutter",
  "Construction Helper",
  "Catering Staff",
  "Event Helper",
];

export default function PostJobPage() {
  const [submitted, setSubmitted] = React.useState(false);
  const [extraRoles, setExtraRoles] = React.useState<
    Array<{ category: string; count: number }>
  >([]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<JobPostValues>({
    resolver: zodResolver(jobPostSchema),
    defaultValues: {
      workerCategory: "Carpenter",
      workersRequired: 2,
      location: POPULAR_LOCATIONS[0],
      wageAmount: 1000,
      wageType: "daily",
      duration: "10 Days",
      workingHours: "9:00 AM – 6:00 PM",
      requiredExperience: "2+ years",
      jobType: "Daily Wage",
    },
  });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 350));
    setSubmitted(true);
    toast.success("Job published to nearby workers!");
  };

  if (submitted) {
    return (
      <PageContainer className="max-w-2xl">
        <Card className="p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h1 className="mt-4 text-2xl font-extrabold">
            Job Requirement Published!
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Verified local workers matching your skill category and locality are
            being notified right now.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild>
              <Link href="/employer">Manage in Employer Dashboard</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/jobs">Browse All Jobs</Link>
            </Button>
          </div>
        </Card>
      </PageContainer>
    );
  }

  return (
    <PageContainer className="max-w-3xl">
      <div className="mb-6">
        <Badge className="mb-2">Employer &amp; Contractor Hiring</Badge>
        <h1 className="text-2xl font-extrabold text-foreground sm:text-3xl">
          Post a Local Job or Project Workforce Requirement
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Hire daily-wage workers, skilled tradespeople, or multi-category teams
          for your project site.
        </p>
      </div>

      <Card className="p-6 sm:p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="space-y-1.5">
            <Label htmlFor="job-title">Job Title</Label>
            <Input
              id="job-title"
              placeholder="e.g. Experienced Carpenters for 3BHK Villa Interior"
              {...register("title")}
            />
            {errors.title && (
              <p className="text-xs text-destructive">{errors.title.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label htmlFor="job-cat">Primary Worker Category</Label>
              <select
                id="job-cat"
                {...register("workerCategory")}
                className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              >
                {WORKER_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="job-count">Workers Required</Label>
              <Input
                id="job-count"
                type="number"
                min={1}
                {...register("workersRequired")}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="job-type">Job Type</Label>
              <select
                id="job-type"
                {...register("jobType")}
                className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              >
                <option value="Daily Wage">Daily Wage</option>
                <option value="Contract">Contract</option>
                <option value="Project Workforce">Project Workforce</option>
                <option value="Full-Time">Full-Time</option>
              </select>
            </div>
          </div>

          {/* Multi-category project workforce support */}
          <div className="rounded-xl border border-dashed border-border bg-muted/40 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-foreground">
                  Hiring Multiple Worker Categories for One Project?
                </p>
                <p className="text-[11px] text-muted-foreground">
                  Add additional trades (e.g. Helpers + Masons + Electricians)
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  setExtraRoles((prev) => [
                    ...prev,
                    { category: "Construction Helper", count: 2 },
                  ])
                }
              >
                <Plus className="h-3.5 w-3.5" /> Add Trade
              </Button>
            </div>

            {extraRoles.length > 0 && (
              <div className="mt-3 space-y-2">
                {extraRoles.map((role, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <select
                      value={role.category}
                      onChange={(e) =>
                        setExtraRoles((prev) =>
                          prev.map((r, i) =>
                            i === idx ? { ...r, category: e.target.value } : r
                          )
                        )
                      }
                      className="h-9 flex-1 rounded-lg border border-input bg-background px-3 text-xs"
                    >
                      {WORKER_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <Input
                      type="number"
                      min={1}
                      value={role.count}
                      onChange={(e) =>
                        setExtraRoles((prev) =>
                          prev.map((r, i) =>
                            i === idx
                              ? { ...r, count: Number(e.target.value) }
                              : r
                          )
                        )
                      }
                      className="h-9 w-24 text-xs"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() =>
                        setExtraRoles((prev) => prev.filter((_, i) => i !== idx))
                      }
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="job-loc">Job Site Location</Label>
              <Input id="job-loc" {...register("location")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="job-start">Starting Date</Label>
              <Input id="job-start" type="date" {...register("startDate")} />
              {errors.startDate && (
                <p className="text-xs text-destructive">
                  {errors.startDate.message}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label htmlFor="job-wage">Wage / Payment (₹)</Label>
              <Input id="job-wage" type="number" {...register("wageAmount")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="job-wage-type">Payment Basis</Label>
              <select
                id="job-wage-type"
                {...register("wageType")}
                className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              >
                <option value="daily">Per Day</option>
                <option value="hourly">Per Hour</option>
                <option value="project">Total Project</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="job-duration">Work Duration</Label>
              <Input
                id="job-duration"
                placeholder="e.g. 15 Days"
                {...register("duration")}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="job-hours">Working Hours</Label>
              <Input id="job-hours" {...register("workingHours")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="job-exp">Required Experience</Label>
              <Input id="job-exp" {...register("requiredExperience")} />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="job-desc">Job Description &amp; Site Notes</Label>
            <Textarea
              id="job-desc"
              placeholder="Include scope of work, tools provided, payout schedule, and safety requirements..."
              {...register("description")}
            />
            {errors.description && (
              <p className="text-xs text-destructive">
                {errors.description.message}
              </p>
            )}
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Publishing Job..." : "Publish Job Opening"}
          </Button>
        </form>
      </Card>
    </PageContainer>
  );
}
