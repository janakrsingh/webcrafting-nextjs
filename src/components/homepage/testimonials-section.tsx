import { Quote } from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";
import { homepageContent } from "@/data/homepage";

export function TestimonialsSection() {
  const [featured, ...others] = homepageContent.testimonials;

  return (
    <section className="testimonials-section section-space page-gutter" aria-labelledby="testimonials-title">
      <div className="testimonials-section__heading">
        <SectionLabel number="08" label="Client testimonials" />
        <h2 id="testimonials-title" className="display-heading">Good work travels by word of mouth.</h2>
      </div>
      <div className="testimonial-feature">
        <Quote className="testimonial-feature__mark" aria-hidden="true" size={34} />
        <blockquote>
          <p>{featured.quote}</p>
          <footer><strong>{featured.name}</strong><span>{featured.role}</span></footer>
        </blockquote>
      </div>
      <ul className="testimonial-list">
        {others.map((testimonial) => (
          <li className="testimonial-list__item" key={testimonial.name}>
            <blockquote>
              <p>{testimonial.quote}</p>
              <footer><strong>{testimonial.name}</strong><span>{testimonial.role}</span></footer>
            </blockquote>
          </li>
        ))}
      </ul>
    </section>
  );
}
