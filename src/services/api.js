import axios from "axios";

const api = axios.create({
  baseURL: "https://influencer-dashboard-backend1.onrender.com/api",
});

export default api;