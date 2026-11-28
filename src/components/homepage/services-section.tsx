import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { SectionLabel } from "@/components/ui/section-label";

export function ServicesSection() {
  return (
    <section id="services" className="home-services section-space page-gutter" aria-labelledby="services-title">
      <div className="home-services__heading">
        <SectionLabel number="04" label="What we do" />
        <h2 id="services-title" className="display-heading">Design, built into everything.</h2>
        <p>Innovative digital experiences designed by our experts.</p>
      </div>
      <ul className="home-service-list">
        {services.map((service, index) => (
          <li className="home-service-list__item" key={service.slug}>
            <a className="home-service" href={service.href}>
              <span className="home-service__index">0{index + 1}</span>
              <span className="home-service__main">
                <span className="home-service__name">{service.title}</span>
                <span className="home-service__offerings">{service.offerings.join(" · ")}</span>
              </span>
              <ArrowUpRight className="home-service__arrow" aria-hidden="true" size={23} />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
