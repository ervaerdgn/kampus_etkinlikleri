import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { isAxiosError } from "axios";
import Header from "../components/layout/Header";
import Navigation from "../components/layout/Navigation";
import { register } from "../api/auth-service";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../api/client";

function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmError, setConfirmError] = useState("");
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setFormError("");
    let isValid = true;

    if (name.trim().length < 3) {
      setNameError("Ad soyad en az 3 karakter olmalı.");
      isValid = false;
    } else {
      setNameError("");
    }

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

    if (password !== confirmPassword) {
      setConfirmError("Şifreler birbiriyle eşleşmiyor.");
      isValid = false;
    } else {
      setConfirmError("");
    }

    if (!isValid) return;

    setSubmitting(true);
    try {
      await register({
        name: name.trim(),
        email: email.trim(),
        password,
      });
      await login(email.trim(), password);
      navigate("/admin");
    } catch (err) {
      if (isAxiosError(err) && err.response?.status === 409) {
        setFormError("Bu e-posta zaten kayıtlı.");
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
        <Header title="Kayıt Ol" subtitle="Yeni bir hesap oluşturun." />
        <Navigation />
      </div>

      <div style={{ maxWidth: "500px", margin: "2rem auto", padding: "0 1rem" }}>
        <form onSubmit={handleRegister} className="kart" noValidate>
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
            <label htmlFor="name">Ad Soyad</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={nameError ? "hata" : ""}
            />
            {nameError && <span className="alan-hata">{nameError}</span>}
          </div>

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

          <div className="alan">
            <label htmlFor="confirmPassword">Şifre (tekrar)</label>
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={confirmError ? "hata" : ""}
            />
            {confirmError && <span className="alan-hata">{confirmError}</span>}
          </div>

          <button
            type="submit"
            disabled={submitting}
            style={{ width: "100%", marginTop: "1rem" }}
          >
            {submitting ? "Kaydediliyor..." : "Kayıt ol"}
          </button>
        </form>

        <p style={{ marginTop: "1.5rem", textAlign: "center" }}>
          Zaten hesabın var mı?{" "}
          <Link
            to="/login"
            style={{
              color: "var(--renk-ana)",
              fontWeight: "bold",
              textDecoration: "none",
            }}
          >
            Giriş yap
          </Link>
        </p>
      </div>
    </>
  );
}

export default RegisterPage;