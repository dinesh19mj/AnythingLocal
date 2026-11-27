"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  Building2,
  ChevronDown,
  HardHat,
  LogOut,
  ShieldCheck,
  User as UserIcon,
} from "lucide-react";
import { useAuthStore } from "@/stores/use-auth-store";
import type { UserRole } from "@/types";
import { getInitials } from "@/lib/utils/cn";
import { toast } from "sonner";

const ROLE_META: Record<
  UserRole,
  { label: string; href: string; icon: React.ComponentType<{ className?: string }> }
> = {
  customer: { label: "Customer", href: "/customer", icon: UserIcon },
  worker: { label: "Worker", href: "/worker", icon: HardHat },
  business: { label: "Business", href: "/business", icon: Building2 },
  employer: { label: "Employer", href: "/employer", icon: Briefcase },
  admin: { label: "Admin", href: "/admin", icon: ShieldCheck },
};

export function ProfileMenu() {
  const router = useRouter();
  const { user, switchRole, logout } = useAuthStore();
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  if (!user) return null;

  const handleRoleSwitch = (role: UserRole) => {
    switchRole(role);
    setOpen(false);
    toast.success(`Switched to ${ROLE_META[role].label} workspace`);
    router.push(ROLE_META[role].href);
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-2.5 py-1.5 text-sm font-semibold transition-colors hover:border-primary/40 hover:bg-accent"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground">
          {getInitials(user.fullName)}
        </span>
        <span className="hidden max-w-[100px] truncate xl:inline">
          {user.fullName.split(" ")[0]}
        </span>
        <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
      </button>

      {open && (
        <div className="absolute right-0 top-[calc(100%+8px)] z-50 w-64 rounded-2xl border border-border bg-card p-2 shadow-elevated">
          <div className="border-b border-border px-3 py-2.5">
            <p className="text-sm font-bold text-foreground">{user.fullName}</p>
            <p className="text-xs text-muted-foreground">{user.email}</p>
          </div>

          <div className="py-2">
            <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Switch Role Dashboard
            </p>
            {user.roles.map((role) => {
              const meta = ROLE_META[role];
              const Icon = meta.icon;
              const active = user.activeRole === role;
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => handleRoleSwitch(role)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors ${
                    active
                      ? "bg-primary/10 font-semibold text-primary"
                      : "text-foreground hover:bg-accent"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Icon className="h-4 w-4" />
                    {meta.label} Dashboard
                  </span>
                  {active && (
                    <span className="h-2 w-2 rounded-full bg-primary" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="border-t border-border pt-1.5">
            <Link
              href="/customer/settings"
              onClick={() => setOpen(false)}
              className="block rounded-xl px-3 py-2 text-sm text-foreground hover:bg-accent"
            >
              Account &amp; Role Settings
            </Link>
            <button
              type="button"
              onClick={() => {
                logout();
                setOpen(false);
                toast.info("Signed out of AnythingLocal");
                router.push("/");
              }}
              className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-destructive hover:bg-destructive/10"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
