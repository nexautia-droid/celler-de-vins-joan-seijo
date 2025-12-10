import React from "react";
import { Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
        backgroundColor: "#333",
        color: "white",
        textAlign: "center",
        py: 3,
        mt: 4
      }}
    >
      <Typography variant="body2">
        © 2025 — Celler de Vins Joan Seijo · {t("footer.rights")}
      </Typography>
    </Box>
  );
};

export default Footer;
