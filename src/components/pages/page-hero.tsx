import Image from "next/image";
import Link from "next/link";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image?: { src: string; alt: string };
  index?: string;
  tone?: string;
  compact?: boolean;
}

export function PageHero({ eyebrow, title, description, image, index, tone = "sand", compact = false }: PageHeroProps) {
  return (
    <section className={`inner-hero inner-hero--${tone}${compact ? " inner-hero--compact" : ""}`} aria-label={eyebrow}>
      <div className="inner-hero__content">
        <p className="eyebrow inner-hero__eyebrow"><Link href="/">Home</Link><span aria-hidden="true">/</span>{eyebrow}</p>
        {index && <span className="inner-hero__index" aria-hidden="true">{index}</span>}
        <h1>{title}</h1>
        <p className="inner-hero__description">{description}</p>
      </div>
      {image && (
        <div className="inner-hero__image">
          <Image src={image.src} alt={image.alt} fill priority sizes="(max-width: 760px) 100vw, 48vw" />
        </div>
      )}
    </section>
  );
}
