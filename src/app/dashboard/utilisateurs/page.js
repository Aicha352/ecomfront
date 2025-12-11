/**"use client";

import { useState } from "react";
import ListeUtilisateurs from "./ListeUtilisateurs";
import AjouterUtilisateur from "./AjouterUtilisateur";

export default function UtilisateursPage() {
  const [utilisateurs, setUtilisateurs] = useState([
    { id: 1, nom: "Alice", role: "Admin", email: "alice@email.com" },
    { id: 2, nom: "Bob", role: "Utilisateur", email: "bob@email.com" },
  ]);

  // fonction pour ajouter un utilisateur
  const handleAddUtilisateur = (nouveauUser) => {
    setUtilisateurs((prev) => [
      ...prev,
      { id: prev.length + 1, ...nouveauUser },
    ]);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Gestion des utilisateurs 👥</h1>
      {/* On passe la fonction onAdd au formulaire */
    /** }
      <AjouterUtilisateur onAdd={handleAddUtilisateur} /> *
      
      {/* On passe les utilisateurs à la liste */
    /** }
      <ListeUtilisateurs utilisateurs={utilisateurs} />

      
    </div>
  );
}
**/

"use client";

import { useState, useEffect } from "react";
import ListeUtilisateurs from "./ListeUtilisateurs";
import AjouterUtilisateur from "./AjouterUtilisateur";

export default function UtilisateursPage() {
  const [utilisateurs, setUtilisateurs] = useState([]);

  useEffect(() => {
    const fetchUtilisateurs = async () => {
      try {
        const token = localStorage.getItem("token"); // Token JWT
        const res = await fetch("http://localhost:8000/api/utilisateurs/", {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        if (!res.ok) throw new Error("Erreur lors de la récupération des utilisateurs");
        const data = await res.json();
        setUtilisateurs(data); // Met à jour l'état avec les utilisateurs récupérés
      } catch (error) {
        console.error(error);
      }
    };

    fetchUtilisateurs();
  }, []);

  const handleAddUtilisateur = (nouveauUser) => {
    setUtilisateurs((prev) => [...prev, { id: prev.length + 1, ...nouveauUser }]);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Gestion des utilisateurs 👥</h1>
      <AjouterUtilisateur onAdd={handleAddUtilisateur} />
      <ListeUtilisateurs utilisateurs={utilisateurs} />
    </div>
  );
}
