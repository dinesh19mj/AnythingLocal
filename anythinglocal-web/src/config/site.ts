export const SITE_CONFIG = {
  name: "AnythingLocal",
  tagline: "Your Local World, One Platform.",
  description:
    "Discover trusted local workers, skilled professionals, shops, wholesale suppliers, services, and job opportunities right around you.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  supportEmail: "support@anythinglocal.in",
  supportPhone: "+91 1800 120 4567",
} as const;

export const POPULAR_LOCATIONS = [
  "Koramangala, Bengaluru",
  "Indiranagar, Bengaluru",
  "Whitefield, Bengaluru",
  "HSR Layout, Bengaluru",
  "Jayanagar, Bengaluru",
  "Bandra West, Mumbai",
  "Andheri East, Mumbai",
  "Kothrud, Pune",
  "Baner, Pune",
  "Gachibowli, Hyderabad",
  "Jubilee Hills, Hyderabad",
  "Anna Nagar, Chennai",
  "Edappally, Kochi",
] as const;

export const POPULAR_SEARCHES = [
  "Carpenter",
  "Electrician",
  "Plumber",
  "Painter",
  "Catering",
  "Hardware Shop",
  "Building Materials",
  "Event Management",
] as const;

export const MAIN_NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Workers", href: "/workers" },
  { label: "Businesses", href: "/businesses" },
  { label: "Jobs", href: "/jobs" },
] as const;

export const MORE_NAV_LINKS = [
  {
    label: "All Categories",
    href: "/categories",
    description: "Browse every local service and business category",
  },
  {
    label: "Shops & Vendors",
    href: "/businesses?type=shop",
    description: "Hardware, timber, electrical, furniture & retail stores",
  },
  {
    label: "Post a Requirement",
    href: "/requirements/new",
    description: "Tell us what you need and receive local quotations",
  },
  {
    label: "Post a Job",
    href: "/jobs/post",
    description: "Hire daily-wage workers or skilled project teams",
  },
  {
    label: "Subscription Plans",
    href: "/subscriptions",
    description: "Plans for workers, businesses, and contractors",
  },
  {
    label: "About Us",
    href: "/about",
    description: "How AnythingLocal powers local communities",
  },
  {
    label: "Contact Support",
    href: "/contact",
    description: "Reach our local onboarding and support team",
  },
] as const;
