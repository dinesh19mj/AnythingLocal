"use client";

import Link from "next/link";
import { Eye, MessageSquare, Package, Star, Store } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MetricBarChart } from "@/components/charts/analytics-charts";
import { toast } from "sonner";

const ENQUIRY_CHART = [
  { name: "Mon", enquiries: 14 },
  { name: "Tue", enquiries: 22 },
  { name: "Wed", enquiries: 19 },
  { name: "Thu", enquiries: 27 },
  { name: "Fri", enquiries: 31 },
  { name: "Sat", enquiries: 38 },
  { name: "Sun", enquiries: 18 },
];

export default function BusinessDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold">
            Sri Lakshmi Hardware &amp; Tools
          </h2>
          <p className="text-sm text-muted-foreground">
            Track storefront views, customer enquiries, quotations, and product
            catalogue performance.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href="/businesses/sri-lakshmi-hardware-and-tools">
              <Store className="h-4 w-4" /> View Storefront
            </Link>
          </Button>
          <Button asChild>
            <Link href="/jobs/post">Post Staff Job</Link>
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Storefront Views (30d)", value: "3,420", icon: Eye },
          { label: "Customer Enquiries", value: "169", icon: MessageSquare },
          { label: "Active Products", value: "48", icon: Package },
          { label: "Store Rating", value: "4.8 ★", icon: Star },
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
        <Card className="p-6 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold">Weekly Customer Enquiries</h3>
              <p className="text-xs text-muted-foreground">
                Direct product quotes &amp; storefront calls
              </p>
            </div>
            <Badge variant="success">+24% vs last week</Badge>
          </div>
          <MetricBarChart data={ENQUIRY_CHART} dataKey="enquiries" />
        </Card>

        <Card className="p-6 lg:col-span-5">
          <h3 className="text-base font-bold">Recent Customer Enquiries</h3>
          <div className="mt-4 space-y-3">
            {[
              {
                customer: "Vikram Kulkarni",
                item: "Bosch GSB 500W Drill Kit (Qty: 2)",
                area: "Koramangala 4th Block",
                status: "New",
              },
              {
                customer: "Apex BuildTech",
                item: "Bulk quote: 40 sheets BWP plywood fittings",
                area: "HSR Layout",
                status: "Quote Sent",
              },
              {
                customer: "Meera Menon",
                item: "Godrej Mortise Smart Door Lock",
                area: "Indiranagar",
                status: "New",
              },
            ].map((enq, i) => (
              <div
                key={i}
                className="rounded-xl border border-border bg-background p-3.5"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold">{enq.customer}</p>
                  <Badge variant={enq.status === "New" ? "lime" : "secondary"}>
                    {enq.status}
                  </Badge>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{enq.item}</p>
                <div className="mt-2.5 flex items-center justify-between">
                  <span className="text-[11px] text-muted-foreground">
                    {enq.area}
                  </span>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      toast.success(`Quotation dialog opened for ${enq.customer}`)
                    }
                  >
                    Send Quote
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
