"use client";

import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#ceramic", label: "Ceramic" },
  { href: "#process", label: "Process" },
  { href: "#gallery", label: "Gallery" },
  { href: "#coverage", label: "Coverage" },
] as const;

export const Navbar = (): React.ReactNode => {
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = (): void => {
      setSolid(window.scrollY > 60);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = (): void => {
    setMenuOpen(false);
  };

  return (
    <>
      <nav className={`nav${solid ? " solid" : ""}`} id="nav">
        <a href="#hero" className="nav-logo" aria-label="MZ Extraordinary Details home">
          MZ <em>Extraordinary</em>
          <small>Details · DFW</small>
        </a>

        <div className="nav-links" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <a className="nav-cta nav-cta-desktop" href="#book">
            Book a Detail
          </a>
          <button
            type="button"
            className="nav-burger"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="nav-mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className={`nav-burger-icon${menuOpen ? " open" : ""}`} aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </nav>

      <div
        id="nav-mobile-menu"
        className={`nav-mobile${menuOpen ? " open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <div className="nav-mobile-backdrop" onClick={closeMenu} aria-hidden="true" />
        <div className="nav-mobile-panel" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <div className="nav-mobile-links">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            ))}
          </div>
          <a className="nav-cta nav-cta-mobile" href="#book" onClick={closeMenu}>
            Book a Detail
          </a>
        </div>
      </div>
    </>
  );
};
