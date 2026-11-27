"use client";

import {
  Briefcase,
  CreditCard,
  FolderKanban,
  LayoutDashboard,
  PlusCircle,
  Search,
  UserCheck,
  Users,
} from "lucide-react";
import {
  DashboardLayout,
  type DashboardNavItem,
} from "@/components/layout/dashboard-layout";

const EMPLOYER_NAV: DashboardNavItem[] = [
  { label: "Employer Overview", href: "/employer", icon: LayoutDashboard },
  { label: "Post Workforce Job", href: "/jobs/post", icon: PlusCircle },
  { label: "Active Projects", href: "/employer", icon: FolderKanban, badge: "3" },
  { label: "Worker Search", href: "/workers", icon: Search },
  { label: "Applications", href: "/employer", icon: Users, badge: "18" },
  { label: "Shortlisted", href: "/employer", icon: UserCheck },
  { label: "Job Listings", href: "/jobs", icon: Briefcase },
  { label: "Employer Plans", href: "/subscriptions", icon: CreditCard },
];

export default function EmployerDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardLayout
      title="Employer & Contractor Dashboard"
      roleBadge="Verified Contractor"
      navItems={EMPLOYER_NAV}
    >
      {children}
    </DashboardLayout>
  );
}
