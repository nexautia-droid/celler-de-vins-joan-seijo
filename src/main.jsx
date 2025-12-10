import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./index.css";
import "./custom-styles.css";

import { I18nextProvider } from "react-i18next";
import i18n from "./services/i18n";

import AppLayout from "./layouts/AppLayout.jsx";
import Home from "./pages/home/Home";
import History from "./pages/history/History.jsx";
import Pricing from "./pages/pricing/Pricing.jsx";
import Contact from "./pages/contact/Contact.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <I18nextProvider i18n={i18n}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Home />} />
            <Route path="history" element={<History />} />
            <Route path="pricing" element={<Pricing />} />
            <Route path="contact" element={<Contact />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </I18nextProvider>
  </StrictMode>
);
