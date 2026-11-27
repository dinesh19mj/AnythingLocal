"use client";

import * as React from "react";
import Link from "next/link";
import { Briefcase, CheckCircle2, IndianRupee, Star, Wrench } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendAreaChart } from "@/components/charts/analytics-charts";
import { MOCK_JOBS } from "@/services/mock-data";
import { formatCurrency } from "@/lib/utils/cn";
import { toast } from "sonner";

const EARNINGS_DATA = [
  { name: "Jun", earnings: 24500 },
  { name: "Jul", earnings: 28200 },
  { name: "Aug", earnings: 26800 },
  { name: "Sep", earnings: 31400 },
  { name: "Oct", earnings: 29900 },
  { name: "Nov", earnings: 34600 },
];

export default function WorkerDashboardPage() {
  const [availableToday, setAvailableToday] = React.useState(true);
  const [dailyWage, setDailyWage] = React.useState(1100);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold">Worker Dashboard</h2>
          <p className="text-sm text-muted-foreground">
            Manage your availability, daily wage, work requests, and nearby job
            applications.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-2.5">
          <span className="text-xs font-bold">
            Status:{" "}
            <span className={availableToday ? "text-primary" : "text-amber-500"}>
              {availableToday ? "Available Today" : "Busy / On Site"}
            </span>
          </span>
          <button
            type="button"
            onClick={() => {
              setAvailableToday((v) => !v);
              toast.success(
                !availableToday
                  ? "Marked Available Today — nearby customers can book you!"
                  : "Marked Busy — paused new daily requests."
              );
            }}
            className={`relative h-6 w-11 rounded-full p-0.5 transition-colors ${
              availableToday ? "bg-primary" : "bg-muted-foreground/40"
            }`}
          >
            <span
              className={`block h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                availableToday ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Daily Wage Rate", value: formatCurrency(dailyWage), icon: IndianRupee },
          { label: "Received Requests", value: "6", icon: Briefcase },
          { label: "Completed Jobs", value: "215", icon: CheckCircle2 },
          { label: "Average Rating", value: "4.9 ★", icon: Star },
        ].map(({ label, value, icon: Icon }) => (
          <Card key={label} className="p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-muted-foreground">
                {label}
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 text-2xl font-black">{value}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Earnings Trend */}
        <Card className="p-6 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold">Monthly Earnings Overview (₹)</h3>
              <p className="text-xs text-muted-foreground">
                Direct local bookings &amp; contractor payouts
              </p>
            </div>
            <Badge variant="success">+15.7% this month</Badge>
          </div>
          <TrendAreaChart data={EARNINGS_DATA} dataKey="earnings" />
        </Card>

        {/* Quick Wage & Skills Card */}
        <Card className="p-6 lg:col-span-5 space-y-4">
          <div className="flex items-center gap-2">
            <Wrench className="h-5 w-5 text-primary" />
            <h3 className="text-base font-bold">Quick Rate &amp; Skills</h3>
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground">
              Update Daily Wage (₹ / day)
            </label>
            <div className="mt-1.5 flex gap-2">
              <input
                type="number"
                value={dailyWage}
                onChange={(e) => setDailyWage(Number(e.target.value))}
                className="h-10 flex-1 rounded-lg border border-input bg-background px-3 text-sm font-bold"
              />
              <Button
                onClick={() => toast.success(`Daily wage updated to ${formatCurrency(dailyWage)}`)}
              >
                Save
              </Button>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-muted-foreground">
              Active Skills
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {["Carpenter", "Modular Kitchen", "Door Fitting", "Teak Polishing"].map(
                (s) => (
                  <Badge key={s} variant="secondary">
                    {s}
                  </Badge>
                )
              )}
            </div>
          </div>

          <div className="rounded-xl bg-primary/5 p-3.5 text-xs">
            <p className="font-bold text-foreground">
              Received Work Request (Pending)
            </p>
            <p className="mt-1 text-muted-foreground">
              Ananya Rao · Koramangala · Wardrobe Hinge &amp; Drawer Repair
            </p>
            <div className="mt-3 flex gap-2">
              <Button
                size="sm"
                onClick={() => toast.success("Accepted work request!")}
              >
                Accept
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => toast.info("Declined request")}
              >
                Decline
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Nearby Jobs */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold">Recommended Nearby Jobs</h3>
          <Button variant="outline" size="sm" asChild>
            <Link href="/jobs">Browse All Jobs</Link>
          </Button>
        </div>
        <div className="mt-4 space-y-3">
          {MOCK_JOBS.slice(0, 3).map((job) => (
            <div
              key={job.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-border bg-background p-4 sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-sm font-bold">{job.title}</p>
                <p className="text-xs text-muted-foreground">
                  {job.employerName} &middot; {job.location} &middot;{" "}
                  <strong className="text-primary">
                    {formatCurrency(job.wageAmount)}/{job.wageType}
                  </strong>
                </p>
              </div>
              <Button size="sm" asChild>
                <Link href={`/jobs/${job.slug}`}>Apply Now</Link>
              </Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
