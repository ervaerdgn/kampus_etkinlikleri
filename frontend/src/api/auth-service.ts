import { api } from './client';
import type { User } from '../types/user';

export async function register(data: { name: string; email: string; password: string }) {
  const res = await api.post('/auth/register', data);
  return res.data;
}

export async function login(data: { email: string; password: string }) {
  const res = await api.post<{ token: string; user: User }>('/auth/login', data);
  return res.data;
}

export async function getCurrentUser(): Promise<User> {
  const res = await api.get<User>('/auth/me');
  return res.data;
}