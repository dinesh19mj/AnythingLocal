import Link from "next/link";
import { ArrowLeft, CheckCircle2, ShieldCheck, Sparkles, Users } from "lucide-react";
import { BrandLogo } from "@/components/common/brand-logo";
import { ThemeToggle } from "@/components/theme/theme-toggle";

const PREVIEW_AVATARS = [
  { src: "/images/categories/shops.jpg", alt: "Local Shops" },
  { src: "/images/categories/workers.jpg", alt: "Skilled Workers" },
  { src: "/images/categories/home-care.jpg", alt: "Home Services" },
  { src: "/images/categories/construction.jpg", alt: "Construction" },
];

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F5F8F5] lg:bg-background">
      <div className="grid min-h-screen lg:grid-cols-12">
        {/* Desktop Brand Panel */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-brand-teal p-10 text-white lg:col-span-5 lg:flex xl:p-12">
          {/* Atmospheric ambient glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-primary/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-brand-lime/15 blur-3xl"
          />
          {/* Subtle dot-matrix grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Top Logo */}
          <div className="relative z-10 flex items-center justify-between">
            <Link href="/" className="inline-block">
              <BrandLogo variant="dark" height={38} />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-emerald-50 backdrop-blur-sm transition hover:bg-white/15"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Home
            </Link>
          </div>

          {/* Center Pitch */}
          <div className="relative z-10 max-w-md space-y-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-lime/30 bg-brand-lime/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-lime">
              <Sparkles className="h-3.5 w-3.5" />
              Local Ecosystem • Free to Join
            </span>

            <div className="space-y-3">
              <h1 className="text-3xl font-extrabold leading-tight tracking-tight xl:text-4xl">
                Your Local World,{" "}
                <span className="text-brand-lime">One Platform.</span>
              </h1>
              <p className="text-sm leading-relaxed text-emerald-100/85">
                One account unlocks everything — list your local shop, hire
                trusted workers, apply for nearby jobs, or manage project crews
                without juggling separate accounts.
              </p>
            </div>

            <div className="space-y-2.5 pt-1">
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3.5 backdrop-blur-sm">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-lime/15 text-brand-lime">
                  <CheckCircle2 className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-white">
                    Multi-Role Flexibility
                  </p>
                  <p className="mt-0.5 text-[11px] text-emerald-100/75">
                    Switch between Customer, Worker, Business &amp; Employer
                    dashboards anytime.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3.5 backdrop-blur-sm">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-lime/15 text-brand-lime">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-white">
                    Verified Local Trust
                  </p>
                  <p className="mt-0.5 text-[11px] text-emerald-100/75">
                    Transparent wages, authentic neighborhood reviews &amp;
                    instant quotes.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3.5 backdrop-blur-sm">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-lime/15 text-brand-lime">
                  <Users className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-white">
                    Zero-Commission Enquiries
                  </p>
                  <p className="mt-0.5 text-[11px] text-emerald-100/75">
                    Connect directly via call, WhatsApp, or in-app quotations.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Community Strip */}
          <div className="relative z-10 space-y-4">
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 backdrop-blur-sm">
              <div className="flex -space-x-2">
                {PREVIEW_AVATARS.map((item) => (
                  <img
                    key={item.alt}
                    src={item.src}
                    alt={item.alt}
                    className="h-8 w-8 rounded-full border-2 border-brand-teal object-cover"
                  />
                ))}
              </div>
              <div className="text-xs">
                <p className="font-bold text-white">12,400+ Local Pros &amp; Shops</p>
                <p className="text-[11px] text-emerald-100/75">
                  Active across Koramangala, Indiranagar &amp; more
                </p>
              </div>
            </div>

            <p className="text-xs text-emerald-100/55">
              &copy; {new Date().getFullYear()} AnythingLocal. Built for local
              communities.
            </p>
          </div>
        </div>

        {/* Form Panel */}
        <div className="flex flex-col justify-between px-4 py-4 sm:px-8 sm:py-6 lg:col-span-7 lg:px-10 lg:py-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="lg:hidden">
              <BrandLogo height={30} />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 shadow-sm lg:hidden"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Home
            </Link>
            <div className="ml-auto hidden items-center gap-3 lg:flex">
              <ThemeToggle compact />
            </div>
          </div>

          <div className="mx-auto my-3 w-full max-w-[540px] lg:my-6">
            {children}
          </div>

          <div className="pb-2 text-center text-xs text-slate-500 lg:text-muted-foreground">
            Need help?{" "}
            <Link
              href="/contact"
              className="font-semibold text-[#00B83F] hover:underline lg:text-primary"
            >
              Contact Local Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
