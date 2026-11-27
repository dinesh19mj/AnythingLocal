"use client";

import {
  BarChart3,
  Briefcase,
  CreditCard,
  FileText,
  LayoutDashboard,
  MessageSquare,
  Package,
  Settings,
  Store,
} from "lucide-react";
import {
  DashboardLayout,
  type DashboardNavItem,
} from "@/components/layout/dashboard-layout";

const BUSINESS_NAV: DashboardNavItem[] = [
  { label: "Business Overview", href: "/business", icon: LayoutDashboard },
  { label: "View Storefront", href: "/businesses/sri-lakshmi-hardware-and-tools", icon: Store },
  { label: "Products & Services", href: "/business", icon: Package },
  { label: "Customer Enquiries", href: "/business", icon: MessageSquare, badge: "12" },
  { label: "Quotations", href: "/business", icon: FileText },
  { label: "Job Postings", href: "/jobs/post", icon: Briefcase },
  { label: "Analytics", href: "/business", icon: BarChart3 },
  { label: "Subscription Plans", href: "/subscriptions", icon: CreditCard },
  { label: "Settings", href: "/customer/settings", icon: Settings },
];

export default function BusinessDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardLayout
      title="Business Dashboard"
      roleBadge="Verified Local Business"
      navItems={BUSINESS_NAV}
    >
      {children}
    </DashboardLayout>
  );
}
