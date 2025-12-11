// src/app/checkout/CheckoutService.js
import axios from "axios";
import { API_BASE } from "../dashboard/api";

export const checkoutCart = (cartId, data) =>
  axios.post(`${API_BASE}/checkout/cart/`, data).then(res => res.data);
