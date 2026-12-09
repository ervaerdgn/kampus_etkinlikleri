import { useEffect, useState } from "react";
import EventList from "../components/events/EventList";
import EventFilter from "../components/events/EventFilter";
import Header from "../components/layout/Header";
import Navigation from "../components/layout/Navigation";
import type { CampusEvent, Category } from "../types/campus-event";
import { getEvents } from "../api/event-service";
import { getErrorMessage } from "../api/client";

const CATEGORIES: Category[] = ["Seminer", "Atölye", "Söyleşi", "Yarışma"];

function EventsPage() {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState<Category | "">("");

  useEffect(() => {
    let active = true;

    async function loadEvents() {
      setLoading(true);
      setError("");
      try {
        const data = await getEvents({
          search: searchText || undefined,
          category: category || undefined,
        });
        if (active) setEvents(data);
      } catch (err) {
        if (active) setError(getErrorMessage(err));
      } finally {
        if (active) setLoading(false);
      }
    }

    loadEvents();
    return () => {
      active = false;
    };
  }, [searchText, category]);

  const isFiltered = searchText.trim() !== "" || category !== "";

  return (
    <>
      <div className="ust-alan">
        <Header
          title="Tüm Etkinlikler"
          subtitle="Kampüste düzenlenen tüm etkinlikler."
        />
        <Navigation />
      </div>

      <div style={{ padding: "1rem" }}>
        <EventFilter
          searchText={searchText}
          category={category}
          categories={CATEGORIES}
          onSearchChange={setSearchText}
          onCategoryChange={setCategory}
        />

        {loading ? (
          <p>Yükleniyor...</p>
        ) : error ? (
          <div className="hata-kutusu" role="alert">
            {error}
          </div>
        ) : events.length === 0 ? (
          <p>
            {isFiltered
              ? "Aramanıza uygun etkinlik bulunamadı."
              : "Henüz etkinlik yok."}
          </p>
        ) : (
          <>
            <p id="sonuc">{events.length} etkinlik listeleniyor.</p>
            <EventList events={events} />
          </>
        )}
      </div>
    </>
  );
}

export default EventsPage;