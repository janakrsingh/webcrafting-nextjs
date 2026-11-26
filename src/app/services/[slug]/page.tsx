import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailPage } from "@/components/pages/service-detail-page";
import { serviceDetailBySlug, serviceDetails } from "@/data/service-details";
import { pageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return serviceDetails.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceDetailBySlug[slug];
  return service ? pageMetadata({ title: service.title, description: service.summary, path: `/services/${service.slug}`, image: service.image }) : { robots: { index: false, follow: false } };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = serviceDetailBySlug[slug];
  if (!service) notFound();
  return <ServiceDetailPage service={service} />;
}
