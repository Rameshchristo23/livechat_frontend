"use client";

import { create } from "zustand";

export const useAuthStore = create((set) => ({
  token: null,
  user: null,
  hydrated: false,
  hydrateAuth: () => {
    if (typeof window === "undefined") {
      set({ hydrated: true });
      return;
    }

    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");
    set({
      token,
      user: user ? JSON.parse(user) : null,
      hydrated: true,
    });
  },
  setAuth: ({ token, user }) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      document.cookie = `token=${token}; path=/; max-age=604800; samesite=lax`;
    }
    set({ token, user, hydrated: true });
  },
  clearAuth: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    }
    set({ token: null, user: null, hydrated: true });
  },
}));
