"use client";

import Link from "next/link";
import { Briefcase, Building2, CheckCircle2, HardHat, User } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuthStore } from "@/stores/use-auth-store";
import type { UserRole } from "@/types";
import { toast } from "sonner";

const MANAGEABLE_ROLES: Array<{
  role: UserRole;
  title: string;
  desc: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    role: "customer",
    title: "Customer Role",
    desc: "Post requirements, compare quotes & book local services.",
    href: "/customer",
    icon: User,
  },
  {
    role: "worker",
    title: "Worker Role",
    desc: "Publish your skills, daily wage, portfolio & apply for local jobs.",
    href: "/worker",
    icon: HardHat,
  },
  {
    role: "business",
    title: "Business Owner Role",
    desc: "Manage storefront, products, customer enquiries & promotions.",
    href: "/business",
    icon: Building2,
  },
  {
    role: "employer",
    title: "Contractor / Employer Role",
    desc: "Create projects, post workforce requirements & hire teams.",
    href: "/employer",
    icon: Briefcase,
  },
];

export default function CustomerSettingsPage() {
  const { user, enableRole } = useAuthStore();

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold">Account &amp; Multi-Role Settings</h2>
        <p className="text-sm text-muted-foreground">
          Enable additional roles on your single AnythingLocal account — for
          example, a carpenter who also runs a furniture shop.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {MANAGEABLE_ROLES.map(({ role, title, desc, href, icon: Icon }) => {
          const enabled = user?.roles.includes(role) ?? role === "customer";
          return (
            <Card key={role} className="flex flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  {enabled ? (
                    <Badge variant="success" className="gap-1">
                      <CheckCircle2 className="h-3 w-3" /> Enabled
                    </Badge>
                  ) : (
                    <Badge variant="secondary">Not Enabled</Badge>
                  )}
                </div>
                <h3 className="mt-3 text-base font-bold">{title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{desc}</p>
              </div>

              <div className="mt-4">
                {enabled ? (
                  <Button variant="outline" size="sm" className="w-full" asChild>
                    <Link href={href}>Open Dashboard</Link>
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    className="w-full"
                    onClick={() => {
                      enableRole(role);
                      toast.success(`${title} enabled on your account!`);
                    }}
                  >
                    Enable {title}
                  </Button>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
