"use client";

export default function CommandeCard({ commande }) {
  return (
    <div className="flex flex-col bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
      <h2 className="text-lg font-semibold text-blue-600">
        Commande #{commande.id}
      </h2>

      <p className="text-sm text-gray-600 mt-1">
        Client : <span className="font-medium">{commande.client}</span>
      </p>

      <p className="text-sm text-gray-600 mt-1">
        Date : {new Date(commande.date).toLocaleDateString()}
      </p>

      <p className="text-green-600 font-bold mt-2">
        Total : {commande.total} CFA
      </p>

      <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">
        Voir détails
      </button>
    </div>
  );
}
