import { useNavigate, useParams } from "react-router-dom";
import EventForm from "../components/forms/EventForm";
import { useEvents } from "../context/EventsContext";
import type { EventFormData } from "../context/EventsContext";
import Header from "../components/layout/Header";
import Navigation from "../components/layout/Navigation";
import NotFoundPage from "./NotFoundPage";

function EditEventPage() {
  const { id } = useParams();
  const { events, updateEvent } = useEvents();
  const navigate = useNavigate();

  const event = events.find((e) => e._id === id);

  if (!event) {
    return <NotFoundPage />;
  }

  const initialValues: EventFormData = {
    title: event.title,
    category: event.category,
    date: event.date,
    time: event.time,
    location: event.location,
    capacity: String(event.capacity),
    description: event.description,
  };

  function handleSubmit(data: EventFormData) {
    if (!event) return;
    updateEvent(event._id, data);
    navigate("/admin");
  }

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
        <EventForm
          initialValues={initialValues}
          onSubmit={handleSubmit}
          submitText="Güncelle"
        />
      </div>
    </>
  );
}

export default EditEventPage;