import { request } from "./apiClient"


export function getProducts({ limit = 12, signal } = {}) {
  return request(`/products?limit=${limit}`, { signal });
}

export function getProductById({id, signal } = {}) {
  return request(`/products/${id}`, { signal });
}

export function searchProducts(query, { signal } = {}) {
  return request(`/products/search?q=${encodeURIComponent(query)}`, { signal });
}