"use client";

import * as React from "react";
import { useQuery } from "@tanstack/react-query";
import { Check, CreditCard, Download, Sparkles } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LoadingSkeleton } from "@/components/common/states";
import { marketplaceService } from "@/services/marketplace.service";
import { formatCurrency } from "@/lib/utils/cn";
import { toast } from "sonner";

const ACCOUNT_TABS = [
  { id: "business" as const, label: "Business Plans" },
  { id: "worker" as const, label: "Worker Plans" },
  { id: "employer" as const, label: "Employer Plans" },
];

export default function SubscriptionsPage() {
  const [accountType, setAccountType] = React.useState<
    "business" | "worker" | "employer"
  >("business");
  const [billing, setBilling] = React.useState<"monthly" | "annual">("monthly");
  const [activePlanId, setActivePlanId] = React.useState("plan-biz-starter");

  const { data: plans = [], isLoading } = useQuery({
    queryKey: ["subscription-plans", accountType],
    queryFn: () => marketplaceService.getSubscriptionPlans(accountType),
  });

  return (
    <PageContainer className="space-y-10">
      <div className="mx-auto max-w-2xl text-center">
        <Badge className="mb-2">Transparent Local Growth</Badge>
        <h1 className="text-3xl font-extrabold text-foreground sm:text-4xl">
          Plans Built for Every Local Role
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Start free and upgrade anytime as your local enquiries, bookings, or
          workforce hiring grows.
        </p>

        {/* Account type switcher */}
        <div className="mt-6 inline-flex rounded-xl border border-border bg-muted/60 p-1">
          {ACCOUNT_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setAccountType(t.id)}
              className={`rounded-lg px-4 py-2 text-xs font-bold transition-all ${
                accountType === t.id
                  ? "bg-card text-primary shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Monthly / Annual toggle */}
        <div className="mt-4 flex items-center justify-center gap-3 text-xs font-semibold">
          <span className={billing === "monthly" ? "text-foreground" : "text-muted-foreground"}>
            Monthly
          </span>
          <button
            type="button"
            onClick={() =>
              setBilling((b) => (b === "monthly" ? "annual" : "monthly"))
            }
            aria-label="Toggle annual billing"
            className="relative h-6 w-11 rounded-full bg-primary p-0.5 transition-colors"
          >
            <span
              className={`block h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                billing === "annual" ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
          <span className={billing === "annual" ? "text-foreground" : "text-muted-foreground"}>
            Annual <Badge variant="lime" className="ml-1">Save 17%</Badge>
          </span>
        </div>
      </div>

      {/* Pricing Cards */}
      {isLoading ? (
        <LoadingSkeleton count={3} />
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {plans.map((plan) => {
            const price =
              billing === "monthly" ? plan.monthlyPrice : plan.annualPrice;
            const isCurrent = activePlanId === plan.id;

            return (
              <Card
                key={plan.id}
                className={`relative flex flex-col justify-between p-6 ${
                  plan.isPopular
                    ? "border-primary ring-2 ring-primary/20 shadow-card"
                    : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-extrabold text-foreground">
                      {plan.name}
                    </h2>
                    {plan.isPopular && (
                      <Badge variant="lime" className="gap-1">
                        <Sparkles className="h-3 w-3" /> Popular
                      </Badge>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {plan.tagline}
                  </p>

                  <div className="mt-5 flex items-baseline gap-1">
                    <span className="text-3xl font-black text-foreground">
                      {price === 0 ? "Free" : formatCurrency(price)}
                    </span>
                    {price > 0 && (
                      <span className="text-xs text-muted-foreground">
                        / {billing === "monthly" ? "month" : "year"}
                      </span>
                    )}
                  </div>

                  <ul className="mt-6 space-y-2.5 text-sm text-muted-foreground">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  className="mt-6 w-full"
                  variant={isCurrent ? "outline" : plan.isPopular ? "default" : "secondary"}
                  disabled={isCurrent}
                  onClick={() => {
                    setActivePlanId(plan.id);
                    toast.success(`Switched to ${plan.name} (${billing}) plan!`);
                  }}
                >
                  {isCurrent ? "Current Active Plan" : `Choose ${plan.name}`}
                </Button>
              </Card>
            );
          })}
        </div>
      )}

      {/* Payment & Invoice History */}
      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-bold">Billing &amp; Invoice History</h2>
          </div>
          <Badge variant="success">Auto-Renewal Enabled · Next Renewal Dec 26, 2026</Badge>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border text-xs uppercase text-muted-foreground">
              <tr>
                <th className="py-3 pr-4">Invoice</th>
                <th className="py-3 pr-4">Plan</th>
                <th className="py-3 pr-4">Date</th>
                <th className="py-3 pr-4">Amount</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                { id: "INV-2026-1102", plan: "Business Pro (Monthly)", date: "Nov 26, 2026", amount: 999, status: "Paid" },
                { id: "INV-2026-1002", plan: "Business Pro (Monthly)", date: "Oct 26, 2026", amount: 999, status: "Paid" },
              ].map((inv) => (
                <tr key={inv.id}>
                  <td className="py-3 pr-4 font-semibold">{inv.id}</td>
                  <td className="py-3 pr-4 text-muted-foreground">{inv.plan}</td>
                  <td className="py-3 pr-4 text-muted-foreground">{inv.date}</td>
                  <td className="py-3 pr-4 font-bold">{formatCurrency(inv.amount)}</td>
                  <td className="py-3 pr-4">
                    <Badge variant="success">{inv.status}</Badge>
                  </td>
                  <td className="py-3 text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toast.success(`Downloading ${inv.id}.pdf`)}
                    >
                      <Download className="h-3.5 w-3.5" /> PDF
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </PageContainer>
  );
}
