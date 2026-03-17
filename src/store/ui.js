/**
 * ui.ts
 * Small Zustand store for UI filters like search and category.
 */
import { create } from "zustand";
export const useUI = create((set) => ({
    search: "",
    category: "all",
    setSearch: (q) => set({ search: q }),
    setCategory: (c) => set({ category: c }),
}));
