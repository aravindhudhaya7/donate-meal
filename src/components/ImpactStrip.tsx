"use client";

import React, { useEffect, useRef, useState } from "react";
import { IMPACT_STATS, ImpactStat } from "@/data/siteData";
import Reveal from "./Reveal";

function AnimatedCounter({ stat }: { stat: ImpactStat }) {
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    const duration = 1500;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(stat.target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [started, stat.target]);

  const colorClass =
    stat.accent === "orange" ? "text-brand-orange" : "text-brand-green";

  return (
    <div ref={ref} className="impact-stat-col">
      <div className={`impact-stat-number ${colorClass}`}>
        {value.toLocaleString("en-IN")}
        {stat.suffix}
      </div>
      <p className="impact-stat-label">{stat.label}</p>
    </div>
  );
}

export default function ImpactStrip() {
  return (
    <section
      id="impact"
      className="py-4 py-md-5"
      style={{ scrollMarginTop: "84px" }}
    >
      <div className="container">
        <Reveal>
          <div className="impact-strip-card">
            <div className="row g-3 g-md-0">
              {IMPACT_STATS.map((stat) => (
                <div className="col-6 col-md-3" key={stat.id}>
                  <AnimatedCounter stat={stat} />
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
