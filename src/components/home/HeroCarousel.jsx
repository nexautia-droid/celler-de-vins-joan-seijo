import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

// Importamos SOLO la primera imagen
import img1 from "../../assets/images/nuestro_celler.webp";

const imagesToLoad = [
  () => import("../../assets/images/nuestro_museo.webp"),
  () => import("../../assets/images/campo_vinedos.webp"),
  () => import("../../assets/images/celler_joan.webp"),
];

const HeroCarousel = () => {
  const { t } = useTranslation();

  // Al principio solo 1 imagen
  const [images, setImages] = useState([img1]);
  const [index, setIndex] = useState(0);

  // 🔥 Lazy loading REAL usando import dinámico
  useEffect(() => {
    Promise.all(imagesToLoad.map((fn) => fn().then((m) => m.default)))
      .then((loaded) => {
        setImages([img1, ...loaded]); // Cuando estén todas, añadimos
      })
      .catch((err) => console.error("Error cargando imágenes:", err));
  }, []);

  // ⏱ Rotación automática cada 4 segundos
  useEffect(() => {
    if (images.length <= 1) return; // evita rotación mientras carga

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images]);

  return (
    <div className="hero-carousel-container">

      {images.map((img, i) => (
        <div
          key={i}
          className={`hero-slide ${i === index ? "active" : ""}`}
          style={{ backgroundImage: `url(${img})` }}
        ></div>
      ))}

      {/* Texto sobrepuesto */}
      <div className="hero-carousel-text-wrapper">
        <div className="hero-carousel-text-box">
          <h1 className="hero-title">{t("hero.welcome")}</h1>
          <h3 className="hero-subtitle">{t("hero.subtitle")}</h3>
        </div>
      </div>
    </div>
  );
};

export default HeroCarousel;
