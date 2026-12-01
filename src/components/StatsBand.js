"use client";

import { useEffect, useRef, useState } from "react";
import { statsData } from "@/data/siteData";

export default function StatsBand() {
  const bandRef = useRef(null);
  const [counts, setCounts] = useState(statsData.map(() => 0));
  const animatedRef = useRef(false);

  useEffect(() => {
    const animate = () => {
      if (animatedRef.current) return;
      animatedRef.current = true;
      const duration = 1400;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        setCounts(statsData.map((item) => Math.floor(progress * item.target)));
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          setCounts(statsData.map((item) => item.target));
        }
      };
      requestAnimationFrame(step);
    };

    const el = bandRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      animate();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animate();
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="stats-band" ref={bandRef} aria-label="Company Highlights">
      <div className="container stats-grid">
        {statsData.map((stat, idx) => (
          <div className="stat-item" key={stat.label}>
            <div className="stat-number">
              {counts[idx].toLocaleString()}
              {stat.suffix}
            </div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
