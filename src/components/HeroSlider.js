"use client";

import { useEffect, useState } from "react";
import { heroSlides } from "@/data/siteData";

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const total = heroSlides.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, 5000);
    return () => clearInterval(timer);
  }, [total]);

  const goTo = (index) => setCurrent((index + total) % total);

  return (
    <section className="hero" id="home" aria-label="Featured Highlights">
      <div
        className="hero-slides"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {heroSlides.map((slide, idx) => (
          <div className="hero-slide" key={idx}>
            <div className="container">
              <div className="hero-content">
                <span className="hero-badge">{slide.badge}</span>
                <h1 className="hero-title">{slide.title}</h1>
                <p className="hero-subtitle">{slide.subtitle}</p>
                <a href={slide.ctaHref} className="btn btn-primary">
                  {slide.ctaText}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="hero-arrow prev"
        aria-label="Previous slide"
        onClick={() => goTo(current - 1)}
      >
        &#10094;
      </button>
      <button
        type="button"
        className="hero-arrow next"
        aria-label="Next slide"
        onClick={() => goTo(current + 1)}
      >
        &#10095;
      </button>

      <div className="hero-controls" role="tablist" aria-label="Slide controls">
        {heroSlides.map((_, idx) => (
          <button
            key={idx}
            type="button"
            className={`hero-dot ${idx === current ? "active" : ""}`}
            aria-label={`Go to slide ${idx + 1}`}
            onClick={() => goTo(idx)}
          />
        ))}
      </div>
    </section>
  );
}
