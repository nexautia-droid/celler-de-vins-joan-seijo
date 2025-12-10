import { Outlet, NavLink } from "react-router-dom";
import "../custom-styles.css";
import Footer from "../components/shared/Footer";
import LanguageSwitcher from "../components/shared/LanguageSwitcher";
import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";
import CookieConsent from "../components/core/CookieConsent";

export default function AppLayout() {
  const { t } = useTranslation();

  // 🔥 MODO OSCURO POR DEFECTO
  const [darkMode, setDarkMode] = useState(true);

  // Aplica o quita la clase dark al body
  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <div className="layout-container">

      {/* HEADER */}
      <header className="layout-header">
        <div className="brand">Celler de Vins Joan Seijo</div>

        <nav className="nav-menu">
          <NavLink to="/" className="nav-item">{t("header.home")}</NavLink>
          <NavLink to="/history" className="nav-item">{t("header.history")}</NavLink>
          <NavLink to="/pricing" className="nav-item">{t("header.pricing")}</NavLink>
          <NavLink to="/contact" className="nav-item">{t("header.contact")}</NavLink>
        </nav>

        {/* Selector de idioma */}
        <LanguageSwitcher />

        {/* Botón Dark Mode */}
        <button className="darkmode-btn" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️" : "🌙"}
        </button>
      </header>

      {/* CONTENIDO */}
      <main className="layout-content">
        <Outlet />
      </main>

      {/* FOOTER */}
      <Footer />

      {/* 🔥 COOKIE POPUP — Lo pongo debajo de footer */}
      <CookieConsent />

    </div>
  );
}
