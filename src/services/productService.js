import { createProduct } from "../models/productModel.js";

const BASE_URL = "https://dummyjson.com";

export async function fetchAllProducts() {
  const response = await fetch(`${BASE_URL}/products?limit=100`);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const data = await response.json();

  // Map raw API objects into our Product model
  return data.products.map(createProduct);
}
