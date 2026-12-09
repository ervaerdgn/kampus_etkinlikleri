import { api } from "./client";
import type { CampusEvent, EventPayload } from "../types/campus-event";

export type EventFilters = { search?: string; category?: string };

function cleanParams(filters?: EventFilters) {
  const params: Record<string, string> = {};
  if (filters?.search) params.search = filters.search;
  if (filters?.category) params.category = filters.category;
  return params;
}

export async function getEvents(filters?: EventFilters) {
  const { data } = await api.get<CampusEvent[]>("/events", {
    params: cleanParams(filters),
  });
  return data;
}

export async function getUpcomingEvents() {
  const { data } = await api.get<CampusEvent[]>("/events/upcoming");
  return data;
}

export async function getEventById(id: string) {
  const { data } = await api.get<CampusEvent>(`/events/${id}`);
  return data;
}

export async function createEvent(payload: EventPayload) {
  const { data } = await api.post<CampusEvent>("/events", payload);
  return data;
}

export async function updateEvent(id: string, payload: Partial<EventPayload>) {
  const { data } = await api.patch<CampusEvent>(`/events/${id}`, payload);
  return data;
}

export async function deleteEvent(id: string) {
  await api.delete(`/events/${id}`);
}