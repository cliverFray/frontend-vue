import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  timeout: 8000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

api.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const res = error.response;
    if (!res) {
      alert("Error de conexión con el servidor");
    } else if (res.status === 422) {
      const messages = Object.values(res.data.errors).flat().join("\n");
      alert(messages);
    } else if (res.status >= 400 && res.status < 500) {
      alert(res.data.message || "Error en la solicitud");
    } else if (res.status >= 500) {
      alert("Error interno del servidor");
    }
    return Promise.reject(error);
  }
);

export const endpoints = {
  getCategories: () => api.get("/categories"),
  addCategory: (data) => api.post("/categories", data),
  updateCategory: (id, data) => api.put(`/categories/${id}`, data),
  deleteCategory: (id) => api.delete(`/categories/${id}`),
  getProducts: () => api.get("/products"),
  addProduct: (data) => api.post("/products", data),
  updateProduct: (id, data) => api.put(`/products/${id}`, data),
  deleteProduct: (id) => api.delete(`/products/${id}`),
};

export default api;

