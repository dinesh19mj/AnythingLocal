"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  Bookmark,
  CalendarCheck,
  FileText,
  MessageSquare,
  PlusCircle,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { marketplaceService } from "@/services/marketplace.service";
import { useLocationStore } from "@/stores/use-location-store";
import { formatCurrency } from "@/lib/utils/cn";

export default function CustomerDashboardPage() {
  const { savedWorkerIds, savedBusinessIds } = useLocationStore();

  const { data: requirements = [] } = useQuery({
    queryKey: ["customer-requirements"],
    queryFn: () => marketplaceService.getRequirements(),
  });

  const { data: quotations = [] } = useQuery({
    queryKey: ["customer-quotations"],
    queryFn: () => marketplaceService.getQuotations(),
  });

  const { data: bookings = [] } = useQuery({
    queryKey: ["customer-bookings"],
    queryFn: () => marketplaceService.getBookings(),
  });

  const stats = [
    { label: "Active Requirements", value: requirements.length, icon: MessageSquare },
    { label: "Received Quotations", value: quotations.length, icon: FileText },
    { label: "Confirmed Bookings", value: bookings.length, icon: CalendarCheck },
    {
      label: "Saved Workers & Shops",
      value: savedWorkerIds.length + savedBusinessIds.length,
      icon: Bookmark,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold">Welcome back</h2>
          <p className="text-sm text-muted-foreground">
            Track your posted requirements, compare local quotations, and manage
            bookings.
          </p>
        </div>
        <Button asChild>
          <Link href="/requirements/new">
            <PlusCircle className="h-4 w-4" /> Post New Requirement
          </Link>
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <Card key={label} className="p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-muted-foreground">
                {label}
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 text-2xl font-black text-foreground">{value}</p>
          </Card>
        ))}
      </div>

      {/* My Requirements */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold">My Requirements</h3>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/customer/quotations">View Quotations</Link>
          </Button>
        </div>
        <div className="mt-4 space-y-3">
          {requirements.map((req) => (
            <div
              key={req.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-border bg-background p-4 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">{req.category}</Badge>
                  <Badge variant="success">
                    {req.responsesCount} Responses
                  </Badge>
                </div>
                <p className="mt-1.5 text-sm font-bold text-foreground">
                  {req.title}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {req.location} &middot; Budget{" "}
                  {formatCurrency(req.budgetMin)} –{" "}
                  {formatCurrency(req.budgetMax)}
                </p>
              </div>
              <Button size="sm" variant="outline" asChild>
                <Link href="/customer/quotations">Compare Quotes</Link>
              </Button>
            </div>
          ))}
        </div>
      </Card>

      {/* Recent Bookings */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold">Recent Bookings</h3>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/customer/bookings">All Bookings</Link>
          </Button>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border text-xs uppercase text-muted-foreground">
              <tr>
                <th className="py-2.5 pr-4">Service / Work</th>
                <th className="py-2.5 pr-4">Provider</th>
                <th className="py-2.5 pr-4">Date</th>
                <th className="py-2.5 pr-4">Amount</th>
                <th className="py-2.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {bookings.map((bk) => (
                <tr key={bk.id}>
                  <td className="py-3 pr-4 font-semibold">{bk.title}</td>
                  <td className="py-3 pr-4 text-muted-foreground">
                    {bk.providerName}
                  </td>
                  <td className="py-3 pr-4 text-muted-foreground">
                    {bk.scheduledDate}
                  </td>
                  <td className="py-3 pr-4 font-bold">
                    {formatCurrency(bk.amount)}
                  </td>
                  <td className="py-3">
                    <Badge
                      variant={bk.status === "completed" ? "success" : "default"}
                    >
                      {bk.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
