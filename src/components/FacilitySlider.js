"use client";

import { useState, useEffect } from "react";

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

export default function FacilitySlider() {
  const [facilityIdx, setFacilityIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setFacilityIdx((prev) => (prev + 1) % facilitySlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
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
  );
}
