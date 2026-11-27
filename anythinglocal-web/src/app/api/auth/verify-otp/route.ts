import { NextResponse } from "next/server";
import type { User } from "@/types";

export async function POST(request: Request) {
  try {
    const { phone, otp } = await request.json();
    if (!phone || !otp || String(otp).length !== 6) {
      return NextResponse.json(
        { message: "Please enter a valid 6-digit OTP." },
        { status: 400 }
      );
    }

    if (otp !== "123456") {
      return NextResponse.json(
        { message: "Invalid OTP. In local development mode, use 123456." },
        { status: 401 }
      );
    }

    const user: User = {
      id: "usr-otp-101",
      fullName: "Dinesh Sharma",
      phone,
      email: "dinesh@anythinglocal.in",
      location: "Koramangala, Bengaluru",
      roles: ["customer", "worker", "business", "employer"],
      activeRole: "customer",
      isVerified: true,
      joinedAt: "2026-02-10",
    };

    return NextResponse.json({
      user,
      accessToken: "al_dev_jwt_access_token",
      refreshToken: "al_dev_jwt_refresh_token",
    });
  } catch {
    return NextResponse.json({ message: "OTP verification failed." }, { status: 400 });
  }
}
