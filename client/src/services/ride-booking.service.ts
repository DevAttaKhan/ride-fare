import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000/api",
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers = config.headers || {};
    config.headers["Authorization"] = `Bearer ${JSON.parse(token)}`;
  }
  return config;
});

export const bookRide = (data: any) => API.post("/rides", data);
export const getMyRide = () => API.get("/rides/my");
export const cancelRide = (id: string) => API.patch(`/rides/${id}/cancel`);
export const getRideById = (id: string) => API.get(`/rides/${id}`);
