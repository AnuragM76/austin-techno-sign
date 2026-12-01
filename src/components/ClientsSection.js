"use client";

import { useState } from "react";
import { clientsList } from "@/data/siteData";

export default function ClientsSection() {
  const [expanded, setExpanded] = useState(false);
  const visibleClients = expanded ? clientsList : clientsList.slice(0, 4);

  return (
    <section className="section" id="clients">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Trusted Partners</span>
          <h2 className="section-title">Clients &amp; Testimonials</h2>
          <p className="section-subtitle">
            Serving manufacturing and signage leaders across industries.
          </p>
        </div>

        <div className="clients-grid">
          {visibleClients.map((client) => (
            <div className="client-box" key={client}>
              {client}
            </div>
          ))}
        </div>

        <div className="clients-actions">
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setExpanded((prev) => !prev)}
          >
            {expanded ? "View Less" : "View More"}
          </button>
        </div>
      </div>
    </section>
  );
}
