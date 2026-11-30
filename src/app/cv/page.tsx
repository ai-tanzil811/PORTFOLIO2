import type { Metadata } from "next";
import { featuredCaseStudies } from "@/data/caseStudies";
import { education, recognition } from "@/data/education";
import { links } from "@/data/links";
import { profile } from "@/data/profile";
import { skillGroups } from "@/data/skills";

export const metadata: Metadata = {
  title: "CV — Ashraful Islam Tanzil",
  description:
    "Curriculum vitae for Ashraful Islam Tanzil covering AI/ML engineering, spatial proteomics, edge TinyML, full-stack projects, education, and skills.",
  alternates: { canonical: "/cv/" },
};

export default function CV() {
  return (
    <main id="main" className="case-main">
      <div className="section-shell py-12" style={{ maxWidth: 880 }}>
        <div className="mb-8 print:hidden">
          <a className="button secondary" href={links.cv} download>
            Download PDF
          </a>
        </div>
        <article className="print:text-black">
          <header className="border-b pb-6" style={{ borderColor: "var(--border)" }}>
            <h1 className="text-4xl font-semibold tracking-tight">{profile.name}</h1>
            <p className="mt-2 text-lg" style={{ color: "var(--accent)" }}>
              AI/ML Engineer and Full-Stack Developer
            </p>
            <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
              {profile.location}, {links.emailAddress}
            </p>
            <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>
              {links.linkedin}, {links.github}
            </p>
          </header>

          <section className="mt-8">
            <h2 className="eyebrow">Profile</h2>
            <p className="mt-3 leading-7" style={{ color: "var(--muted)" }}>
              {profile.about}
            </p>
          </section>

          <section className="mt-8">
            <h2 className="eyebrow">Education</h2>
            <div className="mt-3 space-y-4">
              {education.map((item) => (
                <div key={item.institution}>
                  <p className="font-semibold">
                    {item.credential} — {item.institution}
                  </p>
                  <p className="text-sm" style={{ color: "var(--muted)" }}>
                    {item.detail}, {item.period}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-8">
            <h2 className="eyebrow">Selected work</h2>
            <div className="mt-3 space-y-3">
              {featuredCaseStudies.map((study) => (
                <p key={study.slug} style={{ color: "var(--muted)" }}>
                  <strong style={{ color: "var(--text)" }}>{study.title}:</strong>{" "}
                  {study.summary}
                </p>
              ))}
            </div>
          </section>

          <section className="mt-8">
            <h2 className="eyebrow">Skills</h2>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              {skillGroups.map((group) => (
                <p key={group.title} className="text-sm" style={{ color: "var(--muted)" }}>
                  <strong style={{ color: "var(--text)" }}>{group.title}:</strong>{" "}
                  {group.skills.join(", ")}
                </p>
              ))}
            </div>
          </section>

          <section className="mt-8">
            <h2 className="eyebrow">Recognition</h2>
            <div className="mt-3 space-y-2">
              {recognition.map((item) => (
                <p key={item.title} className="text-sm" style={{ color: "var(--muted)" }}>
                  <strong style={{ color: "var(--text)" }}>{item.title}:</strong>{" "}
                  {item.detail}
                </p>
              ))}
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
