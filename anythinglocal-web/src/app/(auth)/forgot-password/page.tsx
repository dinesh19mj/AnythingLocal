"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { authService } from "@/services/auth.service";
import { toast } from "sonner";

export default function ForgotPasswordPage() {
  const [email, setEmail] = React.useState("");
  const [sent, setSent] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setLoading(true);
    try {
      await authService.requestPasswordReset(email);
      setSent(true);
      toast.success("Reset instructions sent!");
    } catch {
      toast.error("Unable to send reset link right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-6 sm:p-8">
      {sent ? (
        <div className="space-y-4 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h2 className="text-xl font-extrabold">Check your email</h2>
          <p className="text-sm text-muted-foreground">
            We sent password reset instructions to{" "}
            <span className="font-semibold text-foreground">{email}</span>.
          </p>
          <Button className="w-full" asChild>
            <Link href="/login">Back to Sign In</Link>
          </Button>
        </div>
      ) : (
        <>
          <div className="mb-6">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Mail className="h-5 w-5" />
            </div>
            <h2 className="text-2xl font-extrabold">Reset your password</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Enter the email linked to your AnythingLocal account.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="reset-email">Email Address</Label>
              <Input
                id="reset-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>
            <Button type="submit" size="lg" className="w-full" disabled={loading}>
              {loading ? "Sending..." : "Send Reset Link"}
            </Button>
          </form>
          <p className="mt-5 text-center text-sm text-muted-foreground">
            Remembered it?{" "}
            <Link href="/login" className="font-bold text-primary hover:underline">
              Back to Sign In
            </Link>
          </p>
        </>
      )}
    </Card>
  );
}
