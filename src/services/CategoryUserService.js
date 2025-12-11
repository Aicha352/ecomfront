const API_URL = "http://127.0.0.1:8000/api/categories/";

export async function getCategories() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Erreur lors du chargement des catégories");
  return res.json();
}

export async function getProductsByCategory(id) {
  const res = await fetch(`${API_URL}${id}/`);
  if (!res.ok) throw new Error("Erreur lors du chargement des produits de la catégorie");
  return res.json();
}
