import React from "react";
import heroImage from "../../assets/images/campo_vinedos.webp";
import { useTranslation } from "react-i18next";

const Hero = () => {
  const { t } = useTranslation();

  return (
    <div className="hero-container">
      <img src={heroImage} alt="Campo de viñedos" className="hero-image" />

      <div className="hero-text-wrapper">
        <div className="hero-text-box">
          <h1 className="hero-title">{t("hero.welcome")}</h1>
          <h3 className="hero-subtitle">{t("hero.subtitle")}</h3>
        </div>
      </div>
    </div>
  );
};

export default Hero;
