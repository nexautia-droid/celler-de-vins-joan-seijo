import React from "react";
import heroImage from "../../assets/images/contacto.webp";
import { useTranslation } from "react-i18next";

const HeroContact = () => {
  const { t } = useTranslation();

  return (
    <div
      className="hero-contact-container"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="hero-contact-overlay">
        <h1 className="hero-contact-title">{t("contact.hero_title")}</h1>
        <p className="hero-contact-subtitle">{t("contact.hero_subtitle")}</p>
      </div>
    </div>
  );
};

export default HeroContact;
