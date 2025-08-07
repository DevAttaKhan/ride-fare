import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000/api",
});

// Add interceptor to attach token from localStorage
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers = config.headers || {};
    config.headers["Authorization"] = `Bearer ${JSON.parse(token)}`;
  }
  return config;
});

export const login = (data: { phoneNumber: string; password: string }) =>
  API.post("/auth/login", data);

export const register = (data: {
  fullName: string;
  phoneNumber: string;
  password: string;
}) => API.post("/auth/register", data);
