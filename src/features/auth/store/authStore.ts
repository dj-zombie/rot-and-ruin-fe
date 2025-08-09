import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AuthResponse } from "../types/auth.types";

interface AuthStore {
  token: string | null;
  username: string | null;
  isAdmin: boolean;
  isAuthenticated: boolean;
  setAuth: (authResponse: AuthResponse) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      token: null,
      username: null,
      isAdmin: false,
      isAuthenticated: false,
      setAuth: (authResponse) =>
        set({
          token: authResponse.token,
          username: authResponse.username,
          isAdmin: authResponse.isAdmin,
          isAuthenticated: !!authResponse.token,
        }),
      logout: () =>
        set({
          token: null,
          username: null,
          isAdmin: false,
          isAuthenticated: false,
        }),
    }),
    {
      name: "auth-storage",
    },
  ),
);
