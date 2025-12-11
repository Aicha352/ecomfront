

// src/services/CategoryService.js
import { getToken } from "./AuthService";

export async function getCategories() {
  const token = getToken();

  const response = await fetch("http://127.0.0.1:8000/api/categories/", {
    headers: {
      "Content-Type": "application/json",
      Authorization: token ? `Bearer ${token}` : "",
    },
  });

  if (!response.ok) {
    throw new Error("Erreur lors du chargement des catégories");
  }

  const data = await response.json();

  // Si ton API est paginée avec { results: [...] }
  return Array.isArray(data.results) ? data.results : data;
}
