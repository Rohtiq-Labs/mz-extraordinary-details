"use client";

import { useEffect, useRef } from "react";

import { HeroCarSvg } from "@/components/shared/HeroCarSvg";
import { MediaVideo } from "@/components/shared/MediaVideo";
import { HERO_VIDEO } from "@/data/site-content";

export const Hero = (): React.ReactNode => {
  const heroRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const mobileQuery = window.matchMedia("(max-width: 640px)");
    if (mobileQuery.matches) return;

    const onMouseMove = (e: MouseEvent): void => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      glowRef.current?.style.setProperty("--mx", `${x}%`);
      glowRef.current?.style.setProperty("--my", `${y}%`);

      const dx = (e.clientX / window.innerWidth - 0.5) * 30;
      const dy = (e.clientY / window.innerHeight - 0.5) * 12;
      if (carRef.current) {
        carRef.current.style.transform = `translateX(calc(-50% + ${dx}px)) translateY(${dy}px)`;
      }
    };

    hero.addEventListener("mousemove", onMouseMove);
    return () => hero.removeEventListener("mousemove", onMouseMove);
  }, []);

  return (
    <header className="hero" id="hero" ref={heroRef}>
      <div className="hero-video-bg" aria-hidden="true">
        <MediaVideo
          src={HERO_VIDEO}
          ariaLabel="Luxury auto detailing showcase"
          priority
        />
        <div className="hero-video-scrim" />
      </div>
      <div className="hero-glow" id="heroGlow" ref={glowRef} />
      <div className="hero-car" id="heroCar" ref={carRef}>
        <HeroCarSvg />
      </div>
      <div className="hero-chips" aria-hidden="true">
        <div className="chip chip1">Paint Correction</div>
        <div className="chip chip2">Ceramic Coatings</div>
        <div className="chip chip3">Est. Fort Worth, TX</div>
      </div>
      <div className="hero-floor" />
      <div className="hero-content">
        <div className="hero-kicker">DFW Luxury Auto Detailing</div>
        <h1 className="hero-title">
          <span className="line">
            <span>Detail work,</span>
          </span>
          <span className="line">
            <span>
              <i>elevated.</i>
            </span>
          </span>
        </h1>
        <p className="hero-sub">
          Premium paint correction, ceramic coatings &amp; detailing across DFW.
        </p>
        <div className="hero-row">
          <a href="#book" className="btn-primary">
            <span>Call or Text to Book</span>
          </a>
        </div>
      </div>
      <div className="scroll-ind">
        <div className="track" />
        <span>SCROLL</span>
      </div>
    </header>
  );
};
