// src/app/transactions/TransactionService.js
import axios from "axios";
import { API_BASE } from "../dashboard/api";

export const transactionCallback = (data) =>
  axios.post(`${API_BASE}/transaction/callback/`, data).then(res => res.data);
