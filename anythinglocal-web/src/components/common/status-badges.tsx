import { BadgeCheck, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { AvailabilityStatus } from "@/types";
import { cn } from "@/lib/utils/cn";

export function VerificationBadge({
  verified,
  label = "Verified",
  className,
}: {
  verified: boolean;
  label?: string;
  className?: string;
}) {
  if (!verified) return null;
  return (
    <Badge variant="success" className={cn("gap-1 font-semibold", className)}>
      <BadgeCheck className="h-3.5 w-3.5 text-primary" />
      <span>{label}</span>
    </Badge>
  );
}

export function AvailabilityBadge({ status }: { status: AvailabilityStatus }) {
  const config: Record<
    AvailabilityStatus,
    { label: string; dot: string; variant: "success" | "warning" | "secondary" }
  > = {
    available: {
      label: "Available Today",
      dot: "bg-emerald-500",
      variant: "success",
    },
    on_project: {
      label: "On Project",
      dot: "bg-amber-500",
      variant: "warning",
    },
    busy: {
      label: "Busy",
      dot: "bg-slate-400",
      variant: "secondary",
    },
  };

  const item = config[status];
  return (
    <Badge variant={item.variant} className="gap-1.5">
      <span className={cn("h-1.5 w-1.5 rounded-full", item.dot)} />
      {item.label}
    </Badge>
  );
}

export function RatingDisplay({
  rating,
  reviewCount,
  compact = false,
}: {
  rating: number;
  reviewCount?: number;
  compact?: boolean;
}) {
  return (
    <div className="inline-flex items-center gap-1 text-sm">
      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
      <span className="font-bold text-foreground">{rating.toFixed(1)}</span>
      {typeof reviewCount === "number" && (
        <span className="text-xs text-muted-foreground">
          {compact ? `(${reviewCount})` : `(${reviewCount} reviews)`}
        </span>
      )}
    </div>
  );
}
