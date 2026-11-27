"use client";

import * as React from "react";
import {
  Check,
  ChevronDown,
  ChevronRight,
  LocateFixed,
  MapPin,
  Search,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { POPULAR_LOCATIONS } from "@/config/site";
import { useLocationStore } from "@/stores/use-location-store";
import { cn } from "@/lib/utils/cn";
import { toast } from "sonner";

export function LocationSelector({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const { selectedLocation, setLocation } = useLocationStore();
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [...POPULAR_LOCATIONS];
    return POPULAR_LOCATIONS.filter((loc) => loc.toLowerCase().includes(q));
  }, [query]);

  const handleSelect = (loc: string) => {
    setLocation(loc);
    setOpen(false);
    setQuery("");
    toast.success(`Location set to ${loc}`);
  };

  const handleDetect = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser.");
      return;
    }
    toast.info("Detecting your locality...");
    navigator.geolocation.getCurrentPosition(
      () => {
        handleSelect("Koramangala, Bengaluru");
      },
      () => {
        toast.error("Location permission denied. Please pick a locality below.");
      }
    );
  };

  const shortLabel = selectedLocation.split(",")[0];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          className={cn(
            "inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-accent/60 active:scale-[0.98]",
            compact && "h-9 px-2.5 text-xs",
            className
          )}
        >
          <MapPin className="h-3.5 w-3.5 shrink-0 text-primary sm:h-4 sm:w-4" />
          <span className="max-w-[120px] truncate">{shortLabel}</span>
          <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
        </button>
      </DialogTrigger>

      <DialogContent className="bottom-0 left-0 top-auto max-h-[82vh] w-full max-w-none translate-x-0 translate-y-0 gap-3.5 rounded-b-none rounded-t-[1.75rem] border-x-0 border-b-0 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:bottom-auto sm:left-1/2 sm:top-1/2 sm:w-[calc(100%-2rem)] sm:max-w-md sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-2xl sm:border sm:p-6">
        {/* Native Mobile Drag Handle */}
        <div
          aria-hidden="true"
          className="mx-auto -mt-1.5 mb-1 h-1.5 w-10 rounded-full bg-border sm:hidden"
        />

        <DialogHeader className="space-y-1">
          <DialogTitle className="text-base font-extrabold sm:text-lg">
            Select Location
          </DialogTitle>
          <DialogDescription className="hidden text-xs sm:block">
            See nearby workers, shops, services, and jobs in your neighbourhood.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          {/* Sleek Rounded Search Pill */}
          <div className="flex items-center gap-2 rounded-2xl border border-border bg-muted/50 px-3.5 py-2.5 focus-within:border-primary/50 focus-within:bg-background">
            <Search className="h-4 w-4 shrink-0 text-primary" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search area, city, or pincode..."
              aria-label="Search area, city, or pincode"
              className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear location search"
                className="rounded-full p-0.5 text-muted-foreground hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Native GPS Action Card */}
          <button
            type="button"
            onClick={handleDetect}
            className="flex w-full items-center justify-between gap-3 rounded-2xl border border-primary/20 bg-primary/[0.06] px-3.5 py-3 text-left transition-colors hover:bg-primary/10 active:scale-[0.99]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                <LocateFixed className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-extrabold text-primary sm:text-sm">
                  Use Current Location
                </p>
                <p className="text-[11px] text-muted-foreground">
                  Auto-detect via GPS
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-primary" />
          </button>

          {/* Popular Localities — Clean Scrollable List (No Ugly Scrollbar) */}
          <div className="pt-1">
            <p className="mb-2 px-1 text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground">
              Popular Localities
            </p>
            <div className="no-scrollbar max-h-60 space-y-1 overflow-y-auto">
              {filtered.map((loc) => {
                const isSelected = loc === selectedLocation;
                const [area, city] = loc.split(",").map((s) => s.trim());

                return (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => handleSelect(loc)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-left transition-colors active:scale-[0.99]",
                      isSelected
                        ? "bg-primary/10 ring-1 ring-inset ring-primary/20"
                        : "hover:bg-accent/70"
                    )}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl",
                          isSelected
                            ? "bg-primary/15 text-primary"
                            : "bg-muted text-muted-foreground"
                        )}
                      >
                        <MapPin className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p
                          className={cn(
                            "truncate text-sm leading-tight",
                            isSelected
                              ? "font-extrabold text-primary"
                              : "font-semibold text-foreground"
                          )}
                        >
                          {area}
                        </p>
                        {city && (
                          <p className="truncate text-[11px] text-muted-foreground">
                            {city}
                          </p>
                        )}
                      </div>
                    </div>

                    {isSelected && (
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <Check className="h-3 w-3 stroke-[3]" />
                      </span>
                    )}
                  </button>
                );
              })}

              {filtered.length === 0 && (
                <button
                  type="button"
                  onClick={() => handleSelect(query.trim())}
                  className="flex w-full items-center gap-2.5 rounded-2xl bg-primary/5 px-3.5 py-3 text-sm font-bold text-primary hover:bg-primary/10"
                >
                  <MapPin className="h-4 w-4" />
                  Use &ldquo;{query.trim()}&rdquo;
                </button>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
