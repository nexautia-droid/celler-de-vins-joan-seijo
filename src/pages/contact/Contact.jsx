import React from "react";
import { useTranslation } from "react-i18next";
import HeroContact from "../../components/contact/HeroContact";
import ContactForm from "../../components/contact/ContactForm";

const Contact = () => {
  const { t } = useTranslation();

  return (
    <>
      <HeroContact />

      <section className="contact-section">
        <h2 className="contact-title">
          {t("contact.section_title")}
        </h2>

        <p className="contact-description">
          {t("contact.section_subtitle")}
        </p>

        <ContactForm />
      </section>
    </>
  );
};

export default Contact;
