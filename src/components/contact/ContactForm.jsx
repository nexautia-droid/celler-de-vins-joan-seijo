import React from "react";
import { useForm, ValidationError } from "@formspree/react";
import { useTranslation } from "react-i18next";

const ContactForm = () => {
  const { t } = useTranslation();
  const [state, handleSubmit] = useForm("xanrdjwe");

  if (state.succeeded) {
    return (
      <p className="contact-success">
        {t("contact.success")}
      </p>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>

      <div className="form-group">
        <label>{t("contact.name")}</label>
        <input id="nombre" type="text" name="nombre" required />
        <ValidationError prefix="Nombre" field="nombre" errors={state.errors} />
      </div>

      <div className="form-group">
        <label>{t("contact.email")}</label>
        <input id="email" type="email" name="email" required />
        <ValidationError prefix="Email" field="email" errors={state.errors} />
      </div>

      <div className="form-group form-textarea">
        <label>{t("contact.message")}</label>
        <textarea id="mensaje" name="mensaje" rows="5" required />
        <ValidationError prefix="Mensaje" field="mensaje" errors={state.errors} />
      </div>

      <button type="submit" className="contact-btn" disabled={state.submitting}>
        {t("contact.send")}
      </button>

    </form>
  );
};

export default ContactForm;
