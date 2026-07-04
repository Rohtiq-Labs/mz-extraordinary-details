export const Footer = (): React.ReactNode => {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-top">
          <div>
            <div className="foot-logo">
              MZ <em>Extraordinary</em>
            </div>
            <p>
              Premium auto detailing for Dallas–Fort Worth. Paint correction, ceramic coatings, and restoration — handled with the care your vehicle deserves.
            </p>
            <div className="foot-social">
              <a href="#" aria-label="Instagram">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" />
                </svg>
              </a>
              <a href="#" aria-label="Facebook">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M15 3h-2a5 5 0 0 0-5 5v2H6v4h2v7h4v-7h3l1-4h-4V8a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="#" aria-label="TikTok">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M14 3v11a3.5 3.5 0 1 1-3-3.46M14 3a5 5 0 0 0 5 5" />
                </svg>
              </a>
            </div>
          </div>
          <div className="foot-col">
            <h5>Services</h5>
            <a href="#services">Paint Correction</a>
            <a href="#ceramic">Ceramic Coatings</a>
            <a href="#services">Interior Detailing</a>
            <a href="#services">Restoration</a>
          </div>
          <div className="foot-col">
            <h5>Studio</h5>
            <a href="#process">Our Process</a>
            <a href="#gallery">Gallery</a>
            <a href="#coverage">Coverage Area</a>
            <a href="#book">Book Online</a>
          </div>
          <div className="foot-col">
            <h5>Contact</h5>
            <span>Serving All of DFW</span>
            <a href="tel:+18175550123">(817) 555-0123</a>
            <a href="mailto:hello@mzextraordinarydetails.com">hello@mzextraordinary.com</a>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 MZ Extraordinary Details. All rights reserved.</span>
          <span>DFW LUXURY AUTO DETAILING</span>
        </div>
      </div>
    </footer>
  );
};
