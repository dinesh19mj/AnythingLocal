"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Smartphone } from "lucide-react";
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
import { toast } from "sonner";

export default function LoginPage() {
  const router = useRouter();
  const { setSession } = useAuthStore();
  const [mode, setMode] = React.useState<"otp" | "email">("otp");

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
      const res = await authService.loginWithEmail(values.email, values.password);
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
    <Card className="p-6 sm:p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-extrabold text-foreground">
          Sign in to AnythingLocal
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Access your customer, worker, business, or employer dashboards.
        </p>
      </div>

      {/* Mode Tabs */}
      <div className="mb-6 grid grid-cols-2 rounded-xl border border-border bg-muted/60 p-1">
        <button
          type="button"
          onClick={() => setMode("otp")}
          className={`flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-bold transition-all ${
            mode === "otp"
              ? "bg-card text-primary shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Smartphone className="h-3.5 w-3.5" />
          Mobile OTP
        </button>
        <button
          type="button"
          onClick={() => setMode("email")}
          className={`flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-bold transition-all ${
            mode === "email"
              ? "bg-card text-primary shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Mail className="h-3.5 w-3.5" />
          Email &amp; Password
        </button>
      </div>

      {mode === "otp" ? (
        <form
          onSubmit={phoneForm.handleSubmit(handleOtpRequest)}
          className="space-y-4"
        >
          <div className="space-y-1.5">
            <Label htmlFor="login-phone">Mobile Number</Label>
            <div className="flex">
              <span className="inline-flex items-center rounded-l-lg border border-r-0 border-input bg-muted px-3 text-sm font-semibold text-muted-foreground">
                +91
              </span>
              <Input
                id="login-phone"
                placeholder="9845012345"
                maxLength={10}
                className="rounded-l-none"
                {...phoneForm.register("phone")}
              />
            </div>
            {phoneForm.formState.errors.phone && (
              <p className="text-xs text-destructive">
                {phoneForm.formState.errors.phone.message}
              </p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full"
            size="lg"
            disabled={phoneForm.formState.isSubmitting}
          >
            {phoneForm.formState.isSubmitting ? "Sending OTP..." : "Send OTP"}
          </Button>
        </form>
      ) : (
        <form
          onSubmit={emailForm.handleSubmit(handleEmailLogin)}
          className="space-y-4"
        >
          <div className="space-y-1.5">
            <Label htmlFor="login-email">Email Address</Label>
            <Input
              id="login-email"
              type="email"
              placeholder="you@example.com"
              {...emailForm.register("email")}
            />
            {emailForm.formState.errors.email && (
              <p className="text-xs text-destructive">
                {emailForm.formState.errors.email.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label htmlFor="login-password">Password</Label>
              <Link
                href="/forgot-password"
                className="text-xs font-semibold text-primary hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <Input
              id="login-password"
              type="password"
              placeholder="••••••••"
              {...emailForm.register("password")}
            />
            {emailForm.formState.errors.password && (
              <p className="text-xs text-destructive">
                {emailForm.formState.errors.password.message}
              </p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full"
            size="lg"
            disabled={emailForm.formState.isSubmitting}
          >
            {emailForm.formState.isSubmitting ? "Signing in..." : "Sign In"}
          </Button>

          <p className="rounded-lg bg-muted/60 p-2.5 text-center text-[11px] text-muted-foreground">
            Tip: Use any email with 6+ char password (or include{" "}
            <code className="font-semibold text-foreground">admin</code> in email
            to test Admin Dashboard).
          </p>
        </form>
      )}

      <p className="mt-6 text-center text-sm text-muted-foreground">
        New to AnythingLocal?{" "}
        <Link href="/register" className="font-bold text-primary hover:underline">
          Create an account
        </Link>
      </p>
    </Card>
  );
}
