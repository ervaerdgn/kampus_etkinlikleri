import { useState } from "react";
import { Link } from "react-router-dom";
import { useEvents } from "../context/EventsContext";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../api/client";
import Header from "../components/layout/Header";
import Navigation from "../components/layout/Navigation";

function AdminPage() {
  const { events, loading, error, deleteEvent } = useEvents();
  const { user } = useAuth();
  const [actionError, setActionError] = useState("");

  async function handleDelete(id: string, title: string) {
    if (!window.confirm(`"${title}" silinsin mi?`)) return;

    setActionError("");
    try {
      await deleteEvent(id);
    } catch (err) {
      setActionError(getErrorMessage(err));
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

        {actionError && (
          <p
            role="alert"
            style={{
              color: "#b91c1c",
              backgroundColor: "#fef2f2",
              border: "1px solid #f87171",
              borderRadius: "6px",
              padding: "0.75rem",
              marginBottom: "1rem",
            }}
          >
            {actionError}
          </p>
        )}

        {loading ? (
          <p>Yükleniyor...</p>
        ) : error ? (
          <p role="alert">{error}</p>
        ) : events.length === 0 ? (
          <p>Henüz etkinlik yok.</p>
        ) : (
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
              {events.map((event) => {
                const isOwner = Boolean(user && event.owner === user._id);

                return (
                  <tr key={event._id}>
                    <td data-baslik="Etkinlik" style={{ fontWeight: "bold" }}>
                      {event.title}
                    </td>
                    <td data-baslik="Tarih">{event.date}</td>
                    <td data-baslik="Kategori">{event.category}</td>
                    <td className="islemler" data-baslik="İşlemler">
                      {isOwner ? (
                        <>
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
                        </>
                      ) : (
                        <span style={{ color: "#6b7280", fontSize: "0.9rem" }}>
                          Başkasına ait
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

export default AdminPage;