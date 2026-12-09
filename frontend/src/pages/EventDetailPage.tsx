import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getEventById } from "../api/event-service";
import { getErrorMessage, getStatus } from "../api/client";
import type { CampusEvent } from "../types/campus-event";

export default function EventDetailPage() {
  const { id } = useParams();
  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    setLoading(true);
    setError("");
    getEventById(id)
      .then((data) => { if (!cancelled) setEvent(data); })
      .catch((err) => {
        if (cancelled) return;
        setError(getStatus(err) === 404
          ? "Etkinlik bulunamadı."
          : getErrorMessage(err));
      })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [id]);

  if (loading) return <p>Yükleniyor…</p>;
  if (error) return <p role="alert">{error}</p>;
  if (!event) return null;

  return (/* mevcut detay tasarımın, event alanlarıyla */ <div />);
}