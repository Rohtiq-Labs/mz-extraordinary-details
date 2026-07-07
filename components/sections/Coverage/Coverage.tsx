import { BUSINESS_HOURS, COVERAGE_CITIES, SERVICE_AREA_NOTE } from "@/data/site-content";

export const Coverage = (): React.ReactNode => {
  return (
    <section className="service-area" id="coverage">
      <div className="wrap">
        <div className="service-area-card reveal">
          <div className="service-area-block">
            <span className="eyebrow">Service Area</span>
            <h2>
              Serving all of <i>DFW.</i>
            </h2>
            <p>{SERVICE_AREA_NOTE}</p>
            <div className="service-area-cities">
              {COVERAGE_CITIES.map((city) => (
                <span key={city}>{city}</span>
              ))}
            </div>
          </div>

          <div className="service-area-divider" aria-hidden="true" />

          <div className="service-area-block">
            <span className="eyebrow">Hours</span>
            <h2>
              When to <i>reach us.</i>
            </h2>
            <ul className="service-area-hours">
              {BUSINESS_HOURS.map((row) => (
                <li key={row.days}>
                  <span>{row.days}</span>
                  <span>{row.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
