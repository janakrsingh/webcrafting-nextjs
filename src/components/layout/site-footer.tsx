import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { footerNavigation } from "@/content/navigation";
import { siteConfig } from "@/content/site-config";
import { ButtonLink } from "@/components/ui/button-link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__top page-gutter">
        <div className="site-footer__identity">
          <Link className="wordmark" href="/" aria-label="Webcrafting Digital Agency home">
            <span className="wordmark__mark" aria-hidden="true">W</span>
            <span>webcrafting</span>
          </Link>
          <p>{siteConfig.description}</p>
          <ButtonLink
            href={`mailto:${siteConfig.contact.email}`}
            variant="secondary"
            className="site-footer__cta"
            icon={<ArrowUpRight aria-hidden="true" size={17} />}
          >
            Start a conversation
          </ButtonLink>
        </div>

        <div className="site-footer__contact">
          <h2>Get in touch</h2>
          <a href={`tel:${siteConfig.contact.phoneHref}`}>{siteConfig.contact.phoneDisplay}</a>
          <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
        </div>

        <nav className="site-footer__nav" aria-label="Footer navigation">
          {Object.entries(footerNavigation).map(([group, items]) => (
            <div key={group}>
              <h2>{group}</h2>
              {items.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
            </div>
          ))}
        </nav>
      </div>

      <div className="site-footer__bottom page-gutter">
        <p>© {new Date().getFullYear()} {siteConfig.name}</p>
        <nav className="site-footer__legal" aria-label="Legal navigation">
          {footerNavigation.Legal.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
        </nav>
        <Link className="site-footer__top-link" href="#top" aria-label="Back to top">
          Back to top <ArrowUpRight aria-hidden="true" size={15} />
        </Link>
      </div>
    </footer>
  );
}
