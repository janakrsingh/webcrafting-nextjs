import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { absoluteUrl } from "@/lib/seo/site";

export type BreadcrumbItem = { name: string; path?: string };

export function SiteBreadcrumb({ items }: { items: BreadcrumbItem[] }) {
  const trail: BreadcrumbItem[] = [{ name: "Home", path: "/" }, ...items];
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.path ? { item: absoluteUrl(item.path) } : {}),
    })),
  };

  return <>
    <nav className="site-breadcrumb" aria-label="Breadcrumb">
      <ol>{trail.map((item, index) => <li key={`${item.name}-${index}`}>
        {index < trail.length - 1 && item.path ? <Link href={item.path}>{item.name}</Link> : <span aria-current="page">{item.name}</span>}
      </li>)}</ol>
    </nav>
    <JsonLd data={schema} />
  </>;
}
