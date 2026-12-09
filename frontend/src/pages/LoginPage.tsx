import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { isAxiosError } from "axios";
import Header from "../components/layout/Header";
import Navigation from "../components/layout/Navigation";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../api/client";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setFormError("");
    let isValid = true;

    if (!email.includes("@") || !email.includes(".")) {
      setEmailError("Geçerli bir e-posta girin.");
      isValid = false;
    } else {
      setEmailError("");
    }

    if (password.length < 6) {
      setPasswordError("Şifre en az 6 karakter olmalı.");
      isValid = false;
    } else {
      setPasswordError("");
    }

    if (!isValid) return;

    setSubmitting(true);
    try {
      await login(email, password);
      navigate("/admin");
    } catch (err) {
      if (isAxiosError(err) && err.response?.status === 401) {
        setFormError("E-posta ya da şifre hatalı.");
      } else {
        setFormError(getErrorMessage(err));
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <div className="ust-alan">
        <Header title="Giriş Yap" subtitle="Yönetim paneline erişmek için giriş yapın." />
        <Navigation />
      </div>

      <div style={{ maxWidth: "500px", margin: "2rem auto", padding: "0 1rem" }}>
        <form onSubmit={handleLogin} className="kart" noValidate>
          {formError && (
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
              {formError}
            </p>
          )}

          <div className="alan">
            <label htmlFor="email">E-posta</label>
            <input
              id="email"
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={emailError ? "hata" : ""}
            />
            {emailError && <span className="alan-hata">{emailError}</span>}
          </div>

          <div className="alan">
            <label htmlFor="password">Şifre</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={passwordError ? "hata" : ""}
            />
            {passwordError && <span className="alan-hata">{passwordError}</span>}
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <Link to="/forgot-password" style={{ fontSize: "0.9rem", color: "var(--renk-ana)", textDecoration: "none" }}>
              Şifremi unuttum?
            </Link>
          </div>

          <button type="submit" disabled={submitting} style={{ width: "100%" }}>
            {submitting ? "Giriş yapılıyor..." : "Giriş yap"}
          </button>
        </form>

        <p style={{ marginTop: "1.5rem", textAlign: "center" }}>
          Hesabın yok mu? <Link to="/register" style={{ color: "var(--renk-ana)", fontWeight: "bold", textDecoration: "none" }}>Kayıt ol</Link>
        </p>
      </div>
    </>
  );
}

export default LoginPage;