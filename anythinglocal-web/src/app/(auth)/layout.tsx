import Link from "next/link";
import { CheckCircle2, ShieldCheck, Users } from "lucide-react";
import { BrandLogo } from "@/components/common/brand-logo";
import { ThemeToggle } from "@/components/theme/theme-toggle";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <div className="grid min-h-screen lg:grid-cols-12">
        {/* Brand Panel */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-brand-teal p-10 text-white lg:col-span-5 lg:flex">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-brand-lime/15 blur-3xl"
          />
          <Link href="/" className="relative z-10 inline-block">
            <BrandLogo variant="dark" height={38} />
          </Link>

          <div className="relative z-10 max-w-md space-y-6">
            <h1 className="text-3xl font-extrabold leading-tight">
              Your Local World, <span className="text-brand-lime">One Platform.</span>
            </h1>
            <p className="text-sm leading-relaxed text-emerald-100/85">
              One account unlocks everything — hire trusted workers, list your
              local shop, apply for nearby jobs, or manage project crews without
              creating separate accounts.
            </p>
            <ul className="space-y-3 text-sm text-emerald-50">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-brand-lime" />
                Multi-role account: Customer, Worker, Business &amp; Employer
              </li>
              <li className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-brand-lime" />
                Verified profiles, transparent wages &amp; real reviews
              </li>
              <li className="flex items-center gap-2.5">
                <Users className="h-4 w-4 text-brand-lime" />
                Direct local enquiries &amp; quotation comparisons
              </li>
            </ul>
          </div>

          <p className="relative z-10 text-xs text-emerald-100/60">
            &copy; {new Date().getFullYear()} AnythingLocal. Built for local
            communities.
          </p>
        </div>

        {/* Form Panel */}
        <div className="flex flex-col justify-between p-4 sm:p-8 lg:col-span-7 lg:p-10">
          <div className="flex items-center justify-between">
            <Link href="/" className="lg:hidden">
              <BrandLogo height={28} />
            </Link>
            <div className="ml-auto hidden items-center gap-3 lg:flex">
              <ThemeToggle compact />
            </div>
          </div>

          <div className="mx-auto my-4 w-full max-w-md lg:my-8">{children}</div>

          <div className="pb-2 text-center text-xs text-muted-foreground">
            Need help?{" "}
            <Link href="/contact" className="font-semibold text-primary hover:underline">
              Contact Local Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
