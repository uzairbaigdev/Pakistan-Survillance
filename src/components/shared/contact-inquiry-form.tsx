"use client";

import { useState, type FormEvent } from "react";

export function ContactInquiryForm() {
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const subject = String(data.get("subject"));
    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone") || "Not provided"}`,
      "",
      String(data.get("message")),
    ].join("\n");

    setNotice("Your email app will open with the inquiry details ready to send.");
    window.location.href = `mailto:info@pakistansurveillance.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="contact-inquiry-form" onSubmit={handleSubmit}>
      <div className="contact-form-heading">
        <p className="section-kicker">Drop your email</p>
        <h2>Tell us what you need.</h2>
        <p>Share a few details and we’ll prepare your inquiry for our team.</p>
      </div>
      <div className="contact-form-grid">
        <label>Your name <span>*</span><input name="name" type="text" autoComplete="name" required /></label>
        <label>Your email <span>*</span><input name="email" type="email" autoComplete="email" required /></label>
        <label>Phone number<input name="phone" type="tel" autoComplete="tel" /></label>
        <label>Subject <span>*</span><input name="subject" type="text" required /></label>
        <label className="contact-message-field">Your message <span>*</span><textarea name="message" rows={5} required /></label>
      </div>
      <div className="contact-submit-row">
        <button className="button button-brand" type="submit">Prepare inquiry <span aria-hidden="true">→</span></button>
        <p id="contact-form-notice" role="status" aria-live="polite">{notice}</p>
      </div>
      <p className="contact-form-note">This form opens your email app. It does not send information to this website.</p>
    </form>
  );
}
