import axios from "axios";

const api = axios.create({
  baseURL: "http://10.101.216.119:5000/api", 
  timeout: 10000,
});

export default api;
