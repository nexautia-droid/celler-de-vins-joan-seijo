import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

const CookieConsent = () => {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("cookieConsent");

    if (saved === "accepted" || saved === "rejected") {
      setVisible(false);
    } else {
      setVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "accepted");
    setVisible(false);
  };

  const handleReject = () => {
    localStorage.setItem("cookieConsent", "rejected");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        padding: "20px",
        background: "rgba(0,0,0,0.85)",
        color: "white",
        borderRadius: "12px",
        width: "300px",
        zIndex: 9999,
        boxShadow: "0 4px 10px rgba(0,0,0,0.4)",
      }}
    >
      <p style={{ marginBottom: "15px" }}>
        {t("cookies.message")}
      </p>

      <div style={{ display: "flex", justifyContent: "space-between", gap: "10px" }}>
        <button
          onClick={handleReject}
          style={{
            flex: 1,
            background: "#777",
            border: "none",
            color: "white",
            padding: "10px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          {t("cookies.reject")}
        </button>

        <button
          onClick={handleAccept}
          style={{
            flex: 1,
            background: "#4caf50",
            border: "none",
            color: "white",
            padding: "10px",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          {t("cookies.accept")}
        </button>
      </div>
    </div>
  );
};

export default CookieConsent;
