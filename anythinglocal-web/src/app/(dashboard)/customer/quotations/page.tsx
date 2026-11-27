"use client";

import * as React from "react";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle2, Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { marketplaceService } from "@/services/marketplace.service";
import { formatCurrency } from "@/lib/utils/cn";
import { toast } from "sonner";

export default function CustomerQuotationsPage() {
  const { data: initialQuotes = [] } = useQuery({
    queryKey: ["customer-quotations"],
    queryFn: () => marketplaceService.getQuotations(),
  });

  const [statuses, setStatuses] = React.useState<Record<string, string>>({});

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold">Received Quotations</h2>
        <p className="text-sm text-muted-foreground">
          Compare prices, timelines, and provider notes before accepting a
          quotation.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {initialQuotes.map((q) => {
          const status = statuses[q.id] ?? q.status;
          return (
            <Card key={q.id} className="flex flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="secondary" className="capitalize">
                    {q.providerType}
                  </Badge>
                  <Badge
                    variant={
                      status === "accepted"
                        ? "success"
                        : status === "shortlisted"
                          ? "lime"
                          : "default"
                    }
                    className="capitalize"
                  >
                    {status}
                  </Badge>
                </div>

                <h3 className="mt-3 text-base font-bold text-foreground">
                  {q.providerName}
                </h3>
                <p className="text-xs font-medium text-primary">
                  For: {q.requirementTitle}
                </p>

                <div className="mt-4 flex items-baseline justify-between rounded-xl bg-muted/60 px-4 py-3">
                  <div>
                    <p className="text-[11px] text-muted-foreground">
                      Quoted Amount
                    </p>
                    <p className="text-xl font-black text-foreground">
                      {formatCurrency(q.amount)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] text-muted-foreground">
                      Timeline
                    </p>
                    <p className="text-sm font-bold">{q.estimatedDuration}</p>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  {q.notes}
                </p>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setStatuses((s) => ({ ...s, [q.id]: "shortlisted" }));
                    toast.info(`Shortlisted ${q.providerName}`);
                  }}
                >
                  <Star className="h-3.5 w-3.5" /> Shortlist
                </Button>
                <Button
                  size="sm"
                  onClick={() => {
                    setStatuses((s) => ({ ...s, [q.id]: "accepted" }));
                    toast.success(`Accepted quote from ${q.providerName}!`);
                  }}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> Accept Quote
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
