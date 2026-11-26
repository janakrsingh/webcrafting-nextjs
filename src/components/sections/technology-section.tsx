import { technologies } from "@/data/homepage";

export function TechnologySection() {
  return (
    <section className="technology-section section-pad" id="technology" aria-labelledby="technology-title">
      <div className="section-kicker" data-motion="reveal">
        <span className="eyebrow">Technology expertise</span>
        <span className="section-kicker__rule" aria-hidden="true" />
        <span className="section-kicker__index">06 — 10</span>
      </div>
      <div className="technology-section__layout">
        <div>
          <h2 className="section-heading" id="technology-title" data-motion="reveal">The right tools for the right build.</h2>
          <p data-motion="reveal">We work across established platforms and modern application stacks, selecting technology around the project’s needs.</p>
        </div>
        <ul className="technology-list" aria-label="Technologies and platforms" data-motion-group>
          {technologies.map((technology, index) => (
            <li data-motion-item key={technology}><span>{String(index + 1).padStart(2, "0")}</span>{technology}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
