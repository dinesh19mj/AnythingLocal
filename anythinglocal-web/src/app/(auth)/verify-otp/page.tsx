"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { otpSchema } from "@/lib/validations/schemas";
import { authService } from "@/services/auth.service";
import { useAuthStore } from "@/stores/use-auth-store";
import { toast } from "sonner";

function VerifyOtpInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const phone = searchParams.get("phone") ?? "9845012345";
  const { setSession } = useAuthStore();
  const [cooldown, setCooldown] = React.useState(30);

  React.useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<{ otp: string }>({
    resolver: zodResolver(otpSchema),
  });

  const onSubmit = async (values: { otp: string }) => {
    try {
      const res = await authService.verifyOtp(phone, values.otp);
      setSession(res.user);
      toast.success("Mobile number verified!");
      router.push(`/${res.user.activeRole}`);
    } catch {
      toast.error("Invalid OTP. In local development mode, enter 123456.");
    }
  };

  return (
    <Card className="p-6 sm:p-8">
      <div className="mb-6 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <h2 className="text-2xl font-extrabold text-foreground">
          Verify Mobile Number
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Enter the 6-digit OTP sent to{" "}
          <span className="font-semibold text-foreground">+91 {phone}</span>
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="otp-code">6-Digit OTP</Label>
          <Input
            id="otp-code"
            placeholder="123456"
            maxLength={6}
            className="text-center text-lg font-bold tracking-[0.4em]"
            {...register("otp")}
          />
          {errors.otp && (
            <p className="text-xs text-destructive">{errors.otp.message}</p>
          )}
        </div>

        <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Verifying..." : "Verify & Continue"}
        </Button>

        <p className="rounded-lg bg-muted/60 p-2.5 text-center text-[11px] text-muted-foreground">
          Local Dev OTP: <strong className="text-foreground">123456</strong>
        </p>
      </form>

      <div className="mt-5 flex items-center justify-between text-xs">
        <Link href="/login" className="font-semibold text-muted-foreground hover:text-primary">
          Change number
        </Link>
        <button
          type="button"
          disabled={cooldown > 0}
          onClick={() => {
            setCooldown(30);
            toast.success("OTP resent!");
          }}
          className="font-semibold text-primary disabled:text-muted-foreground"
        >
          {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend OTP"}
        </button>
      </div>
    </Card>
  );
}

export default function VerifyOtpPage() {
  return (
    <React.Suspense fallback={<Card className="p-8 text-center text-sm">Loading...</Card>}>
      <VerifyOtpInner />
    </React.Suspense>
  );
}
