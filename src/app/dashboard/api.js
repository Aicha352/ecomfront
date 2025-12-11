// 📌 Fichier central pour la configuration API
const API_BASE = "http://127.0.0.1:8000/api";

async function fetchData(endpoint, method = "GET", data = null) {
  const options = {
    method,
    headers: { "Content-Type": "application/json" },
  };

  if (data) options.body = JSON.stringify(data);

  const res = await fetch(`${API_BASE}/${endpoint}`, options);
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Erreur API (${method} ${endpoint}): ${err}`);
  }

  return res.json();
}

export const getData = (endpoint) => fetchData(endpoint, "GET");
export const getDetails = (endpoint, id) => fetchData(`${endpoint}/${id}/`, "GET");
export const addData = (endpoint, data) => fetchData(endpoint, "POST", data);
export const updateData = (endpoint, id, data) => fetchData(`${endpoint}/${id}/`, "PUT", data);
export const deleteData = (endpoint, id) => fetchData(`${endpoint}/${id}/`, "DELETE");

export default {
  getData,
  getDetails,
  addData,
  updateData,
  deleteData,
};
