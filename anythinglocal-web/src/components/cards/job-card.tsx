import Link from "next/link";
import { Calendar, Clock, MapPin, Users, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn, formatCurrency } from "@/lib/utils/cn";
import type { JobOpportunity } from "@/types";

export function JobCard({
  job,
  carouselLayout = false,
}: {
  job: JobOpportunity;
  carouselLayout?: boolean;
}) {
  const wageSuffix =
    job.wageType === "daily"
      ? "/ day"
      : job.wageType === "hourly"
        ? "/ hour"
        : "project pay";

  const compactSuffix =
    job.wageType === "daily"
      ? "/day"
      : job.wageType === "hourly"
        ? "/hr"
        : "";

  return (
    <Card
      className={cn(
        "flex flex-col justify-between hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card",
        carouselLayout
          ? "w-[225px] shrink-0 snap-start p-3 lg:w-[340px] lg:p-5"
          : "p-5"
      )}
    >
      {/* COMPACT MOBILE CAROUSEL VIEW (< lg) */}
      {carouselLayout && (
        <div className="flex flex-1 flex-col justify-between lg:hidden">
          <div>
            <div className="flex items-center justify-between gap-1.5">
              <Badge variant="default" className="px-2 py-0.5 text-[10px]">
                {job.workerCategory}
              </Badge>
              {job.isUrgent && (
                <Badge variant="lime" className="gap-0.5 px-1.5 py-0.5 text-[10px]">
                  <Zap className="h-2.5 w-2.5" /> Urgent
                </Badge>
              )}
            </div>

            <Link
              href={`/jobs/${job.slug}`}
              className="mt-2 line-clamp-2 block text-xs font-extrabold leading-snug text-foreground"
            >
              {job.title}
            </Link>

            <p className="mt-1.5 flex items-center gap-1 truncate text-[11px] text-muted-foreground">
              <MapPin className="h-3 w-3 shrink-0 text-primary" />
              <span className="truncate">
                {job.location.split(",")[0]} &middot; {job.workersRequired} needed
              </span>
            </p>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-2.5">
            <p className="text-sm font-black leading-tight text-foreground">
              {formatCurrency(job.wageAmount)}
              <span className="text-[10px] font-medium text-muted-foreground">
                {compactSuffix}
              </span>
            </p>
            <Button
              size="sm"
              className="h-7 rounded-lg px-2.5 text-[11px] font-bold"
              asChild
            >
              <Link href={`/jobs/${job.slug}`}>Apply</Link>
            </Button>
          </div>
        </div>
      )}

      {/* FULL DESKTOP / GRID VIEW */}
      <div
        className={cn(
          "flex flex-1 flex-col justify-between",
          carouselLayout && "hidden lg:flex"
        )}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <Badge variant="default">{job.workerCategory}</Badge>
              <Badge variant="secondary">{job.jobType}</Badge>
              {job.isUrgent && (
                <Badge variant="lime" className="gap-1">
                  <Zap className="h-3 w-3" /> Urgent
                </Badge>
              )}
            </div>
            <span className="text-xs text-muted-foreground">
              {job.applicantsCount} applied
            </span>
          </div>

          <Link
            href={`/jobs/${job.slug}`}
            className="mt-3 block text-base font-bold text-foreground transition-colors hover:text-primary"
          >
            {job.title}
          </Link>
          <p className="mt-0.5 text-xs font-medium text-muted-foreground">
            Posted by <span className="text-foreground">{job.employerName}</span>
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs text-muted-foreground">
            <p className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-primary" />
              <span>{job.workersRequired} workers needed</span>
            </p>
            <p className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-primary" />
              <span>{job.duration}</span>
            </p>
            <p className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              <span className="truncate">{job.location}</span>
            </p>
            <p className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-primary" />
              <span>Starts {job.startDate}</span>
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
          <div>
            <p className="text-base font-extrabold text-foreground">
              {formatCurrency(job.wageAmount)}
            </p>
            <p className="text-[11px] text-muted-foreground">{wageSuffix}</p>
          </div>
          <Button size="sm" asChild>
            <Link href={`/jobs/${job.slug}`}>Apply Now</Link>
          </Button>
        </div>
      </div>
    </Card>
  );
}
