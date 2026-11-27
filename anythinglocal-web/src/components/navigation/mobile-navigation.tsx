"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Home, Search, Store, User } from "lucide-react";
import { useAuthStore } from "@/stores/use-auth-store";
import { cn } from "@/lib/utils/cn";

export function MobileNavigation() {
  const pathname = usePathname();
  const { isAuthenticated, user } = useAuthStore();
  const prefersReduced = useReducedMotion();

  const accountHref = isAuthenticated
    ? `/${user?.activeRole ?? "customer"}`
    : "/login";

  const isPostActive = pathname.startsWith("/requirements/new");

  const navItems = [
    { label: "Home", href: "/", icon: Home },
    { label: "Search", href: "/search", icon: Search },
    { label: "Business", href: "/businesses", icon: Store },
    { label: "Account", href: accountHref, icon: User },
  ];

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 bg-gradient-to-t from-background/95 via-background/55 to-transparent px-4 pt-5 pb-[max(0.85rem,env(safe-area-inset-bottom))] lg:hidden">
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        {/* Main 4-Tab Frosted Glass Pill */}
        <nav
          aria-label="Mobile bottom navigation"
          className="pointer-events-auto grid h-[58px] flex-1 grid-cols-4 items-center rounded-full border border-white/85 bg-card/92 p-1.5 shadow-[0_14px_34px_-10px_rgba(0,59,53,0.18),0_2px_8px_-2px_rgba(0,59,53,0.06)] ring-1 ring-border/70 backdrop-blur-xl dark:border-white/10 dark:bg-[#0C312E]/92 dark:ring-brand-borderDark"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "relative flex h-full flex-col items-center justify-center gap-1 rounded-full text-[10px] transition-colors active:scale-95",
                  active
                    ? "font-extrabold text-primary"
                    : "font-semibold text-muted-foreground hover:text-foreground"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="mobile-split-nav-pill"
                    transition={{ type: "spring", stiffness: 440, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-primary/10 ring-1 ring-inset ring-primary/15 dark:bg-primary/20 dark:ring-primary/25"
                  />
                )}
                <Icon
                  className={cn(
                    "relative z-10 h-[18px] w-[18px] transition-transform duration-150",
                    active ? "scale-105 stroke-[2.4]" : "stroke-[1.9]"
                  )}
                />
                <span className="relative z-10 leading-none tracking-tight">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Detached Circular Post Need FAB with Animated 3D Megaphone */}
        <motion.div
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", stiffness: 420, damping: 24 }}
          className="pointer-events-auto relative shrink-0"
        >
          {/* Soft expanding emerald pulse halo */}
          {!prefersReduced && (
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full border-2 border-primary/50 bg-primary/10"
              animate={{ scale: [1, 1.28], opacity: [0.55, 0] }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                repeatDelay: 1.2,
                ease: "easeOut",
              }}
            />
          )}

          <Link
            href="/requirements/new"
            aria-label="Post a Requirement"
            className={cn(
              "relative flex h-[58px] w-[58px] items-center justify-center overflow-hidden rounded-full border-[3.5px] border-primary bg-gradient-to-b from-white via-[#ECFCF2] to-[#C4F4D6] shadow-[0_10px_24px_-4px_rgba(0,184,63,0.42),inset_0_3px_5px_rgba(255,255,255,0.95),inset_0_-4px_6px_rgba(0,184,63,0.2)] dark:border-brand-green dark:from-[#165249] dark:via-[#0E3A33] dark:to-[#07221E]",
              isPostActive &&
                "ring-2 ring-brand-lime ring-offset-2 ring-offset-background"
            )}
          >
            {/* Top specular glass highlight */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-2 right-2 top-1 h-3.5 rounded-full bg-gradient-to-b from-white/85 to-transparent dark:from-white/20"
            />
            <motion.img
              src="/images/actions/post-need-fab.svg"
              alt="Post Need"
              className="relative z-10 h-9 w-9 object-contain drop-shadow-[0_3px_4px_rgba(0,59,53,0.3)]"
              animate={
                prefersReduced
                  ? undefined
                  : {
                      rotate: [0, -10, 8, -5, 0],
                      scale: [1, 1.08, 1.04, 1.06, 1],
                    }
              }
              transition={{
                duration: 0.9,
                repeat: Infinity,
                repeatDelay: 2.7,
                ease: "easeInOut",
              }}
            />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
