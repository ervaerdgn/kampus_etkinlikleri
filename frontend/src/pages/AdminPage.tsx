import { Link } from "react-router-dom";
import { useEvents } from "../context/EventsContext";
import Header from "../components/layout/Header";
import Navigation from "../components/layout/Navigation";

function AdminPage() {
  const { events, deleteEvent } = useEvents();

  function handleDelete(id: string, title: string) {
    if (window.confirm(`"${title}" silinsin mi?`)) {
      deleteEvent(id);
    }
  }

  return (
    <>
      <div className="ust-alan">
        <Header
          title="Etkinlik Yönetimi"
          subtitle="Mevcut etkinlikleri düzenleyin veya yeni etkinlik ekleyin."
        />
        <Navigation />
      </div>

      <div className="yonetim-alani">
        <div style={{ marginBottom: "1rem" }}>
          <Link className="buton" to="/admin/new">
            + Yeni etkinlik
          </Link>
        </div>

        <table className="tablo">
          <thead>
            <tr>
              <th>Etkinlik</th>
              <th>Tarih</th>
              <th>Kategori</th>
              <th>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event._id}>
                <td data-baslik="Etkinlik" style={{ fontWeight: "bold" }}>
                  {event.title}
                </td>
                <td data-baslik="Tarih">{event.date}</td>
                <td data-baslik="Kategori">{event.category}</td>
                <td className="islemler" data-baslik="İşlemler">
                  <Link
                    to={`/admin/${event._id}/edit`}
                    className="buton"
                    style={{ textDecoration: "none" }}
                  >
                    Düzenle
                  </Link>
                  <button
                    type="button"
                    className="buton buton-sil"
                    onClick={() => handleDelete(event._id, event.title)}
                  >
                    Sil
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default AdminPage;