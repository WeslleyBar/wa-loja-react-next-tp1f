import axios from "axios";

export const productsApi = axios.create({
  baseURL: "https://ranekapi.origamid.dev/json/api",
  timeout: 15000,
});

export const favoritesApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_FAVORITES_API_URL || "/api",
  timeout: 15000,
});
