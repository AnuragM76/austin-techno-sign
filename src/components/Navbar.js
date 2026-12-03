"use client";

import { useState } from "react";
import Link from "next/link";
import { siteConfig, homeCategories } from "@/data/siteData";

export default function Navbar({ onOpenQuote }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link
          href="/"
          className="logo"
          style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "12px" }}
        >
          <img
            src="/logo.jpeg"
            alt={siteConfig.companyName}
            style={{ height: "52px", width: "auto", flexShrink: 0, borderRadius: "6px", objectFit: "contain" }}
          />
          <span>{siteConfig.logoText}</span>
          {siteConfig.tagline ? <span className="logo-tagline">{siteConfig.tagline}</span> : null}
        </Link>

        <nav aria-label="Main Navigation">
          <ul className={`nav-menu ${menuOpen ? "open" : ""}`}>
            <li>
              <Link href="/" className="nav-link" onClick={() => setMenuOpen(false)}>
                Home
              </Link>
            </li>
            <li className={`nav-dropdown ${dropdownOpen ? "open" : ""}`}>
              <Link
                href="/products"
                className="nav-link"
                aria-haspopup="true"
                aria-expanded={dropdownOpen}
                onClick={(e) => {
                  if (window.innerWidth <= 768) {
                    e.preventDefault();
                    setDropdownOpen((prev) => !prev);
                  } else {
                    setMenuOpen(false);
                  }
                }}
              >
                Products &#9662;
              </Link>
              <ul className="dropdown-menu">
                <li>
                  <Link href="/products" onClick={() => setMenuOpen(false)}>
                    All Products
                  </Link>
                </li>
                {homeCategories.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={`/products?category=${encodeURIComponent(cat.categoryKey)}`}
                      onClick={() => setMenuOpen(false)}
                    >
                      {cat.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <a href="#about" className="nav-link" onClick={() => setMenuOpen(false)}>
                About
              </a>
            </li>
            <li>
              <a href="#clients" className="nav-link" onClick={() => setMenuOpen(false)}>
                Gallery / Testimonials
              </a>
            </li>
            <li>
              <a href="#news" className="nav-link" onClick={() => setMenuOpen(false)}>
                News / Blog
              </a>
            </li>
            <li>
              <a href="#contact" className="nav-link" onClick={() => setMenuOpen(false)}>
                Contact
              </a>
            </li>
          </ul>
        </nav>

        <div className="nav-actions">
          <button type="button" className="btn btn-primary" onClick={onOpenQuote}>
            Request a Quote
          </button>
          <button
            type="button"
            className="hamburger"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            &#9776;
          </button>
        </div>
      </div>
    </header>
  );
}
