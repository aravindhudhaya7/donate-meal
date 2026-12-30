"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TESTIMONIALS } from "@/data/siteData";

const TESTIMONIAL_DURATION_MS = 4000;

export default function TestimonialSection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [cycleKey, setCycleKey] = useState(0);

  const total = TESTIMONIALS.length;
  const current = TESTIMONIALS[index];

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + total) % total);
    setCycleKey((k) => k + 1);
  };

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % total);
    setCycleKey((k) => k + 1);
  };

  // Continuous endless cycle starting immediately on page load (never pauses)
  useEffect(() => {
    const timer = window.setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % total);
      setCycleKey((k) => k + 1);
    }, TESTIMONIAL_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [total]);

  return (
    <section className="section-block testimonial-section bg-brand-soft">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-eyebrow">Voices of Gratitude</span>
          <h2 className="section-heading">
            What Our <span className="text-brand-green">Community</span> Says
          </h2>
          <p className="section-lead">
            Heartfelt reflections from generous sponsors, senior beneficiaries,
            and weekend volunteers who make every meal drive possible.
          </p>
        </div>

        <div className="testimonial-card">
          <div className="testimonial-top-accent" aria-hidden="true" />

          <div className="d-flex flex-column align-items-center mb-3">
            <span className="testimonial-quote-badge" aria-hidden="true">
              <i className="bi bi-quote" />
            </span>
            <div
              className="testimonial-stars"
              aria-label={`${current.rating} out of 5 stars`}
            >
              {Array.from({ length: current.rating }).map((_, s) => (
                <i key={s} className="bi bi-star-fill" aria-hidden="true" />
              ))}
            </div>
          </div>

          <div className="testimonial-stage">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: direction * 36 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -direction * 36 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="testimonial-text">&ldquo;{current.quote}&rdquo;</p>

                <div className="testimonial-author-row">
                  <span
                    className={`testimonial-avatar ${
                      current.avatarTone === "orange"
                        ? "is-orange"
                        : "is-green"
                    }`}
                    aria-hidden="true"
                  >
                    {current.initials}
                  </span>
                  <div className="text-start">
                    <h3 className="testimonial-author">{current.author}</h3>
                    <p className="testimonial-role">
                      {current.role}
                      <span className="mx-1">·</span>
                      <span className="testimonial-loc">
                        <i
                          className="bi bi-geo-alt-fill me-1"
                          aria-hidden="true"
                        />
                        {current.location}
                      </span>
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="d-flex align-items-center justify-content-center gap-3 mt-4 pt-1">
            <button
              type="button"
              className="testimonial-nav-btn"
              onClick={handlePrev}
              aria-label="Previous testimonial"
            >
              <i className="bi bi-arrow-left" aria-hidden="true" />
            </button>

            <div className="d-flex align-items-center gap-2">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  className={`testimonial-dot ${
                    i === index ? "is-active" : ""
                  }`}
                  onClick={() => {
                    setDirection(i > index ? 1 : -1);
                    setIndex(i);
                    setCycleKey((k) => k + 1);
                  }}
                  aria-label={`View testimonial from ${t.author}`}
                  aria-current={i === index ? "true" : undefined}
                />
              ))}
            </div>

            <button
              type="button"
              className="testimonial-nav-btn"
              onClick={handleNext}
              aria-label="Next testimonial"
            >
              <i className="bi bi-arrow-right" aria-hidden="true" />
            </button>
          </div>

          {/* Continuous Live Auto-Scroll Progress Line */}
          <div className="dm-autoscroll-track mt-3" aria-hidden="true">
            <motion.span
              key={`testi-progress-${cycleKey}`}
              className="dm-autoscroll-bar"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: TESTIMONIAL_DURATION_MS / 1000,
                ease: "linear",
              }}
            />
          </div>

          <div className="testimonial-emblem" aria-hidden="true">
            <i className="bi bi-heart-fill" />
          </div>
        </div>
      </div>
    </section>
  );
}
