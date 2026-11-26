import { projectProcess } from "@/data/homepage";

export function ProcessSection() {
  return (
    <section className="process-section section-pad" id="process" aria-labelledby="process-title">
      <div className="section-kicker" data-motion="reveal">
        <span className="eyebrow">How we work</span>
        <span className="section-kicker__rule" aria-hidden="true" />
        <span className="section-kicker__index">05 — 10</span>
      </div>
      <div className="section-heading-row">
        <h2 className="section-heading" id="process-title" data-motion="reveal">A clear path from idea to launch.</h2>
        <p data-motion="reveal">Shared decisions and regular reviews keep the work moving with purpose.</p>
      </div>
      <ol className="process-timeline" data-motion-group>
        {projectProcess.map((step) => (
          <li className="process-step" data-motion-item key={step.number}>
            <span className="process-step__number">{step.number}</span>
            <span className="process-step__marker" aria-hidden="true" />
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
