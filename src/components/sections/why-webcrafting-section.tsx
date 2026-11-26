import { agencyPrinciples } from "@/data/homepage";

export function WhyWebcraftingSection() {
  return (
    <section className="why-webcrafting section-pad" id="why-webcrafting" aria-labelledby="why-title">
      <div className="section-kicker" data-motion="reveal">
        <span className="eyebrow">Why Webcrafting</span>
        <span className="section-kicker__rule" aria-hidden="true" />
        <span className="section-kicker__index">04 — 10</span>
      </div>
      <div className="why-webcrafting__intro">
        <h2 className="section-heading" id="why-title" data-motion="reveal">Thoughtful from the first conversation to the next chapter.</h2>
        <p data-motion="reveal">Good digital work asks more than one kind of question. We bring business context, creative judgement and technical decisions into the same process.</p>
      </div>
      <div className="principle-grid" data-motion-group>
        {agencyPrinciples.map((principle) => (
          <article className="principle-item" data-motion-item key={principle.number}>
            <span className="principle-item__number">{principle.number}</span>
            <h3>{principle.title}</h3>
            <p>{principle.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
