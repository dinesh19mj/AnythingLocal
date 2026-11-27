"use client";

import {
  AlertCircle,
  BarChart3,
  Briefcase,
  Building2,
  CreditCard,
  LayoutDashboard,
  LayoutGrid,
  MapPin,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  DashboardLayout,
  type DashboardNavItem,
} from "@/components/layout/dashboard-layout";

const ADMIN_NAV: DashboardNavItem[] = [
  { label: "Admin Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "User Management", href: "/admin", icon: Users },
  { label: "Worker Verification", href: "/admin", icon: ShieldCheck, badge: "4" },
  { label: "Business Verification", href: "/admin", icon: Building2, badge: "3" },
  { label: "Categories", href: "/categories", icon: LayoutGrid },
  { label: "Locations", href: "/admin", icon: MapPin },
  { label: "Job Moderation", href: "/jobs", icon: Briefcase },
  { label: "Subscriptions", href: "/subscriptions", icon: CreditCard },
  { label: "Reports & Analytics", href: "/admin", icon: BarChart3 },
  { label: "Complaints & Disputes", href: "/admin", icon: AlertCircle, badge: "2" },
  { label: "Platform Settings", href: "/admin", icon: Settings },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardLayout
      title="AnythingLocal Administration"
      roleBadge="Platform Admin"
      navItems={ADMIN_NAV}
    >
      {children}
    </DashboardLayout>
  );
}
