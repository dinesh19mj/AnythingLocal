"use client";

import {
  Bell,
  Briefcase,
  Calendar,
  CreditCard,
  Hammer,
  LayoutDashboard,
  Star,
  UserCheck,
} from "lucide-react";
import {
  DashboardLayout,
  type DashboardNavItem,
} from "@/components/layout/dashboard-layout";

const WORKER_NAV: DashboardNavItem[] = [
  { label: "Worker Dashboard", href: "/worker", icon: LayoutDashboard },
  { label: "Nearby Jobs", href: "/jobs", icon: Briefcase, badge: "5" },
  { label: "Skills & Wage", href: "/worker", icon: Hammer },
  { label: "Availability", href: "/worker", icon: Calendar },
  { label: "Public Profile", href: "/workers/ramesh-vishwakarma-carpenter", icon: UserCheck },
  { label: "Reviews", href: "/worker", icon: Star },
  { label: "Subscription", href: "/subscriptions", icon: CreditCard },
  { label: "Notifications", href: "/notifications", icon: Bell },
];

export default function WorkerDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardLayout
      title="Worker Workspace"
      roleBadge="Verified Skilled Worker"
      navItems={WORKER_NAV}
    >
      {children}
    </DashboardLayout>
  );
}
