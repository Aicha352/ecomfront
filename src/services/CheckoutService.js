// src/services/CheckoutService.js
import { addData } from "./api";

export const checkoutCart = (cartData) => addData("checkout/cart", cartData);
