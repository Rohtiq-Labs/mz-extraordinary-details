import { MediaVideo } from "@/components/shared/MediaVideo";
import { GALLERY_ITEMS } from "@/data/site-content";

export const Gallery = (): React.ReactNode => {
  return (
    <section className="gallery" id="gallery">
      <div className="wrap">
        <div className="gallery-head reveal">
          <span className="eyebrow">Luxury Vehicle Showcase</span>
          <h2>
            A gallery of <i>extraordinary</i> work.
          </h2>
        </div>
        <div className="g-grid stagger">
          {GALLERY_ITEMS.map((item) => (
            <div
              key={item.caption}
              className={`g-item ${item.className} reveal`}
            >
              <div className="g-item-inner" data-speed={item.speed}>
                <MediaVideo src={item.videoSrc} ariaLabel={item.caption} />
                <div className="media-scrim media-scrim-dark" />
                <div className="sheen" />
                <span className="caption">{item.caption}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
