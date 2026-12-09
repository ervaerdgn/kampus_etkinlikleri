import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Navigation() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.5rem" }}>
      <NavLink to="/" end>
        Ana Sayfa
      </NavLink>
      <NavLink to="/events">Etkinlikler</NavLink>

      {user ? (
        <>
          <NavLink to="/admin">Yönetim</NavLink>
          <span
            style={{
              marginLeft: "auto",
              color: "#ffffff",
              fontWeight: 600,
              padding: "0.4rem 0.5rem",
            }}
          >
            {user.name}
          </span>
          <button
            type="button"
            onClick={handleLogout}
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.2)",
              color: "#ffffff",
              border: "1px solid rgba(255, 255, 255, 0.5)",
              borderRadius: "6px",
              padding: "0.4rem 0.8rem",
              cursor: "pointer",
            }}
          >
            Çıkış
          </button>
        </>
      ) : (
        <>
          <NavLink to="/login">Giriş</NavLink>
          <NavLink to="/register">Kayıt</NavLink>
        </>
      )}
    </nav>
  );
}

export default Navigation;