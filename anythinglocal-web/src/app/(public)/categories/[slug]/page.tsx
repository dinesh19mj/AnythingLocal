import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  HardHat,
  Sparkles,
  Store,
  Wrench,
} from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { WorkerCard } from "@/components/cards/worker-card";
import { BusinessCard } from "@/components/cards/business-card";
import { ServiceCard } from "@/components/cards/service-card";
import { JobCard } from "@/components/cards/job-card";
import { CategoryDetailMobile } from "@/features/categories/components/category-detail-mobile";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CATEGORY_IMAGES } from "@/config/category-images";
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
  const categoryImg =
    CATEGORY_IMAGES[category.slug] ?? "/images/categories/home-care.jpg";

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
      <PageContainer className="hidden space-y-10 py-8 lg:block">
        {/* Top Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-bold text-muted-foreground shadow-sm transition hover:border-primary/40 hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Categories
          </Link>

          <Link
            href="/search"
            className="text-xs font-bold text-primary hover:underline"
          >
            Advanced Marketplace Search &rarr;
          </Link>
        </div>

        {/* Modern Category Hero Card */}
        <Card className="overflow-hidden rounded-3xl border-border/80 shadow-soft">
          <div className="relative bg-gradient-to-r from-primary/[0.09] via-emerald-500/[0.04] to-transparent p-8 dark:from-primary/15">
            <div className="flex items-center justify-between gap-8">
              <div className="flex items-center gap-6">
                <div className="h-28 w-28 shrink-0 overflow-hidden rounded-b-3xl rounded-t-full bg-background p-1.5 shadow-card ring-1 ring-black/[0.06]">
                  <img
                    src={categoryImg}
                    alt={category.name}
                    className="h-full w-full rounded-b-2xl rounded-t-full object-cover"
                  />
                </div>

                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-xs font-extrabold text-primary">
                    <Sparkles className="h-3.5 w-3.5" />
                    {category.listingsCount.toLocaleString("en-IN")}+ local
                    listings
                  </span>
                  <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-foreground xl:text-4xl">
                    {category.name}
                  </h1>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {category.shortDescription}
                  </p>
                </div>
              </div>

              <Button
                size="lg"
                className="h-12 shrink-0 rounded-2xl bg-gradient-to-r from-[#00B83F] to-[#16A34A] px-6 text-sm font-bold text-white shadow-[0_10px_24px_rgba(0,184,63,0.24)] hover:opacity-95"
                asChild
              >
                <Link href="/requirements/new">
                  Post a {category.name} Need
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            {/* Subcategory Chips */}
            {category.subcategories.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-border/70 pt-5">
                <span className="mr-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Popular:
                </span>
                {category.subcategories.map((sub) => (
                  <Link
                    key={sub}
                    href={`/search?q=${encodeURIComponent(sub)}`}
                    className="rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-bold text-foreground shadow-sm transition hover:border-primary/50 hover:bg-primary/5 hover:text-primary"
                  >
                    {sub}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Quick Category Stats Strip */}
          <div className="grid grid-cols-4 divide-x divide-border/70 border-t border-border/70 bg-card/70 px-4 py-3.5 text-center">
            <div>
              <p className="text-lg font-extrabold text-foreground">
                {catWorkers.length}
              </p>
              <p className="text-[11px] font-semibold text-muted-foreground">
                Skilled Workers
              </p>
            </div>
            <div>
              <p className="text-lg font-extrabold text-foreground">
                {businesses.length}
              </p>
              <p className="text-[11px] font-semibold text-muted-foreground">
                Verified Shops
              </p>
            </div>
            <div>
              <p className="text-lg font-extrabold text-foreground">
                {services.length}
              </p>
              <p className="text-[11px] font-semibold text-muted-foreground">
                Services
              </p>
            </div>
            <div>
              <p className="text-lg font-extrabold text-foreground">
                {jobs.length}
              </p>
              <p className="text-[11px] font-semibold text-muted-foreground">
                Local Jobs
              </p>
            </div>
          </div>
        </Card>

        {catWorkers.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                  <HardHat className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-xl font-extrabold text-foreground">
                    Workers in {category.name}
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Verified local professionals ready to book
                  </p>
                </div>
              </div>
              <Link
                href="/workers"
                className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
              >
                View all workers <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-5">
              {catWorkers.map((w) => (
                <WorkerCard key={w.id} worker={w} />
              ))}
            </div>
          </section>
        )}

        {businesses.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400">
                  <Store className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-xl font-extrabold text-foreground">
                    Businesses &amp; Shops
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Trusted neighborhood stores &amp; suppliers
                  </p>
                </div>
              </div>
              <Link
                href="/businesses"
                className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
              >
                View all shops <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-5">
              {businesses.map((b) => (
                <BusinessCard key={b.id} business={b} />
              ))}
            </div>
          </section>
        )}

        {services.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Wrench className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-xl font-extrabold text-foreground">
                    Professional Services
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Transparent packages &amp; doorstep bookings
                  </p>
                </div>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
              >
                View all services <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-5">
              {services.map((s) => (
                <ServiceCard key={s.id} service={s} />
              ))}
            </div>
          </section>
        )}

        {jobs.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <Briefcase className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-xl font-extrabold text-foreground">
                    Local Job Openings
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Direct daily-wage &amp; contract opportunities nearby
                  </p>
                </div>
              </div>
              <Link
                href="/jobs"
                className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
              >
                View all jobs <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-5">
              {jobs.map((j) => (
                <JobCard key={j.id} job={j} />
              ))}
            </div>
          </section>
        )}

        {/* Bottom Conversion Banner */}
        <div className="flex items-center justify-between gap-6 rounded-3xl bg-brand-teal p-7 text-white shadow-card">
          <div className="flex items-center gap-5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/10 p-3">
              <img
                src="/images/actions/post-need.svg"
                alt="Post a requirement"
                className="h-11 w-11 object-contain"
              />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-lime">
                Free Local Quotations
              </span>
              <h3 className="mt-0.5 text-xl font-extrabold text-white">
                Need custom {category.name} quotes?
              </h3>
              <p className="mt-1 text-sm text-emerald-100/80">
                Describe your requirement once and compare offers from verified
                nearby providers.
              </p>
            </div>
          </div>
          <Button
            size="lg"
            className="h-12 shrink-0 rounded-2xl bg-brand-lime px-6 font-extrabold text-[#062D2B] hover:bg-brand-lime/90"
            asChild
          >
            <Link href="/requirements/new">
              Post Requirement Free
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </PageContainer>
    </>
  );
}
