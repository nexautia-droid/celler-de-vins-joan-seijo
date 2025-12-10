import React from "react";
import { useTranslation } from "react-i18next";
import heroImage from "../../assets/images/nuestra_historia.webp";

const HeroHistory = () => {
  const { t } = useTranslation();

  return (
    <div
      className="hero-history-container"
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >
      <div className="hero-history-overlay">
        <h1 className="hero-history-title">
          {t("history.title")}
        </h1>

        <p className="hero-history-subtitle">
          {t("history.subtitle")}
        </p>
      </div>
    </div>
  );
};

export default HeroHistory;
