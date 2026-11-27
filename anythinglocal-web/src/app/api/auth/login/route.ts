import { NextResponse } from "next/server";
import type { User } from "@/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (body.mode === "otp") {
      if (!body.phone || !/^[6-9]\d{9}$/.test(body.phone)) {
        return NextResponse.json(
          { message: "Please provide a valid 10-digit mobile number." },
          { status: 400 }
        );
      }
      return NextResponse.json({
        message: `OTP sent to +91 ${body.phone}`,
        otpHint: "Use 123456 in local development mode",
      });
    }

    if (body.mode === "forgot_password") {
      if (!body.email || !String(body.email).includes("@")) {
        return NextResponse.json(
          { message: "Please provide a valid registered email address." },
          { status: 400 }
        );
      }
      return NextResponse.json({
        message: "Password reset link sent to your email address.",
      });
    }

    if (body.mode === "email") {
      if (!body.email || !body.password || String(body.password).length < 6) {
        return NextResponse.json(
          { message: "Invalid email or password." },
          { status: 401 }
        );
      }

      const isAdmin = String(body.email).toLowerCase().includes("admin");
      const user: User = {
        id: isAdmin ? "usr-admin-1" : "usr-101",
        fullName: isAdmin ? "AnythingLocal Admin" : "Dinesh Sharma",
        phone: "9845012345",
        email: body.email,
        location: "Koramangala, Bengaluru",
        roles: isAdmin
          ? ["admin", "customer", "worker", "business", "employer"]
          : ["customer", "worker", "business", "employer"],
        activeRole: isAdmin ? "admin" : "customer",
        isVerified: true,
        joinedAt: "2026-01-15",
      };

      return NextResponse.json({
        user,
        accessToken: "al_dev_jwt_access_token",
        refreshToken: "al_dev_jwt_refresh_token",
      });
    }

    return NextResponse.json({ message: "Unsupported auth mode." }, { status: 400 });
  } catch {
    return NextResponse.json({ message: "Invalid request payload." }, { status: 400 });
  }
}
