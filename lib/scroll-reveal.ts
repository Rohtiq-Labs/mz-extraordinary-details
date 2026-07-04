const REVEAL_SELECTOR = ".reveal, .reveal-scale, .reveal-left, .reveal-right";

export const initScrollReveal = (): (() => void) => {
  const revealEls = document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealEls.forEach((el) => el.classList.add("in"));
    return () => {};
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("in");
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach((el) => {
    if (el.classList.contains("in")) return;
    io.observe(el);
  });

  return () => io.disconnect();
};
