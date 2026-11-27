"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronRight, Megaphone, Search, X } from "lucide-react";
import { EmptyState } from "@/components/common/states";
import { CATEGORY_IMAGES } from "@/config/category-images";
import type { Category } from "@/types";

export function CategoriesMobile({ categories }: { categories: Category[] }) {
  const [q, setQ] = React.useState("");

  const filtered = React.useMemo(() => {
    const clean = q.trim().toLowerCase();
    if (!clean) return categories;
    return categories.filter(
      (c) =>
        c.name.toLowerCase().includes(clean) ||
        c.subcategories.some((s) => s.toLowerCase().includes(clean))
    );
  }, [categories, q]);

  const quickSubcategories = React.useMemo(
    () => filtered.flatMap((c) => c.subcategories.slice(0, 2)).slice(0, 12),
    [filtered]
  );

  return (
    <div className="space-y-5 px-4 pb-28 pt-3 lg:hidden">
      {/* Compact Header + Live Search */}
      <div className="space-y-3">
        <h1 className="text-lg font-extrabold text-foreground">
          All Categories
        </h1>

        <div className="flex items-center gap-2 rounded-2xl border border-border bg-card px-3.5 py-2.5 shadow-soft focus-within:border-primary/50">
          <Search className="h-4 w-4 shrink-0 text-primary" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search categories or trades..."
            aria-label="Search categories"
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          {q && (
            <button
              type="button"
              onClick={() => setQ("")}
              aria-label="Clear search"
              className="text-muted-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* 3-Column Dome-Arch 3D Illustrated Category Grid */}
      {filtered.length === 0 ? (
        <EmptyState
          title="No category found"
          description="Try another keyword or post your custom requirement."
          actionLabel="Clear Search"
          onAction={() => setQ("")}
        />
      ) : (
        <div className="grid grid-cols-3 gap-x-3.5 gap-y-4">
          {filtered.map((cat) => {
            const imageSrc = CATEGORY_IMAGES[cat.slug];
            return (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="group flex flex-col items-center text-center transition-transform active:scale-95"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-b-2xl rounded-t-full bg-muted shadow-soft ring-1 ring-black/[0.04] dark:ring-white/10">
                  {imageSrc && (
                    <img
                      src={imageSrc}
                      alt={cat.name}
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                    />
                  )}
                </div>
                <span className="mt-2 line-clamp-2 text-xs font-extrabold leading-tight tracking-tight text-foreground">
                  {cat.name}
                </span>
              </Link>
            );
          })}
        </div>
      )}

      {/* Quick Popular Subcategories */}
      {quickSubcategories.length > 0 && (
        <div>
          <h2 className="mb-2.5 text-xs font-extrabold uppercase tracking-wider text-muted-foreground">
            Popular Services &amp; Trades
          </h2>
          <div className="flex flex-wrap gap-2">
            {quickSubcategories.map((sub) => (
              <Link
                key={sub}
                href={`/search?q=${encodeURIComponent(sub)}`}
                className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground shadow-soft active:bg-accent"
              >
                {sub}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Compact Post Requirement Strip */}
      <Link
        href="/requirements/new"
        className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-200/80 bg-[#EFF8F2] px-4 py-3 active:scale-[0.98] dark:border-brand-borderDark dark:bg-card"
      >
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Megaphone className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-extrabold text-foreground">
              Can&apos;t find your category?
            </p>
            <p className="truncate text-[11px] text-muted-foreground">
              Post a requirement &amp; get local quotes
            </p>
          </div>
        </div>
        <ChevronRight className="h-4 w-4 shrink-0 text-primary" />
      </Link>
    </div>
  );
}
