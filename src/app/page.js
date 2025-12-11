/**"use client";

//import ProductCard from "../components/ProductCard";
import ProductCard from "../components/ProductCard"; // chemin vers ton dossier
import CommandeCard from "../components/CommandeCard";
import PanierCard from "../components/PanierCard";
export default function HomePage() {
  const products = [
    { id: 1, name: "Pagne Wax", price: 5000, image: "/images/pagne.jpg" },
    { id: 2, name: "Robe élégante", price: 12000, image: "/images/robe.jpg" },
    { id: 3, name: "Sac à main", price: 8000, image: "/images/sac.jpg" },
  ];
  
  const commandes = [
    { id: 1, client: "Aicha", date: "2025-10-01", total: 75000 },
  ];

  const paniers = [
    {
      id: 1,
      utilisateur: "Moussa",
      produits: [
        { id: 101, nom: "Chaussures Nike", prix: 45000, quantite: 1 },
        { id: 102, nom: "Sac à dos", prix: 15000, quantite: 2 },
      ],
      total: 75000,
    },
  ];

  return (
    <div className="p-8">
      {/* Titre principal */
    /** }
     <h1 className="text-3xl font-bold mb-6 text-center text-green-700">
        🌸 Bienvenue sur Ma Boutique 🌸
      </h1>

      {/* Grille des produits */
       /**
    }
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-gray-200 rounded-xl shadow-lg p-4 hover:shadow-2xl hover:scale-105 transform transition duration-300"
          >
            <ProductCard product={product} />
          </div>
        ))}

        {commandes.map((c) => (
        <CommandeCard key={c.id} commande={c} />
      ))}

      {paniers.map((pa) => (
        <PanierCard key={pa.id} panier={pa} />
      ))}
      </div>
    </div>
  );
}
**/
/** 
"use client";
import React from "react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Bienvenue sur Mon E-commerce 🚀</h1>
      <p className="text-lg mb-6">
        Explorez nos produits, gérez votre panier et passez commande facilement.
      </p>
      <div className="space-x-4">
        <Link href="/cart" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          Voir mon Panier
        </Link>
        <Link href="/checkout" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
          Passer à la caisse
        </Link>
        <Link href="/dashboard" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
          Dashboard Admin
        </Link>
      </div>
    </div>
  );
}
**/
/** 

"use client";
import { useEffect } from "react";
import { getUser } from "../services/AuthService";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    const user = getUser();
    if (!user) {
      router.push("/login");
    }
  }, []);

  return <h1>Bienvenue sur Ma Boutique</h1>;
}
**/

"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { getUser } from "../services/AuthService";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const u = getUser();
    if (!u) {
      router.push("/login"); // pas connecté → login
    } else {
      setUser(u);
    }
  }, []);

  if (!user) return null; // évite affichage temporaire avant vérification

  return (
    <div className="text-center mt-10">
      <h1 className="text-4xl font-bold mb-4">Bienvenue sur Mon E-commerce 🚀</h1>
      <p className="text-lg mb-6">
        Explorez nos produits, gérez votre panier et passez commande facilement.
      </p>

      <div className="space-x-4">
        <Link href="/cart" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          Voir mon Panier
        </Link>
        <Link href="/checkout" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
          Passer à la caisse
        </Link>

        {/* 🔒 Lien Dashboard visible uniquement pour Admin */}
        {user.role === "admin" && (
          <Link href="/dashboard" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
            Dashboard Admin
          </Link>
        )}
      </div>
    </div>
  );
}
