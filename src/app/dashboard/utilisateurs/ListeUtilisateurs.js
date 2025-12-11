/**"use client";

export default function ListeUtilisateurs({ utilisateurs }) {
  return (
    <div className="space-y-2">
      {utilisateurs.map((u) => (
        <div key={u.id} className="p-4 border rounded-lg shadow-sm">
          <p className="font-semibold">{u.nom}</p>
          <p className="text-sm text-gray-600">{u.role}</p>
          <p className="text-xs text-gray-500">{u.email}</p>
        </div>
      ))}
    </div>
  );
}
**/
/** 
"use client";
import React, { useEffect, useState } from "react";
//import { getUtilisateurs } from "../services/UserService";
import {  getUsers } from "../../../services/UserService";
export default function ListeUtilisateurs() {
  const [utilisateurs, setUtilisateurs] = useState([]);

  useEffect(() => {
    fetchUtilisateurs();
  }, []);

  const fetchUtilisateurs = async () => {
    try {
      const data = await  getUsers();
      setUtilisateurs(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Liste des Utilisateurs</h1>
      <ul>
        {utilisateurs.map((user) => (
          <li key={user.id}>{user.user_email}</li>
        ))}
      </ul>
    </div>
  );
}
**/

"use client";
export default function ListeUtilisateurs({ utilisateurs }) {
  return (
    <table className="border w-full">
      <thead>
        <tr className="bg-gray-100">
          <th className="border p-2">ID</th>
          <th className="border p-2">Nom</th>
          <th className="border p-2">Email</th>
          <th className="border p-2">Rôle</th>
        </tr>
      </thead>
      <tbody>
        {utilisateurs.map((u) => (
          <tr key={u.id}>
            <td className="border p-2">{u.id}</td>
            <td className="border p-2">{u.nom}</td>
            <td className="border p-2">{u.email}</td>
            <td className="border p-2">{u.role}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
