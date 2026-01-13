// store/useWatchlist.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
// Add the 'type' keyword here:
import type { WatchlistState } from "../types/crypto";

export const useWatchlist = create<WatchlistState>()(
  persist(
    (set) => ({
      favorites: [],
      toggleFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.includes(id)
            ? state.favorites.filter((fav) => fav !== id)
            : [...state.favorites, id],
        })),
    }),
    { name: "watchlist-storage" } // Persists to LocalStorage automatically
  )
);
