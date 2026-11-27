export type UserRole = "customer" | "worker" | "business" | "employer" | "admin";

export interface User {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  location: string;
  avatarUrl?: string;
  roles: UserRole[];
  activeRole: UserRole;
  isVerified: boolean;
  joinedAt: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  iconName: string;
  listingsCount: number;
  featured?: boolean;
  subcategories: string[];
}

export type AvailabilityStatus = "available" | "busy" | "on_project";

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  completedDate: string;
  location: string;
}

export interface Review {
  id: string;
  authorName: string;
  authorLocation: string;
  rating: number;
  comment: string;
  createdAt: string;
  verifiedBooking: boolean;
}

export interface Worker {
  id: string;
  slug: string;
  name: string;
  avatarUrl: string;
  primarySkill: string;
  otherSkills: string[];
  categorySlug: string;
  experienceYears: number;
  location: string;
  distanceKm: number;
  dailyWage: number;
  hourlyRate?: number;
  availability: AvailabilityStatus;
  isVerified: boolean;
  rating: number;
  reviewCount: number;
  completedJobs: number;
  about: string;
  languages: string[];
  phoneMasked: string;
  portfolio: PortfolioItem[];
  reviews: Review[];
}

export interface BusinessProduct {
  id: string;
  name: string;
  price: number;
  unit: string;
  inStock: boolean;
  imageUrl: string;
  description: string;
}

export interface Business {
  id: string;
  slug: string;
  name: string;
  logoUrl: string;
  coverUrl: string;
  category: string;
  categorySlug: string;
  businessType: "shop" | "wholesale" | "contractor" | "service" | "builder";
  location: string;
  address: string;
  distanceKm: number;
  rating: number;
  reviewCount: number;
  isVerified: boolean;
  isFeatured: boolean;
  openStatus: "open" | "closed";
  openingHours: string;
  phoneMasked: string;
  description: string;
  servicesOffered: string[];
  products: BusinessProduct[];
  gallery: string[];
  reviews: Review[];
}

export interface LocalService {
  id: string;
  slug: string;
  title: string;
  providerName: string;
  providerType: "business" | "individual";
  category: string;
  categorySlug: string;
  location: string;
  distanceKm: number;
  startingPrice: number;
  priceUnit: string;
  rating: number;
  reviewCount: number;
  isVerified: boolean;
  imageUrl: string;
  description: string;
  highlights: string[];
}

export interface JobOpportunity {
  id: string;
  slug: string;
  title: string;
  employerName: string;
  employerType: "contractor" | "builder" | "business" | "homeowner";
  workerCategory: string;
  categorySlug: string;
  workersRequired: number;
  applicantsCount: number;
  location: string;
  distanceKm: number;
  wageAmount: number;
  wageType: "daily" | "hourly" | "project";
  duration: string;
  startDate: string;
  workingHours: string;
  requiredExperience: string;
  jobType: "Daily Wage" | "Contract" | "Full-Time" | "Project Workforce";
  description: string;
  requirements: string[];
  isUrgent?: boolean;
  postedAt: string;
  status: "open" | "in_progress" | "closed";
}

export interface CustomerRequirement {
  id: string;
  title: string;
  category: string;
  description: string;
  location: string;
  requiredDate: string;
  budgetMin: number;
  budgetMax: number;
  contactPreference: "phone" | "whatsapp" | "in_app";
  status: "open" | "quotations_received" | "awarded" | "completed";
  responsesCount: number;
  createdAt: string;
}

export interface Quotation {
  id: string;
  requirementId: string;
  requirementTitle: string;
  providerName: string;
  providerType: "worker" | "business";
  amount: number;
  estimatedDuration: string;
  notes: string;
  status: "pending" | "shortlisted" | "accepted" | "declined";
  receivedAt: string;
}

export interface Booking {
  id: string;
  title: string;
  providerName: string;
  customerName: string;
  category: string;
  scheduledDate: string;
  location: string;
  amount: number;
  status: "confirmed" | "in_progress" | "completed" | "cancelled";
}

export interface NotificationItem {
  id: string;
  type:
    | "new_job"
    | "job_response"
    | "enquiry"
    | "quotation"
    | "booking"
    | "availability"
    | "subscription"
    | "verification";
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
  actionUrl?: string;
}

export interface SubscriptionPlan {
  id: string;
  accountType: "business" | "worker" | "employer";
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  isPopular?: boolean;
  features: string[];
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiError {
  status: number;
  message: string;
  code?: string;
  fieldErrors?: Record<string, string[]>;
}
