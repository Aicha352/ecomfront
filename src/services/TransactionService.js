// src/services/TransactionService.js
import { getData, getDetails, addData } from "./api";

export const getTransactions = () => getData("transactions");
export const getTransaction = (id) => getDetails("transactions", id);
export const addTransaction = (transaction) => addData("transactions", transaction);

export const callbackTransaction = (data) =>
  addData("transaction/callback", data);
