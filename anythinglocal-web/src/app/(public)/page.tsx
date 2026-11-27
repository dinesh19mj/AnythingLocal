import { marketplaceService } from "@/services/marketplace.service";
import { HomeSections } from "@/features/home/components/home-sections";

export default async function HomePage() {
  const [categories, workers, businesses, services, jobs] = await Promise.all([
    marketplaceService.getCategories(),
    marketplaceService.getWorkers(),
    marketplaceService.getBusinesses(),
    marketplaceService.getServices(),
    marketplaceService.getJobs(),
  ]);

  return (
    <HomeSections
      categories={categories}
      workers={workers}
      businesses={businesses}
      services={services}
      jobs={jobs}
    />
  );
}
