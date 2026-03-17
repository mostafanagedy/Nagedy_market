import { products } from "../data/products"

export interface CatalogCategory {
  key: string
  labelAr: string
  labelEn: string
}

export function getCategories(): CatalogCategory[] {
  const seen = new Set<string>()

  return products.flatMap((product) => {
    if (seen.has(product.category)) return []
    seen.add(product.category)
    return [
      {
        key: product.category,
        labelAr: product.category,
        labelEn: product.categoryEn ?? product.category,
      },
    ]
  })
}

export function getCategoryLabel(category: string, lang: "ar" | "en"): string {
  const found = products.find((product) => product.category === category)
  if (!found) return category
  return lang === "ar" ? found.category : (found.categoryEn ?? found.category)
}
