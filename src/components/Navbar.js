"use client";

import { useState } from "react";
import { siteConfig } from "@/data/siteData";

export default function Navbar({ onOpenQuote }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#home" className="logo">
          <span>{siteConfig.logoText}</span>
          <span className="logo-tagline">{siteConfig.tagline}</span>
        </a>

        <nav aria-label="Main Navigation">
          <ul className={`nav-menu ${menuOpen ? "open" : ""}`}>
            <li>
              <a href="#home" className="nav-link" onClick={() => setMenuOpen(false)}>
                Home
              </a>
            </li>
            <li className={`nav-dropdown ${dropdownOpen ? "open" : ""}`}>
              <a
                href="#products"
                className="nav-link"
                aria-haspopup="true"
                aria-expanded={dropdownOpen}
                onClick={(e) => {
                  if (window.innerWidth <= 768) {
                    e.preventDefault();
                    setDropdownOpen((prev) => !prev);
                  }
                }}
              >
                Products &#9662;
              </a>
              <ul className="dropdown-menu">
                <li>
                  <a href="#tekbond-details" onClick={() => setMenuOpen(false)}>
                    Tekbond Full Range
                  </a>
                </li>
                <li>
                  <a href="#additional-machinery" onClick={() => setMenuOpen(false)}>
                    Additional Machinery
                  </a>
                </li>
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
