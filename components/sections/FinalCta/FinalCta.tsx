import {
  BOOK_PHONE,
  BOOK_PHONE_DISPLAY,
  BOOK_SMS,
  COVERAGE_CITIES,
  CTA_VIDEO,
} from "@/data/site-content";
import { MediaVideo } from "@/components/shared/MediaVideo";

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
          Book Your Detail
        </span>
        <h2>
          Call or <i>text</i> us.
        </h2>
        <p>
          The fastest way to book — reach us directly. Serving {COVERAGE_CITIES.slice(0, 4).join(", ")} &amp; all of DFW.
        </p>
        <div className="final-cta-actions">
          <a href={`tel:${BOOK_PHONE}`} className="btn-primary">
            <span>Call {BOOK_PHONE_DISPLAY}</span>
          </a>
          <a href={BOOK_SMS} className="btn-secondary">
            <span>Text to Book</span>
          </a>
        </div>
      </div>
    </section>
  );
};
