"use client";

import { useEffect, useRef } from "react";

import { MediaImage } from "@/components/shared/MediaImage";
import { MediaVideo } from "@/components/shared/MediaVideo";
import { GALLERY_SLIDES } from "@/data/site-content";

const MARQUEE_SLIDES = [...GALLERY_SLIDES, ...GALLERY_SLIDES];
const AUTO_SCROLL_SPEED = 0.55;
const RESUME_DELAY_MS = 2500;

const GallerySlide = ({
  slide,
}: {
  slide: (typeof GALLERY_SLIDES)[number];
}): React.ReactNode => (
  <figure className="gallery-slide">
    <div className="gallery-slide-media">
      {slide.type === "video" ? (
        <MediaVideo src={slide.src} ariaLabel={slide.caption} />
      ) : (
        <MediaImage src={slide.src} ariaLabel={slide.caption} sizes="320px" />
      )}
      <div className="media-scrim media-scrim-dark" />
    </div>
    <figcaption>{slide.caption}</figcaption>
  </figure>
);

export const Gallery = (): React.ReactNode => {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const resumeTimerRef = useRef<number | null>(null);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    reducedMotionRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotionRef.current) return;

    let frameId = 0;

    const loopScroll = (): void => {
      if (!pausedRef.current) {
        marquee.scrollLeft += AUTO_SCROLL_SPEED;
        const loopPoint = marquee.scrollWidth / 2;

        if (loopPoint > 0 && marquee.scrollLeft >= loopPoint) {
          marquee.scrollLeft -= loopPoint;
        }
      }

      frameId = window.requestAnimationFrame(loopScroll);
    };

    frameId = window.requestAnimationFrame(loopScroll);

    const clearResumeTimer = (): void => {
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
        resumeTimerRef.current = null;
      }
    };

    const pauseAuto = (): void => {
      pausedRef.current = true;
      clearResumeTimer();
    };

    const scheduleResume = (): void => {
      clearResumeTimer();
      resumeTimerRef.current = window.setTimeout(() => {
        pausedRef.current = false;
      }, RESUME_DELAY_MS);
    };

    const onWheel = (): void => {
      pauseAuto();
      scheduleResume();
    };

    const onMouseLeave = (): void => {
      pausedRef.current = false;
      clearResumeTimer();
    };

    marquee.addEventListener("pointerdown", pauseAuto);
    marquee.addEventListener("touchstart", pauseAuto, { passive: true });
    marquee.addEventListener("wheel", onWheel, { passive: true });
    marquee.addEventListener("pointerup", scheduleResume);
    marquee.addEventListener("touchend", scheduleResume, { passive: true });
    marquee.addEventListener("mouseenter", pauseAuto);
    marquee.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.cancelAnimationFrame(frameId);
      clearResumeTimer();
      marquee.removeEventListener("pointerdown", pauseAuto);
      marquee.removeEventListener("touchstart", pauseAuto);
      marquee.removeEventListener("wheel", onWheel);
      marquee.removeEventListener("pointerup", scheduleResume);
      marquee.removeEventListener("touchend", scheduleResume);
      marquee.removeEventListener("mouseenter", pauseAuto);
      marquee.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <section className="gallery" id="gallery" aria-label="Gallery of recent work">
      <div className="wrap">
        <div className="gallery-head reveal">
          <span className="eyebrow">Gallery</span>
          <h2>
            Recent <i>work.</i>
          </h2>
        </div>
      </div>

      <div ref={marqueeRef} className="gallery-marquee gallery-marquee--interactive">
        <div className="gallery-track">
          {MARQUEE_SLIDES.map((slide, index) => (
            <GallerySlide key={`${slide.id}-${index}`} slide={slide} />
          ))}
        </div>
      </div>
    </section>
  );
};
