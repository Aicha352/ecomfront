/**"use client";

import { useState } from "react";

export default function AjouterUtilisateur({ onAdd }) {
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    role: "Utilisateur",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(formData); // 👉 on envoie les données au parent
    setFormData({ nom: "", email: "", role: "Utilisateur" }); // reset
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md bg-white p-6 rounded-xl shadow-md space-y-4 mt-6"
    >
      <h2 className="text-xl font-bold">Ajouter un utilisateur ➕</h2>

      <div>
        <label className="block mb-1 text-sm font-medium">Nom</label>
        <input
          type="text"
          name="nom"
          value={formData.nom}
          onChange={handleChange}
          className="w-full border rounded-lg px-3 py-2 focus:ring focus:ring-blue-300"
          placeholder="Nom complet"
          required
        />
      </div>

      <div>
        <label className="block mb-1 text-sm font-medium">Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full border rounded-lg px-3 py-2 focus:ring focus:ring-blue-300"
          placeholder="exemple@email.com"
          required
        />
      </div>

      <div>
        <label className="block mb-1 text-sm font-medium">Rôle</label>
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="w-full border rounded-lg px-3 py-2"
        >
          <option value="Utilisateur">Utilisateur</option>
          <option value="Admin">Admin</option>
          <option value="Manager">Manager</option>
        </select>
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
      >
        Ajouter
      </button>
    </form>
  );
}
**/
/** 
"use client";
import React, { useState } from "react";
//import { addUser } from "../../services/UserService";
import { addUser } from "../../../services/UserService";

//import { getCarts } from "../../services/CartService";
export default function AjouterUtilisateur() {
  const [email, setEmail] = useState("");

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await addUser({ user_email: email });
      setEmail("");
      alert("Utilisateur ajouté !");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Ajouter un utilisateur</h1>
      <form onSubmit={handleAdd} className="flex flex-col gap-4 mt-4">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2"
        />
        <button type="submit" className="bg-green-500 text-white p-2">
          Ajouter
        </button>
      </form>
    </div>
  );
}
**/

"use client";
import { useState } from "react";

export default function AjouterUtilisateur({ onAdd }) {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nom || !email || !role) return alert("Remplis tous les champs 😅");
    onAdd({ nom, email, role });
    setNom("");
    setEmail("");
    setRole("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input placeholder="Nom" value={nom} onChange={(e) => setNom(e.target.value)} className="border p-2" />
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="border p-2" />
      <input placeholder="Rôle" value={role} onChange={(e) => setRole(e.target.value)} className="border p-2" />
      <button type="submit" className="bg-green-500 text-white p-2 rounded">Ajouter</button>
    </form>
  );
}
