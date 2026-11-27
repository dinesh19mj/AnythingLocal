"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, PlusCircle, Store, X } from "lucide-react";
import { BrandLogo } from "@/components/common/brand-logo";
import { LocationSelector } from "@/components/search/location-selector";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { NotificationBell } from "@/components/common/notification-bell";
import { ProfileMenu } from "@/components/common/profile-menu";
import { Button } from "@/components/ui/button";
import { MAIN_NAV_LINKS, MORE_NAV_LINKS } from "@/config/site";
import { useAuthStore } from "@/stores/use-auth-store";
import { cn } from "@/lib/utils/cn";

export function MainHeader() {
  const pathname = usePathname();
  const { isAuthenticated } = useAuthStore();
  const [scrolled, setScrolled] = React.useState(false);
  const [moreOpen, setMoreOpen] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const moreRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-200",
        scrolled
          ? "border-b border-border bg-card/95 shadow-soft backdrop-blur-md"
          : "border-b border-transparent bg-background/85 backdrop-blur-sm"
      )}
    >
      {/* MOBILE TOP BAR (< lg): Logo Left | Location Selector Right */}
      <div className="container flex h-14 items-center justify-between gap-3 lg:hidden">
        <Link href="/" className="flex shrink-0 items-center">
          <BrandLogo variant="auto" height={38} />
        </Link>

        <LocationSelector compact className="rounded-full px-3" />
      </div>

      {/* DESKTOP TOP BAR (>= lg) */}
      <div className="container hidden h-16 items-center justify-between gap-3 lg:flex">
        {/* Left: Logo */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center shrink-0">
            <BrandLogo height={46} />
          </Link>
        </div>

        {/* Center: Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {MAIN_NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-lg px-3 py-2 text-sm font-semibold transition-colors",
                  active
                    ? "text-primary"
                    : "text-foreground/80 hover:bg-accent hover:text-foreground"
                )}
              >
                {item.label}
                {active && (
                  <span className="absolute bottom-0.5 left-3 right-3 h-0.5 rounded-full bg-primary" />
                )}
              </Link>
            );
          })}

          {/* More dropdown */}
          <div ref={moreRef} className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((p) => !p)}
              aria-expanded={moreOpen}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-foreground/80 transition-colors hover:bg-accent hover:text-foreground"
            >
              More
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform",
                  moreOpen && "rotate-180"
                )}
              />
            </button>

            {moreOpen && (
              <div className="absolute left-0 top-[calc(100%+8px)] z-50 w-72 rounded-2xl border border-border bg-card p-2 shadow-elevated">
                {MORE_NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMoreOpen(false)}
                    className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-accent"
                  >
                    <p className="text-sm font-semibold text-foreground">
                      {link.label}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {link.description}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          <LocationSelector compact className="hidden md:inline-flex" />
          <ThemeToggle compact />

          {isAuthenticated ? (
            <>
              <NotificationBell />
              <ProfileMenu />
            </>
          ) : (
            <div className="hidden items-center gap-2 md:flex">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/login">Login</Link>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <Link href="/register?role=business" className="gap-1.5">
                  <Store className="h-3.5 w-3.5 text-primary" />
                  <span className="hidden xl:inline">List Your Business</span>
                  <span className="xl:hidden">List Business</span>
                </Link>
              </Button>
            </div>
          )}

          <Button size="sm" asChild className="hidden sm:inline-flex">
            <Link href="/requirements/new">
              <PlusCircle className="h-4 w-4" />
              Post Requirement
            </Link>
          </Button>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-brand-darkBg/60 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 flex w-80 max-w-[85vw] flex-col border-l border-border bg-card p-5 shadow-elevated">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <BrandLogo height={30} />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="rounded-lg p-1.5 text-muted-foreground hover:bg-accent"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2">
              <LocationSelector className="flex-1 justify-between" />
              <ThemeToggle compact />
            </div>

            <nav className="mt-4 flex-1 space-y-1 overflow-y-auto">
              {[...MAIN_NAV_LINKS, ...MORE_NAV_LINKS].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-foreground hover:bg-accent"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-4 space-y-2 border-t border-border pt-4">
              {!isAuthenticated && (
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" asChild onClick={() => setDrawerOpen(false)}>
                    <Link href="/login">Login</Link>
                  </Button>
                  <Button variant="secondary" asChild onClick={() => setDrawerOpen(false)}>
                    <Link href="/register">Register</Link>
                  </Button>
                </div>
              )}
              <Button className="w-full" asChild onClick={() => setDrawerOpen(false)}>
                <Link href="/requirements/new">Post a Requirement</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
