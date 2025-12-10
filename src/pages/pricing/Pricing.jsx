import React, { useState } from "react";
import {
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from "@mui/material";

import { useTranslation } from "react-i18next";

import HeroPricing from "../../components/pricing/HeroPricing";
import "../../custom-styles.css";

// 🔥 Imágenes de botellas
import botellaNegra from "../../assets/images/vino_negro.webp";
import botellaBlanca from "../../assets/images/vino_blanco.webp";
import botellaRosada from "../../assets/images/vino_rosado.webp";

// 🔥 Lista de vinos
const vinos = [
  { nombre: "vino1", tipo: "Tinto", acompanamiento: ["carne", "queso"], ocasion: ["cena"], precio: 15 },
  { nombre: "vino2", tipo: "Tinto", acompanamiento: ["carne"], ocasion: ["comida"], precio: 18 },
  { nombre: "vino3", tipo: "Blanco", acompanamiento: ["pescado", "marisco"], ocasion: ["almuerzo"], precio: 12 },
  { nombre: "vino4", tipo: "Blanco", acompanamiento: ["ensaladas"], ocasion: ["cena"], precio: 14 },
  { nombre: "vino5", tipo: "Rosado", acompanamiento: ["aperitivo", "postre"], ocasion: ["tarde"], precio: 13 },
  { nombre: "vino6", tipo: "Rosado", acompanamiento: ["ensaladas", "aperitivo"], ocasion: ["almuerzo"], precio: 14 },
  { nombre: "vino7", tipo: "Tinto", acompanamiento: ["carne", "caza"], ocasion: ["cena"], precio: 20 },
  { nombre: "vino8", tipo: "Tinto", acompanamiento: ["queso"], ocasion: ["especial"], precio: 22 },
  { nombre: "vino9", tipo: "Blanco", acompanamiento: ["pescado"], ocasion: ["cena"], precio: 16 },
  { nombre: "vino10", tipo: "Blanco", acompanamiento: ["marisco"], ocasion: ["almuerzo"], precio: 17 },
  { nombre: "vino11", tipo: "Rosado", acompanamiento: ["aperitivo"], ocasion: ["tarde"], precio: 12 },
  { nombre: "vino12", tipo: "Rosado", acompanamiento: ["ensaladas"], ocasion: ["almuerzo"], precio: 13 },
  { nombre: "vino13", tipo: "Tinto", acompanamiento: ["carne"], ocasion: ["cena"], precio: 25 },
  { nombre: "vino14", tipo: "Tinto", acompanamiento: ["queso"], ocasion: ["especial"], precio: 28 },
  { nombre: "vino15", tipo: "Blanco", acompanamiento: ["postre"], ocasion: ["cena"], precio: 15 },
  { nombre: "vino16", tipo: "Blanco", acompanamiento: ["postre"], ocasion: ["especial"], precio: 18 },
  { nombre: "vino17", tipo: "Rosado", acompanamiento: ["aperitivo", "ensaladas"], ocasion: ["tarde"], precio: 16 },
  { nombre: "vino18", tipo: "Rosado", acompanamiento: ["aperitivo"], ocasion: ["almuerzo"], precio: 17 },
  { nombre: "vino19", tipo: "Tinto", acompanamiento: ["carne"], ocasion: ["cena"], precio: 30 },
  { nombre: "vino20", tipo: "Tinto", acompanamiento: ["caza"], ocasion: ["especial"], precio: 32 }
];

// 🔥 Opciones de filtros
const tiposComida = ["todos", "carne", "pescado", "marisco", "ensaladas", "aperitivo", "postre"];
const ocasiones = ["todos", "almuerzo", "cena", "tarde", "especial"];

const Pricing = () => {
  const { t } = useTranslation();

  const [acompanamiento, setAcompanamiento] = useState("todos");
  const [ocasion, setOcasion] = useState("todos");

  const vinosFiltrados = vinos.filter(v =>
    (acompanamiento === "todos" || v.acompanamiento.includes(acompanamiento)) &&
    (ocasion === "todos" || v.ocasion.includes(ocasion))
  );

  // 🔥 función que devuelve la imagen según tipo
  const getBottleImage = (tipo) => {
    const t = tipo.toLowerCase();
    if (t === "tinto") return botellaNegra;
    if (t === "blanco") return botellaBlanca;
    return botellaRosada;
  };

  return (
    <Box>
      <HeroPricing />

      <Box className="pricing-content">

        <h2 className="pricing-title">{t("pricing.title")}</h2>

        {/* Filtros */}
        <div className="pricing-filters">

          <FormControl>
            <InputLabel>{t("pricing.filter_food")}</InputLabel>
            <Select
              value={acompanamiento}
              onChange={(e) => setAcompanamiento(e.target.value)}
              label={t("pricing.filter_food")}
            >
              {tiposComida.map(ti => (
                <MenuItem key={ti} value={ti}>
                  {t(`pricing.food.${ti}`)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl>
            <InputLabel>{t("pricing.filter_ocasion")}</InputLabel>
            <Select
              value={ocasion}
              onChange={(e) => setOcasion(e.target.value)}
              label={t("pricing.filter_ocasion")}
            >
              {ocasiones.map(o => (
                <MenuItem key={o} value={o}>
                  {t(`pricing.ocasion.${o}`)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

        </div>

        {/* GRID DE VINOS */}
        <div className="pricing-grid">
          {vinosFiltrados.map((vino, index) => (
            <div key={index} className="pricing-card">

              {/* 🔥 Imagen según tipo de vino */}
              <img
                src={getBottleImage(vino.tipo)}
                alt={vino.tipo}
                className="pricing-wine-image"
              />

              <h3>{t(`pricing.wines.${vino.nombre}.name`)}</h3>
              <p>{t(`pricing.wines.${vino.nombre}.desc`)}</p>
              <strong>{vino.precio} €</strong>
            </div>
          ))}
        </div>

      </Box>
    </Box>
  );
};

export default Pricing;
