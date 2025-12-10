import React from "react";
import { useTranslation } from "react-i18next";
import "../../custom-styles.css";
import heroImage from "../../assets/images/nuestra_seleccion.webp"; // 👈 IMPORTAMOS LA IMAGEN

const HeroPricing = () => {
  const { t } = useTranslation();

  return (
    <div
      className="hero-pricing-container"
      style={{
        backgroundImage: `url(${heroImage})`, // 👈 FORZAMOS AQUÍ EL FONDO
      }}
    >
      <div className="hero-pricing-overlay">
        <h1 className="hero-pricing-title">{t("pricing_hero.title")}</h1>
        <p className="hero-pricing-subtitle">{t("pricing_hero.subtitle")}</p>
      </div>
    </div>
  );
};

export default HeroPricing;
