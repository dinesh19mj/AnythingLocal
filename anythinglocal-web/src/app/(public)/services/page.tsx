"use client";

import * as React from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { PlusCircle, Search } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { ServiceCard } from "@/components/cards/service-card";
import { EmptyState, LoadingSkeleton } from "@/components/common/states";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { marketplaceService } from "@/services/marketplace.service";

const SERVICE_CATS = [
  { slug: "all", label: "All Services" },
  { slug: "professional-services", label: "Interior & Architects" },
  { slug: "construction", label: "Construction & Renovation" },
  { slug: "event-management", label: "Events & Photography" },
  { slug: "home-services", label: "Home Care & Cleaning" },
];

export default function ServicesPage() {
  const [q, setQ] = React.useState("");
  const [cat, setCat] = React.useState("all");

  const { data: services = [], isLoading } = useQuery({
    queryKey: ["services", q, cat],
    queryFn: () => marketplaceService.getServices(q, cat),
  });

  return (
    <PageContainer>
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Badge className="mb-2">Trusted Local Services</Badge>
          <h1 className="text-2xl font-extrabold text-foreground sm:text-3xl">
            Professional Services for Every Need
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Compare packages and request free quotations from verified local
            professionals.
          </p>
        </div>
        <Button asChild>
          <Link href="/requirements/new">
            <PlusCircle className="h-4 w-4" />
            Post Custom Requirement
          </Link>
        </Button>
      </div>

      <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 shadow-soft md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {SERVICE_CATS.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => setCat(c.slug)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                cat === c.slug
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground hover:border-primary/40"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div className="relative sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search services..."
            className="pl-9"
          />
        </div>
      </div>

      {isLoading ? (
        <LoadingSkeleton count={6} />
      ) : services.length === 0 ? (
        <EmptyState
          title="No services matched"
          description="Try clearing your search or post a custom requirement."
          actionLabel="Show All Services"
          onAction={() => {
            setQ("");
            setCat("all");
          }}
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      )}
    </PageContainer>
  );
}
