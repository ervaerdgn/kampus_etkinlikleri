import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import * as eventService from "../api/event-service";
import { getErrorMessage } from "../api/client";
import type { CampusEvent } from "../types/campus-event";

export interface EventFormData {
  title: string;
  category: string;
  date: string;
  time: string;
  location: string;
  description: string;
  capacity: string | number;
}

interface EventsContextValue {
  events: CampusEvent[];
  loading: boolean;
  error: string;
  search: string;
  category: string;
  setSearch: (value: string) => void;
  setCategory: (value: string) => void;
  addEvent: (data: EventFormData) => Promise<void>;
  updateEvent: (id: string, data: EventFormData) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
}

function toApiDate(date: string): string {
  if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    const [year, month, day] = date.split("-");
    return `${day}-${month}-${year}`;
  }
  return date;
}

const EventsContext = createContext<EventsContextValue | null>(null);

export function EventsProvider({ children }: { children: React.ReactNode }) {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    eventService
      .getEvents({ search, category })
      .then((data) => {
        if (!cancelled) setEvents(data);
      })
      .catch((err) => {
        if (!cancelled) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [search, category]);

  async function addEvent(data: EventFormData) {
    const payload = {
      title: data.title,
      category: data.category as CampusEvent["category"],
      date: toApiDate(data.date),
      time: data.time,
      location: data.location,
      capacity: Number(data.capacity),
      description: data.description,
    };
    const created = await eventService.createEvent(payload);
    setEvents((prev) => [...prev, created]);
  }

  async function updateEvent(id: string, data: EventFormData) {
    const payload = {
      title: data.title,
      category: data.category as CampusEvent["category"],
      date: toApiDate(data.date),
      time: data.time,
      location: data.location,
      capacity: Number(data.capacity),
      description: data.description,
    };
    const updated = await eventService.updateEvent(id, payload);
    setEvents((prev) => prev.map((e) => (e._id === id ? updated : e)));
  }

  async function deleteEvent(id: string) {
    await eventService.deleteEvent(id);
    setEvents((prev) => prev.filter((e) => e._id !== id));
  }

  return (
    <EventsContext.Provider
      value={{
        events,
        loading,
        error,
        search,
        category,
        setSearch,
        setCategory,
        addEvent,
        updateEvent,
        deleteEvent,
      }}
    >
      {children}
    </EventsContext.Provider>
  );
}

export function useEvents() {
  const value = useContext(EventsContext);
  if (value === null) throw new Error("Provider yok");
  return value;
}