"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HERO_SLIDES } from "@/data/siteData";

interface HeroSectionProps {
  onOpenDonate: () => void;
  onOpenVideo: () => void;
}

const SLIDE_DURATION_MS = 4500;

export default function HeroSection({
  onOpenDonate,
  onOpenVideo,
}: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);

  const total = HERO_SLIDES.length;
  const current = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
    setCycleKey((k) => k + 1);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
    setCycleKey((k) => k + 1);
  };

  const handleJump = (idx: number) => {
    setActiveIndex(idx);
    setCycleKey((k) => k + 1);
  };

  // Runs continuously in an endless cycle right from mount (no hover pause)
  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
      setCycleKey((k) => k + 1);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [total]);

  return (
    <section
      id="home"
      className="hero-banner"
      aria-roledescription="carousel"
      aria-label="Donate Meal featured campaigns"
    >
      {/* Full-Bleed Animated Background Slides */}
      <AnimatePresence initial={false} mode="sync">
        <motion.div
          key={current.id}
          className="hero-banner-bg"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 0.85, ease: "easeInOut" },
            scale: { duration: SLIDE_DURATION_MS / 1000, ease: "linear" },
          }}
        >
          <img
            src={current.image}
            alt={current.imageAlt}
            style={{ objectPosition: current.imagePosition }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Rich Dark Left-to-Right Cinematic Overlay */}
      <div className="hero-banner-overlay" aria-hidden="true" />

      {/* Content Container */}
      <div className="container position-relative hero-banner-inner">
        <div className="row">
          <div className="col-lg-8 col-xl-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                className="hero-banner-copy"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="hero-banner-eyebrow">{current.eyebrow}</span>

                <h1 className="hero-banner-title">
                  <span className="hero-brush-wrap">
                    {current.highlightWord}
                    <svg
                      viewBox="0 0 260 22"
                      preserveAspectRatio="none"
                      className="hero-brush-svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 14 C 58 6, 148 5, 257 12"
                        fill="none"
                        stroke="#f6c433"
                        strokeWidth="6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>{" "}
                  {current.headlineRest}
                </h1>

                <p className="hero-banner-subtitle">{current.subtitle}</p>

                <div className="hero-banner-ctas">
                  <button
                    type="button"
                    onClick={onOpenDonate}
                    className="btn hero-banner-btn-primary"
                  >
                    {current.primaryCtaLabel}
                  </button>

                  <button
                    type="button"
                    onClick={onOpenVideo}
                    className="btn hero-banner-btn-video"
                  >
                    <i className="bi bi-play-fill me-2" aria-hidden="true" />
                    <span>Watch Our Story</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Bottom Controls Bar: Progress Dots (Left) + Counter & Arrows (Right) */}
      <div className="hero-banner-controls">
        <div className="container d-flex align-items-center justify-content-between gap-3">
          <div className="d-flex align-items-center gap-2">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                className={`hero-banner-dot ${
                  idx === activeIndex ? "is-active" : ""
                }`}
                onClick={() => handleJump(idx)}
                aria-label={`Go to slide ${idx + 1}: ${slide.highlightWord} ${slide.headlineRest}`}
                aria-current={idx === activeIndex ? "true" : undefined}
              >
                {idx === activeIndex && (
                  <motion.span
                    key={`hero-prog-${cycleKey}`}
                    className="hero-dot-progress"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: SLIDE_DURATION_MS / 1000,
                      ease: "linear",
                    }}
                  />
                )}
              </button>
            ))}
          </div>

          <div className="d-flex align-items-center gap-2">
            <span className="hero-banner-counter">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
            <button
              type="button"
              className="hero-banner-arrow"
              onClick={handlePrev}
              aria-label="Previous hero slide"
            >
              <i className="bi bi-chevron-left" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="hero-banner-arrow"
              onClick={handleNext}
              aria-label="Next hero slide"
            >
              <i className="bi bi-chevron-right" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
