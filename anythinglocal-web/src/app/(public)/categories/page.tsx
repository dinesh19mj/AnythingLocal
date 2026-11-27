import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import { CategoryCard } from "@/components/cards/category-card";
import { CategoriesMobile } from "@/features/categories/components/categories-mobile";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { marketplaceService } from "@/services/marketplace.service";

export const metadata = {
  title: "All Categories",
  description:
    "Explore all local services, skilled worker trades, shops, and businesses on AnythingLocal.",
};

export default async function CategoriesPage() {
  const categories = await marketplaceService.getCategories();

  return (
    <>
      {/* DEDICATED MOBILE VIEW (< lg) */}
      <CategoriesMobile categories={categories} />

      {/* DESKTOP VIEW (>= lg) */}
      <PageContainer className="hidden lg:block">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Badge className="mb-2">12 Core Verticals</Badge>
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
              Explore All Local Categories
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
              From daily-wage workers and skilled technicians to wholesale
              building material suppliers, catering companies, and local retail
              shops.
            </p>
          </div>
          <Button asChild>
            <Link href="/requirements/new">Post a Custom Requirement</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((cat) => (
            <div key={cat.id} className="flex flex-col gap-2">
              <CategoryCard category={cat} />
              <div className="flex flex-wrap gap-1.5 px-1">
                {cat.subcategories.map((sub) => (
                  <Link
                    key={sub}
                    href={`/search?q=${encodeURIComponent(sub)}`}
                    className="rounded-full border border-border bg-card px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    {sub}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </PageContainer>
    </>
  );
}
