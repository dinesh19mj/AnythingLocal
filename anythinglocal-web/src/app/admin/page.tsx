"use client";

import * as React from "react";
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  HardHat,
  ShieldCheck,
  Users,
  XCircle,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  MetricBarChart,
  TrendAreaChart,
} from "@/components/charts/analytics-charts";
import { toast } from "sonner";

const GROWTH_DATA = [
  { name: "Jun", users: 4200 },
  { name: "Jul", users: 5800 },
  { name: "Aug", users: 7400 },
  { name: "Sep", users: 9600 },
  { name: "Oct", users: 12100 },
  { name: "Nov", users: 15800 },
];

const CATEGORY_VOLUME = [
  { name: "Workers", listings: 2890 },
  { name: "Shops", listings: 1960 },
  { name: "Home", listings: 1240 },
  { name: "Elec/Plumb", listings: 915 },
  { name: "Build", listings: 685 },
];

const INITIAL_QUEUE = [
  {
    id: "ver-1",
    name: "Manjunath S",
    type: "Worker",
    detail: "Wood Cutter · BTM Layout · Aadhaar + Trade Proof",
    status: "Pending",
  },
  {
    id: "ver-2",
    name: "Kaveri Paints & Waterproofing",
    type: "Business",
    detail: "Paint Shop · Jayanagar · GSTIN + Storefront Photo",
    status: "Pending",
  },
  {
    id: "ver-3",
    name: "Namma Civil Contractors",
    type: "Employer",
    detail: "Contractor · Whitefield · Company Registration",
    status: "Pending",
  },
];

export default function AdminDashboardPage() {
  const [queue, setQueue] = React.useState(INITIAL_QUEUE);

  const handleDecision = (id: string, decision: "Approved" | "Rejected") => {
    setQueue((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: decision } : item
      )
    );
    toast[decision === "Approved" ? "success" : "info"](
      `Verification ${decision.toLowerCase()}.`
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold">Platform Overview</h2>
          <p className="text-sm text-muted-foreground">
            Monitor marketplace growth, approve worker &amp; business
            verifications, and moderate listings.
          </p>
        </div>
        <Badge variant="success" className="gap-1.5 px-3 py-1">
          <ShieldCheck className="h-3.5 w-3.5" /> All Platform Services Healthy
        </Badge>
      </div>

      {/* Platform KPIs */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Total Registered Users", value: "15,840", icon: Users },
          { label: "Verified Workers", value: "12,410", icon: HardHat },
          { label: "Active Businesses", value: "6,820", icon: Building2 },
          { label: "Open Disputes", value: "2", icon: AlertCircle },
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

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h3 className="mb-1 text-base font-bold">Monthly Platform Growth</h3>
          <p className="mb-4 text-xs text-muted-foreground">
            Cumulative accounts across all roles
          </p>
          <TrendAreaChart data={GROWTH_DATA} dataKey="users" />
        </Card>
        <Card className="p-6">
          <h3 className="mb-1 text-base font-bold">Listings by Category</h3>
          <p className="mb-4 text-xs text-muted-foreground">
            Active verified listings across top verticals
          </p>
          <MetricBarChart data={CATEGORY_VOLUME} dataKey="listings" />
        </Card>
      </div>

      {/* Verification Queue */}
      <Card className="p-6">
        <h3 className="text-base font-bold">
          Worker, Business &amp; Employer Verification Queue
        </h3>
        <div className="mt-4 space-y-3">
          {queue.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-border bg-background p-4 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">{item.type}</Badge>
                  <Badge
                    variant={
                      item.status === "Approved"
                        ? "success"
                        : item.status === "Rejected"
                          ? "destructive"
                          : "warning"
                    }
                  >
                    {item.status}
                  </Badge>
                </div>
                <p className="mt-1.5 text-sm font-bold">{item.name}</p>
                <p className="text-xs text-muted-foreground">{item.detail}</p>
              </div>

              <div className="flex gap-2">
                <Button
                  size="sm"
                  onClick={() => handleDecision(item.id, "Approved")}
                  disabled={item.status === "Approved"}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleDecision(item.id, "Rejected")}
                  disabled={item.status === "Rejected"}
                >
                  <XCircle className="h-3.5 w-3.5" /> Reject
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
