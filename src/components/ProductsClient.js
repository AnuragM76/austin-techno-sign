"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import QuoteModal from "@/components/QuoteModal";
import { catalogProducts, siteConfig } from "@/data/siteData";

const allCategories = [
  "All",
  ...Array.from(new Set(catalogProducts.map((p) => p.category))),
];

export default function ProductsClient() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";
  const [selectedCategory, setSelectedCategory] = useState(
    allCategories.includes(initialCategory) ? initialCategory : "All"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => {
    const paramCat = searchParams.get("category");
    if (paramCat && allCategories.includes(paramCat)) {
      setSelectedCategory(paramCat);
    }
  }, [searchParams]);

  const filteredProducts = catalogProducts.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      product.name.toLowerCase().includes(q) ||
      product.description.toLowerCase().includes(q) ||
      product.category.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Navbar onOpenQuote={() => setQuoteOpen(true)} />

      <main style={{ paddingTop: "88px", minHeight: "80vh" }}>
        <section className="section">
          <div className="container">
            <div className="section-header" style={{ marginBottom: "32px" }}>
              <span className="section-eyebrow">Full Catalog</span>
              <h1 className="section-title">
                {siteConfig.companyName} — Products
              </h1>
              <p className="section-subtitle">
                Browse our complete range of large-format solvent printers,
                Saint-Gobain Tekbond sealants &amp; adhesives, inks, and custom bags.
              </p>
            </div>

            {/* Search & Category Filter */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                marginBottom: "32px",
              }}
            >
              <input
                type="search"
                placeholder="Search products by name, category, or specification..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  padding: "12px 16px",
                  borderRadius: "8px",
                  border: "1px solid #d1d5db",
                  fontSize: "1rem",
                  maxWidth: "480px",
                  width: "100%",
                }}
              />

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px",
                }}
              >
                {allCategories.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`btn ${active ? "btn-primary" : "btn-outline"}`}
                      style={{
                        padding: "8px 14px",
                        fontSize: "0.85rem",
                      }}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <p style={{ textAlign: "center", padding: "48px 0", color: "#6b7280" }}>
                No products matched your filter. Try clearing the search or selecting &ldquo;All&rdquo;.
              </p>
            ) : (
              <div className="products-grid">
                {filteredProducts.map((product) => (
                  <article className="product-card" key={product.id}>
                    <Link
                      href={`/products/${product.id}`}
                      className="product-card-img"
                      style={{
                        overflow: "hidden",
                        background: "#f4f6f8",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "contain",
                            padding: "12px",
                          }}
                        />
                      ) : (
                        <span style={{ color: "#6b7280", fontWeight: 600, fontSize: "0.9rem", padding: "12px", textAlign: "center" }}>
                          {product.name}
                        </span>
                      )}
                    </Link>
                    <div className="product-card-body">
                      <span
                        style={{
                          fontSize: "0.75rem",
                          fontWeight: 600,
                          color: "#6b7280",
                          textTransform: "uppercase",
                        }}
                      >
                        {product.category}
                      </span>
                      <h2 className="product-card-title" style={{ fontSize: "1.1rem" }}>
                        <Link
                          href={`/products/${product.id}`}
                          style={{ color: "inherit", textDecoration: "none" }}
                        >
                          {product.name}
                        </Link>
                      </h2>
                      <p
                        style={{
                          fontWeight: 700,
                          color: "var(--accent, #e63946)",
                          fontSize: "1.05rem",
                          margin: "4px 0 8px",
                        }}
                      >
                        {product.price}
                      </p>
                      <p className="product-card-desc">{product.description}</p>
                      <div className="product-card-footer" style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                        <Link
                          href={`/products/${product.id}`}
                          className="btn btn-primary"
                        >
                          Know More
                        </Link>
                        <a
                          href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
                            `Hello, I am interested in ${product.name} (${product.price}). Please share more details.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-outline"
                        >
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            <div style={{ textAlign: "center", marginTop: "48px" }}>
              <Link href="/" className="btn btn-outline">
                &larr; Back to Home
              </Link>
            </div>
          </div>
        </section>
      </main>

      <QuoteModal isOpen={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </>
  );
}
