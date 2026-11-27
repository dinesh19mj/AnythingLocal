"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import {
  loginEmailSchema,
  loginPhoneSchema,
  type LoginEmailValues,
  type LoginPhoneValues,
} from "@/lib/validations/schemas";
import { authService } from "@/services/auth.service";
import { useAuthStore } from "@/stores/use-auth-store";
import { cn } from "@/lib/utils/cn";
import { toast } from "sonner";

const ROLE_AVATARS = [
  { src: "/images/roles/customer.svg", alt: "Customer" },
  { src: "/images/roles/worker.svg", alt: "Worker" },
  { src: "/images/categories/shops.jpg", alt: "Business" },
  { src: "/images/roles/employer.svg", alt: "Employer" },
];

export default function LoginPage() {
  const router = useRouter();
  const { setSession } = useAuthStore();
  const [mode, setMode] = React.useState<"otp" | "email">("otp");
  const [showPassword, setShowPassword] = React.useState(false);

  const phoneForm = useForm<LoginPhoneValues>({
    resolver: zodResolver(loginPhoneSchema),
  });

  const emailForm = useForm<LoginEmailValues>({
    resolver: zodResolver(loginEmailSchema),
  });

  const handleOtpRequest = async (values: LoginPhoneValues) => {
    try {
      const res = await authService.requestOtp(values.phone);
      toast.success(res.message, { description: res.otpHint });
      router.push(`/verify-otp?phone=${encodeURIComponent(values.phone)}`);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Could not send OTP. Try again.";
      toast.error(message);
    }
  };

  const handleEmailLogin = async (values: LoginEmailValues) => {
    try {
      const res = await authService.loginWithEmail(
        values.email,
        values.password
      );
      setSession(res.user);
      toast.success(`Welcome back, ${res.user.fullName}!`);
      router.push(`/${res.user.activeRole}`);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Invalid email or password.";
      toast.error(message);
    }
  };

  return (
    <>
      {/* =========================================================
          DEDICATED MOBILE SIGN-IN (< lg) — LIGHT THEME ONLY
         ========================================================= */}
      <div className="space-y-4 lg:hidden">
        {/* Pastel Welcome Hero Banner */}
        <div className="relative overflow-hidden rounded-3xl border border-emerald-200/70 bg-gradient-to-br from-[#E6FAF0] via-[#F4FCF7] to-[#EDF6FF] p-4 shadow-[0_10px_28px_rgba(0,59,53,0.06)]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#008A2F] shadow-sm">
                <Sparkles className="h-3 w-3 text-[#00B83F]" />
                Welcome Back
              </span>
              <h1 className="mt-2.5 text-[22px] font-extrabold leading-tight tracking-tight text-[#062D2B]">
                Sign in to AnythingLocal
              </h1>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Access your customer, worker, business, or employer dashboards.
              </p>
            </div>
          </div>

          <div className="mt-3.5 flex items-center justify-between border-t border-emerald-200/60 pt-3">
            <div className="flex -space-x-2">
              {ROLE_AVATARS.map((item) => (
                <img
                  key={item.alt}
                  src={item.src}
                  alt={item.alt}
                  className="h-8 w-8 rounded-full border-2 border-white object-cover shadow-sm"
                />
              ))}
            </div>
            <span className="text-[11px] font-bold text-[#008A2F]">
              1 account &middot; All roles
            </span>
          </div>
        </div>

        {/* Elevated White Form Card */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-[0_10px_30px_rgba(0,59,53,0.06)]">
          {/* Segmented Mode Switcher */}
          <div className="mb-5 grid grid-cols-2 rounded-2xl border border-slate-200/80 bg-slate-100/80 p-1">
            <button
              type="button"
              onClick={() => setMode("otp")}
              className={cn(
                "flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-extrabold transition-all",
                mode === "otp"
                  ? "bg-white text-[#008A2F] shadow-sm"
                  : "text-slate-500"
              )}
            >
              <Smartphone className="h-3.5 w-3.5" />
              Mobile OTP
            </button>
            <button
              type="button"
              onClick={() => setMode("email")}
              className={cn(
                "flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-extrabold transition-all",
                mode === "email"
                  ? "bg-white text-[#008A2F] shadow-sm"
                  : "text-slate-500"
              )}
            >
              <Mail className="h-3.5 w-3.5" />
              Email Login
            </button>
          </div>

          <AnimatePresence mode="wait">
            {mode === "otp" ? (
              <motion.form
                key="mobile-otp"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.18 }}
                onSubmit={phoneForm.handleSubmit(handleOtpRequest)}
                className="space-y-4"
              >
                <div className="space-y-1.5">
                  <Label
                    htmlFor="m-login-phone"
                    className="text-xs font-bold text-slate-700"
                  >
                    Mobile Number
                  </Label>
                  <div className="flex">
                    <span className="inline-flex items-center rounded-l-xl border border-r-0 border-slate-200 bg-slate-100 px-3.5 text-xs font-extrabold text-slate-600">
                      +91
                    </span>
                    <Input
                      id="m-login-phone"
                      inputMode="numeric"
                      placeholder="9845012345"
                      maxLength={10}
                      className="h-11 rounded-l-none rounded-r-xl border-slate-200 bg-slate-50/70 text-slate-900 placeholder:text-slate-400 focus:bg-white"
                      {...phoneForm.register("phone")}
                    />
                  </div>
                  {phoneForm.formState.errors.phone && (
                    <p className="text-[11px] font-medium text-rose-600">
                      {phoneForm.formState.errors.phone.message}
                    </p>
                  )}
                  <p className="text-[11px] text-slate-500">
                    We&apos;ll send a quick 6-digit verification code via SMS.
                  </p>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="h-12 w-full rounded-2xl bg-gradient-to-r from-[#00B83F] to-[#16A34A] text-sm font-bold text-white shadow-[0_10px_24px_rgba(0,184,63,0.28)] hover:opacity-95"
                  disabled={phoneForm.formState.isSubmitting}
                >
                  {phoneForm.formState.isSubmitting
                    ? "Sending OTP..."
                    : "Send OTP"}
                  {!phoneForm.formState.isSubmitting && (
                    <ArrowRight className="h-4 w-4" />
                  )}
                </Button>
              </motion.form>
            ) : (
              <motion.form
                key="mobile-email"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.18 }}
                onSubmit={emailForm.handleSubmit(handleEmailLogin)}
                className="space-y-4"
              >
                <div className="space-y-1.5">
                  <Label
                    htmlFor="m-login-email"
                    className="text-xs font-bold text-slate-700"
                  >
                    Email Address
                  </Label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <Input
                      id="m-login-email"
                      type="email"
                      placeholder="you@example.com"
                      className="h-11 rounded-xl border-slate-200 bg-slate-50/70 pl-10 text-slate-900 placeholder:text-slate-400 focus:bg-white"
                      {...emailForm.register("email")}
                    />
                  </div>
                  {emailForm.formState.errors.email && (
                    <p className="text-[11px] font-medium text-rose-600">
                      {emailForm.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label
                      htmlFor="m-login-password"
                      className="text-xs font-bold text-slate-700"
                    >
                      Password
                    </Label>
                    <Link
                      href="/forgot-password"
                      className="text-[11px] font-bold text-[#00B83F] hover:underline"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <Input
                      id="m-login-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="h-11 rounded-xl border-slate-200 bg-slate-50/70 pl-10 pr-10 text-slate-900 placeholder:text-slate-400 focus:bg-white"
                      {...emailForm.register("password")}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {emailForm.formState.errors.password && (
                    <p className="text-[11px] font-medium text-rose-600">
                      {emailForm.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="h-12 w-full rounded-2xl bg-gradient-to-r from-[#00B83F] to-[#16A34A] text-sm font-bold text-white shadow-[0_10px_24px_rgba(0,184,63,0.28)] hover:opacity-95"
                  disabled={emailForm.formState.isSubmitting}
                >
                  {emailForm.formState.isSubmitting
                    ? "Signing in..."
                    : "Sign In"}
                  {!emailForm.formState.isSubmitting && (
                    <ArrowRight className="h-4 w-4" />
                  )}
                </Button>

                <p className="rounded-xl bg-[#F5F8F5] p-2.5 text-center text-[11px] text-slate-600">
                  Tip: Use any email with 6+ char password (include{" "}
                  <code className="font-bold text-[#062D2B]">admin</code> to
                  test Admin Dashboard).
                </p>
              </motion.form>
            )}
          </AnimatePresence>

          <p className="mt-4 flex items-center justify-center gap-1.5 border-t border-slate-100 pt-3.5 text-[11px] font-medium text-slate-500">
            <ShieldCheck className="h-3.5 w-3.5 text-[#00B83F]" />
            Secure multi-role account access
          </p>
        </div>

        {/* Bottom Registration Prompt */}
        <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-3.5 text-center shadow-sm">
          <p className="text-xs text-slate-600">
            New to AnythingLocal?{" "}
            <Link
              href="/register"
              className="font-extrabold text-[#00B83F] hover:underline"
            >
              Create an account
            </Link>
          </p>
          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5">
            <Link
              href="/register?role=worker"
              className="rounded-full bg-[#E9F3FF] px-2.5 py-1 text-[10px] font-extrabold text-blue-700"
            >
              Join as Worker
            </Link>
            <Link
              href="/register?role=business"
              className="rounded-full bg-[#E8F8EE] px-2.5 py-1 text-[10px] font-extrabold text-[#008A2F]"
            >
              List Business
            </Link>
            <Link
              href="/register?role=employer"
              className="rounded-full bg-[#FFF7E2] px-2.5 py-1 text-[10px] font-extrabold text-amber-700"
            >
              Hire Crew
            </Link>
          </div>
        </div>
      </div>

      {/* =========================================================
          DESKTOP SIGN-IN STUDIO (>= lg)
         ========================================================= */}
      <Card className="hidden overflow-hidden rounded-3xl border-border/80 bg-card shadow-soft lg:block">
        {/* Top Welcome Banner */}
        <div className="border-b border-border/70 bg-gradient-to-r from-primary/[0.08] via-emerald-500/[0.04] to-transparent px-7 py-6 dark:from-primary/15">
          <div className="flex items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-primary">
                <Sparkles className="h-3 w-3" />
                Welcome Back
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground">
                Sign in to AnythingLocal
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Access your customer, worker, business, or employer dashboards.
              </p>
            </div>

            <div className="flex shrink-0 -space-x-2">
              {ROLE_AVATARS.map((item) => (
                <img
                  key={item.alt}
                  src={item.src}
                  alt={item.alt}
                  className="h-9 w-9 rounded-full border-2 border-card object-cover shadow-sm"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="p-7">
          {/* Mode Tabs */}
          <div className="mb-6 grid grid-cols-2 rounded-2xl border border-border bg-muted/60 p-1">
            <button
              type="button"
              onClick={() => setMode("otp")}
              className={cn(
                "flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-extrabold transition-all",
                mode === "otp"
                  ? "bg-card text-primary shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Smartphone className="h-3.5 w-3.5" />
              Mobile OTP
            </button>
            <button
              type="button"
              onClick={() => setMode("email")}
              className={cn(
                "flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-extrabold transition-all",
                mode === "email"
                  ? "bg-card text-primary shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Mail className="h-3.5 w-3.5" />
              Email &amp; Password
            </button>
          </div>

          <AnimatePresence mode="wait">
            {mode === "otp" ? (
              <motion.form
                key="desktop-otp"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                onSubmit={phoneForm.handleSubmit(handleOtpRequest)}
                className="space-y-4"
              >
                <div className="space-y-1.5">
                  <Label htmlFor="login-phone" className="text-xs font-bold">
                    Mobile Number
                  </Label>
                  <div className="flex">
                    <span className="inline-flex items-center rounded-l-xl border border-r-0 border-input bg-muted/70 px-3.5 text-sm font-bold text-muted-foreground">
                      +91
                    </span>
                    <Input
                      id="login-phone"
                      inputMode="numeric"
                      placeholder="9845012345"
                      maxLength={10}
                      className="h-11 rounded-l-none rounded-r-xl"
                      {...phoneForm.register("phone")}
                    />
                  </div>
                  {phoneForm.formState.errors.phone && (
                    <p className="text-xs text-destructive">
                      {phoneForm.formState.errors.phone.message}
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground">
                    We&apos;ll send a 6-digit one-time password to verify your
                    mobile number.
                  </p>
                </div>

                <Button
                  type="submit"
                  className="h-12 w-full rounded-2xl bg-gradient-to-r from-[#00B83F] to-[#16A34A] text-sm font-bold text-white shadow-[0_10px_24px_rgba(0,184,63,0.24)] hover:opacity-95"
                  size="lg"
                  disabled={phoneForm.formState.isSubmitting}
                >
                  {phoneForm.formState.isSubmitting
                    ? "Sending OTP..."
                    : "Send OTP"}
                  {!phoneForm.formState.isSubmitting && (
                    <ArrowRight className="h-4 w-4" />
                  )}
                </Button>
              </motion.form>
            ) : (
              <motion.form
                key="desktop-email"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                onSubmit={emailForm.handleSubmit(handleEmailLogin)}
                className="space-y-4"
              >
                <div className="space-y-1.5">
                  <Label htmlFor="login-email" className="text-xs font-bold">
                    Email Address
                  </Label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="you@example.com"
                      className="h-11 rounded-xl pl-10"
                      {...emailForm.register("email")}
                    />
                  </div>
                  {emailForm.formState.errors.email && (
                    <p className="text-xs text-destructive">
                      {emailForm.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label
                      htmlFor="login-password"
                      className="text-xs font-bold"
                    >
                      Password
                    </Label>
                    <Link
                      href="/forgot-password"
                      className="text-xs font-bold text-primary hover:underline"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="login-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="h-11 rounded-xl pl-10 pr-10"
                      {...emailForm.register("password")}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {emailForm.formState.errors.password && (
                    <p className="text-xs text-destructive">
                      {emailForm.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="h-12 w-full rounded-2xl bg-gradient-to-r from-[#00B83F] to-[#16A34A] text-sm font-bold text-white shadow-[0_10px_24px_rgba(0,184,63,0.24)] hover:opacity-95"
                  size="lg"
                  disabled={emailForm.formState.isSubmitting}
                >
                  {emailForm.formState.isSubmitting
                    ? "Signing in..."
                    : "Sign In"}
                  {!emailForm.formState.isSubmitting && (
                    <ArrowRight className="h-4 w-4" />
                  )}
                </Button>

                <p className="rounded-xl bg-muted/60 p-2.5 text-center text-[11px] text-muted-foreground">
                  Tip: Use any email with 6+ char password (or include{" "}
                  <code className="font-semibold text-foreground">admin</code>{" "}
                  in email to test Admin Dashboard).
                </p>
              </motion.form>
            )}
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-5 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              Secure multi-role access
            </span>
            <span>
              New here?{" "}
              <Link
                href="/register"
                className="font-bold text-primary hover:underline"
              >
                Create an account
              </Link>
            </span>
          </div>
        </div>
      </Card>
    </>
  );
}
