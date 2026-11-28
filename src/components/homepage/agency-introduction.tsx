import { ArrowUpRight } from "lucide-react";
import { homepageContent } from "@/data/homepage";
import { ButtonLink } from "@/components/ui/button-link";

export function AgencyIntroduction() {
  const { introduction } = homepageContent;

  return (
    <section id="agency-introduction" className="agency-intro section-space page-gutter" aria-labelledby="intro-title">
      <div className="section-kicker">
        <span className="section-kicker__index">02</span>
        <span>{introduction.eyebrow}</span>
      </div>
      <div className="agency-intro__content">
        <h2 id="intro-title" className="display-heading agency-intro__title">
          {introduction.statementLead} <em>{introduction.statementAccent}</em>
        </h2>
        <div className="agency-intro__aside">
          <span className="agency-intro__line" aria-hidden="true" />
          <p>{introduction.body}</p>
          <ButtonLink
            href={introduction.link.href}
            variant="text"
            icon={<ArrowUpRight aria-hidden="true" size={18} />}
          >
            {introduction.link.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
