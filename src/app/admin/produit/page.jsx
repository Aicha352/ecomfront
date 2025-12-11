"use client";
import Link from "next/link";

const ProduitsAdminPage = () => {
  // --- Données temporaires (tu pourras plus tard les récupérer depuis ton API) ---
  const produits = [
    { id: 1, nom: "Pagne Africain", prix: 7500 },
    { id: 2, nom: "Montre Rolex", prix: 25000 },
    { id: 3, nom: "Sac à main Dior", prix: 18000 },
    { id: 4, nom: "Chaussures Nike Air", prix: 29000 },
  ];

  return (
    <div className="p-8">
      {/* Titre principal */}
      <h1 className="text-3xl font-extrabold mb-6 text-gray-800 flex items-center gap-2">
        🛍️ Liste des produits
      </h1>

      {/* Tableau des produits */}
      <div className="overflow-x-auto rounded-2xl shadow-md">
        <table className="min-w-full bg-white border border-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left font-semibold text-gray-700">Nom</th>
              <th className="p-4 text-left font-semibold text-gray-700">Prix</th>
              <th className="p-4 text-left font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>

          <tbody>
            {produits.map((p) => (
              <tr
                key={p.id}
                className="border-t hover:bg-gray-50 transition-colors duration-200"
              >
                <td className="p-4 text-gray-800">{p.nom}</td>
                <td className="p-4 text-gray-600">{p.prix.toLocaleString()} FCFA</td>
                <td className="p-4">
                  <div className="flex gap-3">
                    {/* Bouton "Voir sur le site" */}
                    <Link
                      href={`/produit/${p.id}`}
                      target="_blank"
                      className="bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 transition"
                    >
                      Voir sur le site 🌐
                    </Link>

                    {/* Bouton "Modifier" */}
                    <button className="bg-yellow-500 text-white px-3 py-1 rounded-lg hover:bg-yellow-600 transition">
                      Modifier ✏️
                    </button>

                    {/* Bouton "Supprimer" */}
                    <button className="bg-red-600 text-white px-3 py-1 rounded-lg hover:bg-red-700 transition">
                      Supprimer 🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pied de page simple */}
      <p className="text-sm text-gray-500 mt-6">
        Gestion des produits — Interface admin personnalisée ✨
      </p>
    </div>
  );
};

export default ProduitsAdminPage;
