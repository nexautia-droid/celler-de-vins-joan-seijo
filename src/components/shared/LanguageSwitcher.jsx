import React from "react";
import { useTranslation } from "react-i18next";

import banderaES from "../../assets/images/bandera_espanola.png";
import banderaCAT from "../../assets/images/bandera_catalana.png";

console.log("ES FLAG:", banderaES);
console.log("CAT FLAG:", banderaCAT);

const LanguageSwitcher = () => {
  console.log("🟢 LANGUAGE SWITCHER SE ESTÁ RENDERIZANDO");

  const { i18n } = useTranslation();

  // Idioma actual
  const currentLang = i18n.language.startsWith("ca") ? "ca" : "es";

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
  };

  return (
    <div className="language-switcher">
      
      <button
        onClick={() => changeLanguage("es")}
        className={currentLang === "es" ? "lang-btn active" : "lang-btn"}
      >
        <img src={banderaES} alt="Español" className="flag-icon" />
        <span>ES</span>
      </button>

      <button
        onClick={() => changeLanguage("ca")}
        className={currentLang === "ca" ? "lang-btn active" : "lang-btn"}
      >
        <img src={banderaCAT} alt="Català" className="flag-icon" />
        <span>CA</span>
      </button>

    </div>
  );
};

export default LanguageSwitcher;
