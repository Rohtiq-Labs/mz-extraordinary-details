"use client";

import { useCallback, useEffect, useRef } from "react";

import { MediaVideo } from "@/components/shared/MediaVideo";
import { AFTER_VIDEO, BEFORE_VIDEO } from "@/data/site-content";

export const BeforeAfter = (): React.ReactNode => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const afterRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const demoRunningRef = useRef(true);
  const demoPctRef = useRef(50);
  const demoDirRef = useRef(1);
  const rafRef = useRef<number | null>(null);

  const setSlider = useCallback((clientX: number): void => {
    const slider = sliderRef.current;
    const after = afterRef.current;
    const handle = handleRef.current;
    if (!slider || !after || !handle) return;

    const rect = slider.getBoundingClientRect();
    let pct = ((clientX - rect.left) / rect.width) * 100;
    pct = Math.max(4, Math.min(96, pct));
    after.style.clipPath = `inset(0 0 0 ${pct}%)`;
    handle.style.left = `${pct}%`;
  }, []);

  useEffect(() => {
    const demoSweep = (): void => {
      if (!demoRunningRef.current) return;

      demoPctRef.current += demoDirRef.current * 0.15;
      if (demoPctRef.current > 70) demoDirRef.current = -1;
      if (demoPctRef.current < 30) demoDirRef.current = 1;

      const after = afterRef.current;
      const handle = handleRef.current;
      if (after && handle) {
        after.style.clipPath = `inset(0 0 0 ${demoPctRef.current}%)`;
        handle.style.left = `${demoPctRef.current}%`;
      }

      rafRef.current = requestAnimationFrame(demoSweep);
    };

    rafRef.current = requestAnimationFrame(demoSweep);

    const onPointerMove = (e: PointerEvent): void => {
      if (draggingRef.current) setSlider(e.clientX);
    };

    const onPointerUp = (): void => {
      draggingRef.current = false;
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    return () => {
      demoRunningRef.current = false;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [setSlider]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>): void => {
    draggingRef.current = true;
    demoRunningRef.current = false;
    setSlider(e.clientX);
  };

  return (
    <section className="ba">
      <div className="wrap">
        <div className="ba-head reveal">
          <div>
            <span className="eyebrow">Before &amp; After Experience</span>
            <h2>
              Drag to see the <i>correction.</i>
            </h2>
          </div>
          <p>
            Real transformation, not filters. Slide across to compare paint before and after a full correction and coating service.
          </p>
        </div>
        <div
          className="ba-slider reveal-scale"
          id="baSlider"
          ref={sliderRef}
          onPointerDown={onPointerDown}
          role="slider"
          aria-label="Before and after comparison"
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={50}
          tabIndex={0}
        >
          <div className="ba-side ba-before">
            <MediaVideo src={BEFORE_VIDEO} ariaLabel="Before paint correction" />
            <div className="ba-before-scrim" />
            <span className="ba-label">Before</span>
          </div>
          <div className="ba-side ba-after" id="baAfter" ref={afterRef}>
            <MediaVideo src={AFTER_VIDEO} ariaLabel="After paint correction" />
            <div className="shineband" />
            <span className="ba-label">After</span>
          </div>
          <div className="ba-handle" id="baHandle" ref={handleRef}>
            <div className="ba-grip">
              <span />
              <span />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
