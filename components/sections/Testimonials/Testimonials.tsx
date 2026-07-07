"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { TESTIMONIALS } from "@/data/site-content";

const AUTO_INTERVAL_MS = 6000;
const SWIPE_THRESHOLD_PX = 48;

export const Testimonials = (): React.ReactNode => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const indexRef = useRef(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const resumeTimerRef = useRef<number | null>(null);

  const goTo = useCallback((nextIndex: number): void => {
    const total = TESTIMONIALS.length;
    const normalized = ((nextIndex % total) + total) % total;
    indexRef.current = normalized;
    setIndex(normalized);
  }, []);

  const goNext = useCallback((): void => {
    goTo(indexRef.current + 1);
  }, [goTo]);

  const goPrev = useCallback((): void => {
    goTo(indexRef.current - 1);
  }, [goTo]);

  useEffect(() => {
    if (paused) return;

    const interval = window.setInterval(goNext, AUTO_INTERVAL_MS);
    return () => window.clearInterval(interval);
  }, [goNext, paused]);

  const scheduleResume = useCallback((): void => {
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
    }

    resumeTimerRef.current = window.setTimeout(() => {
      setPaused(false);
      resumeTimerRef.current = null;
    }, AUTO_INTERVAL_MS);
  }, []);

  const onTouchStart = (event: React.TouchEvent<HTMLDivElement>): void => {
    const touch = event.touches[0];
    if (!touch) return;

    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    setPaused(true);
  };

  const onTouchEnd = (event: React.TouchEvent<HTMLDivElement>): void => {
    const start = touchStartRef.current;
    const touch = event.changedTouches[0];
    touchStartRef.current = null;

    if (!start || !touch) {
      scheduleResume();
      return;
    }

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;

    if (Math.abs(deltaX) < SWIPE_THRESHOLD_PX || Math.abs(deltaX) < Math.abs(deltaY)) {
      scheduleResume();
      return;
    }

    if (deltaX < 0) goNext();
    else goPrev();

    scheduleResume();
  };

  const onTouchCancel = (): void => {
    touchStartRef.current = null;
    scheduleResume();
  };

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

  return (
    <section className="testi" id="testimonials">
      <div className="testi-texture" />
      <div className="wrap testi-inner">
        <span className="eyebrow reveal" style={{ justifyContent: "center" }}>
          Testimonials
        </span>

        <div
          className="testi-carousel reveal"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <button
            type="button"
            className="testi-nav testi-nav-prev"
            aria-label="Previous testimonial"
            onClick={goPrev}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M11 3L5 9L11 15" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </button>

          <div
            className="testi-viewport"
            aria-live="polite"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            onTouchCancel={onTouchCancel}
          >
            {TESTIMONIALS.map((testimonial, i) => (
              <article
                key={testimonial.name}
                className={`testi-slide${i === index ? " active" : ""}`}
                aria-hidden={i !== index}
              >
                <p className="testi-quote">
                  &ldquo;{testimonial.before}
                  <span>{testimonial.highlight}</span>
                  {testimonial.after}&rdquo;
                </p>
                <div className="testi-meta">
                  <div className="testi-ava" />
                  <span className="testi-name">{testimonial.name}</span>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            className="testi-nav testi-nav-next"
            aria-label="Next testimonial"
            onClick={goNext}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M7 3L13 9L7 15" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </button>
        </div>

        <div className="testi-dots reveal" role="tablist" aria-label="Testimonial slides">
          {TESTIMONIALS.map((testimonial, i) => (
            <button
              key={testimonial.name}
              type="button"
              role="tab"
              className={i === index ? "active" : ""}
              aria-label={`Show testimonial ${i + 1}`}
              aria-selected={i === index}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
