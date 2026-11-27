"use client";

import {
  Bell,
  Bookmark,
  CalendarCheck,
  FileText,
  LayoutDashboard,
  MessageSquare,
  PlusCircle,
  Settings,
} from "lucide-react";
import {
  DashboardLayout,
  type DashboardNavItem,
} from "@/components/layout/dashboard-layout";

const CUSTOMER_NAV: DashboardNavItem[] = [
  { label: "Dashboard", href: "/customer", icon: LayoutDashboard },
  { label: "Post Requirement", href: "/requirements/new", icon: PlusCircle },
  { label: "Quotations", href: "/customer/quotations", icon: FileText, badge: "3" },
  { label: "My Bookings", href: "/customer/bookings", icon: CalendarCheck },
  { label: "Saved Listings", href: "/workers", icon: Bookmark },
  { label: "Notifications", href: "/notifications", icon: Bell },
  { label: "Account & Roles", href: "/customer/settings", icon: Settings },
  { label: "Enquiries", href: "/customer/quotations", icon: MessageSquare },
];

export default function CustomerDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardLayout
      title="Customer Dashboard"
      roleBadge="Customer Account"
      navItems={CUSTOMER_NAV}
    >
      {children}
    </DashboardLayout>
  );
}
