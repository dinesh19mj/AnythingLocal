"use client";

import * as React from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { PlusCircle, Search } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { JobCard } from "@/components/cards/job-card";
import { EmptyState, LoadingSkeleton } from "@/components/common/states";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { marketplaceService } from "@/services/marketplace.service";

const JOB_TYPES = [
  "all",
  "Daily Wage",
  "Contract",
  "Project Workforce",
  "Full-Time",
];

export default function JobsPage() {
  const [q, setQ] = React.useState("");
  const [jobType, setJobType] = React.useState("all");
  const [urgentOnly, setUrgentOnly] = React.useState(false);

  const { data: jobs = [], isLoading } = useQuery({
    queryKey: ["jobs", q, jobType, urgentOnly],
    queryFn: () => marketplaceService.getJobs({ q, jobType, urgentOnly }),
  });

  return (
    <PageContainer>
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Badge className="mb-2">Local Jobs &amp; Workforce</Badge>
          <h1 className="text-2xl font-extrabold text-foreground sm:text-3xl">
            Local Jobs &amp; Work Opportunities
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Direct daily-wage, contract, and project-based hiring from local
            contractors, builders, and businesses.
          </p>
        </div>

        <Button asChild>
          <Link href="/jobs/post">
            <PlusCircle className="h-4 w-4" />
            Post a Job
          </Link>
        </Button>
      </div>

      <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 shadow-soft md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {JOB_TYPES.map((jt) => (
            <button
              key={jt}
              type="button"
              onClick={() => setJobType(jt)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                jobType === jt
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground hover:border-primary/40"
              }`}
            >
              {jt === "all" ? "All Types" : jt}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 sm:w-56">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search trade or location..."
              className="pl-9"
            />
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-semibold">
            <input
              type="checkbox"
              checked={urgentOnly}
              onChange={(e) => setUrgentOnly(e.target.checked)}
              className="accent-primary"
            />
            Urgent Only
          </label>
        </div>
      </div>

      {isLoading ? (
        <LoadingSkeleton count={6} />
      ) : jobs.length === 0 ? (
        <EmptyState
          title="No matching jobs right now"
          description="Try clearing your filters or check back shortly for new openings."
          actionLabel="Reset Filters"
          onAction={() => {
            setQ("");
            setJobType("all");
            setUrgentOnly(false);
          }}
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </PageContainer>
  );
}
