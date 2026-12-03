"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  siteConfig,
  homeCategories,
  timelineMilestones,
} from "@/data/siteData";
import Navbar from "./Navbar";
import HeroSlider from "./HeroSlider";
import StatsBand from "./StatsBand";
import ClientsSection from "./ClientsSection";
import LeadForm from "./LeadForm";
import QuoteModal from "./QuoteModal";

const facilitySlides = [
  {
    src: "/products/facility/printer-installed.webp",
    alt: "SPT Printer installed at client location",
    caption: "SPT Large-Format Printer Installed at Client Site",
  },
  {
    src: "/products/facility/tekbond-cover.webp",
    alt: "Saint-Gobain Tekbond industrial sealants and adhesives",
    caption: "Saint-Gobain Tekbond Industrial Sealants & Adhesives",
  },
];

export default function HomeClient() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [facilityIdx, setFacilityIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setFacilityIdx((prev) => (prev + 1) % facilitySlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* 1. TOP UTILITY BAR */}
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="top-bar-contact">
            <a href={`mailto:${siteConfig.email}`}>&#9993; {siteConfig.email}</a>
            <a href={`tel:${siteConfig.phone}`}>&#9742; {siteConfig.phone}</a>
          </div>
          <div className="social-links" aria-label="Social Media Links">
            <a href="#facebook" aria-label="Facebook" title="Facebook">f</a>
            <a href="#linkedin" aria-label="LinkedIn" title="LinkedIn">in</a>
            <a href="#youtube" aria-label="YouTube" title="YouTube">&#9654;</a>
            <a href="#x" aria-label="X (Twitter)" title="X">X</a>
          </div>
        </div>
      </div>

      {/* 2. STICKY NAVIGATION BAR */}
      <Navbar onOpenQuote={() => setQuoteOpen(true)} />

      <main>
        {/* 3. HERO SLIDER */}
        <HeroSlider />

        {/* 4. INTRO SECTION */}
        <section className="section">
          <div className="container intro-grid">
            <div className="intro-text">
              <span className="section-eyebrow">Welcome to {siteConfig.companyName}</span>
              <h2>Engineering Industrial Machinery Since {siteConfig.founded}</h2>
              <p>{siteConfig.aboutShort}</p>
              <p>
                From flagship Tekbond systems to custom production-line equipment,
                we partner with businesses to deliver dependable performance.
              </p>
              <a href="#about" className="btn btn-outline">
                Learn More
              </a>
            </div>
            <div
              className="intro-image"
              style={{
                position: "relative",
                overflow: "hidden",
                borderRadius: "12px",
                minHeight: "340px",
                boxShadow: "0 4px 14px rgba(0,0,0,0.1)",
                background: "#0f172a",
              }}
            >
              <div
                style={{
                  display: "flex",
                  height: "100%",
                  transform: `translateX(-${facilityIdx * 100}%)`,
                  transition: "transform 0.5s ease-in-out",
                }}
              >
                {facilitySlides.map((slide, idx) => (
                  <div
                    key={idx}
                    style={{
                      minWidth: "100%",
                      position: "relative",
                      height: "340px",
                    }}
                  >
                    <img
                      src={slide.src}
                      alt={slide.alt}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        padding: "12px 16px",
                        background: "linear-gradient(transparent, rgba(0,0,0,0.75))",
                        color: "#ffffff",
                        fontSize: "0.9rem",
                        fontWeight: 600,
                      }}
                    >
                      {slide.caption}
                    </div>
                  </div>
                ))}
              </div>
              <div
                style={{
                  position: "absolute",
                  bottom: "12px",
                  right: "14px",
                  display: "flex",
                  gap: "6px",
                }}
              >
                {facilitySlides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Show slide ${idx + 1}`}
                    onClick={() => setFacilityIdx(idx)}
                    style={{
                      width: "9px",
                      height: "9px",
                      borderRadius: "50%",
                      border: "none",
                      cursor: "pointer",
                      background: idx === facilityIdx ? "#ffffff" : "rgba(255,255,255,0.45)",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. PRODUCTS SECTION */}
        <section className="section section-alt" id="products">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">Our Machinery</span>
              <span className="section-eyebrow">What We Deal In</span>
              <h2 className="section-title">Product Categories</h2>
              <p className="section-subtitle">
                Explore our core product categories—from commercial large-format printers to Saint-Gobain Tekbond sealants and custom bags.
              </p>
            </div>

            <div className="products-grid">
              {homeCategories.map((category) => (
                <article className="product-card" key={category.id} id={category.id}>
                  <div className="product-card-img" style={{ overflow: "hidden", background: "#f4f6f8", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {category.image ? (
                      <img
                        src={category.image}
                        alt={category.title}
                        style={{ width: "100%", height: "100%", objectFit: "contain", padding: "12px" }}
                      />
                    ) : (
                      <span style={{ color: "#6b7280", fontWeight: 600, fontSize: "0.95rem" }}>
                        {category.title}
                      </span>
                    )}
                  </div>
                  <div className="product-card-body">
                    <span style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--accent, #e63946)", textTransform: "uppercase" }}>
                      {category.count}
                    </span>
                    <h4 className="product-card-title">{category.title}</h4>
                    <p className="product-card-desc">{category.description}</p>
                    <div className="product-card-footer">
                      <Link
                        href={`/products?category=${encodeURIComponent(category.categoryKey)}`}
                        className="btn btn-secondary"
                      >
                        Explore Category
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div style={{ textAlign: "center", marginTop: "36px" }}>
              <Link href="/products" className="btn btn-primary">
                View All Products &amp; Pricing
              </Link>
            </div>
          </div>
        </section>

        {/* 6. STATS / HIGHLIGHTS BAND */}
        <StatsBand />

        {/* 7. TESTIMONIALS / CLIENTS SECTION */}
        <ClientsSection />

        {/* 8. ABOUT / TIMELINE SECTION */}
        <section className="section section-alt" id="about">
          <div className="container about-grid">
            <div>
              <span className="section-eyebrow">Our History</span>
              <h2 className="section-title">About {siteConfig.companyName}</h2>
              <p>{siteConfig.aboutShort}</p>
            </div>

            <div className="timeline" aria-label="Company Milestones">
              {timelineMilestones.map((item) => (
                <div className="timeline-item" key={item.year}>
                  <div className="timeline-year">{item.year}</div>
                  <p className="timeline-text">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. CONTACT SECTION */}
        <section className="section" id="contact">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">Get In Touch</span>
              <h2 className="section-title">Contact Us</h2>
              <p className="section-subtitle">
                Reach out for product specifications, pricing, or technical support.
              </p>
            </div>

            <div className="contact-grid">
              <div>
                <div className="contact-info-card">
                  <div className="contact-info-item">
                    <div className="contact-info-label">Address</div>
                    <div>{siteConfig.address}</div>
                  </div>
                  <div className="contact-info-item">
                    <div className="contact-info-label">Phone</div>
                    <div>
                      <a href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a>
                    </div>
                  </div>
                  <div className="contact-info-item">
                    <div className="contact-info-label">Email</div>
                    <div>
                      <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                    </div>
                  </div>
                </div>

                <div className="map-placeholder" style={{ padding: 0, overflow: "hidden", borderRadius: "10px" }}>
                  <iframe
                    title="SPT Printers and Adhesives Office Location"
                    src="https://www.google.com/maps?q=18.4557529,73.8255928&hl=en&z=17&output=embed"
                    width="100%"
                    height="260"
                    style={{ border: 0, display: "block" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div style={{ padding: "8px 12px", background: "#f8fafc", textAlign: "right", fontSize: "0.85rem" }}>
                    <a
                      href="https://www.google.com/maps/place/Austin+Techno+Sign/@18.4557529,73.8255928,17z/data=!3m1!4b1!4m6!3m5!1s0x3bc2953abb4751c3:0x7f32b4bce3cb837d!8m2!3d18.4557529!4d73.8255928!16s%2Fg%2F11fy938cs5?entry=ttu"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "var(--accent, #e63946)", fontWeight: 600 }}
                    >
                      Open in Google Maps &rarr;
                    </a>
                  </div>
                </div>
              </div>

              <div className="form-card">
                <LeadForm idPrefix="contact" submitLabel="Send Message" rows={4} />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 10. FOOTER */}
      <footer className="footer" id="news">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-brand">{siteConfig.logoText}</div>
              <p>Since {siteConfig.founded} &bull; GST: {siteConfig.gst}</p>
              <div className="social-links" style={{ marginTop: "16px" }}>
                <a href="#facebook" aria-label="Facebook">f</a>
                <a href="#linkedin" aria-label="LinkedIn">in</a>
                <a href="#youtube" aria-label="YouTube">&#9654;</a>
                <a href="#x" aria-label="X">X</a>
              </div>
            </div>

            <div>
              <h3>Quick Links</h3>
              <ul className="footer-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About Us</a></li>
                <li><a href="#clients">Gallery / Testimonials</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3>Products</h3>
              <ul className="footer-links">
                <li><a href="#tekbond-details">Tekbond Full Range</a></li>
                <li><a href="#additional-machinery">Additional Machinery</a></li>
              </ul>
            </div>

            <div>
              <h3>Policies</h3>
              <ul className="footer-links">
                <li><a href="#privacy">Privacy Policy</a></li>
                <li><a href="#terms">Terms &amp; Conditions</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              &copy; {new Date().getFullYear()} {siteConfig.companyName}. All rights reserved.
            </span>
            <span>
              {siteConfig.address} | {siteConfig.phone}
            </span>
          </div>
        </div>
      </footer>

      {/* 11. FLOATING WHATSAPP BUTTON */}
      <a
        href={`https://wa.me/${siteConfig.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.641-3.094-1.328-5.109-4.453-5.266-4.656-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.609-.391.813-.391.203 0 .406.016.578.016.188 0 .438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.281.5-.141.172-.297.375-.422.5-.141.141-.281.297-.125.578.156.281.703 1.156 1.516 1.875 1.047.938 1.922 1.234 2.203 1.375.281.141.453.109.625-.078.172-.188.719-.844.906-1.125.188-.281.375-.234.625-.141.25.094 1.609.766 1.891.906.281.141.469.203.531.313.063.109.063.641-.188 1.344z" />
        </svg>
      </a>

      {/* 12. REQUEST A QUOTE MODAL */}
      <QuoteModal isOpen={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </>
  );
}
