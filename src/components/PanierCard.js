"use client";

export default function PanierCard({ panier }) {
  return (
    <div className="flex flex-col bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
      <h2 className="text-lg font-semibold text-purple-600">
        Panier #{panier.id}
      </h2>

      <p className="text-sm text-gray-600 mt-1">
        Utilisateur : <span className="font-medium">{panier.utilisateur}</span>
      </p>

      <ul className="mt-2 text-sm text-gray-700 list-disc ml-5">
        {panier.produits.map((prod) => (
          <li key={prod.id}>
            {prod.nom} (x{prod.quantite}) - {prod.prix} CFA
          </li>
        ))}
      </ul>

      <p className="text-green-600 font-bold mt-3">
        Total : {panier.total} CFA
      </p>

      <button className="mt-4 bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition">
        Modifier panier
      </button>
    </div>
  );
}
