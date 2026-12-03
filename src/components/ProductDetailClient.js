"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import QuoteModal from "@/components/QuoteModal";
import { siteConfig } from "@/data/siteData";

export default function ProductDetailClient({ product, relatedProducts }) {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const gallery = product.images && product.images.length > 0 ? product.images : product.image ? [product.image] : [];
  const [activeImage, setActiveImage] = useState(gallery[0] || null);

  return (
    <>
      <Navbar onOpenQuote={() => setQuoteOpen(true)} />

      <main style={{ paddingTop: "88px", minHeight: "80vh", background: "#f8fafc" }}>
        <section className="section" style={{ paddingTop: "32px" }}>
          <div className="container">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              style={{
                fontSize: "0.875rem",
                color: "#6b7280",
                marginBottom: "24px",
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
                alignItems: "center",
              }}
            >
              <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>
                Home
              </Link>
              <span>/</span>
              <Link href="/products" style={{ color: "inherit", textDecoration: "none" }}>
                Products
              </Link>
              <span>/</span>
              <Link
                href={`/products?category=${encodeURIComponent(product.category)}`}
                style={{ color: "inherit", textDecoration: "none" }}
              >
                {product.category}
              </Link>
              <span>/</span>
              <span style={{ color: "#111827", fontWeight: 600 }}>{product.name}</span>
            </nav>

            {/* 2-Column Product Hero */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: "36px",
                background: "#ffffff",
                padding: "32px",
                borderRadius: "12px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
                alignItems: "center",
              }}
            >
              {/* Left: Studio Image */}
              <div>
                <div
                  style={{
                    background: "#f4f6f8",
                    borderRadius: "10px",
                    minHeight: "320px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "24px",
                  }}
                >
                  {activeImage ? (
                    <img
                      src={activeImage}
                      alt={product.name}
                      style={{
                        maxWidth: "100%",
                        maxHeight: "360px",
                        objectFit: "contain",
                      }}
                    />
                  ) : (
                    <span style={{ color: "#6b7280", fontWeight: 600, fontSize: "1.1rem" }}>
                      {product.name}
                    </span>
                  )}
                </div>
                {gallery.length > 1 && (
                  <div style={{ display: "flex", gap: "10px", marginTop: "12px", justifyContent: "center" }}>
                    {gallery.map((imgUrl, idx) => (
                      <button
                        key={imgUrl}
                        type="button"
                        onClick={() => setActiveImage(imgUrl)}
                        style={{
                          width: "64px",
                          height: "64px",
                          padding: "4px",
                          borderRadius: "8px",
                          border: activeImage === imgUrl ? "2px solid var(--accent, #e63946)" : "1px solid #d1d5db",
                          background: "#ffffff",
                          cursor: "pointer",
                          overflow: "hidden",
                        }}
                      >
                        <img
                          src={imgUrl}
                          alt={`${product.name} view ${idx + 1}`}
                          style={{ width: "100%", height: "100%", objectFit: "contain" }}
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right: Details & CTAs */}
              <div>
                <span
                  style={{
                    display: "inline-block",
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    color: "var(--accent, #e63946)",
                    marginBottom: "8px",
                  }}
                >
                  {product.category}
                </span>

                <h1 style={{ fontSize: "1.9rem", fontWeight: 700, marginBottom: "12px", color: "#111827" }}>
                  {product.name}
                </h1>

                <div
                  style={{
                    fontSize: "1.4rem",
                    fontWeight: 700,
                    color: "#0f172a",
                    marginBottom: "16px",
                  }}
                >
                  {product.price}
                </div>

                <p style={{ color: "#374151", lineHeight: 1.7, marginBottom: "24px" }}>
                  {product.description}
                </p>

                <div
                  style={{
                    background: "#f8fafc",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                    padding: "14px 16px",
                    marginBottom: "24px",
                    fontSize: "0.875rem",
                    color: "#4b5563",
                  }}
                >
                  <div><strong>Supplier:</strong> {siteConfig.companyName} (Since {siteConfig.founded})</div>
                  <div><strong>GSTIN:</strong> {siteConfig.gst}</div>
                  <div><strong>Location:</strong> Pune, Maharashtra</div>
                </div>

                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setQuoteOpen(true)}
                  >
                    Request a Quote
                  </button>
                  <Link href="/products" className="btn btn-outline">
                    All Products
                  </Link>
                </div>
              </div>
            </div>

            {/* Technical Specifications */}
            {(product.specGroups || product.specs) && (
              <div
                style={{
                  marginTop: "32px",
                  background: "#ffffff",
                  padding: "28px 32px",
                  borderRadius: "12px",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
                }}
              >
                <h2 style={{ fontSize: "1.45rem", fontWeight: 700, marginBottom: "20px", color: "#111827" }}>
                  Technical Specifications
                </h2>

                {product.specGroups ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                    {product.specGroups.map((group) => (
                      <div key={group.title}>
                        <h3
                          style={{
                            fontSize: "1.05rem",
                            fontWeight: 700,
                            color: "#0f172a",
                            marginBottom: "10px",
                            paddingBottom: "6px",
                            borderBottom: "2px solid var(--accent, #e63946)",
                            display: "inline-block",
                          }}
                        >
                          {group.title}
                        </h3>
                        <div style={{ overflowX: "auto" }}>
                          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.95rem" }}>
                            <tbody>
                              {group.rows.map(([key, val], idx) => (
                                <tr
                                  key={key}
                                  style={{
                                    background: idx % 2 === 0 ? "#f8fafc" : "#ffffff",
                                    borderBottom: "1px solid #e5e7eb",
                                  }}
                                >
                                  <td style={{ padding: "11px 16px", width: "40%", color: "#4b5563", fontWeight: 600 }}>
                                    {key}
                                  </td>
                                  <td style={{ padding: "11px 16px", color: "#111827" }}>
                                    {val}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={{ overflowX: "auto" }}>
                    <table
                      style={{
                        width: "100%",
                        borderCollapse: "collapse",
                        fontSize: "0.95rem",
                      }}
                    >
                      <thead>
                        <tr style={{ background: "#0f172a", color: "#ffffff", textAlign: "left" }}>
                          <th style={{ padding: "12px 16px", width: "40%", fontWeight: 600 }}>
                            Specification
                          </th>
                          <th style={{ padding: "12px 16px", fontWeight: 600 }}>
                            Details
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {Object.entries(product.specs).map(([key, val], idx) => (
                          <tr
                            key={key}
                            style={{
                              background: idx % 2 === 0 ? "#ffffff" : "#f8fafc",
                              borderBottom: "1px solid #e5e7eb",
                            }}
                          >
                            <td style={{ padding: "12px 16px", color: "#4b5563", fontWeight: 600 }}>
                              {key}
                            </td>
                            <td style={{ padding: "12px 16px", color: "#111827" }}>
                              {val}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* Related Products */}
            {relatedProducts.length > 0 && (
              <div style={{ marginTop: "56px" }}>
                <h2 className="section-title" style={{ fontSize: "1.5rem", marginBottom: "24px" }}>
                  More in {product.category}
                </h2>
                <div className="products-grid">
                  {relatedProducts.map((rel) => (
                    <article className="product-card" key={rel.id}>
                      <div
                        className="product-card-img"
                        style={{
                          overflow: "hidden",
                          background: "#f4f6f8",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {rel.image ? (
                          <img
                            src={rel.image}
                            alt={rel.name}
                            style={{ width: "100%", height: "100%", objectFit: "contain", padding: "12px" }}
                          />
                        ) : (
                          <span style={{ color: "#6b7280", fontWeight: 600, fontSize: "0.9rem" }}>
                            {rel.name}
                          </span>
                        )}
                      </div>
                      <div className="product-card-body">
                        <h3 className="product-card-title" style={{ fontSize: "1.05rem" }}>
                          {rel.name}
                        </h3>
                        <p style={{ fontWeight: 700, color: "var(--accent, #e63946)", margin: "4px 0 8px" }}>
                          {rel.price}
                        </p>
                        <div className="product-card-footer">
                          <Link href={`/products/${rel.id}`} className="btn btn-primary">
                            Know More
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <QuoteModal
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        defaultProduct={product.name}
      />
    </>
  );
}
