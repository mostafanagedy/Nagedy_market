import { products } from "../data/products";
export function getCategories() {
    const seen = new Set();
    return products.flatMap((product) => {
        if (seen.has(product.category))
            return [];
        seen.add(product.category);
        return [
            {
                key: product.category,
                labelAr: product.category,
                labelEn: product.categoryEn ?? product.category,
            },
        ];
    });
}
export function getCategoryLabel(category, lang) {
    const found = products.find((product) => product.category === category);
    if (!found)
        return category;
    return lang === "ar" ? found.category : (found.categoryEn ?? found.category);
}
