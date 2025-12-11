// src/app/categories/CategoryService.js
import { getData, addData } from "../dashboard/api";

export const getCategories = () => getData("categories");
export const createCategory = (data) => addData("categories", data);
