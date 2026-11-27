import { apiClient } from "@/lib/api/client";
import {
  MOCK_BOOKINGS,
  MOCK_BUSINESSES,
  MOCK_CATEGORIES,
  MOCK_JOBS,
  MOCK_NOTIFICATIONS,
  MOCK_QUOTATIONS,
  MOCK_REQUIREMENTS,
  MOCK_SERVICES,
  MOCK_SUBSCRIPTION_PLANS,
  MOCK_WORKERS,
} from "@/services/mock-data";
import type {
  Booking,
  Business,
  Category,
  CustomerRequirement,
  JobOpportunity,
  LocalService,
  NotificationItem,
  Quotation,
  SubscriptionPlan,
  Worker,
} from "@/types";

const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_DATA !== "false";

export interface WorkerFilterParams {
  q?: string;
  skill?: string;
  location?: string;
  maxDistanceKm?: number;
  minExperience?: number;
  maxDailyWage?: number;
  availableOnly?: boolean;
  verifiedOnly?: boolean;
  minRating?: number;
  sortBy?: "relevance" | "nearest" | "highest_rated" | "wage_low";
}

export interface BusinessFilterParams {
  q?: string;
  category?: string;
  type?: string;
  location?: string;
  verifiedOnly?: boolean;
  featuredOnly?: boolean;
  sortBy?: "relevance" | "nearest" | "highest_rated";
}

export interface JobFilterParams {
  q?: string;
  category?: string;
  location?: string;
  jobType?: string;
  urgentOnly?: boolean;
}

export const marketplaceService = {
  async getCategories(): Promise<Category[]> {
    if (!USE_MOCK) {
      const { data } = await apiClient.get<Category[]>("/categories");
      return data;
    }
    return MOCK_CATEGORIES;
  },

  async getWorkers(filters: WorkerFilterParams = {}): Promise<Worker[]> {
    if (!USE_MOCK) {
      const { data } = await apiClient.get<Worker[]>("/workers", { params: filters });
      return data;
    }
    let list = [...MOCK_WORKERS];
    if (filters.q) {
      const query = filters.q.toLowerCase();
      list = list.filter(
        (w) =>
          w.name.toLowerCase().includes(query) ||
          w.primarySkill.toLowerCase().includes(query) ||
          w.otherSkills.some((s) => s.toLowerCase().includes(query)) ||
          w.location.toLowerCase().includes(query)
      );
    }
    if (filters.skill && filters.skill !== "all") {
      list = list.filter(
        (w) => w.primarySkill.toLowerCase() === filters.skill!.toLowerCase()
      );
    }
    if (filters.maxDistanceKm) {
      list = list.filter((w) => w.distanceKm <= filters.maxDistanceKm!);
    }
    if (filters.minExperience) {
      list = list.filter((w) => w.experienceYears >= filters.minExperience!);
    }
    if (filters.maxDailyWage) {
      list = list.filter((w) => w.dailyWage <= filters.maxDailyWage!);
    }
    if (filters.availableOnly) {
      list = list.filter((w) => w.availability === "available");
    }
    if (filters.verifiedOnly) {
      list = list.filter((w) => w.isVerified);
    }
    if (filters.minRating) {
      list = list.filter((w) => w.rating >= filters.minRating!);
    }

    if (filters.sortBy === "nearest") {
      list.sort((a, b) => a.distanceKm - b.distanceKm);
    } else if (filters.sortBy === "highest_rated") {
      list.sort((a, b) => b.rating - a.rating);
    } else if (filters.sortBy === "wage_low") {
      list.sort((a, b) => a.dailyWage - b.dailyWage);
    }
    return list;
  },

  async getWorkerBySlug(slug: string): Promise<Worker | null> {
    if (!USE_MOCK) {
      const { data } = await apiClient.get<Worker>(`/workers/${slug}`);
      return data;
    }
    return MOCK_WORKERS.find((w) => w.slug === slug || w.id === slug) ?? null;
  },

  async getBusinesses(filters: BusinessFilterParams = {}): Promise<Business[]> {
    if (!USE_MOCK) {
      const { data } = await apiClient.get<Business[]>("/businesses", { params: filters });
      return data;
    }
    let list = [...MOCK_BUSINESSES];
    if (filters.q) {
      const query = filters.q.toLowerCase();
      list = list.filter(
        (b) =>
          b.name.toLowerCase().includes(query) ||
          b.category.toLowerCase().includes(query) ||
          b.description.toLowerCase().includes(query) ||
          b.location.toLowerCase().includes(query)
      );
    }
    if (filters.category && filters.category !== "all") {
      list = list.filter(
        (b) =>
          b.categorySlug === filters.category ||
          b.category.toLowerCase() === filters.category!.toLowerCase()
      );
    }
    if (filters.type && filters.type !== "all") {
      list = list.filter((b) => b.businessType === filters.type);
    }
    if (filters.verifiedOnly) {
      list = list.filter((b) => b.isVerified);
    }
    if (filters.featuredOnly) {
      list = list.filter((b) => b.isFeatured);
    }
    if (filters.sortBy === "nearest") {
      list.sort((a, b) => a.distanceKm - b.distanceKm);
    } else if (filters.sortBy === "highest_rated") {
      list.sort((a, b) => b.rating - a.rating);
    }
    return list;
  },

  async getBusinessBySlug(slug: string): Promise<Business | null> {
    if (!USE_MOCK) {
      const { data } = await apiClient.get<Business>(`/businesses/${slug}`);
      return data;
    }
    return MOCK_BUSINESSES.find((b) => b.slug === slug || b.id === slug) ?? null;
  },

  async getServices(q?: string, categorySlug?: string): Promise<LocalService[]> {
    if (!USE_MOCK) {
      const { data } = await apiClient.get<LocalService[]>("/services", {
        params: { q, categorySlug },
      });
      return data;
    }
    let list = [...MOCK_SERVICES];
    if (q) {
      const query = q.toLowerCase();
      list = list.filter(
        (s) =>
          s.title.toLowerCase().includes(query) ||
          s.category.toLowerCase().includes(query) ||
          s.providerName.toLowerCase().includes(query)
      );
    }
    if (categorySlug && categorySlug !== "all") {
      list = list.filter((s) => s.categorySlug === categorySlug);
    }
    return list;
  },

  async getJobs(filters: JobFilterParams = {}): Promise<JobOpportunity[]> {
    if (!USE_MOCK) {
      const { data } = await apiClient.get<JobOpportunity[]>("/jobs", { params: filters });
      return data;
    }
    let list = [...MOCK_JOBS];
    if (filters.q) {
      const query = filters.q.toLowerCase();
      list = list.filter(
        (j) =>
          j.title.toLowerCase().includes(query) ||
          j.workerCategory.toLowerCase().includes(query) ||
          j.employerName.toLowerCase().includes(query) ||
          j.location.toLowerCase().includes(query)
      );
    }
    if (filters.category && filters.category !== "all") {
      list = list.filter((j) => j.categorySlug === filters.category);
    }
    if (filters.jobType && filters.jobType !== "all") {
      list = list.filter((j) => j.jobType === filters.jobType);
    }
    if (filters.urgentOnly) {
      list = list.filter((j) => j.isUrgent);
    }
    return list;
  },

  async getJobBySlug(slug: string): Promise<JobOpportunity | null> {
    if (!USE_MOCK) {
      const { data } = await apiClient.get<JobOpportunity>(`/jobs/${slug}`);
      return data;
    }
    return MOCK_JOBS.find((j) => j.slug === slug || j.id === slug) ?? null;
  },

  async getRequirements(): Promise<CustomerRequirement[]> {
    if (!USE_MOCK) {
      const { data } = await apiClient.get<CustomerRequirement[]>("/requirements");
      return data;
    }
    return MOCK_REQUIREMENTS;
  },

  async getQuotations(): Promise<Quotation[]> {
    if (!USE_MOCK) {
      const { data } = await apiClient.get<Quotation[]>("/quotations");
      return data;
    }
    return MOCK_QUOTATIONS;
  },

  async getBookings(): Promise<Booking[]> {
    if (!USE_MOCK) {
      const { data } = await apiClient.get<Booking[]>("/bookings");
      return data;
    }
    return MOCK_BOOKINGS;
  },

  async getNotifications(): Promise<NotificationItem[]> {
    if (!USE_MOCK) {
      const { data } = await apiClient.get<NotificationItem[]>("/notifications");
      return data;
    }
    return MOCK_NOTIFICATIONS;
  },

  async getSubscriptionPlans(
    accountType?: "business" | "worker" | "employer"
  ): Promise<SubscriptionPlan[]> {
    if (!USE_MOCK) {
      const { data } = await apiClient.get<SubscriptionPlan[]>("/subscriptions/plans", {
        params: { accountType },
      });
      return data;
    }
    if (!accountType) return MOCK_SUBSCRIPTION_PLANS;
    return MOCK_SUBSCRIPTION_PLANS.filter((p) => p.accountType === accountType);
  },

  async globalSearch(query: string) {
    const [workers, businesses, services, jobs] = await Promise.all([
      this.getWorkers({ q: query }),
      this.getBusinesses({ q: query }),
      this.getServices(query),
      this.getJobs({ q: query }),
    ]);
    return { workers, businesses, services, jobs };
  },
};
