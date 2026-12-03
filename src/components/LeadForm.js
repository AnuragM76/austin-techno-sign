"use client";

import { useState, useEffect, useRef } from "react";
import { catalogProducts, siteConfig } from "@/data/siteData";

export default function LeadForm({
  idPrefix = "contact",
  submitLabel = "Send via WhatsApp",
  defaultProduct = "",
}) {
  const [status, setStatus] = useState("");
  const [selectedProductName, setSelectedProductName] = useState(defaultProduct);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    setSelectedProductName(defaultProduct);
  }, [defaultProduct]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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
        <div className="form-group" ref={dropdownRef} style={{ position: "relative" }}>
          <label htmlFor={`${idPrefix}Product`}>Product Interested In *</label>
          <input
            type="hidden"
            id={`${idPrefix}Product`}
            name="product"
            value={selectedProductName}
            required
          />
          <button
            type="button"
            onClick={() => setDropdownOpen((prev) => !prev)}
            style={{
              width: "100%",
              padding: "10px 12px",
              border: "1px solid var(--color-border, #d1d5db)",
              borderRadius: "var(--radius-sm, 6px)",
              backgroundColor: "#ffffff",
              color: selectedProductName ? "#111827" : "#6b7280",
              textAlign: "left",
              cursor: "pointer",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: "0.95rem",
            }}
          >
            <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {selectedProductName || "Select a product..."}
            </span>
            <span style={{ marginLeft: "8px", fontSize: "0.75rem" }}>&#9662;</span>
          </button>
          {dropdownOpen && (
            <ul
              style={{
                position: "absolute",
                top: "100%",
                left: 0,
                right: 0,
                maxHeight: "220px",
                overflowY: "auto",
                backgroundColor: "#ffffff",
                border: "1px solid #d1d5db",
                borderRadius: "8px",
                boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
                zIndex: 9999,
                margin: "4px 0 0",
                padding: "4px 0",
                listStyle: "none",
              }}
            >
              {catalogProducts.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProductName(p.name);
                      setDropdownOpen(false);
                    }}
                    style={{
                      width: "100%",
                      padding: "8px 12px",
                      textAlign: "left",
                      border: "none",
                      background: selectedProductName === p.name ? "#f1f5f9" : "transparent",
                      color: "#111827",
                      cursor: "pointer",
                      fontSize: "0.9rem",
                    }}
                  >
                    {p.name} ({p.price})
                  </button>
                </li>
              ))}
            </ul>
          )}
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
