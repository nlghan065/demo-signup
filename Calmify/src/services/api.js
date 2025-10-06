// src/services/api.js
import axios from "axios";

// Cấu hình axios instance cho backend NestJS
const api = axios.create({
  baseURL: "http://localhost:3000/api", // backend prefix
  headers: {
    "Content-Type": "application/json",
  },
});

// Auth APIs
export const registerUser = (data) => api.post("/users/register", data);
export const loginUser = (data) => api.post("/auth/login", data);

// (Tuỳ chọn) interceptor cho lỗi
api.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error("❌ API Error:", err.response?.data || err.message);
    throw err;
  }
);

export default api;
