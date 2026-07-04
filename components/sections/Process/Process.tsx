import { MediaImage } from "@/components/shared/MediaImage";
import { PROCESS_STEPS } from "@/data/site-content";

export const Process = (): React.ReactNode => {
  return (
    <section className="process" id="process">
      <div className="wrap">
        <div className="process-head reveal">
          <span className="eyebrow">The Detailing Process</span>
          <h2>
            Five stages. <i>Zero</i> shortcuts.
          </h2>
        </div>
        <div className="process-flow stagger">
          {PROCESS_STEPS.map((step) => (
            <div key={step.num} className="p-step reveal">
              <div className="p-num">{step.num}</div>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              <div className="p-visual">
                <MediaImage src={step.imageSrc} ariaLabel={`${step.title} process stage`} />
                <div className="media-scrim" />
                <div className="sweep" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
