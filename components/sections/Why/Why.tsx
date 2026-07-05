import { MediaVideo } from "@/components/shared/MediaVideo";
import { WHY_VIDEO } from "@/data/site-content";

export const Why = (): React.ReactNode => {
  return (
    <section className="why">
      <div className="why-grid">
        <div className="why-left reveal">
          <span className="eyebrow">Why MZ Extraordinary Details</span>
          <h2>
            Built for drivers who <i>care.</i>
          </h2>
          <p>
            Same meticulous standard on every vehicle — daily driver or exotic. No shortcuts, no guesswork.
          </p>
          <a href="#book" className="why-book-link">
            Call or text to book →
          </a>
        </div>
        <div className="why-right reveal-scale">
          <MediaVideo src={WHY_VIDEO} ariaLabel="MZ Extraordinary Details bay showcase" />
          <div className="media-scrim" />
          <div className="swatch" />
          <div className="shine" />
          <div className="caption">
            <span>MZ / 01</span>
            <span>DFW, Texas</span>
          </div>
        </div>
      </div>
    </section>
  );
};
