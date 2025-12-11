"use client";

export default function DetailsProduit({ produit, onClose }) {
  return (
    <div className="border p-4 rounded shadow bg-white">
      <h2 className="text-xl font-bold mb-2">Détails du Produit</h2>
      <p><strong>ID :</strong> {produit.id}</p>
      <p><strong>Nom :</strong> {produit.name}</p>
      <p><strong>Prix :</strong> {produit.price} €</p>
      <p><strong>Stock :</strong> {produit.stock_quantity}</p>
       <p><strong>Stock :</strong> {produit.image}</p>
      <button
        onClick={onClose}
        className="bg-gray-500 text-white px-4 py-2 rounded mt-4"
      >
        Fermer
      </button>
    </div>
  );
}
