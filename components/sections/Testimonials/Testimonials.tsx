"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { TESTIMONIALS } from "@/data/site-content";

export const Testimonials = (): React.ReactNode => {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const indexRef = useRef(0);

  const showTesti = useCallback((i: number): void => {
    indexRef.current = i;
    setVisible(false);
    setTimeout(() => {
      setIndex(i);
      setVisible(true);
    }, 350);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      showTesti((indexRef.current + 1) % TESTIMONIALS.length);
    }, 6000);

    return () => window.clearInterval(interval);
  }, [showTesti]);

  const current = TESTIMONIALS[index];

  return (
    <section className="testi">
      <div className="testi-texture" />
      <div className="wrap testi-inner">
        <span className="eyebrow reveal" style={{ justifyContent: "center" }}>
          Testimonials
        </span>
        <div className="testi-quote-wrap reveal">
          <p
            className="testi-quote"
            id="testiText"
            style={{ opacity: visible ? 1 : 0 }}
          >
            &ldquo;{current.before}
            <span>{current.highlight}</span>
            {current.after}&rdquo;
          </p>
        </div>
        <div className="testi-meta reveal">
          <div className="testi-ava" />
          <span className="testi-name" id="testiName">
            {current.name}
          </span>
        </div>
        <div className="testi-dots reveal" id="testiDots">
          {TESTIMONIALS.map((testimonial, i) => (
            <button
              key={testimonial.name}
              type="button"
              className={i === index ? "active" : ""}
              aria-label={`Show testimonial ${i + 1}`}
              onClick={() => showTesti(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
