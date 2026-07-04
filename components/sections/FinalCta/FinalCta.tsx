import { MediaVideo } from "@/components/shared/MediaVideo";
import { CTA_VIDEO } from "@/data/site-content";

export const FinalCta = (): React.ReactNode => {
  return (
    <section className="final-cta" id="book">
      <div className="final-cta-video-bg" aria-hidden="true">
        <MediaVideo src={CTA_VIDEO} ariaLabel="Luxury detailing call to action background" />
        <div className="final-cta-scrim" />
      </div>
      <div className="cta-glow" aria-hidden="true" />
      <div className="wrap final-cta-inner reveal">
        <span className="eyebrow" style={{ justifyContent: "center" }}>
          Reserve Your Detail
        </span>
        <h2>
          Your car deserves <i>extraordinary.</i>
        </h2>
        <p>
          Limited bays available each week across DFW. Tell us about your vehicle and we&apos;ll build a plan around it.
        </p>
        <a href="#" className="btn-primary">
          <span>Book Your Detail</span>
        </a>
      </div>
    </section>
  );
};
