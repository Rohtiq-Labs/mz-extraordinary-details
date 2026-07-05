import { ArrowIcon } from "@/components/shared/ArrowIcon";
import { SERVICE_CARDS } from "@/data/site-content";

export const Services = (): React.ReactNode => {
  return (
    <section className="services" id="services">
      <div className="wrap">
        <div className="services-head reveal">
          <span className="eyebrow">Services</span>
          <h2>
            Pick a service. <i>Book</i> your bay.
          </h2>
          <p className="services-lead">
            Four core services — one standard of care. Choose what your vehicle needs and book below.
          </p>
        </div>

        <div className="svc-grid stagger">
          {SERVICE_CARDS.map((card) => (
            <article key={card.title} className="svc-card reveal">
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <a className="svc-card-link" href="#book">
                Call or Text <ArrowIcon />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
