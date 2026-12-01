"use client";

import { useEffect, useRef } from "react";
import LeadForm from "./LeadForm";

export default function QuoteModal({ isOpen, onClose }) {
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
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="modal-header">
        <h2 id="quoteModalTitle" style={{ fontSize: "1.2rem" }}>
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
      <div className="modal-body">
        <LeadForm idPrefix="quote" submitLabel="Submit Quote Request" rows={3} />
      </div>
    </dialog>
  );
}
