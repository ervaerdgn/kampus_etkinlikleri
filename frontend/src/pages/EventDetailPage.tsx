import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getEventById } from "../api/event-service";
import { getErrorMessage, getStatus } from "../api/client";
import { useAuth } from "../context/AuthContext";
import type { CampusEvent } from "../types/campus-event";
import Header from "../components/layout/Header";
import Navigation from "../components/layout/Navigation";

export default function EventDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) {
      setError("Etkinlik bulunamadı.");
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError("");

    getEventById(id)
      .then((data) => {
        if (!cancelled) setEvent(data);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(
          getStatus(err) === 404
            ? "Etkinlik bulunamadı."
            : getErrorMessage(err)
        );
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  const isOwner = Boolean(user && event && event.owner === user._id);

  return (
    <>
      <div className="ust-alan">
        <Header
          title={event ? event.title : "Etkinlik Detayı"}
          subtitle={
            event
              ? `${event.category} • ${event.location}`
              : "Etkinlik bilgilerini inceleyin."
          }
        />
        <Navigation />
      </div>

      <div style={{ maxWidth: "720px", margin: "1.5rem auto", padding: "0 1rem" }}>
        {loading ? (
          <p>Yükleniyor...</p>
        ) : error ? (
          <div className="kart">
            <p role="alert" style={{ color: "#b91c1c", marginBottom: "1rem" }}>
              {error}
            </p>
            <Link to="/events">← Listeye dön</Link>
          </div>
        ) : !event ? (
          <p role="alert">Etkinlik bulunamadı.</p>
        ) : (
          <div className="kart">
            <h2 className="bolum-baslik" style={{ marginTop: 0 }}>
              Etkinlik Künyesi
            </h2>
            <p>
              <strong>Tarih:</strong> {event.date}, {event.time}
            </p>
            <p>
              <strong>Yer:</strong> {event.location}
            </p>
            <p>
              <strong>Kategori:</strong> {event.category}
            </p>
            <p>
              <strong>Kontenjan:</strong> {event.capacity} kişi
            </p>
            <p>
              <strong>Açıklama:</strong> {event.description}
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: "1.5rem",
                gap: "1rem",
              }}
            >
              <Link to="/events">← Listeye dön</Link>

              {isOwner && (
                <Link
                  to={`/admin/${event._id}/edit`}
                  className="buton"
                  style={{ textDecoration: "none", color: "#ffffff" }}
                >
                  Bu etkinliği güncelle
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}