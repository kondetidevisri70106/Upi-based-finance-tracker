import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5005";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("userEmail");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (data) => api.post("/auth/login", data),
  register: (data) => api.post("/auth/register", data),
};

export const userAPI = {
  getAll: () => api.get("/users"),
  delete: (id) => api.delete(`/users/${id}`),
  update: (id, data) => api.put(`/users/${id}`, data),
};

export const transactionAPI = {
  getAll: () => api.get("/transactions"),
  create: (data) => api.post("/transactions", data),
  delete: (id) => api.delete(`/transactions/${id}`),
};

export const budgetAPI = {
  getAll: () => api.get("/budgets"),
  create: (data) => api.post("/budgets", data),
  delete: (id) => api.delete(`/budgets/${id}`),
};

export default api;