import { NextResponse } from "next/server";
import type { User, UserRole } from "@/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, phone, email, password, location, roles } = body;

    if (!fullName || !phone || !email || !password || !location || !Array.isArray(roles) || roles.length === 0) {
      return NextResponse.json(
        { message: "All required registration fields must be provided." },
        { status: 400 }
      );
    }

    const validRoles = roles as UserRole[];
    const user: User = {
      id: `usr-${Date.now()}`,
      fullName,
      phone,
      email,
      location,
      roles: validRoles,
      activeRole: validRoles[0],
      isVerified: false,
      joinedAt: new Date().toISOString().split("T")[0],
    };

    return NextResponse.json(
      {
        user,
        accessToken: "al_dev_jwt_access_token",
        refreshToken: "al_dev_jwt_refresh_token",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ message: "Unable to complete registration." }, { status: 400 });
  }
}
