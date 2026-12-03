"use client";

import { useEffect, useRef } from "react";
import LeadForm from "./LeadForm";

export default function QuoteModal({ isOpen, onClose, defaultProduct = "" }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      className="quote-modal"
      aria-labelledby="quoteModalTitle"
      style={{
        maxWidth: "680px",
        width: "94%",
        borderRadius: "12px",
        padding: 0,
        border: "none",
        overflowX: "hidden",
        boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
      }}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="modal-header" style={{ padding: "16px 22px", borderBottom: "1px solid #e5e7eb" }}>
        <h2 id="quoteModalTitle" style={{ fontSize: "1.15rem", margin: 0 }}>
          Request a Quote
        </h2>
        <button
          type="button"
          className="modal-close"
          aria-label="Close modal"
          onClick={onClose}
        >
          &times;
        </button>
      </div>
      <div className="modal-body" style={{ padding: "18px 22px" }}>
        <LeadForm
          idPrefix="quote"
          submitLabel="Send Quote via WhatsApp"
          defaultProduct={defaultProduct}
        />
      </div>
    </dialog>
  );
}
