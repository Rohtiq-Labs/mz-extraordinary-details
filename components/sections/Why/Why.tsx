import { MediaVideo } from "@/components/shared/MediaVideo";
import { WHY_VIDEO } from "@/data/site-content";

export const Why = (): React.ReactNode => {
  return (
    <section className="why">
      <div className="why-grid">
        <div className="why-left reveal">
          <span className="eyebrow">Why MZ Extraordinary Details</span>
          <h2>
            Precision is a discipline.
            <br />
            We treat it like <i>one.</i>
          </h2>
          <p>
            Every vehicle that comes through our bay is inspected, corrected, and protected with the same obsessive standard — whether it&apos;s a daily driver or a six-figure exotic. No shortcuts, no rushed passes, no guesswork.
          </p>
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
