import { request } from "./apiClient";

export function getAllProducts({signal} = {}){
    return request("/products?limit=0", {signal})
}

export function getCateories({signal} = {}) {
    return request("/products/category-list", {signal})
}