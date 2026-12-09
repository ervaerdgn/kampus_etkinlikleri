import { useNavigate } from "react-router-dom";
import EventForm from "../components/forms/EventForm";
import { useEvents } from "../context/EventsContext";
import type { EventFormData } from "../context/EventsContext";
import Header from "../components/layout/Header";
import Navigation from "../components/layout/Navigation";

function AddEventPage() {
  const { addEvent } = useEvents();
  const navigate = useNavigate();

  async function handleSubmit(data: EventFormData) {
    await addEvent(data);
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
        <h2 className="bolum-baslik">Etkinlik Ekle</h2>
        <EventForm onSubmit={handleSubmit} submitText="Kaydet" />
      </div>
    </>
  );
}

export default AddEventPage;