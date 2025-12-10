import React from "react";
import { useTranslation } from "react-i18next";
import { Grid, Card, CardContent, Typography, Box } from "@mui/material";
import HeroCarousel from "../../components/home/HeroCarousel";

// Imágenes
import botellaTinto from "../../assets/images/vino_negro.webp";
import botellaBlanco from "../../assets/images/vino_blanco.webp";
import botellaRosado from "../../assets/images/vino_rosado.webp";

// Videos
import videoES from "../../assets/videos/presentacion_celler_es.mp4";
import videoCA from "../../assets/videos/presentacion_celler_ca.mp4";

// Componente vídeo
import VideoPlayer from "../../components/shared/VideoPlayer";

const Home = () => {
  const { t, i18n } = useTranslation();

  // Elegimos vídeo según idioma
  const videoSeleccionado = i18n.language === "ca" ? videoCA : videoES;

  return (
    <Box>

      {/* HERO */}
      <HeroCarousel />

      {/* SECCIÓN DESTACADOS */}
      <section className="featured-wines-section">
        <h2 className="featured-wines-title">{t("home.featured_title")}</h2>

        <div className="featured-wines-grid">

          <div className="featured-wine-card">
            <img src={botellaTinto} alt="Vino Tinto" className="featured-wine-image" />
            <div className="featured-wine-name">{t("home.wine1_name")}</div>
            <p>{t("home.wine1_desc")}</p>
          </div>

          <div className="featured-wine-card">
            <img src={botellaBlanco} alt="Vino Blanco" className="featured-wine-image" />
            <div className="featured-wine-name">{t("home.wine2_name")}</div>
            <p>{t("home.wine2_desc")}</p>
          </div>

          <div className="featured-wine-card">
            <img src={botellaRosado} alt="Vino Rosado" className="featured-wine-image" />
            <div className="featured-wine-name">{t("home.wine3_name")}</div>
            <p>{t("home.wine3_desc")}</p>
          </div>

        </div>
      </section>

      {/* VIDEO */}
      <VideoPlayer src={videoSeleccionado} />

    </Box>
  );
};

export default Home;
