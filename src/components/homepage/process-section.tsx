import { SectionLabel } from "@/components/ui/section-label";
import { homepageContent } from "@/data/homepage";

export function ProcessSection() {
  return (
    <section className="process-section section-space page-gutter" aria-labelledby="process-title">
      <div className="process-section__intro">
        <SectionLabel number="06" label="Our process" />
        <h2 id="process-title" className="display-heading">A clear path from idea to launch.</h2>
        <p>A structured, transparent workflow that keeps quality and collaboration in view.</p>
      </div>
      <ol className="process-list">
        {homepageContent.process.map((step, index) => (
          <li className="process-step" key={step.title}>
            <span className="process-step__index">0{index + 1}</span>
            <div className="process-step__body">
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
