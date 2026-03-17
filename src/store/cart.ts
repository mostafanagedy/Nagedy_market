/**
 * cart.ts
 * Zustand store managing cart state and actions (add, remove, update, clear) with persistence.
 */

import { create } from "zustand"
import { Product, CartItem } from "../lib/types"

/**
 * State and actions for the shopping cart.
 */
interface CartState {
  items: CartItem[]
  add: (product: Product, qty?: number) => void
  remove: (productId: string) => void
  setQty: (productId: string, qty: number) => void
  clear: () => void
  count: () => number
  total: () => number
}

/**
 * Local storage helpers to persist cart.
 */
const STORAGE_KEY = "najdi_cart_v1"

/**
 * Loads cart items from localStorage.
 */
function loadItems(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) return parsed as CartItem[]
    return []
  } catch {
    return []
  }
}

/**
 * Saves cart items to localStorage.
 */
function saveItems(items: CartItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {
    // ignore
  }
}

/**
 * Helper: find item index by product id.
 */
function indexById(items: CartItem[], id: string): number {
  return items.findIndex((i) => i.product.id === id)
}

/**
 * Create the cart store with persistence on each mutation.
 */
export const useCart = create<CartState>((set, get) => ({
  items: loadItems(),
  add: (product, qty = 1) =>
    set((state) => {
      const i = indexById(state.items, product.id)
      let next: CartItem[]
      if (i >= 0) {
        next = [...state.items]
        next[i] = { ...next[i], qty: next[i].qty + qty }
      } else {
        next = [...state.items, { product, qty }]
      }
      saveItems(next)
      return { items: next }
    }),
  remove: (productId) =>
    set((state) => {
      const next = state.items.filter((i) => i.product.id !== productId)
      saveItems(next)
      return { items: next }
    }),
  setQty: (productId, qty) =>
    set((state) => {
      const i = indexById(state.items, productId)
      if (i < 0) return { items: state.items }
      const next = [...state.items]
      next[i] = { ...next[i], qty: Math.max(1, qty) }
      saveItems(next)
      return { items: next }
    }),
  clear: () => {
    saveItems([])
    set({ items: [] })
  },
  count: () => get().items.reduce((n, i) => n + i.qty, 0),
  total: () => get().items.reduce((sum, i) => sum + i.product.price * i.qty, 0),
}))
