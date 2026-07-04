import { ArrowIcon } from "@/components/shared/ArrowIcon";
import { MediaVideo } from "@/components/shared/MediaVideo";
import { SERVICE_PANELS } from "@/data/site-content";

export const Services = (): React.ReactNode => {
  return (
    <section className="services" id="services">
      <div className="services-head reveal">
        <span className="eyebrow">Signature Services</span>
        <h2>
          Six disciplines. <i>One</i> standard of care.
        </h2>
      </div>

      {SERVICE_PANELS.map((panel, index) => (
        <div
          key={panel.num}
          className={`svc-panel ${index % 2 === 0 ? "reveal-left" : "reveal-right"}`}
        >
          <div className="svc-visual">
            <MediaVideo src={panel.videoSrc} ariaLabel={`${panel.title} showcase video`} />
            <div className="media-scrim" />
            <div className="sheen" />
            <span className="tag">{panel.tag}</span>
          </div>
          <div className="svc-text">
            <span className="svc-num">{panel.num}</span>
            <h3>{panel.title}</h3>
            <p>{panel.description}</p>
            <a className="svc-link" href={panel.linkHref}>
              {panel.linkText} <ArrowIcon />
            </a>
          </div>
        </div>
      ))}
    </section>
  );
};
