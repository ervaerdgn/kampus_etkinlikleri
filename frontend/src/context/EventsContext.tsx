import React, {
  createContext, useContext, useEffect, useState,
} from 'react';
import * as eventService from '../api/event-service';
import { getErrorMessage } from '../api/client';
import type { CampusEvent } from '../types/campus-event';

export interface EventFormData {
  title: string;
  category: string;
  date: string;
  time: string;
  location: string;
  description: string;
  capacity: string;
}

interface EventsContextValue {
  events: CampusEvent[];
  loading: boolean;
  error: string;
  search: string;
  category: string;
  setSearch: (value: string) => void;
  setCategory: (value: string) => void;
  addEvent: (data: EventFormData) => void;
  updateEvent: (id: string, data: EventFormData) => void;
  deleteEvent: (id: string) => void;
}

const EventsContext = createContext<EventsContextValue | null>(null);

export function EventsProvider({ children }: { children: React.ReactNode }) {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    let cancelled = false; 
    setLoading(true);
    setError('');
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


  function addEvent(data: EventFormData) {
    const newEvent = {
      _id: 'event-' + Date.now(),
      title: data.title,
      category: data.category,
      date: data.date,
      time: data.time,
      location: data.location,
      description: data.description,
      capacity: Number(data.capacity) || 0,
    } as CampusEvent;
    setEvents((prev) => [newEvent, ...prev]);
  }

  function updateEvent(id: string, data: EventFormData) {
    setEvents((prev) =>
      prev.map((e) =>
        e._id === id
          ? ({
              ...e,
              title: data.title,
              category: data.category,
              date: data.date,
              time: data.time,
              location: data.location,
              description: data.description,
              capacity: Number(data.capacity) || 0,
            } as CampusEvent)
          : e
      )
    );
  }

  function deleteEvent(id: string) {
    setEvents((prev) => prev.filter((e) => e._id !== id));
  }

  return (
    <EventsContext.Provider
      value={{
        events, loading, error, search, category,
        setSearch, setCategory, addEvent, updateEvent, deleteEvent,
      }}
    >
      {children}
    </EventsContext.Provider>
  );
}

export function useEvents() {
  const value = useContext(EventsContext);
  if (value === null) throw new Error('Provider yok');
  return value;
}