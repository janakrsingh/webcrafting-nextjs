import { ArrowLink } from "@/components/ui/arrow-link";

export function ContactSection() {
  return (
    <section className="contact-cta section-pad" id="contact-cta" aria-labelledby="contact-cta-title">
      <div className="section-kicker" data-motion="reveal">
        <span className="eyebrow">Let’s talk</span>
        <span className="section-kicker__rule" aria-hidden="true" />
        <span className="section-kicker__index">09 — 10</span>
      </div>
      <div className="contact-cta__content" data-motion="reveal">
        <h2 id="contact-cta-title">Have a meaningful project in mind?</h2>
        <p>Tell us what you’re working toward. We’ll start with a conversation about your goals and what comes next.</p>
        <ArrowLink href="/contact" variant="primary">Start a project</ArrowLink>
      </div>
      <div className="contact-cta__details">
        <a href="mailto:hello@webcrafting.in">hello@webcrafting.in</a>
        <a href="tel:+919867873814">+91 98678 73814</a>
      </div>
    </section>
  );
}
