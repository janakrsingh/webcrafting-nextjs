import { testimonials } from "@/data/testimonials";

export function TestimonialsSection() {
  return (
    <section className="testimonials-section section-pad" id="testimonials" aria-labelledby="testimonials-title">
      <div className="section-kicker" data-motion="reveal">
        <span className="eyebrow">Client words</span>
        <span className="section-kicker__rule" aria-hidden="true" />
        <span className="section-kicker__index">07 — 10</span>
      </div>
      <div className="section-heading-row">
        <h2 className="section-heading" id="testimonials-title" data-motion="reveal">Partnership is part of the work.</h2>
        <p data-motion="reveal">Published feedback from people who have worked with Webcrafting.</p>
      </div>
      <div className="testimonial-grid" data-motion-group>
        {testimonials.map((testimonial, index) => (
          <figure className={`testimonial-quote testimonial-quote--${index + 1}`} data-motion-item key={testimonial.name}>
            <blockquote>“{testimonial.quote}”</blockquote>
            <figcaption>
              <span className="testimonial-quote__name">{testimonial.name}</span>
              <span>{[testimonial.role, testimonial.organization].filter(Boolean).join(" · ")}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
