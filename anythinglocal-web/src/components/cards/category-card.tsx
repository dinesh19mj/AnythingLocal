import Link from "next/link";
import { LayoutGrid } from "lucide-react";
import { CATEGORY_IMAGES } from "@/config/category-images";
import type { Category } from "@/types";
import { cn } from "@/lib/utils/cn";

export function CategoryCard({
  category,
  compact = false,
}: {
  category: Category;
  compact?: boolean;
}) {
  const imageSrc = CATEGORY_IMAGES[category.slug];

  return (
    <Link
      href={`/categories/${category.slug}`}
      className={cn(
        "group flex flex-col rounded-2xl border border-border bg-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card",
        compact ? "p-3.5" : "p-5"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        {imageSrc ? (
          <div
            className={cn(
              "overflow-hidden rounded-b-xl rounded-t-full bg-muted shadow-soft ring-1 ring-black/[0.05] dark:ring-white/10",
              compact ? "h-12 w-12" : "h-14 w-14"
            )}
          >
            <img
              src={imageSrc}
              alt={category.name}
              className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
            />
          </div>
        ) : (
          <div
            className={cn(
              "flex items-center justify-center rounded-xl bg-primary/10 text-primary",
              compact ? "h-10 w-10" : "h-12 w-12"
            )}
          >
            <LayoutGrid className={compact ? "h-5 w-5" : "h-6 w-6"} />
          </div>
        )}

        <span className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground">
          {category.listingsCount.toLocaleString("en-IN")}+
        </span>
      </div>

      <h3
        className={cn(
          "mt-3.5 font-bold text-foreground group-hover:text-primary",
          compact ? "text-sm" : "text-base"
        )}
      >
        {category.name}
      </h3>
      {!compact && (
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
          {category.shortDescription}
        </p>
      )}
    </Link>
  );
}
