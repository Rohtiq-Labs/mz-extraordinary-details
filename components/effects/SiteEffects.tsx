"use client";

import { useEffect } from "react";

import { initScrollReveal } from "@/lib/scroll-reveal";

export const SiteEffects = (): null => {
  useEffect(() => {
    let cleanupReveal: (() => void) | undefined;

    const frame = requestAnimationFrame(() => {
      cleanupReveal = initScrollReveal();
    });

    const parallaxEls = document.querySelectorAll<HTMLElement>("[data-speed]");
    const mobileQuery = window.matchMedia("(max-width: 640px)");

    const onScroll = (): void => {
      if (mobileQuery.matches) return;

      const vh = window.innerHeight;
      parallaxEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const speed = parseFloat(el.dataset.speed ?? "0");
        const offset = (rect.top - vh / 2) * speed;
        el.style.transform = `translateY(${offset * -1}px)`;
      });
    };

    const resetParallax = (): void => {
      if (mobileQuery.matches) {
        parallaxEls.forEach((el) => {
          el.style.transform = "";
        });
        window.removeEventListener("scroll", onScroll);
      } else {
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
      }
    };

    if (!mobileQuery.matches) {
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    mobileQuery.addEventListener("change", resetParallax);

    return () => {
      cancelAnimationFrame(frame);
      cleanupReveal?.();
      mobileQuery.removeEventListener("change", resetParallax);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
};
