// src/services/UserService.js
import { getData, getDetails, addData, updateData, deleteData } from "./api";

export const getUsers = () => getData("utilisateurs");
export const getUser = (id) => getDetails("utilisateurs", id);
export const addUser = (user) => addData("utilisateurs", user);
export const updateUser = (id, user) => updateData("utilisateurs", id, user);
export const deleteUser = (id) => deleteData("utilisateurs", id);
