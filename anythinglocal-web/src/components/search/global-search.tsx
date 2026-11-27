"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Clock, MapPin, Search, Sparkles, TrendingUp, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { POPULAR_LOCATIONS, POPULAR_SEARCHES } from "@/config/site";
import { useLocationStore } from "@/stores/use-location-store";
import { cn } from "@/lib/utils/cn";

export function GlobalSearch({
  size = "hero",
  layout = "default",
  initialQuery = "",
  className,
}: {
  size?: "hero" | "compact";
  layout?: "default" | "location-first";
  initialQuery?: string;
  className?: string;
}) {
  const router = useRouter();
  const {
    selectedLocation,
    setLocation,
    recentSearches,
    addRecentSearch,
    clearRecentSearches,
  } = useLocationStore();

  const [query, setQuery] = React.useState(initialQuery);
  const [locInput, setLocInput] = React.useState(selectedLocation);
  const [showDropdown, setShowDropdown] = React.useState(false);
  const [showLocDropdown, setShowLocDropdown] = React.useState(false);
  const wrapperRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    setLocInput(selectedLocation);
  }, [selectedLocation]);

  React.useEffect(() => {
    function handleOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
        setShowLocDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const suggestions = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const all = [
      ...POPULAR_SEARCHES,
      "Mason",
      "Welder",
      "Wood Cutter",
      "Interior Designer",
      "Timber Shop",
      "Furniture Store",
      "Home Cleaning",
      "Construction Contractor",
    ];
    if (!q) return all.slice(0, 6);
    return all.filter((item) => item.toLowerCase().includes(q)).slice(0, 6);
  }, [query]);

  const filteredLocations = React.useMemo(() => {
    const q = locInput.trim().toLowerCase();
    if (!q) return POPULAR_LOCATIONS.slice(0, 6);
    return POPULAR_LOCATIONS.filter((l) => l.toLowerCase().includes(q)).slice(0, 6);
  }, [locInput]);

  const runSearch = (searchTerm?: string, locTerm?: string) => {
    const finalQ = (searchTerm ?? query).trim();
    const finalLoc = (locTerm ?? locInput).trim() || selectedLocation;
    if (finalQ) addRecentSearch(finalQ);
    if (finalLoc && finalLoc !== selectedLocation) setLocation(finalLoc);
    setShowDropdown(false);
    setShowLocDropdown(false);
    const params = new URLSearchParams();
    if (finalQ) params.set("q", finalQ);
    if (finalLoc) params.set("location", finalLoc);
    router.push(`/search?${params.toString()}`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runSearch();
  };

  const locationField = (
    <div
      className={cn(
        "relative flex items-center gap-2 px-3 py-1.5",
        layout === "location-first"
          ? "sm:w-52 md:w-56 shrink-0"
          : "sm:w-56 md:w-64"
      )}
    >
      <MapPin className="h-4 w-4 shrink-0 text-primary" />
      <input
        type="text"
        value={locInput}
        onFocus={() => {
          setShowLocDropdown(true);
          setShowDropdown(false);
        }}
        onChange={(e) => setLocInput(e.target.value)}
        placeholder="Select Your Location"
        aria-label="Select Your Location"
        className="w-full bg-transparent text-sm font-semibold text-foreground placeholder:text-muted-foreground focus:outline-none"
      />
      {layout === "location-first" && (
        <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
      )}
    </div>
  );

  const searchField = (
    <div className="relative flex flex-1 items-center gap-2.5 px-3 py-1.5">
      <Search className="h-4 w-4 shrink-0 text-muted-foreground sm:h-5 sm:w-5" />
      <input
        type="text"
        value={query}
        onFocus={() => {
          setShowDropdown(true);
          setShowLocDropdown(false);
        }}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={
          layout === "location-first"
            ? "Search for workers, services, shops, businesses..."
            : "What are you looking for? (e.g. Carpenter, Hardware Shop...)"
        }
        aria-label="What are you looking for?"
        className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
      />
      {query && (
        <button
          type="button"
          onClick={() => setQuery("")}
          aria-label="Clear search"
          className="rounded-full p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );

  return (
    <div ref={wrapperRef} className={cn("relative w-full", className)}>
      <form
        onSubmit={handleSubmit}
        className={cn(
          "flex flex-col gap-2 rounded-2xl border border-border bg-card p-2 shadow-card sm:flex-row sm:items-center",
          size === "hero" && "p-2 sm:rounded-2xl"
        )}
      >
        {layout === "location-first" ? (
          <>
            {locationField}
            <div className="hidden h-7 w-px bg-border sm:block" />
            {searchField}
          </>
        ) : (
          <>
            {searchField}
            <div className="hidden h-7 w-px bg-border sm:block" />
            {locationField}
          </>
        )}

        <Button
          type="submit"
          size={size === "hero" ? "default" : "default"}
          className="h-11 w-full rounded-xl px-6 text-sm font-bold sm:w-auto"
        >
          {layout !== "location-first" && <Search className="h-4 w-4" />}
          Search
        </Button>
      </form>

      {/* Search autocomplete dropdown */}
      {showDropdown && (
        <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-40 rounded-2xl border border-border bg-card p-4 shadow-elevated">
          {recentSearches.length > 0 && !query && (
            <div className="mb-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" /> Recent Searches
                </span>
                <button
                  type="button"
                  onClick={clearRecentSearches}
                  className="text-xs font-medium text-muted-foreground hover:text-primary"
                >
                  Clear
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => {
                      setQuery(term);
                      runSearch(term);
                    }}
                    className="rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {query ? (
                <>
                  <Sparkles className="h-3.5 w-3.5 text-primary" /> Suggestions
                </>
              ) : (
                <>
                  <TrendingUp className="h-3.5 w-3.5 text-primary" /> Popular Local Searches
                </>
              )}
            </p>
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {suggestions.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setQuery(item);
                    runSearch(item);
                  }}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm text-foreground transition-colors hover:bg-accent"
                >
                  <Search className="h-3.5 w-3.5 text-muted-foreground" />
                  <span>{item}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Location autocomplete dropdown */}
      {showLocDropdown && (
        <div className="absolute right-0 top-[calc(100%+8px)] z-40 w-full rounded-2xl border border-border bg-card p-3 shadow-elevated sm:w-80">
          <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Suggested Localities
          </p>
          <div className="space-y-1">
            {filteredLocations.map((loc) => (
              <button
                key={loc}
                type="button"
                onClick={() => {
                  setLocInput(loc);
                  setLocation(loc);
                  setShowLocDropdown(false);
                }}
                className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm hover:bg-accent"
              >
                <MapPin className="h-3.5 w-3.5 text-primary" />
                <span>{loc}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
