import { CoverageMapSvg } from "@/components/shared/CoverageMapSvg";
import { COVERAGE_CITIES } from "@/data/site-content";

export const Coverage = (): React.ReactNode => {
  return (
    <section className="coverage" id="coverage">
      <div className="wrap cov-grid">
        <div className="cov-content reveal">
          <span className="eyebrow">Coverage Area</span>
          <h2>
            Serving all of <i>DFW.</i>
          </h2>
          <p>
            Based in the Metroplex, MZ Extraordinary Details travels to you or welcomes you to our bay — wherever your garage sits across Dallas–Fort Worth.
          </p>
          <div className="cov-cities">
            {COVERAGE_CITIES.map((city) => (
              <span key={city}>{city}</span>
            ))}
          </div>
        </div>
        <div className="cov-map reveal-scale">
          <CoverageMapSvg />
        </div>
      </div>
    </section>
  );
};
