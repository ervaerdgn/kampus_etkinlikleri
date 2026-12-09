import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUpcomingEvents } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import type { CampusEvent } from "../types/campus-event";
import EventList from "../components/events/EventList";
import Header from "../components/layout/Header";
import Navigation from "../components/layout/Navigation";

function HomePage() {
  const [upcoming, setUpcoming] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    getUpcomingEvents()
      .then((data) => {
        if (!cancelled) setUpcoming(data);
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
  }, []);

  let content;
  if (loading) {
    content = <p>Yükleniyor…</p>;
  } else if (error) {
    content = <p role="alert">{error}</p>;
  } else if (upcoming.length === 0) {
    content = <p>Henüz etkinlik yok.</p>;
  } else {
  
    content = <EventList events={upcoming.slice(0, 2)} />;
  }

  return (
    <>
      <div className="ust-alan">
        <Header title="Kampüs Etkinlikleri" subtitle="Fakültedeki seminer, atölye ve söyleşileri tek yerden takip edin." />
        <Navigation />
      </div>
      <div style={{ padding: "1rem" }}>
        <h2 className="bolum-baslik">Yaklaşan Etkinlikler</h2>
        {content}
        <div className="butonlar">
          <Link className="buton" to="/events">Tüm etkinlikleri gör</Link>
        </div>
      </div>
    </>
  );
}
export default HomePage;