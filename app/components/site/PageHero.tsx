import Link from "next/link";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  cta?: { label: string; href: string };
};

export function PageHero({ eyebrow, title, description, cta }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="container page-hero-inner">
        <div>
          <span>{eyebrow}</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        {cta ? <Link className="primary-cta" href={cta.href}>{cta.label}</Link> : null}
      </div>
    </section>
  );
}
