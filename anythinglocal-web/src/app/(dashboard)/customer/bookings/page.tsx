"use client";

import { useQuery } from "@tanstack/react-query";
import { Calendar, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { marketplaceService } from "@/services/marketplace.service";
import { formatCurrency } from "@/lib/utils/cn";
import { toast } from "sonner";

export default function CustomerBookingsPage() {
  const { data: bookings = [] } = useQuery({
    queryKey: ["customer-bookings"],
    queryFn: () => marketplaceService.getBookings(),
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold">My Bookings</h2>
        <p className="text-sm text-muted-foreground">
          Manage upcoming scheduled work and completed local service history.
        </p>
      </div>

      <div className="space-y-4">
        {bookings.map((bk) => (
          <Card
            key={bk.id}
            className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
          >
            <div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{bk.category}</Badge>
                <Badge
                  variant={bk.status === "completed" ? "success" : "default"}
                  className="capitalize"
                >
                  {bk.status}
                </Badge>
              </div>
              <h3 className="mt-2 text-base font-bold">{bk.title}</h3>
              <p className="text-xs text-muted-foreground">
                Provider: <strong className="text-foreground">{bk.providerName}</strong>
              </p>
              <div className="mt-2 flex flex-wrap gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-primary" />
                  {bk.scheduledDate}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  {bk.location}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <p className="text-lg font-extrabold">{formatCurrency(bk.amount)}</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => toast.success("Booking receipt downloaded!")}
              >
                Receipt
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
