// src/app/cart/CartService.js
import { getData, getDetails, addData, updateData, deleteData } from "../dashboard/api";

export const getCarts = () => getData("cart");
export const getCartById = (id) => getDetails("cart", id);
export const createCart = (data) => addData("cart", data);
export const updateCart = (id, data) => updateData("cart", id, data);
export const deleteCart = (id) => deleteData("cart", id);
