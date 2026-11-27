"use client";

import * as React from "react";
import Link from "next/link";
import { Bell, CheckCheck } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/common/states";
import { useAuthStore } from "@/stores/use-auth-store";
import { formatRelativeDate } from "@/lib/utils/cn";
import { toast } from "sonner";

export default function NotificationsPage() {
  const { notifications, markNotificationRead, markAllNotificationsRead } =
    useAuthStore();
  const [filter, setFilter] = React.useState<"all" | "unread">("all");
  const [prefs, setPrefs] = React.useState({
    jobAlerts: true,
    quotations: true,
    enquiries: true,
    whatsappUpdates: true,
  });

  const visible =
    filter === "unread"
      ? notifications.filter((n) => !n.read)
      : notifications;

  return (
    <PageContainer className="max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-foreground">
            Notification Center
          </h1>
          <p className="text-sm text-muted-foreground">
            Stay updated on quotations, job applications, enquiries, and
            verifications.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={filter === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("all")}
          >
            All ({notifications.length})
          </Button>
          <Button
            variant={filter === "unread" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("unread")}
          >
            Unread ({notifications.filter((n) => !n.read).length})
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              markAllNotificationsRead();
              toast.success("All notifications marked as read");
            }}
          >
            <CheckCheck className="h-4 w-4" /> Mark all read
          </Button>
        </div>
      </div>

      {visible.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="You're all caught up!"
          description="No unread notifications right now."
        />
      ) : (
        <div className="space-y-3">
          {visible.map((item) => (
            <Card
              key={item.id}
              className={`flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center ${
                !item.read ? "border-primary/40 bg-primary/[0.04]" : ""
              }`}
            >
              <div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="uppercase text-[10px]">
                    {item.type.replace("_", " ")}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {formatRelativeDate(item.createdAt)}
                  </span>
                </div>
                <h2 className="mt-1.5 text-sm font-bold text-foreground">
                  {item.title}
                </h2>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {item.message}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {item.actionUrl && (
                  <Button
                    size="sm"
                    variant="outline"
                    asChild
                    onClick={() => markNotificationRead(item.id)}
                  >
                    <Link href={item.actionUrl}>Open</Link>
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Preferences */}
      <Card className="p-6">
        <h2 className="text-base font-bold">Notification Preferences</h2>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            { key: "jobAlerts" as const, label: "Nearby Job Opportunities" },
            { key: "quotations" as const, label: "New Quotations & Responses" },
            { key: "enquiries" as const, label: "Customer Enquiries & Bookings" },
            { key: "whatsappUpdates" as const, label: "WhatsApp Instant Alerts" },
          ].map((item) => (
            <label
              key={item.key}
              className="flex cursor-pointer items-center justify-between rounded-xl border border-border bg-background p-3.5 text-sm font-medium"
            >
              <span>{item.label}</span>
              <input
                type="checkbox"
                checked={prefs[item.key]}
                onChange={(e) => {
                  setPrefs((p) => ({ ...p, [item.key]: e.target.checked }));
                  toast.success("Preference updated");
                }}
                className="h-4 w-4 accent-primary"
              />
            </label>
          ))}
        </div>
      </Card>
    </PageContainer>
  );
}
