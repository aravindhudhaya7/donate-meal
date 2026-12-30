"use client";

import React from "react";
import { SUPPORT_CARDS, SupportCard } from "@/data/siteData";
import {
  ChildrenNutritionIcon,
  ElderCareIcon,
  MealBowlIcon,
} from "./BrandIcons";
import Reveal from "./Reveal";

interface SupportSectionProps {
  onOpenDonate: () => void;
}

function renderSupportIcon(icon: SupportCard["icon"], size = 40) {
  switch (icon) {
    case "meal":
      return <MealBowlIcon size={size} />;
    case "elder":
      return <ElderCareIcon size={size} />;
    case "children":
      return <ChildrenNutritionIcon size={size} />;
  }
}

export default function SupportSection({ onOpenDonate }: SupportSectionProps) {
  const [featured, ...secondary] = SUPPORT_CARDS;

  return (
    <section className="section-block serve-bento-section bg-white">
      <div className="container">
        <Reveal className="text-center mb-5">
          <span className="section-eyebrow">Our Core Pillars</span>
          <h2 className="section-heading">
            How We Serve the{" "}
            <span className="text-brand-green">Community</span>
          </h2>
          <p className="section-lead">
            A dedicated three-pillar hunger relief model reaching South
            India&apos;s elders, families, and schoolchildren every single day.
          </p>
        </Reveal>

        <div className="row g-4 align-items-stretch">
          {/* Left Flagship Featured Pillar (Dark Forest Green Card) */}
          <div className="col-lg-6">
            <Reveal className="h-100">
              <article className="serve-featured-card">
                {featured.image && (
                  <div
                    className="serve-featured-bg"
                    style={{ backgroundImage: `url('${featured.image}')` }}
                    aria-hidden="true"
                  />
                )}
                <div className="serve-featured-overlay" aria-hidden="true" />

                <div className="serve-featured-content">
                  <div className="d-flex align-items-center justify-content-between gap-2 mb-4">
                    <span className="serve-pill-badge">
                      <i className="bi bi-stars me-1" aria-hidden="true" />
                      Flagship Program
                    </span>
                    <span className="serve-featured-num">{featured.number}</span>
                  </div>

                  <div className="serve-featured-icon">
                    {renderSupportIcon(featured.icon, 42)}
                  </div>

                  <h3 className="serve-featured-title">{featured.title}</h3>
                  <p className="serve-featured-desc">{featured.description}</p>

                  <ul className="serve-featured-list">
                    {featured.highlights.map((item) => (
                      <li key={item}>
                        <i
                          className="bi bi-check-circle-fill"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="serve-featured-actions mt-auto pt-3">
                    <div className="serve-metric-chip">
                      <i className="bi bi-fire me-1" aria-hidden="true" />
                      {featured.metric}
                    </div>
                    <button
                      type="button"
                      onClick={onOpenDonate}
                      className="btn btn-dm-orange btn-sm-cta d-inline-flex align-items-center gap-2"
                    >
                      <span>Sponsor Drive</span>
                      <i className="bi bi-arrow-right" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>

          {/* Right Stacked Horizontal Split Pillar Cards */}
          <div className="col-lg-6">
            <div className="d-flex flex-column gap-4 h-100">
              {secondary.map((card, index) => (
                <Reveal
                  key={card.id}
                  delay={0.1 + index * 0.1}
                  className="flex-fill"
                >
                  <article
                    className={`serve-split-card ${
                      index === 0 ? "is-orange-accent" : "is-green-accent"
                    }`}
                  >
                    <span className="serve-watermark-num" aria-hidden="true">
                      {card.number}
                    </span>

                    <div className="serve-split-body">
                      <div className="serve-split-icon">
                        {renderSupportIcon(card.icon, 40)}
                      </div>

                      <div className="serve-split-text">
                        <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                          <span className="serve-step-tag">
                            Pillar {card.number}
                          </span>
                          <span className="serve-mini-metric">
                            {card.metric}
                          </span>
                        </div>

                        <h3 className="serve-split-title">{card.title}</h3>
                        <p className="serve-split-desc">{card.description}</p>

                        <div className="serve-split-footer">
                          <ul className="serve-inline-checks">
                            {card.highlights.map((h) => (
                              <li key={h}>
                                <i
                                  className="bi bi-check2-circle"
                                  aria-hidden="true"
                                />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>

                          <a href="#programs" className="serve-explore-link">
                            <span>Explore</span>
                            <i
                              className="bi bi-arrow-right"
                              aria-hidden="true"
                            />
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
