"use client";

import { useState } from "react";

export default function LeadForm({ idPrefix = "contact", submitLabel = "Send Message", rows = 4 }) {
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // BACKEND INTEGRATION POINT:
    // Replace with fetch("/api/inquiry", { method: "POST", body: new FormData(form) })
    setStatus(
      "Thank you! Your inquiry has been received. (Placeholder handler — connect to your backend or email service.)"
    );
    form.reset();
  };

  return (
    <form className="lead-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor={`${idPrefix}Name`}>Name *</label>
          <input type="text" id={`${idPrefix}Name`} name="name" required />
        </div>
        <div className="form-group">
          <label htmlFor={`${idPrefix}Email`}>Email *</label>
          <input type="email" id={`${idPrefix}Email`} name="email" required />
        </div>
        <div className="form-group">
          <label htmlFor={`${idPrefix}Phone`}>Phone *</label>
          <input type="tel" id={`${idPrefix}Phone`} name="phone" required />
        </div>
        <div className="form-group">
          <label htmlFor={`${idPrefix}Company`}>Company</label>
          <input type="text" id={`${idPrefix}Company`} name="company" />
        </div>
        <div className="form-group">
          <label htmlFor={`${idPrefix}Country`}>Country *</label>
          <input type="text" id={`${idPrefix}Country`} name="country" required />
        </div>
        <div className="form-group">
          <label htmlFor={`${idPrefix}Product`}>Product Interested In *</label>
          <select id={`${idPrefix}Product`} name="product" required>
            <option value="">Select a product...</option>
            <option value="Tekbond Full Range">Tekbond Full Range</option>
            <option value="Placeholder Product 2">[Placeholder Product 2]</option>
            <option value="Placeholder Product 3">[Placeholder Product 3]</option>
            <option value="Placeholder Product 4">[Placeholder Product 4]</option>
          </select>
        </div>
        <div className="form-group full-width">
          <label htmlFor={`${idPrefix}Message`}>Message *</label>
          <textarea id={`${idPrefix}Message`} name="message" rows={rows} required />
        </div>
      </div>

      <button type="submit" className="btn btn-primary">
        {submitLabel}
      </button>

      {status && (
        <div className="form-status" role="status" aria-live="polite">
          {status}
        </div>
      )}
    </form>
  );
}
