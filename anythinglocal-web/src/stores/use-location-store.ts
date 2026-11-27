"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface LocationState {
  selectedLocation: string;
  recentSearches: string[];
  savedWorkerIds: string[];
  savedBusinessIds: string[];
  savedServiceIds: string[];
  setLocation: (location: string) => void;
  addRecentSearch: (term: string) => void;
  clearRecentSearches: () => void;
  toggleSavedWorker: (id: string) => void;
  toggleSavedBusiness: (id: string) => void;
  toggleSavedService: (id: string) => void;
}

export const useLocationStore = create<LocationState>()(
  persist(
    (set) => ({
      selectedLocation: "Koramangala, Bengaluru",
      recentSearches: ["Carpenter", "Hardware Shop", "Electrician"],
      savedWorkerIds: ["wrk-1"],
      savedBusinessIds: ["biz-1"],
      savedServiceIds: ["srv-1"],

      setLocation: (location) => set({ selectedLocation: location }),

      addRecentSearch: (term) =>
        set((state) => {
          const clean = term.trim();
          if (!clean) return state;
          const filtered = state.recentSearches.filter(
            (item) => item.toLowerCase() !== clean.toLowerCase()
          );
          return { recentSearches: [clean, ...filtered].slice(0, 8) };
        }),

      clearRecentSearches: () => set({ recentSearches: [] }),

      toggleSavedWorker: (id) =>
        set((state) => ({
          savedWorkerIds: state.savedWorkerIds.includes(id)
            ? state.savedWorkerIds.filter((item) => item !== id)
            : [...state.savedWorkerIds, id],
        })),

      toggleSavedBusiness: (id) =>
        set((state) => ({
          savedBusinessIds: state.savedBusinessIds.includes(id)
            ? state.savedBusinessIds.filter((item) => item !== id)
            : [...state.savedBusinessIds, id],
        })),

      toggleSavedService: (id) =>
        set((state) => ({
          savedServiceIds: state.savedServiceIds.includes(id)
            ? state.savedServiceIds.filter((item) => item !== id)
            : [...state.savedServiceIds, id],
        })),
    }),
    {
      name: "anythinglocal-preferences",
    }
  )
);
