import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { WorkerCard } from "@/components/cards/worker-card";
import { BusinessCard } from "@/components/cards/business-card";
import { ServiceCard } from "@/components/cards/service-card";
import { JobCard } from "@/components/cards/job-card";
import { CategoryDetailMobile } from "@/features/categories/components/category-detail-mobile";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { marketplaceService } from "@/services/marketplace.service";

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const categories = await marketplaceService.getCategories();
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const [workers, businesses, services, jobs] = await Promise.all([
    marketplaceService.getWorkers(),
    marketplaceService.getBusinesses({ category: slug }),
    marketplaceService.getServices(undefined, slug),
    marketplaceService.getJobs({ category: slug }),
  ]);

  const catWorkers = workers.filter((w) => w.categorySlug === slug);

  return (
    <>
      {/* DEDICATED MOBILE VIEW (< lg) */}
      <CategoryDetailMobile
        category={category}
        workers={catWorkers}
        businesses={businesses}
        services={services}
        jobs={jobs}
      />

      {/* DESKTOP VIEW (>= lg) */}
      <PageContainer className="hidden space-y-10 lg:block">
        <div>
          <Link
            href="/categories"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All Categories
          </Link>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Badge className="mb-2">
                {category.listingsCount.toLocaleString("en-IN")}+ local listings
              </Badge>
              <h1 className="text-3xl font-extrabold text-foreground">
                {category.name}
              </h1>
              <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
                {category.shortDescription}
              </p>
            </div>
            <Button asChild>
              <Link href="/requirements/new">
                Post a {category.name} Requirement
              </Link>
            </Button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {category.subcategories.map((sub) => (
              <Link
                key={sub}
                href={`/search?q=${encodeURIComponent(sub)}`}
                className="rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-foreground hover:border-primary/40 hover:text-primary"
              >
                {sub}
              </Link>
            ))}
          </div>
        </div>

        {catWorkers.length > 0 && (
          <section>
            <h2 className="mb-4 text-xl font-extrabold">
              Workers in {category.name}
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {catWorkers.map((w) => (
                <WorkerCard key={w.id} worker={w} />
              ))}
            </div>
          </section>
        )}

        {businesses.length > 0 && (
          <section>
            <h2 className="mb-4 text-xl font-extrabold">
              Businesses &amp; Shops
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {businesses.map((b) => (
                <BusinessCard key={b.id} business={b} />
              ))}
            </div>
          </section>
        )}

        {services.length > 0 && (
          <section>
            <h2 className="mb-4 text-xl font-extrabold">
              Professional Services
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <ServiceCard key={s.id} service={s} />
              ))}
            </div>
          </section>
        )}

        {jobs.length > 0 && (
          <section>
            <h2 className="mb-4 text-xl font-extrabold">Local Job Openings</h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {jobs.map((j) => (
                <JobCard key={j.id} job={j} />
              ))}
            </div>
          </section>
        )}
      </PageContainer>
    </>
  );
}
