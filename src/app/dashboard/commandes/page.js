/**"use client";
import React, { useEffect, useState } from "react";
import { getCommandes, getDetails, deleteCommande } from "../api";

export default function CommandesPage() {
  const [commandes, setCommandes] = useState([]);
  const [details, setDetails] = useState(null);

  // Charger commandes
  useEffect(() => {
    fetchCommandes();
  }, []);

  const fetchCommandes = async () => {
    const data = await getCommandes();
    setCommandes(data);
  };

  const handleDetails = async (id) => {
    const data = await getDetails(id);
    setDetails(data);
  };

  const handleDelete = async (id) => {
    await deleteCommande(id);
    fetchCommandes();
  };

  return (
    <div>
      <h2>Gestion des Commandes</h2>

      {/* Liste */
    /*}
      <ul>
        {commandes.map((c) => (
          <li key={c.id}>
            Commande #{c.id} - Utilisateur: {c.utilisateur} - Panier: {c.panier}
            <button onClick={() => handleDetails(c.id)}>Détails</button>
            <button onClick={() => handleDelete(c.id)}>Supprimer</button>
          </li>
        ))}
      </ul>

      {/* Détails commande */
    /*}
      {details && (
        <div>
          <h3>Détails de la commande #{details.id}</h3>
          <p>Utilisateur : {details.utilisateur}</p>
          <p>Panier : {details.panier}</p>
          <p>Total : {details.total} FCFA</p>
        </div>
      )}
    </div>
  );
}
**/


"use client";
import React, { useEffect, useState } from "react";
import { getCommandes, deleteCommande } from "../../../services/OrderService";

export default function CommandesPage() {
  const [commandes, setCommandes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 🔁 Chargement initial des commandes
  useEffect(() => {
    fetchCommandes();
  }, []);

  const fetchCommandes = async () => {
    try {
      setLoading(true);
      const data = await getCommandes();
      setCommandes(data);
    } catch (err) {
      console.error(err);
      setError("Erreur lors du chargement des commandes 😢");
    } finally {
      setLoading(false);
    }
  };

  // 🗑 Suppression avec confirmation
  const handleDelete = async (id) => {
    if (confirm("Voulez-vous vraiment supprimer cette commande ?")) {
      try {
        await deleteCommande(id);
        setCommandes(commandes.filter((cmd) => cmd.id !== id));
      } catch (err) {
        alert("Erreur lors de la suppression !");
        console.error(err);
      }
    }
  };

  if (loading) {
    return (
      <div className="p-10 text-center text-gray-600 animate-pulse">
        Chargement des commandes...
      </div>
    );
  }

  if (error) {
    return <div className="p-10 text-red-600">{error}</div>;
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        🧾 Liste des Commandes
      </h1>

      {commandes.length === 0 ? (
        <p className="text-gray-500">Aucune commande pour le moment.</p>
      ) : (
        <div className="overflow-x-auto bg-white shadow-lg rounded-2xl">
          <table className="min-w-full border-collapse">
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="py-3 px-4 text-left">#ID</th>
                <th className="py-3 px-4 text-left">Client</th>
                <th className="py-3 px-4 text-left">Total</th>
                <th className="py-3 px-4 text-left">Date</th>
                <th className="py-3 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {commandes.map((cmd) => (
                <tr
                  key={cmd.id}
                  className="border-b hover:bg-indigo-50 transition-all"
                >
                  <td className="py-3 px-4 font-medium text-gray-700">
                    {cmd.id}
                  </td>
                  <td className="py-3 px-4 text-gray-700">
                    {cmd.user_email || "—"}
                  </td>
                  <td className="py-3 px-4 text-gray-700">
                    {cmd.total_price} FCFA
                  </td>
                  <td className="py-3 px-4 text-gray-500">
                    {new Date(cmd.created_at).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => handleDelete(cmd.id)}
                      className="bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 transition-all shadow-sm"
                    >
                      🗑 Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
