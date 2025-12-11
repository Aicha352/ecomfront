import React, { useEffect, useState } from "react";
import { getCarts } from "./CartService";

export default function CartList() {
  const [carts, setCarts] = useState([]);

  useEffect(() => {
    fetchCarts();
  }, []);

  const fetchCarts = async () => {
    try {
      const data = await getCarts();
      setCarts(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Liste des paniers 🛒</h2>
      <ul>
        {carts.map((cart) => (
          <li key={cart.id}>
            Panier #{cart.id} - Total : {cart.total_price} FCFA
          </li>
        ))}
      </ul>
    </div>
  );
}
