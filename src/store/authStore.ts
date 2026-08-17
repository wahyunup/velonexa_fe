import { create } from "zustand";
import { getToken } from "../services/userApi";
import { decodeToken } from "../utils/decodeToken";

interface AuthUser {
  id: number;
  username: string;
  displayname: string;
  email: string;
  image: string;
}

interface AuthStore {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;

  // Inisialisasi store — fetch token sekali, decode, simpan users
  initAuth: () => Promise<void>;

  // Set manual saat login berhasil (tanpa re-fetch token)
  setUser: (user: AuthUser) => void;

  // Clear state saat logout
  clearAuth: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isLoading: false,
  isAuthenticated: false,

  initAuth: async () => {
    // Selalu set isLoading true di awal supaya komponen tidak redirect
    // sebelum kita tahu status auth yang sebenarnya
    set({ isLoading: true });

    const token = await getToken();

    if (!token) {
      set({ user: null, isAuthenticated: false, isLoading: false });
      return;
    }

    const decoded = decodeToken<AuthUser>(token);

    if (!decoded) {
      set({ user: null, isAuthenticated: false, isLoading: false });
      return;
    }

    set({
      user: decoded,
      isAuthenticated: true,
      isLoading: false,
    });
  },

  setUser: (user) => {
    set({ user, isAuthenticated: true, isLoading: false });
  },

  clearAuth: () => {
    set({ user: null, isAuthenticated: false, isLoading: false });
  },
}));
