import { Breadcrumbs, type BreadcrumbItem } from "@/components/ui/breadcrumbs";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  description?: string;
  breadcrumbs: BreadcrumbItem[];
  children?: React.ReactNode;
};

export function PageIntro({ eyebrow, title, description, breadcrumbs, children }: PageIntroProps) {
  return (
    <header className="inner-hero page-gutter">
      <Breadcrumbs items={breadcrumbs} />
      <p className="inner-hero__eyebrow">{eyebrow}</p>
      <h1 className="inner-hero__title">{title}</h1>
      {description ? <p className="inner-hero__description">{description}</p> : null}
      {children}
    </header>
  );
}
