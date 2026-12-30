"use client";

import React, { useEffect, useRef, useState } from "react";
import { LATEST_STORIES, StoryItem } from "@/data/siteData";

interface StoriesSectionProps {
  onSelectStory: (story: StoryItem) => void;
}

/**
 * Seamless infinite continuous-scroll news carousel:
 * - Duplicates the 5 story cards so the track wraps modulo 100% seamlessly
 *   with zero rewind snap.
 * - Starts immediately on page load regardless of scroll position.
 * - Forward / Backward buttons smoothly nudge by one full card while the
 *   continuous cycle keeps rolling.
 */
export default function StoriesSection({ onSelectStory }: StoriesSectionProps) {
  const [visibleCount, setVisibleCount] = useState(3);
  const [activeDot, setActiveDot] = useState(0);

  const trackRef = useRef<HTMLDivElement>(null);
  const offsetPctRef = useRef(0); // percentage of viewport width scrolled (0 .. loopPct)
  const targetOffsetRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const total = LATEST_STORIES.length;
  const extendedStories = [...LATEST_STORIES, ...LATEST_STORIES];
  const slidePct = 100 / visibleCount; // width of 1 card relative to viewport
  const loopPct = total * slidePct; // exact seamless wrap distance (5 cards)

  useEffect(() => {
    const updateCount = () => {
      const w = window.innerWidth;
      if (w < 768) setVisibleCount(1);
      else if (w < 992) setVisibleCount(2);
      else setVisibleCount(3);
    };

    updateCount();
    window.addEventListener("resize", updateCount);
    return () => window.removeEventListener("resize", updateCount);
  }, []);

  // Re-normalize offset cleanly when viewport card count changes
  useEffect(() => {
    offsetPctRef.current = ((offsetPctRef.current % loopPct) + loopPct) % loopPct;
    targetOffsetRef.current = null;
  }, [loopPct]);

  // Continuous infinite RAF marquee loop running nonstop from mount
  useEffect(() => {
    let rafId = 0;
    const speedPctPerSec = slidePct * 0.24; // smooth readable continuous glide

    const animate = (now: number) => {
      if (lastTimeRef.current === null) lastTimeRef.current = now;
      const dt = Math.min((now - lastTimeRef.current) / 1000, 0.1);
      lastTimeRef.current = now;

      let next = offsetPctRef.current;

      if (targetOffsetRef.current !== null) {
        const diff = targetOffsetRef.current - next;
        if (Math.abs(diff) < 0.25) {
          next = targetOffsetRef.current;
          targetOffsetRef.current = null;
        } else {
          next += diff * Math.min(1, dt * 8);
        }
      } else {
        next += speedPctPerSec * dt;
      }

      // Seamless circular wrap with zero visual jump
      if (next >= loopPct) {
        next -= loopPct;
        if (targetOffsetRef.current !== null) targetOffsetRef.current -= loopPct;
      } else if (next < 0) {
        next += loopPct;
        if (targetOffsetRef.current !== null) targetOffsetRef.current += loopPct;
      }

      offsetPctRef.current = next;

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(-${next}%, 0, 0)`;
      }

      const idx = Math.floor(next / slidePct + 0.05) % total;
      setActiveDot((prev) => (prev === idx ? prev : idx));

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);
    return () => {
      window.cancelAnimationFrame(rafId);
      lastTimeRef.current = null;
    };
  }, [loopPct, slidePct, total]);

  const handlePrev = () => {
    const base = targetOffsetRef.current ?? offsetPctRef.current;
    targetOffsetRef.current = base - slidePct;
  };

  const handleNext = () => {
    const base = targetOffsetRef.current ?? offsetPctRef.current;
    targetOffsetRef.current = base + slidePct;
  };

  const handleJump = (idx: number) => {
    targetOffsetRef.current = idx * slidePct;
  };

  return (
    <section
      id="stories"
      className="section-block stories-carousel-section bg-white"
    >
      <div className="container">
        <div className="mb-4 mb-md-5">
          <div className="row align-items-end g-3">
            <div className="col-md-8 text-center text-md-start">
              <span className="section-eyebrow mb-2">
                News &amp; Field Updates
              </span>
              <h2 className="section-heading mb-2">
                Latest <span className="text-brand-green">Stories</span>
              </h2>
              <p className="section-lead mx-auto mx-md-0 mt-0">
                Real moments from our morning kitchens, rural schools, festival
                drives, and emergency relief efforts across South India.
              </p>
            </div>

            <div className="col-md-4 d-flex justify-content-center justify-content-md-end align-items-center gap-2">
              <button
                type="button"
                className="story-carousel-btn"
                onClick={handlePrev}
                aria-label="Previous stories"
              >
                <i className="bi bi-arrow-left" aria-hidden="true" />
              </button>
              <button
                type="button"
                className="story-carousel-btn"
                onClick={handleNext}
                aria-label="Next stories"
              >
                <i className="bi bi-arrow-right" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div
          className="stories-viewport"
          role="region"
          aria-roledescription="carousel"
          aria-label="Latest Donate Meal stories"
        >
          <div ref={trackRef} className="stories-track stories-track-continuous">
            {extendedStories.map((story, idx) => (
              <div
                className="stories-slide"
                key={`${story.id}-${idx}`}
                style={{ flex: `0 0 ${slidePct}%` }}
                aria-hidden={idx >= total ? true : undefined}
              >
                <article className="story-card">
                  <div className="story-thumb-wrap">
                    <img src={story.image} alt={story.imageAlt} />
                    <span className="story-badge">{story.mealsServedLabel}</span>
                  </div>

                  <div className="story-body">
                    <p className="story-meta">
                      {story.date} · {story.location}
                    </p>
                    <h3 className="story-title">{story.title}</h3>
                    <p className="story-excerpt">{story.excerpt}</p>
                    <div className="mt-auto">
                      <button
                        type="button"
                        onClick={() => onSelectStory(story)}
                        className="btn btn-dm-outline"
                        tabIndex={idx >= total ? -1 : undefined}
                      >
                        Read More
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        <div className="d-flex flex-wrap align-items-center justify-content-center gap-3 mt-4">
          <div className="d-flex align-items-center gap-2">
            {LATEST_STORIES.map((story, dotIdx) => (
              <button
                key={story.id}
                type="button"
                className={`story-carousel-dot ${
                  dotIdx === activeDot ? "is-active" : ""
                }`}
                onClick={() => handleJump(dotIdx)}
                aria-label={`Jump to story ${dotIdx + 1}: ${story.title}`}
                aria-current={dotIdx === activeDot ? "true" : undefined}
              />
            ))}
          </div>
          <span className="story-slide-counter">
            {String(activeDot + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}
