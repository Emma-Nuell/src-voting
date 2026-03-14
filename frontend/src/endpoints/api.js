import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach admin token to requests if available
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("admin_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ===== PUBLIC ENDPOINTS =====

export const getCategories = async () => {
  const { data } = await API.get("/api/categories");
  return data;
};

export const getCategoryBySlug = async (slug) => {
  const { data } = await API.get(`/api/categories/${slug}`);
  return data;
};

export const castVote = async ({ categoryId, nomineeId }) => {
  const { data } = await API.post("/api/vote", { categoryId, nomineeId });
  return data;
};

export const getResults = async () => {
  const { data } = await API.get("/api/results");
  return data;
};

// ===== ADMIN ENDPOINTS =====

export const adminLogin = async (password) => {
  const { data } = await API.post("/api/admin/login", { password });
  return data;
};

export const adminGetDashboard = async () => {
  const { data } = await API.get("/api/admin/dashboard");
  return data;
};

export const adminUpdateVote = async ({ categoryId, nomineeId, voteCount }) => {
  const { data } = await API.put("/api/admin/vote", {
    categoryId,
    nomineeId,
    voteCount,
  });
  return data;
};

export const adminToggleCategory = async (categoryId) => {
  const { data } = await API.patch(`/api/admin/category/${categoryId}`);
  return data;
};

export default API;
