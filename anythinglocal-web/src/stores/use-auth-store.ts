"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { NotificationItem, User, UserRole } from "@/types";
import { MOCK_NOTIFICATIONS } from "@/services/mock-data";
import { clearAuthTokens } from "@/lib/api/client";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  notifications: NotificationItem[];
  setSession: (user: User) => void;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  enableRole: (role: UserRole) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      notifications: MOCK_NOTIFICATIONS,

      setSession: (user) =>
        set({
          user,
          isAuthenticated: true,
        }),

      logout: () => {
        clearAuthTokens();
        set({
          user: null,
          isAuthenticated: false,
        });
      },

      switchRole: (role) =>
        set((state) => {
          if (!state.user || !state.user.roles.includes(role)) return state;
          return {
            user: { ...state.user, activeRole: role },
          };
        }),

      enableRole: (role) =>
        set((state) => {
          if (!state.user) return state;
          if (state.user.roles.includes(role)) {
            return { user: { ...state.user, activeRole: role } };
          }
          return {
            user: {
              ...state.user,
              roles: [...state.user.roles, role],
              activeRole: role,
            },
          };
        }),

      markNotificationRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
        })),

      markAllNotificationsRead: () =>
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true })),
        })),
    }),
    {
      name: "anythinglocal-auth",
    }
  )
);
