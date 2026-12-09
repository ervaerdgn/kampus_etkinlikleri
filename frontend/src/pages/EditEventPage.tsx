import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import EventForm from "../components/forms/EventForm";
import { useEvents } from "../context/EventsContext";
import type { EventFormData } from "../context/EventsContext";
import { useAuth } from "../context/AuthContext";
import { getEventById } from "../api/event-service";
import { getErrorMessage, getStatus } from "../api/client";
import type { CampusEvent } from "../types/campus-event";
import Header from "../components/layout/Header";
import Navigation from "../components/layout/Navigation";


function toInputDate(date: string): string {
  if (/^\d{2}-\d{2}-\d{4}$/.test(date)) {
    const [day, month, year] = date.split("-");
    return `${year}-${month}-${day}`;
  }
  return date;
}

function EditEventPage() {
  const { id } = useParams();
  const { updateEvent } = useEvents();
  const { user } = useAuth();
  const navigate = useNavigate();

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

  async function handleSubmit(data: EventFormData) {
    if (!event) return;
    await updateEvent(event._id, data);
    navigate("/admin");
  }

  const isOwner = Boolean(user && event && event.owner === user._id);

  return (
    <>
      <div className="ust-alan">
        <Header
          title="Kampüs Etkinlikleri"
          subtitle="Fakültedeki seminer, atölye ve söyleşileri tek yerden takip edin."
        />
        <Navigation />
      </div>

      <div style={{ padding: "1rem" }}>
        <h2 className="bolum-baslik">Etkinlik Güncelle</h2>

        {loading ? (
          <p>Yükleniyor…</p>
        ) : error ? (
          <p role="alert">{error}</p>
        ) : !event ? (
          <p role="alert">Etkinlik bulunamadı.</p>
        ) : !isOwner ? (
          <div className="kart">
            <p role="alert" style={{ color: "#b91c1c", marginBottom: "1rem" }}>
              Bu etkinlik size ait değil.
            </p>
            <Link
              to="/admin"
              className="buton"
              style={{ textDecoration: "none", color: "#ffffff" }}
            >
              Yönetim paneline dön
            </Link>
          </div>
        ) : (
          <EventForm
            key={event._id}
            initialValues={{
              title: event.title,
              category: event.category,
              date: toInputDate(event.date),
              time: event.time,
              location: event.location,
              capacity: String(event.capacity),
              description: event.description,
            }}
            onSubmit={handleSubmit}
            submitText="Güncelle"
          />
        )}
      </div>
    </>
  );
}

export default EditEventPage;