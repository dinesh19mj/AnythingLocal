import axios from "axios";
import { apiClient, setAuthTokens } from "@/lib/api/client";
import type { User, UserRole } from "@/types";

const USE_LOCAL_API = process.env.NEXT_PUBLIC_USE_MOCK_DATA !== "false";

function getClient() {
  if (USE_LOCAL_API) {
    return axios.create({ baseURL: "/api" });
  }
  return apiClient;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export const authService = {
  async requestOtp(phone: string): Promise<{ message: string; otpHint?: string }> {
    const { data } = await getClient().post("/auth/login", { mode: "otp", phone });
    return data;
  },

  async verifyOtp(phone: string, otp: string): Promise<AuthResponse> {
    const { data } = await getClient().post<AuthResponse>("/auth/verify-otp", {
      phone,
      otp,
    });
    setAuthTokens(data.accessToken, data.refreshToken);
    return data;
  },

  async loginWithEmail(email: string, password: string): Promise<AuthResponse> {
    const { data } = await getClient().post<AuthResponse>("/auth/login", {
      mode: "email",
      email,
      password,
    });
    setAuthTokens(data.accessToken, data.refreshToken);
    return data;
  },

  async register(payload: {
    fullName: string;
    phone: string;
    email: string;
    password: string;
    location: string;
    roles: UserRole[];
  }): Promise<AuthResponse> {
    const { data } = await getClient().post<AuthResponse>("/auth/register", payload);
    setAuthTokens(data.accessToken, data.refreshToken);
    return data;
  },

  async requestPasswordReset(email: string): Promise<{ message: string }> {
    const { data } = await getClient().post("/auth/login", {
      mode: "forgot_password",
      email,
    });
    return data;
  },
};
