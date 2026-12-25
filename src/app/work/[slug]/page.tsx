import type { Metadata } from "next";
import Link from "next/link";
import { ProjectVisual } from "@/components/ProjectVisual";
import {
  caseStudies,
  featuredCaseStudies,
  getCaseStudy,
  type Figure,
} from "@/data/caseStudies";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) {
    return { title: "Work — Ashraful Islam Tanzil" };
  }

  const title = `${study.title} — Ashraful Islam Tanzil`;
  const image = study.cover?.src ?? "/images/og-default.png";

  return {
    title,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}/` },
    openGraph: {
      title,
      description: study.summary,
      url: `https://aitanzil.me/work/${study.slug}/`,
      images: [{ url: image }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: study.summary,
      images: [image],
    },
  };
}

function FigureBlock({
  figure,
  eager = false,
}: {
  figure: Figure;
  eager?: boolean;
}) {
  return (
    <figure>
      <img
        src={figure.src}
        alt={figure.alt}
        width={figure.width}
        height={figure.height}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
      />
      {figure.caption && <figcaption>{figure.caption}</figcaption>}
    </figure>
  );
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return null;

  const featuredIndex = featuredCaseStudies.findIndex(
    (item) => item.slug === study.slug,
  );
  const next =
    featuredIndex >= 0
      ? featuredCaseStudies[(featuredIndex + 1) % featuredCaseStudies.length]
      : featuredCaseStudies[0];

  return (
    <main id="main" className="case-main">
      <section className="case-hero section-shell">
        <Link className="back-link" href="/#work">
          Back to selected work
        </Link>
        <p className="eyebrow">{study.eyebrow}</p>
        <h1>{study.title}</h1>
        <p className="case-summary">{study.summary}</p>
        <div className="case-meta">
          {study.period && (
            <span>
              <small>Period</small>
              {study.period}
            </span>
          )}
          {study.team && (
            <span>
              <small>Team</small>
              {study.team}
            </span>
          )}
          <span>
            <small>Role</small>
            {study.role}
          </span>
        </div>
        <p className="case-tech-list">{study.technologies.join(", ")}</p>
      </section>

      <section className="case-media section-shell">
        {study.cover ? (
          <FigureBlock figure={study.cover} eager />
        ) : (
          <ProjectVisual study={study} />
        )}
      </section>

      <article className="case-body section-shell">
        {study.disclaimer && (
          <aside className="disclaimer">
            <strong>Context matters</strong>
            {study.disclaimer}
          </aside>
        )}

        <section>
          <h2>Problem</h2>
          <p>{study.problem}</p>
        </section>

        <section>
          <h2>Approach</h2>
          <p>{study.approach}</p>
        </section>

        {study.gallery && (
          <div className="case-gallery">
            {study.gallery.map((figure) => (
              <FigureBlock figure={figure} key={figure.src} />
            ))}
          </div>
        )}

        <section className="split-section">
          <h2>Contribution</h2>
          <p>{study.contribution}</p>
        </section>

        <section className="result-block">
          <h2>Result</h2>
          <p>{study.result}</p>
        </section>

        {study.limitations && (
          <section className="split-section">
            <h2>Limitations</h2>
            <p>{study.limitations}</p>
          </section>
        )}

        <section className="split-section">
          <h2>Next</h2>
          <p>{study.next}</p>
        </section>

        {study.artifacts.length > 0 && (
          <div className="artifact-row">
            {study.artifacts.map((artifact) => (
              <a
                className="button secondary"
                href={artifact.url}
                target="_blank"
                rel="noreferrer"
                key={artifact.label}
              >
                {artifact.label}
              </a>
            ))}
          </div>
        )}
      </article>

      <section className="next-case">
        <div className="section-shell">
          <p className="eyebrow">Next case study</p>
          <Link href={`/work/${next.slug}/`}>{next.title}</Link>
        </div>
      </section>
    </main>
  );
}
