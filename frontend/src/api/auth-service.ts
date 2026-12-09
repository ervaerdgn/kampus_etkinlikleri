import { api } from './client';
import type { User } from '../types/user';

export type RegisterPayload = { name: string; email: string; password: string };

export async function register(payload: RegisterPayload) {
  const { data } = await api.post<User>("/auth/register", payload);
  return data;
}

export async function login(email: string, password: string) {
  const { data } = await api.post<{ token: string; user: User }>(
    "/auth/login", { email, password }
  );
  return data;
}

export async function getCurrentUser() {
  const { data } = await api.get<User>("/auth/me");
  return data;
}