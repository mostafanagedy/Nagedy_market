/**
 * ui.ts
 * Small Zustand store for UI filters like search and category.
 */

import { create } from "zustand"

/**
 * State and actions for UI-level filters.
 */
interface UIState {
  search: string
  category: string | "all"
  setSearch: (q: string) => void
  setCategory: (c: string | "all") => void
}

export const useUI = create<UIState>((set) => ({
  search: "",
  category: "all",
  setSearch: (q) => set({ search: q }),
  setCategory: (c) => set({ category: c }),
}))
