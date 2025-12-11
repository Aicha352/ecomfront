// services/ProductUserService.js
import { getToken } from "./AuthService";

const API_URL = "http://127.0.0.1:8000/api/products/";

export async function getProducts() {
  const res = await fetch(API_URL, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
  });
  if (!res.ok) throw new Error("Erreur GET products");
  return res.json();
}

export async function getProduct(id) {
  const res = await fetch(`${API_URL}${id}/`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
  });
  if (!res.ok) throw new Error("Erreur GET product");
  return res.json();
}
