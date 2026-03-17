/**
 * types.ts
 * Central TypeScript interfaces used across the store and UI.
 */

/**
 * Describes a single product in the catalog.
 */
export interface Product {
  id: string
  name: string
  nameEn?: string
  price: number
  image: string
  category: string
  categoryEn?: string
  rating: number
  description?: string
  descriptionEn?: string
}

/**
 * Represents an item stored in the shopping cart with quantity.
 */
export interface CartItem {
  product: Product
  qty: number
}
