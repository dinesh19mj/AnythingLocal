"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  ChevronDown,
  Eye,
  EyeOff,
  HardHat,
  Lock,
  Mail,
  MapPin,
  Pencil,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { registerSchema, type RegisterValues } from "@/lib/validations/schemas";
import { authService } from "@/services/auth.service";
import { useAuthStore } from "@/stores/use-auth-store";
import { POPULAR_LOCATIONS } from "@/config/site";
import { cn } from "@/lib/utils/cn";
import { toast } from "sonner";

type RoleId = RegisterValues["roles"][number];

const ROLE_OPTIONS: Array<{
  id: RoleId;
  label: string;
  shortLabel: string;
  desc: string;
  image: string;
  accentBg: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: "customer",
    label: "Customer",
    shortLabel: "Customer",
    desc: "Hire workers, shops & quotes",
    image: "/images/roles/customer.svg",
    accentBg: "bg-[#E8F8EE]",
    icon: User,
  },
  {
    id: "worker",
    label: "Skilled Worker",
    shortLabel: "Worker",
    desc: "Offer skills & apply to jobs",
    image: "/images/roles/worker.svg",
    accentBg: "bg-[#E9F3FF]",
    icon: HardHat,
  },
  {
    id: "business",
    label: "Business Owner",
    shortLabel: "Business",
    desc: "List shop, catalog & services",
    image: "/images/categories/shops.jpg",
    accentBg: "bg-[#FFF0EE]",
    icon: Building2,
  },
  {
    id: "employer",
    label: "Contractor / Employer",
    shortLabel: "Employer",
    desc: "Post jobs & hire local crews",
    image: "/images/roles/employer.svg",
    accentBg: "bg-[#FFF7E2]",
    icon: Briefcase,
  },
];

function getPasswordStrength(password: string) {
  if (!password) return { score: 0, label: "", barClass: "bg-slate-200", textClass: "text-slate-400" };
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password) || password.length >= 12) score += 1;

  if (score <= 1) {
    return { score: 1, label: "Weak", barClass: "bg-rose-500", textClass: "text-rose-600" };
  }
  if (score === 2) {
    return { score: 2, label: "Fair", barClass: "bg-amber-500", textClass: "text-amber-600" };
  }
  if (score === 3) {
    return { score: 3, label: "Good", barClass: "bg-emerald-500", textClass: "text-emerald-600" };
  }
  return { score: 4, label: "Strong", barClass: "bg-[#00B83F]", textClass: "text-[#008A2F]" };
}

function RegisterFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setSession } = useAuthStore();
  const [mobileStep, setMobileStep] = React.useState<1 | 2>(1);
  const [showPassword, setShowPassword] = React.useState(false);

  const initialRole = searchParams.get("role");
  const defaultRoles: RegisterValues["roles"] =
    initialRole === "business" ||
    initialRole === "worker" ||
    initialRole === "employer"
      ? [initialRole]
      : ["customer"];

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      location: POPULAR_LOCATIONS[0],
      roles: defaultRoles,
    },
  });

  const selectedRoles = watch("roles") ?? [];
  const passwordValue = watch("password") ?? "";
  const strength = getPasswordStrength(passwordValue);

  const isBusinessSelected = selectedRoles.includes("business");
  const isWorkerSelected = selectedRoles.includes("worker");
  const isEmployerSelected = selectedRoles.includes("employer");

  const heroMeta = React.useMemo(() => {
    if (isBusinessSelected) {
      return {
        badge: "Business Onboarding",
        title: "List Your Business Free",
        subtitle: "Get a storefront, showcase services & receive direct local leads.",
        cta: "Launch Business Account",
        illustration: "/images/actions/list-business.svg",
        bannerGradient: "from-[#E8F4FF] via-[#F3F9FF] to-[#E7F9EE]",
      };
    }
    if (isWorkerSelected) {
      return {
        badge: "Skilled Pro Profile",
        title: "Start Getting Local Work",
        subtitle: "Showcase your craft, set transparent wages & apply nearby.",
        cta: "Create Worker Account",
        illustration: "/images/actions/post-need.svg",
        bannerGradient: "from-[#E6F9EE] via-[#F2FCF6] to-[#EBF5FF]",
      };
    }
    if (isEmployerSelected) {
      return {
        badge: "Employer & Crew Hiring",
        title: "Hire Verified Local Crews",
        subtitle: "Post project jobs & connect with trusted workers in minutes.",
        cta: "Create Employer Account",
        illustration: "/images/actions/post-need.svg",
        bannerGradient: "from-[#FFF8E6] via-[#FFFDF5] to-[#E8F9EE]",
      };
    }
    return {
      badge: "Multi-Role Account",
      title: "Join AnythingLocal",
      subtitle: "One account to hire pros, explore shops, or offer your services.",
      cta: "Create Account",
      illustration: "/images/actions/post-need.svg",
      bannerGradient: "from-[#E6F9EE] via-[#F4FCF7] to-[#FFFDF5]",
    };
  }, [isBusinessSelected, isWorkerSelected, isEmployerSelected]);

  const toggleRole = (roleId: RoleId) => {
    const next = selectedRoles.includes(roleId)
      ? selectedRoles.filter((r) => r !== roleId)
      : [...selectedRoles, roleId];
    setValue("roles", next, { shouldValidate: true });
  };

  const handleMobileContinue = async () => {
    const ok = await trigger(["roles"]);
    if (ok) {
      setMobileStep(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const onSubmit = async (values: RegisterValues) => {
    try {
      const res = await authService.register(values);
      setSession(res.user);
      toast.success("Account created successfully!", {
        description: "You can switch or add more roles anytime from Settings.",
      });
      router.push(`/${res.user.activeRole}`);
    } catch (err: unknown) {
      toast.error(
        err instanceof Error ? err.message : "Registration failed. Try again."
      );
    }
  };

  return (
    <>
      {/* =========================================================
          DEDICATED MOBILE 2-STEP ONBOARDING (< lg) — LIGHT THEME ONLY
         ========================================================= */}
      <div className="lg:hidden">
        {/* Stylish Pastel Hero Banner */}
        <div
          className={cn(
            "relative mb-4 overflow-hidden rounded-3xl border border-emerald-200/70 bg-gradient-to-br p-4 shadow-[0_10px_28px_rgba(0,59,53,0.06)]",
            heroMeta.bannerGradient
          )}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                {mobileStep === 2 && (
                  <button
                    type="button"
                    onClick={() => setMobileStep(1)}
                    aria-label="Back to role selection"
                    className="flex h-7 w-7 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm active:scale-95"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                )}
                <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#008A2F] shadow-sm">
                  <Sparkles className="h-3 w-3 text-[#00B83F]" />
                  {heroMeta.badge}
                </span>
              </div>

              <h1 className="mt-2.5 text-[21px] font-extrabold leading-tight tracking-tight text-[#062D2B]">
                {mobileStep === 1 ? heroMeta.title : "Almost There!"}
              </h1>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {mobileStep === 1
                  ? heroMeta.subtitle
                  : "Enter your details to activate your AnythingLocal account."}
              </p>
            </div>

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/80 bg-white/85 p-2 shadow-sm">
              <img
                src={heroMeta.illustration}
                alt={heroMeta.title}
                className="h-12 w-12 object-contain"
              />
            </div>
          </div>

          {/* Animated Step Track */}
          <div className="mt-4 flex items-center gap-2.5">
            <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/80">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#00B83F] to-[#20C957]"
                initial={false}
                animate={{ width: mobileStep === 1 ? "50%" : "100%" }}
                transition={{ type: "spring", stiffness: 320, damping: 28 }}
              />
            </div>
            <span className="shrink-0 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-[#008A2F]">
              Step {mobileStep}/2
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <AnimatePresence mode="wait">
            {mobileStep === 1 ? (
              <motion.div
                key="mobile-step-1"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between px-0.5">
                  <p className="text-xs font-bold text-slate-700">
                    Choose your account role(s)
                  </p>
                  <span className="text-[11px] font-semibold text-slate-500">
                    {selectedRoles.length} selected
                  </span>
                </div>

                {/* 2x2 3D-Illustrated Role Cards */}
                <div className="grid grid-cols-2 gap-3">
                  {ROLE_OPTIONS.map(({ id, shortLabel, desc, image, accentBg }) => {
                    const checked = selectedRoles.includes(id);
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => toggleRole(id)}
                        className={cn(
                          "group relative flex flex-col items-start rounded-3xl border p-3.5 text-left transition-all active:scale-[0.98]",
                          checked
                            ? "border-[#00B83F] bg-[#F1FBF4] shadow-[0_8px_24px_rgba(0,184,63,0.14)] ring-2 ring-[#00B83F]/20"
                            : "border-slate-200/90 bg-white shadow-[0_6px_20px_rgba(0,59,53,0.04)]"
                        )}
                      >
                        {/* Check badge */}
                        <span
                          className={cn(
                            "absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full border transition-all",
                            checked
                              ? "border-[#00B83F] bg-[#00B83F] text-white shadow-sm"
                              : "border-slate-300 bg-white"
                          )}
                        >
                          {checked && <Check className="h-3 w-3 stroke-[3]" />}
                        </span>

                        {/* 3D Dome Thumbnail */}
                        <div
                          className={cn(
                            "h-14 w-14 overflow-hidden rounded-b-xl rounded-t-full p-0.5 shadow-sm ring-1 ring-black/[0.04]",
                            accentBg
                          )}
                        >
                          <img
                            src={image}
                            alt={shortLabel}
                            className="h-full w-full rounded-b-lg rounded-t-full object-cover"
                          />
                        </div>

                        <p className="mt-3 text-sm font-extrabold text-[#062D2B]">
                          {shortLabel}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-snug text-slate-500">
                          {desc}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {errors.roles && (
                  <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-medium text-rose-600">
                    {errors.roles.message}
                  </p>
                )}

                <div className="rounded-2xl border border-emerald-200/60 bg-white/90 px-3.5 py-2.5 text-[11px] text-slate-600 shadow-sm">
                  <span className="font-bold text-[#008A2F]">Multi-role ready:</span>{" "}
                  You can select more than one role now or add roles later in Settings.
                </div>

                <Button
                  type="button"
                  size="lg"
                  className="h-12 w-full rounded-2xl bg-gradient-to-r from-[#00B83F] to-[#16A34A] text-sm font-bold text-white shadow-[0_10px_24px_rgba(0,184,63,0.28)] hover:opacity-95"
                  onClick={handleMobileContinue}
                >
                  Continue to Details
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="mobile-step-2"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {/* Selected Roles Editable Summary Strip */}
                <div className="flex items-center justify-between gap-2 rounded-2xl border border-emerald-200/80 bg-[#F1FBF4] px-3.5 py-2.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-bold text-slate-500">
                      Roles:
                    </span>
                    {selectedRoles.map((roleId) => {
                      const role = ROLE_OPTIONS.find((r) => r.id === roleId);
                      return (
                        <span
                          key={roleId}
                          className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#008A2F] shadow-sm ring-1 ring-emerald-200"
                        >
                          <Check className="h-2.5 w-2.5 stroke-[3]" />
                          {role?.shortLabel ?? roleId}
                        </span>
                      );
                    })}
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileStep(1)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-slate-600 shadow-sm ring-1 ring-slate-200 active:scale-95"
                  >
                    <Pencil className="h-2.5 w-2.5" />
                    Edit
                  </button>
                </div>

                {/* Elevated White Form Card */}
                <div className="space-y-3.5 rounded-3xl border border-slate-200/80 bg-white p-4 shadow-[0_10px_30px_rgba(0,59,53,0.06)]">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="m-reg-name"
                      className="text-xs font-bold text-slate-700"
                    >
                      {isBusinessSelected ? "Owner / Full Name" : "Full Name"}
                    </Label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <Input
                        id="m-reg-name"
                        placeholder="e.g. Ramesh Vishwakarma"
                        className="h-11 rounded-xl border-slate-200 bg-slate-50/70 pl-10 text-slate-900 placeholder:text-slate-400 focus:bg-white"
                        {...register("fullName")}
                      />
                    </div>
                    {errors.fullName && (
                      <p className="text-[11px] font-medium text-rose-600">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  {/* Mobile Number */}
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="m-reg-phone"
                      className="text-xs font-bold text-slate-700"
                    >
                      Mobile Number
                    </Label>
                    <div className="flex">
                      <span className="inline-flex items-center rounded-l-xl border border-r-0 border-slate-200 bg-slate-100 px-3 text-xs font-extrabold text-slate-600">
                        +91
                      </span>
                      <Input
                        id="m-reg-phone"
                        inputMode="numeric"
                        placeholder="10-digit mobile number"
                        maxLength={10}
                        className="h-11 rounded-l-none rounded-r-xl border-slate-200 bg-slate-50/70 text-slate-900 placeholder:text-slate-400 focus:bg-white"
                        {...register("phone")}
                      />
                    </div>
                    {errors.phone && (
                      <p className="text-[11px] font-medium text-rose-600">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="m-reg-email"
                      className="text-xs font-bold text-slate-700"
                    >
                      Email Address
                    </Label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <Input
                        id="m-reg-email"
                        type="email"
                        placeholder="you@example.com"
                        className="h-11 rounded-xl border-slate-200 bg-slate-50/70 pl-10 text-slate-900 placeholder:text-slate-400 focus:bg-white"
                        {...register("email")}
                      />
                    </div>
                    {errors.email && (
                      <p className="text-[11px] font-medium text-rose-600">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  {/* Password + Strength Meter */}
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="m-reg-pass"
                      className="text-xs font-bold text-slate-700"
                    >
                      Create Password
                    </Label>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <Input
                        id="m-reg-pass"
                        type={showPassword ? "text" : "password"}
                        placeholder="Min 8 characters"
                        className="h-11 rounded-xl border-slate-200 bg-slate-50/70 pl-10 pr-10 text-slate-900 placeholder:text-slate-400 focus:bg-white"
                        {...register("password")}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((s) => !s)}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                    {passwordValue.length > 0 && (
                      <div className="flex items-center gap-2 pt-0.5">
                        <div className="grid flex-1 grid-cols-4 gap-1">
                          {[1, 2, 3, 4].map((lvl) => (
                            <span
                              key={lvl}
                              className={cn(
                                "h-1 rounded-full transition-colors",
                                lvl <= strength.score
                                  ? strength.barClass
                                  : "bg-slate-200"
                              )}
                            />
                          ))}
                        </div>
                        <span
                          className={cn(
                            "text-[10px] font-bold",
                            strength.textClass
                          )}
                        >
                          {strength.label}
                        </span>
                      </div>
                    )}
                    {errors.password && (
                      <p className="text-[11px] font-medium text-rose-600">
                        {errors.password.message}
                      </p>
                    )}
                  </div>

                  {/* Locality */}
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="m-reg-loc"
                      className="text-xs font-bold text-slate-700"
                    >
                      Primary Locality
                    </Label>
                    <div className="relative">
                      <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#00B83F]" />
                      <select
                        id="m-reg-loc"
                        {...register("location")}
                        className="flex h-11 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-9 text-sm font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00B83F]/30"
                      >
                        {POPULAR_LOCATIONS.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    </div>
                  </div>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="h-12 w-full rounded-2xl bg-gradient-to-r from-[#00B83F] to-[#16A34A] text-sm font-bold text-white shadow-[0_10px_24px_rgba(0,184,63,0.28)] hover:opacity-95"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Creating account..." : heroMeta.cta}
                  {!isSubmitting && <ArrowRight className="h-4 w-4" />}
                </Button>

                <p className="flex items-center justify-center gap-1.5 text-[11px] font-medium text-slate-500">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#00B83F]" />
                  100% Free • No hidden fees • Switch roles anytime
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </form>

        <p className="mt-5 text-center text-xs text-slate-500">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-extrabold text-[#00B83F] hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>

      {/* =========================================================
          DESKTOP VIEW (>= lg) — MODERN ONBOARDING STUDIO CARD
         ========================================================= */}
      <Card className="hidden overflow-hidden rounded-3xl border-border/80 bg-card shadow-soft lg:block">
        {/* Dynamic Top Onboarding Header Banner */}
        <div className="relative overflow-hidden border-b border-border/70 bg-gradient-to-r from-primary/[0.08] via-emerald-500/[0.04] to-transparent px-7 py-5 dark:from-primary/15 dark:via-emerald-500/5">
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-primary">
                <Sparkles className="h-3 w-3" />
                {heroMeta.badge}
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground">
                {heroMeta.title}
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {heroMeta.subtitle}
              </p>
            </div>

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-border/60 bg-background/90 p-2 shadow-sm">
              <img
                src={heroMeta.illustration}
                alt={heroMeta.title}
                className="h-12 w-12 object-contain"
              />
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 p-7">
          {/* Section 1: Visual 3D Role Selector */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-muted-foreground">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/15 text-[10px] font-extrabold text-primary">
                  1
                </span>
                Choose Your Roles
              </Label>
              <span className="text-[11px] font-semibold text-muted-foreground">
                Select one or more ({selectedRoles.length} active)
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {ROLE_OPTIONS.map(({ id, label, desc, image, accentBg }) => {
                const checked = selectedRoles.includes(id);
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => toggleRole(id)}
                    className={cn(
                      "group relative flex items-center gap-3 rounded-2xl border p-2.5 text-left transition-all",
                      checked
                        ? "border-primary bg-primary/[0.08] shadow-sm ring-1 ring-primary/25"
                        : "border-border/80 bg-background/60 hover:border-primary/40 hover:bg-muted/30"
                    )}
                  >
                    <div
                      className={cn(
                        "h-11 w-11 shrink-0 overflow-hidden rounded-b-lg rounded-t-full p-0.5 ring-1 ring-black/[0.05]",
                        accentBg
                      )}
                    >
                      <img
                        src={image}
                        alt={label}
                        className="h-full w-full rounded-b-md rounded-t-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1 pr-5">
                      <p className="truncate text-xs font-extrabold text-foreground">
                        {label}
                      </p>
                      <p className="mt-0.5 line-clamp-1 text-[11px] text-muted-foreground">
                        {desc}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "absolute right-2.5 top-2.5 flex h-5 w-5 items-center justify-center rounded-full border transition-all",
                        checked
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background"
                      )}
                    >
                      {checked && <Check className="h-3 w-3 stroke-[3]" />}
                    </span>
                  </button>
                );
              })}
            </div>
            {errors.roles && (
              <p className="text-xs font-medium text-destructive">
                {errors.roles.message}
              </p>
            )}
          </div>

          {/* Divider + Section 2 */}
          <div className="space-y-4 border-t border-border/70 pt-5">
            <Label className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-muted-foreground">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/15 text-[10px] font-extrabold text-primary">
                2
              </span>
              Account Details
            </Label>

            {/* Full Name */}
            <div className="space-y-1.5">
              <Label htmlFor="reg-name" className="text-xs font-bold">
                {isBusinessSelected ? "Owner / Full Name" : "Full Name"}
              </Label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="reg-name"
                  placeholder="e.g. Ramesh Vishwakarma"
                  className="h-10 rounded-xl pl-9"
                  {...register("fullName")}
                />
              </div>
              {errors.fullName && (
                <p className="text-xs text-destructive">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            {/* Phone + Email */}
            <div className="grid grid-cols-2 gap-3.5">
              <div className="space-y-1.5">
                <Label htmlFor="reg-phone" className="text-xs font-bold">
                  Mobile Number
                </Label>
                <div className="flex">
                  <span className="inline-flex items-center rounded-l-xl border border-r-0 border-input bg-muted/70 px-2.5 text-xs font-bold text-muted-foreground">
                    +91
                  </span>
                  <Input
                    id="reg-phone"
                    inputMode="numeric"
                    placeholder="10-digit mobile"
                    maxLength={10}
                    className="h-10 rounded-l-none rounded-r-xl"
                    {...register("phone")}
                  />
                </div>
                {errors.phone && (
                  <p className="text-xs text-destructive">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="reg-email" className="text-xs font-bold">
                  Email Address
                </Label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="reg-email"
                    type="email"
                    placeholder="you@example.com"
                    className="h-10 rounded-xl pl-9"
                    {...register("email")}
                  />
                </div>
                {errors.email && (
                  <p className="text-xs text-destructive">
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>

            {/* Password + Locality */}
            <div className="grid grid-cols-2 gap-3.5">
              <div className="space-y-1.5">
                <Label htmlFor="reg-password" className="text-xs font-bold">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="reg-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Min 8 characters"
                    className="h-10 rounded-xl pl-9 pr-9"
                    {...register("password")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {passwordValue.length > 0 && (
                  <div className="flex items-center gap-2 pt-0.5">
                    <div className="grid flex-1 grid-cols-4 gap-1">
                      {[1, 2, 3, 4].map((lvl) => (
                        <span
                          key={lvl}
                          className={cn(
                            "h-1 rounded-full transition-colors",
                            lvl <= strength.score
                              ? strength.barClass
                              : "bg-muted"
                          )}
                        />
                      ))}
                    </div>
                    <span
                      className={cn("text-[10px] font-bold", strength.textClass)}
                    >
                      {strength.label}
                    </span>
                  </div>
                )}
                {errors.password && (
                  <p className="text-xs text-destructive">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="reg-location" className="text-xs font-bold">
                  Primary Locality
                </Label>
                <div className="relative">
                  <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
                  <select
                    id="reg-location"
                    {...register("location")}
                    className="flex h-10 w-full appearance-none rounded-xl border border-input bg-background pl-9 pr-8 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {POPULAR_LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                </div>
                {errors.location && (
                  <p className="text-xs text-destructive">
                    {errors.location.message}
                  </p>
                )}
              </div>
            </div>
          </div>

          <Button
            type="submit"
            size="lg"
            className="h-12 w-full rounded-2xl bg-gradient-to-r from-[#00B83F] to-[#16A34A] text-sm font-bold text-white shadow-[0_10px_24px_rgba(0,184,63,0.24)] hover:opacity-95"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Creating account..." : heroMeta.cta}
            {!isSubmitting && <ArrowRight className="h-4 w-4" />}
          </Button>

          <div className="flex items-center justify-between pt-1 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              Free forever • Switch roles anytime
            </span>
            <span>
              Have an account?{" "}
              <Link
                href="/login"
                className="font-bold text-primary hover:underline"
              >
                Sign in
              </Link>
            </span>
          </div>
        </form>
      </Card>
    </>
  );
}

export default function RegisterPage() {
  return (
    <React.Suspense
      fallback={
        <Card className="rounded-3xl p-8 text-center text-sm text-muted-foreground">
          Loading registration...
        </Card>
      }
    >
      <RegisterFormInner />
    </React.Suspense>
  );
}
