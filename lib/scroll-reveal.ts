const REVEAL_SELECTOR = ".reveal, .reveal-scale, .reveal-left, .reveal-right";

const isInRevealZone = (el: HTMLElement): boolean => {
  const rect = el.getBoundingClientRect();
  const triggerOffset = 120;

  return rect.top < window.innerHeight + triggerOffset && rect.bottom > -triggerOffset;
};

export const initScrollReveal = (): (() => void) => {
  const revealEls = document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealEls.forEach((el) => el.classList.add("in"));
    return () => {};
  }

  const reveal = (el: Element): void => {
    el.classList.add("in");
    io.unobserve(el);
  };

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) reveal(entry.target);
      });
    },
    { threshold: 0, rootMargin: "120px 0px 80px 0px" }
  );

  revealEls.forEach((el) => {
    if (el.classList.contains("in")) return;

    if (isInRevealZone(el)) {
      el.classList.add("in");
      return;
    }

    io.observe(el);
  });

  return () => io.disconnect();
};
