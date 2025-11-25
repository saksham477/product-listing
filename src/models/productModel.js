export function createProduct(raw) {
  return {
    id: raw.id,
    title: raw.title,
    price: raw.price,
    rating: raw.rating,
    category: raw.category,
    thumbnail: raw.thumbnail || raw.images?.[0] || "",
    description: raw.description || "",
  };
}
