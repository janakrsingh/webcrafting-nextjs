import { SectionLabel } from "@/components/ui/section-label";
import { homepageContent } from "@/data/homepage";

export function TechnologySection() {
  return (
    <section className="technology-section section-space page-gutter" aria-labelledby="technology-title">
      <div className="technology-section__intro">
        <SectionLabel number="07" label="Technology expertise" />
        <h2 id="technology-title" className="display-heading">Tools for ideas in motion.</h2>
        <p>From design to deployment, we use proven tools and technologies to support quality, speed and consistency.</p>
      </div>
      <ul className="technology-list" aria-label="Technology expertise">
        {homepageContent.technologies.map((technology, index) => (
          <li className="technology-list__item" key={technology}>
            <span>{technology}</span>
            <span className="technology-list__index">0{index + 1}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
