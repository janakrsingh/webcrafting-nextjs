export function AgencyIntroSection() {
  return (
    <section className="agency-intro section-pad" id="agency-introduction" aria-labelledby="agency-intro-title">
      <div className="section-kicker" data-motion="reveal">
        <span className="eyebrow">A thoughtful digital partner</span>
        <span className="section-kicker__rule" aria-hidden="true" />
        <span className="section-kicker__index">01 — 10</span>
      </div>
      <div className="agency-intro__grid">
        <h2 className="section-heading" id="agency-intro-title" data-motion="reveal">
          Design, technology and business thinking, working as one.
        </h2>
        <div className="agency-intro__body" data-motion="reveal">
          <p className="agency-intro__lead">
            Webcrafting Digital Agency is a creative technology partner for businesses building their
            next digital chapter.
          </p>
          <p>
            We bring strategy, design and development together to create websites, digital products
            and brand experiences shaped around real goals. From first conversation through launch
            and beyond, we keep the work considered, collaborative and clear.
          </p>
          <a className="text-link" href="/about-us">
            Get to know Webcrafting <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div className="agency-intro__services-line" aria-label="Agency capabilities" data-motion="reveal">
        <span>Branding</span><span>UI/UX</span><span>Web</span><span>Mobile</span><span>Digital growth</span>
      </div>
    </section>
  );
}
