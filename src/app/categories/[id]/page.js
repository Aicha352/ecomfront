"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getProductsByCategory } from "../../../services/CategoryService";
import Link from "next/link";

export default function CategoryDetailsPage() {
  const { id } = useParams();
  const [produits, setProduits] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getProductsByCategory(id);
      setProduits(data);
    };
    fetchData();
  }, [id]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Produits par catégorie</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        {produits.map((produit) => (
          <Link
            key={produit.id}
            href={`/produits/${produit.id}`}
            className="border p-4 rounded shadow"
          >
            {produit.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
