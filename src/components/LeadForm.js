"use client";

import { useState, useEffect } from "react";
import { catalogProducts, siteConfig } from "@/data/siteData";

export default function LeadForm({
  idPrefix = "contact",
  submitLabel = "Send via WhatsApp",
  defaultProduct = "",
}) {
  const [status, setStatus] = useState("");
  const [selectedProductName, setSelectedProductName] = useState(defaultProduct);

  useEffect(() => {
    setSelectedProductName(defaultProduct);
  }, [defaultProduct]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const name = data.get("name");
    const email = data.get("email");
    const phone = data.get("phone");
    const company = data.get("company") || "N/A";
    const country = data.get("country");
    const productName = data.get("product");
    const quantity = data.get("quantity");

    const selectedProduct = catalogProducts.find((p) => p.name === productName);
    const priceNote = selectedProduct ? ` (Listed Price: ${selectedProduct.price})` : "";

    const whatsappText = [
      `Hello ${siteConfig.companyName},`,
      `I would like to request a quote for: *${productName}*${priceNote}.`,
      `• Quantity / Requirement Needed: ${quantity}`,
      ``,
      `*Customer Details:*`,
      `• Name: ${name}`,
      `• Phone: ${phone}`,
      `• Email: ${email}`,
      `• Company: ${company}`,
      `• Country: ${country}`,
    ].join("\n");

    const url = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(whatsappText)}`;
    window.open(url, "_blank", "noopener,noreferrer");

    setStatus("Opening WhatsApp with your quote request...");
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
          <select
            id={`${idPrefix}Product`}
            name="product"
            value={selectedProductName}
            onChange={(e) => setSelectedProductName(e.target.value)}
            style={{ width: "100%", maxWidth: "100%", boxSizing: "border-box" }}
            required
          >
            <option value="">Select a product...</option>
            {catalogProducts.map((p) => (
              <option key={p.id} value={p.name}>
                {p.name} ({p.price})
              </option>
            ))}
          </select>
        </div>
        <div className="form-group full-width">
          <label htmlFor={`${idPrefix}Quantity`}>Quantity / Requirement Needed *</label>
          <input
            type="number"
            min="1"
            id={`${idPrefix}Quantity`}
            name="quantity"
            placeholder="Enter number of units/pieces needed"
            required
          />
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
