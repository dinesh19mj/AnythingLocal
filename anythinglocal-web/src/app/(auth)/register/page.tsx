"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  Eye,
  EyeOff,
  HardHat,
  MapPin,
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

const ROLE_OPTIONS = [
  {
    id: "customer" as const,
    label: "Customer",
    shortLabel: "Customer",
    desc: "Find workers, shops & quotes",
    icon: User,
  },
  {
    id: "worker" as const,
    label: "Worker",
    shortLabel: "Worker",
    desc: "Offer skills & apply to jobs",
    icon: HardHat,
  },
  {
    id: "business" as const,
    label: "Business Owner",
    shortLabel: "Business",
    desc: "List shop, products & services",
    icon: Building2,
  },
  {
    id: "employer" as const,
    label: "Contractor / Employer",
    shortLabel: "Employer",
    desc: "Post jobs & hire crews",
    icon: Briefcase,
  },
];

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

  const toggleRole = (roleId: RegisterValues["roles"][number]) => {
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
      {/* DEDICATED MOBILE 2-STEP ONBOARDING (< lg) */}
      <div className="lg:hidden">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {mobileStep === 2 && (
              <button
                type="button"
                onClick={() => setMobileStep(1)}
                aria-label="Back to role selection"
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-border bg-card text-foreground"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <h1 className="text-xl font-extrabold text-foreground">
              {mobileStep === 1 ? "Join AnythingLocal" : "Your Details"}
            </h1>
          </div>
          <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-bold text-primary">
            Step {mobileStep} of 2
          </span>
        </div>

        {/* 2-segment progress bar */}
        <div className="mb-5 grid grid-cols-2 gap-1.5">
          <div className="h-1.5 rounded-full bg-primary" />
          <div
            className={cn(
              "h-1.5 rounded-full transition-colors",
              mobileStep === 2 ? "bg-primary" : "bg-border"
            )}
          />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {mobileStep === 1 ? (
            <>
              <p className="text-xs font-medium text-muted-foreground">
                Select one or more roles for your account:
              </p>

              <div className="grid grid-cols-2 gap-2.5">
                {ROLE_OPTIONS.map(({ id, shortLabel, desc, icon: Icon }) => {
                  const checked = selectedRoles.includes(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => toggleRole(id)}
                      className={cn(
                        "relative flex flex-col items-start rounded-2xl border p-3.5 text-left transition-all active:scale-[0.98]",
                        checked
                          ? "border-primary bg-primary/10 ring-1 ring-primary/20"
                          : "border-border bg-card shadow-soft"
                      )}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span
                          className={cn(
                            "flex h-9 w-9 items-center justify-center rounded-xl",
                            checked
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-muted-foreground"
                          )}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span
                          className={cn(
                            "flex h-5 w-5 items-center justify-center rounded-full border",
                            checked
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border bg-background"
                          )}
                        >
                          {checked && <Check className="h-3 w-3 stroke-[3]" />}
                        </span>
                      </div>

                      <p className="mt-3 text-sm font-extrabold text-foreground">
                        {shortLabel}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                        {desc}
                      </p>
                    </button>
                  );
                })}
              </div>

              {errors.roles && (
                <p className="text-xs text-destructive">
                  {errors.roles.message}
                </p>
              )}

              <Button
                type="button"
                size="lg"
                className="h-12 w-full rounded-2xl text-sm font-bold"
                onClick={handleMobileContinue}
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <>
              <div className="space-y-3.5 rounded-2xl border border-border bg-card p-4 shadow-soft">
                <div className="space-y-1">
                  <Label htmlFor="m-reg-name" className="text-xs font-bold">
                    Full Name
                  </Label>
                  <Input
                    id="m-reg-name"
                    placeholder="e.g. Ramesh Vishwakarma"
                    className="h-11 rounded-xl"
                    {...register("fullName")}
                  />
                  {errors.fullName && (
                    <p className="text-[11px] text-destructive">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1">
                  <Label htmlFor="m-reg-phone" className="text-xs font-bold">
                    Mobile Number
                  </Label>
                  <div className="flex">
                    <span className="inline-flex items-center rounded-l-xl border border-r-0 border-input bg-muted px-3 text-xs font-bold text-muted-foreground">
                      +91
                    </span>
                    <Input
                      id="m-reg-phone"
                      placeholder="10-digit mobile"
                      maxLength={10}
                      className="h-11 rounded-l-none rounded-r-xl"
                      {...register("phone")}
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-[11px] text-destructive">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1">
                  <Label htmlFor="m-reg-email" className="text-xs font-bold">
                    Email
                  </Label>
                  <Input
                    id="m-reg-email"
                    type="email"
                    placeholder="you@example.com"
                    className="h-11 rounded-xl"
                    {...register("email")}
                  />
                  {errors.email && (
                    <p className="text-[11px] text-destructive">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1">
                  <Label htmlFor="m-reg-pass" className="text-xs font-bold">
                    Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="m-reg-pass"
                      type={showPassword ? "text" : "password"}
                      placeholder="Min 8 characters"
                      className="h-11 rounded-xl pr-10"
                      {...register("password")}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-[11px] text-destructive">
                      {errors.password.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1">
                  <Label htmlFor="m-reg-loc" className="text-xs font-bold">
                    Locality
                  </Label>
                  <div className="relative">
                    <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
                    <select
                      id="m-reg-loc"
                      {...register("location")}
                      className="flex h-11 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {POPULAR_LOCATIONS.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="h-12 w-full rounded-2xl text-sm font-bold"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Creating account..." : "Create Account"}
              </Button>
            </>
          )}
        </form>

        <p className="mt-5 text-center text-xs text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="font-bold text-primary hover:underline">
            Sign in
          </Link>
        </p>
      </div>

      {/* DESKTOP VIEW (>= lg) */}
      <Card className="hidden p-6 sm:p-8 lg:block">
        <div className="mb-5">
          <h2 className="text-2xl font-extrabold text-foreground">
            Create your AnythingLocal account
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            One account supports multiple roles — select all that apply to you.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="reg-name">Full Name</Label>
            <Input
              id="reg-name"
              placeholder="e.g. Ramesh Vishwakarma"
              {...register("fullName")}
            />
            {errors.fullName && (
              <p className="text-xs text-destructive">
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="reg-phone">Mobile Number</Label>
              <Input
                id="reg-phone"
                placeholder="10-digit mobile"
                maxLength={10}
                {...register("phone")}
              />
              {errors.phone && (
                <p className="text-xs text-destructive">
                  {errors.phone.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="reg-email">Email</Label>
              <Input
                id="reg-email"
                type="email"
                placeholder="you@example.com"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-xs text-destructive">
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="reg-password">Password</Label>
              <Input
                id="reg-password"
                type="password"
                placeholder="Min 8 characters"
                {...register("password")}
              />
              {errors.password && (
                <p className="text-xs text-destructive">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="reg-location">Locality</Label>
              <select
                id="reg-location"
                {...register("location")}
                className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {POPULAR_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
              {errors.location && (
                <p className="text-xs text-destructive">
                  {errors.location.message}
                </p>
              )}
            </div>
          </div>

          {/* Multi-Role Selection */}
          <div className="space-y-2 pt-1">
            <Label>Choose Your Roles (Select one or more)</Label>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {ROLE_OPTIONS.map(({ id, label, desc, icon: Icon }) => {
                const checked = selectedRoles.includes(id);
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => toggleRole(id)}
                    className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition-all ${
                      checked
                        ? "border-primary bg-primary/10"
                        : "border-border bg-background hover:border-primary/40"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                        checked
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {checked ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Icon className="h-4 w-4" />
                      )}
                    </span>
                    <div>
                      <p className="text-xs font-bold text-foreground">
                        {label}
                      </p>
                      <p className="text-[11px] leading-snug text-muted-foreground">
                        {desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
            {errors.roles && (
              <p className="text-xs text-destructive">{errors.roles.message}</p>
            )}
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Creating account..." : "Create Account"}
          </Button>
        </form>

        <p className="mt-5 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="font-bold text-primary hover:underline">
            Sign in
          </Link>
        </p>
      </Card>
    </>
  );
}

export default function RegisterPage() {
  return (
    <React.Suspense
      fallback={<Card className="p-8 text-center text-sm">Loading...</Card>}
    >
      <RegisterFormInner />
    </React.Suspense>
  );
}
