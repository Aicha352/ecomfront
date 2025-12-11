/**"use client";
import { useState, useEffect } from "react";
import { addProduit, updateProduit } from "../api";

export default function AjouterProduit({ produit, onSaved, onCancel }) {
  const [nom, setNom] = useState("");
  const [prix, setPrix] = useState(0);

  useEffect(() => {
    if (produit) {
      setNom(produit.nom);
      setPrix(produit.prix);
    }
  }, [produit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { nom, prix };

    if (produit) {
      await updateProduit(produit.id, payload);
    } else {
      await addProduit(payload);
    }
    onSaved();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 p-4 border rounded-lg shadow-sm">
      <h2 className="text-lg font-semibold">{produit ? "Modifier un Produit" : "Ajouter un Produit"}</h2>
      <input
        type="text"
        placeholder="Nom du produit"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
        className="border p-2 w-full rounded"
      />
      <input
        type="number"
        placeholder="Prix"
        value={prix}
        onChange={(e) => setPrix(e.target.value)}
        className="border p-2 w-full rounded"
      />
      <div className="flex gap-2">
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
          {produit ? "Modifier" : "Ajouter"}
        </button>
        <button type="button" onClick={onCancel} className="bg-gray-400 text-white px-4 py-2 rounded">
          Annuler
        </button>
      </div>
    </form>
  );
}

**/
/** 
"use client";
import React, { useState } from "react";
import { addProduit } from "../services/ProductService";

export default function AjouterProduit() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await addProduit({ name, price });
      setName("");
      setPrice("");
      alert("Produit ajouté !");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Ajouter un Produit</h1>
      <form onSubmit={handleAdd} className="flex flex-col gap-4 mt-4">
        <input
          type="text"
          placeholder="Nom du produit"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2"
        />
        <input
          type="number"
          placeholder="Prix"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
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
/** 
"use client";
import React, { useState } from "react";
//import { addProduit } from "../services/ProductService";
import { addProduct} from "../../../services/ProductService";

export default function AjouterProduit({ onAdd }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  const handleAdd = async (e) => {
    e.preventDefault();
    const produit = { name, price, description };

    try {
      const newProduit = await addProduct(produit);
      onAdd(newProduit); // mise à jour côté client
      setName("");
      setPrice("");
      setDescription("");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold">Ajouter un produit</h2>
      <form onSubmit={handleAdd} className="flex flex-col gap-3 mt-3">
        <input type="text" placeholder="Nom" value={name} onChange={(e) => setName(e.target.value)} className="border p-2" />
        <input type="number" placeholder="Prix" value={price} onChange={(e) => setPrice(e.target.value)} className="border p-2" />
        <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} className="border p-2" />
        <button type="submit" className="bg-green-500 text-white p-2">Ajouter</button>
      </form>
    </div>
  );
}

**/
/** 
"use client";
import { useState } from "react";
//import { addProduct } from "../services/ProductService";
import { addProduct } from "../../../services/ProductService";

export default function AjouterProduit({ onAdd }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stockQuantity, setStockQuantity] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !description || !price || !stockQuantity) return alert("Remplis tous les champs 😅");

    const productData = {
      name,
      description,
      price: parseFloat(price),
      stock_quantity: parseInt(stockQuantity),
    };

    try {
      const newProduct = await addProduct(productData);
      onAdd(newProduct);
      setName("");
      setDescription("");
      setPrice("");
      setStockQuantity("");
    } catch (error) {
      console.error(error);
      alert("Erreur lors de l'ajout du produit");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 mb-4">
      <input placeholder="Nom du produit" value={name} onChange={(e) => setName(e.target.value)} className="border p-2" />
      <input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} className="border p-2" />
      <input placeholder="Prix" value={price} onChange={(e) => setPrice(e.target.value)} className="border p-2" />
      <input placeholder="Stock" value={stockQuantity} onChange={(e) => setStockQuantity(e.target.value)} className="border p-2" />
      <button type="submit" className="bg-green-500 text-white p-2 rounded">Ajouter Produit</button>
    </form>
  );
}

**/
"use client";
import { useState, useEffect } from "react";
import { getToken } from "../../../services/AuthService";

export default function AjouterProduit({ onAdd }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [image, setImage] = useState(null);
  const [category, setCategory] = useState(""); // ID de la catégorie sélectionnée
  const [categories, setCategories] = useState([]); // liste des catégories

  const token = getToken();
useEffect(() => {
  const fetchCategories = async () => {
    if (!token) return;
    try {
      const res = await fetch("http://127.0.0.1:8000/api/categories/", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      console.log("Categories chargées :", data);
      setCategories(Array.isArray(data.results) ? data.results : []);
    } catch (error) {
      console.error("Erreur fetch categories :", error);
    }
  };
  fetchCategories();
}, [token]);


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !price || !stock || !image || !category) {
      alert("Remplis tous les champs 😅");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("price", parseFloat(price));
      formData.append("stock_quantity", parseInt(stock));
      formData.append("image", image);
      formData.append("category", category); // ID de la catégorie

      const res = await fetch("http://127.0.0.1:8000/api/products/", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Erreur lors de l'ajout du produit");

      onAdd(data);
      setName("");
      setPrice("");
      setStock("");
      setImage(null);
      setCategory("");
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 mb-4">
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border p-2"
      >
        <option value="">-- Choisir une catégorie --</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>

      <input
        placeholder="Nom"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2"
      />
      <input
        placeholder="Prix"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        type="number"
        step="0.01"
        className="border p-2"
      />
      <input
        placeholder="Stock"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
        type="number"
        className="border p-2"
      />
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files[0])}
        className="border p-2 rounded"
      />
      <button type="submit" className="bg-green-500 text-white p-2 rounded">
        Ajouter
      </button>
    </form>
  );
}
