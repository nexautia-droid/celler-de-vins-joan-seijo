import React from "react";
import HeroHistory from "../../components/history/HeroHistory";
import { useTranslation } from "react-i18next";

const History = () => {
  const { t } = useTranslation();

  return (
    <div>

      {/* HERO */}
      <HeroHistory />

      {/* CONTENIDO DE HISTORIA */}
      <section className="history-content">

        <h2 className="history-section-title">
          {t("history.section_title")}
        </h2>

        <p className="history-paragraph">
          {t("history.p1")}
        </p>

        <p className="history-paragraph">
          {t("history.p2")}
        </p>

        <p className="history-paragraph">
          {t("history.p3")}
        </p>

        <p className="history-paragraph">
          {t("history.p4")}
        </p>

        <p className="history-paragraph">
          {t("history.p5")}
        </p>

        <p className="history-paragraph">
          {t("history.p6")}
        </p>

      </section>
    </div>
  );
};

export default History;
