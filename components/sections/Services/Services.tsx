import { SERVICE_PACKAGES } from "@/data/site-content";

const CheckIcon = (): React.ReactNode => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M2 7.5L5.5 11L12 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Services = (): React.ReactNode => {
  return (
    <section className="services" id="services">
      <div className="wrap">
        <div className="services-head reveal">
          <span className="eyebrow">Services & Pricing</span>
          <h2>
            Pick your detail. <i>Book</i> your spot.
          </h2>
          <p className="services-lead">
            Clear pricing by vehicle size. Choose the package your vehicle needs, then call or text to lock in a time.
          </p>
        </div>

        <div className="pricing-grid stagger">
          {SERVICE_PACKAGES.map((pkg) => (
            <article
              key={pkg.title}
              className={`price-card reveal${pkg.popular ? " price-card--popular" : ""}`}
            >
              {pkg.popular ? <span className="price-badge">Most Popular</span> : null}
              <h3>{pkg.title}</h3>

              <div className="price-tiers">
                {pkg.tiers.map((tier) => (
                  <div key={tier.label} className="price-tier">
                    <span className="tier-label">{tier.label}</span>
                    <span className="tier-price">{tier.price}</span>
                  </div>
                ))}
              </div>

              <ul className="price-features">
                {pkg.features.map((feature) => (
                  <li key={feature}>
                    <CheckIcon />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {pkg.plusFeatures ? (
                <>
                  <p className="price-plus-label">Plus</p>
                  <ul className="price-features">
                    {pkg.plusFeatures.map((feature) => (
                      <li key={feature}>
                        <CheckIcon />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}

              {pkg.bestFor ? (
                <p className="price-bestfor">Best for: {pkg.bestFor}</p>
              ) : null}

              <a className="price-cta" href="#book">
                Call or Text to Book
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
