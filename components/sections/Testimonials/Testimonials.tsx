import { FEATURED_TESTIMONIAL } from "@/data/site-content";

export const Testimonials = (): React.ReactNode => {
  const { before, highlight, after, name } = FEATURED_TESTIMONIAL;

  return (
    <section className="testi">
      <div className="testi-texture" />
      <div className="wrap testi-inner">
        <span className="eyebrow reveal" style={{ justifyContent: "center" }}>
          Client Review
        </span>
        <div className="testi-quote-wrap reveal">
          <p className="testi-quote">
            &ldquo;{before}
            <span>{highlight}</span>
            {after}&rdquo;
          </p>
        </div>
        <div className="testi-meta reveal">
          <div className="testi-ava" />
          <span className="testi-name">{name}</span>
        </div>
      </div>
    </section>
  );
};
