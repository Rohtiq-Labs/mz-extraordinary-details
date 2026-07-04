import { MediaVideo } from "@/components/shared/MediaVideo";
import { CERAMIC_FEATURES, CERAMIC_VIDEO } from "@/data/site-content";

export const Ceramic = (): React.ReactNode => {
  return (
    <section className="ceramic" id="ceramic">
      <div className="ceramic-bg" />
      <div className="wrap ceramic-grid">
        <div className="ceramic-panel reveal-scale">
          <MediaVideo src={CERAMIC_VIDEO} ariaLabel="Ceramic coating application showcase" />
          <div className="media-scrim" />
          <div className="beam" />
        </div>
        <div className="ceramic-content reveal">
          <span className="eyebrow">Ceramic Coating Showcase</span>
          <h2>
            A finish that <i>outlasts</i> the wax aisle.
          </h2>
          <p>
            Our nano-ceramic system chemically bonds to your clear coat, forming a permanent layer of protection with a gloss depth traditional waxes simply can&apos;t replicate.
          </p>
          <div className="ceramic-list">
            {CERAMIC_FEATURES.map((feature) => (
              <div key={feature.num} className="row">
                <b>{feature.num}</b>
                <div>
                  <h4>{feature.title}</h4>
                  <p>{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
