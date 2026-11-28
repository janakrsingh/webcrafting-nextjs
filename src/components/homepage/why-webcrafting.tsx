import { SectionLabel } from "@/components/ui/section-label";
import { homepageContent } from "@/data/homepage";

export function WhyWebcrafting() {
  return (
    <section className="why-webcrafting section-space page-gutter" aria-labelledby="why-title">
      <div className="why-webcrafting__intro">
        <SectionLabel number="05" label="Why Webcrafting" />
        <h2 id="why-title" className="display-heading">Built around your next move.</h2>
        <p>Professional expertise and a user-centric approach, shaped around your business goals.</p>
      </div>
      <ol className="why-list">
        {homepageContent.reasons.map((reason, index) => (
          <li className="why-list__item" key={reason.title}>
            <span className="why-list__index">0{index + 1}</span>
            <div>
              <h3>{reason.title}</h3>
              <p>{reason.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
