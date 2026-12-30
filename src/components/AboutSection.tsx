"use client";

import React from "react";
import { SITE_INFO, SITE_MEDIA } from "@/data/siteData";
import Reveal from "./Reveal";

interface AboutSectionProps {
  onOpenVideo: () => void;
  onOpenDonate: () => void;
}

const TRUST_POINTS = [
  { icon: "bi-check-circle-fill", label: "Freshly Cooked Daily" },
  { icon: "bi-shield-fill-check", label: "Zero Middlemen" },
  { icon: "bi-file-earmark-check-fill", label: "Instant 80G Receipts" },
] as const;

export default function AboutSection({
  onOpenVideo,
  onOpenDonate,
}: AboutSectionProps) {
  return (
    <section id="about" className="section-block about-enhanced-section">
      <div className="container">
        <div className="row align-items-center g-5">
          {/* Left Mission Text */}
          <div className="col-lg-6">
            <Reveal>
              <span className="section-eyebrow mb-3">About Our Trust</span>
              <h2 className="section-heading mb-3">
                Welcome to{" "}
                <span className="text-brand-green">Donate Meal</span>
              </h2>
              <p className="mb-3 about-copy">
                Founded as a registered charitable trust in Chennai,{" "}
                <strong className="text-dark">{SITE_INFO.legalName}</strong>{" "}
                stands on one unwavering promise: no elder, child, or daily-wage
                worker in our community should ever go to sleep hungry.
              </p>
              <p className="mb-4 about-copy">
                Every contribution funds locally sourced rice, lentils, and
                fresh seasonal produce cooked in our spotless community kitchens
                and delivered directly by trained volunteers with dignity.
              </p>

              {/* Trust Highlights Strip */}
              <div className="about-trust-grid mb-4">
                {TRUST_POINTS.map((pt) => (
                  <div className="about-trust-item" key={pt.label}>
                    <i className={`bi ${pt.icon}`} aria-hidden="true" />
                    <span>{pt.label}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
                <a href="#programs" className="btn btn-dm-green">
                  Learn More
                </a>
                <button
                  type="button"
                  onClick={onOpenDonate}
                  className="btn btn-dm-outline"
                >
                  Sponsor a Meal
                </button>
              </div>

              {/* Enhanced Direct Helpline Card */}
              <a href={SITE_INFO.phoneHref} className="about-helpline-card">
                <span className="about-helpline-icon" aria-hidden="true">
                  <i className="bi bi-telephone-inbound-fill" />
                </span>
                <div>
                  <span className="about-helpline-label d-block">
                    Need food assistance or want to sponsor a feast?
                  </span>
                  <span className="about-helpline-number">
                    {SITE_INFO.phone}
                  </span>
                </div>
                <span className="about-helpline-arrow ms-auto" aria-hidden="true">
                  <i className="bi bi-arrow-up-right" />
                </span>
              </a>
            </Reveal>
          </div>

          {/* Right Enhanced Video Story Card */}
          <div className="col-lg-6">
            <Reveal delay={0.14}>
              <div className="video-story-frame">
                <div className="video-dot-pattern" aria-hidden="true" />
                <div className="video-accent-top-right" aria-hidden="true" />
                <div className="video-accent-bottom-left" aria-hidden="true" />

                <div
                  className="video-card-inner"
                  role="button"
                  tabIndex={0}
                  onClick={onOpenVideo}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onOpenVideo();
                    }
                  }}
                  aria-label="Play Donate Meal community kitchen story video"
                >
                  <img
                    src={SITE_MEDIA.aboutVideoThumbnail}
                    alt={SITE_MEDIA.aboutVideoAlt}
                  />
                  <div className="video-card-overlay">
                    <span className="play-pulse-btn" aria-hidden="true">
                      <i className="bi bi-play-fill" />
                    </span>
                  </div>

                  {/* Subtle Bottom Caption Bar */}
                  <div className="video-caption-bar">
                    <div>
                      <div className="video-caption-title">
                        A Morning Inside Our Chennai Kitchen
                      </div>
                      <div className="video-caption-meta">
                        4:30 AM Prep to Noon Delivery
                      </div>
                    </div>
                    <span className="video-duration-pill">03:45</span>
                  </div>
                </div>

                {/* Floating Credibility Pill */}
                <div className="video-floating-badge">
                  <span className="video-badge-icon" aria-hidden="true">
                    <i className="bi bi-award-fill" />
                  </span>
                  <div>
                    <div className="video-badge-title">Since 2021</div>
                    <div className="video-badge-sub">{SITE_INFO.regNumber}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
