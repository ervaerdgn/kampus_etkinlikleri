import axios from "axios";

export const TOKEN_KEY = "token";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});


api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


export function getStatus(err: unknown): number | undefined {
  return axios.isAxiosError(err) ? err.response?.status : undefined;
}

export function getErrorMessage(err: unknown): string {
  if (!axios.isAxiosError(err)) return "Beklenmeyen bir hata oluştu.";
  if (!err.response) return "Sunucuya ulaşılamadı.";
  switch (err.response.status) {
    case 401: return "Giriş yapmalısınız.";
    case 403: return "Bu etkinlik size ait değil.";
    case 404: return "Kayıt bulunamadı.";
    default:
      return err.response.data?.error?.message ?? "Bir hata oluştu.";
  }
}