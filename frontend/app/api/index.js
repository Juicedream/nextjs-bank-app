import axios from "axios";

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;


const api = axios.create({
  baseURL: `${backendUrl}/api`,
  timeout: 15000,
});

export default api;