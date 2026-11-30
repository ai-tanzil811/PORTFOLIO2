import Link from "next/link";
import { ProjectVisual } from "@/components/ProjectVisual";
import { featuredCaseStudies, type CaseStudy } from "@/data/caseStudies";
import { education, experience, recognition } from "@/data/education";
import { links } from "@/data/links";
import { profile, proof } from "@/data/profile";
import { moreProjects, type ArchiveProject } from "@/data/projects";
import { skillGroups } from "@/data/skills";

function FeaturedCard({ study }: { study: CaseStudy }) {
  const roleLine = study.team ? `${study.team}, ${study.role}` : study.role;

  return (
    <article className={`featured-card card-${study.visual}`}>
      <Link
        className="card-visual"
        href={`/work/${study.slug}/`}
        aria-label={`Read ${study.title} case study`}
      >
        <ProjectVisual study={study} />
      </Link>
      <div className="card-content">
        <p className="eyebrow">{study.eyebrow}</p>
        <h3>
          <Link href={`/work/${study.slug}/`}>{study.title}</Link>
        </h3>
        <p>{study.summary}</p>
        <span className="role-line">{roleLine}</span>
        <div className="card-actions">
          <Link href={`/work/${study.slug}/`}>Read case study</Link>
          <p className="tech-list">{study.technologies.slice(0, 4).join(", ")}</p>
        </div>
      </div>
    </article>
  );
}

function ProjectRows({ projects }: { projects: ArchiveProject[] }) {
  return (
    <div className="more-grid">
      {projects.map((project) => (
        <article className="more-card" key={project.title}>
          {project.image && (
            <img
              src={project.image.src}
              alt={project.image.alt}
              width={project.image.width}
              height={project.image.height}
              loading="lazy"
            />
          )}
          <p className="eyebrow">{project.role}</p>
          <h3>{project.title}</h3>
          <p>{project.summary}</p>
          <p className="tech-list">{project.technologies.join(", ")}</p>
          <a href={project.link} target="_blank" rel="noreferrer">
            {project.linkLabel}
          </a>
        </article>
      ))}
    </div>
  );
}

export default function HomePage() {
  const buildProjects = moreProjects.filter((project) => project.group === "build");
  const researchProjects = moreProjects.filter((project) => project.group === "research");
  const productCaseStudies = featuredCaseStudies.filter(
    (study) => study.section === "build",
  );
  const researchCaseStudies = featuredCaseStudies.filter(
    (study) => study.section === "research",
  );

  return (
    <main id="main">
      <section className="hero section-shell" id="top">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{profile.heroEyebrow}</p>
            <h1>
              {profile.heroTitleLead}
              <span>{profile.heroTitleAccent}</span>
            </h1>
            <p className="hero-headline">{profile.heroHeadline}</p>
            <p className="hero-summary">{profile.bio}</p>
            <div className="hero-actions">
              <Link className="button primary" href="/#work">
                Explore my work
              </Link>
              <a
                className="button text-button"
                href={links.cv}
                target="_blank"
                rel="noreferrer"
              >
                Read my CV
              </a>
            </div>
          </div>
          <div className="hero-side">
            <div className="hero-portrait">
              <img
                src="/images/profile/portrait.webp"
                alt="Ashraful Islam Tanzil"
                width={1500}
                height={2000}
              />
              <span>{profile.locationNote}</span>
            </div>
          </div>
        </div>
      </section>

      <section
        className="intro-section section-shell"
        aria-label="Introduction and career highlights"
      >
        <div className="intro-statement">
          <p className="eyebrow">What I bring</p>
          <p>{profile.introStatement}</p>
        </div>
        <div className="proof-list">
          {proof.map((item) => (
            <div key={item.label}>
              <strong>{item.value}</strong>
              <p>
                {item.label}
                <small>{item.detail}</small>
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="skills-section section-shell" id="skills">
        <header className="section-header compact">
          <div>
            <p className="eyebrow">Technical skills</p>
            <h2>What I work with.</h2>
          </div>
        </header>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.skills.join(", ")}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="section-shell">
          <div className="portfolio-group">
            <header className="section-header">
              <div>
                <p className="eyebrow">Projects</p>
                <h2>
                  Systems I&apos;ve
                  <br />
                  designed and built.
                </h2>
              </div>
              <p>
                Product, software, and embedded-system work, from a wearable
                prototype to civic and healthcare platforms.
              </p>
            </header>
            <div className="featured-list single-feature">
              {productCaseStudies.map((study) => (
                <FeaturedCard study={study} key={study.slug} />
              ))}
            </div>
            <div className="archive-heading">
              <p className="eyebrow">Project archive</p>
              <span>Selected software, product, and system-design work</span>
            </div>
            <ProjectRows projects={buildProjects} />
          </div>

          <div className="portfolio-group research-group" id="research">
            <header className="section-header">
              <div>
                <p className="eyebrow">Research</p>
                <h2>
                  Questions I&apos;m
                  <br />
                  working through.
                </h2>
              </div>
              <p>
                Research across Green AI, spatial proteomics, multimodal
                reliability, medical imaging, and defensive security.
              </p>
            </header>
            <div className="featured-list">
              {researchCaseStudies.map((study) => (
                <FeaturedCard study={study} key={study.slug} />
              ))}
            </div>
            <div className="archive-heading">
              <p className="eyebrow">Additional research</p>
              <span>Medical imaging and model comparison</span>
            </div>
            <ProjectRows projects={researchProjects} />
          </div>
        </div>
      </section>

      <section className="credentials-section section-shell" id="education">
        <div className="credential-column">
          <p className="eyebrow">Education</p>
          {education.map((item) => (
            <article key={item.institution}>
              <span>{item.period}</span>
              <h3>{item.institution}</h3>
              <p>{item.credential}</p>
              <strong>{item.detail}</strong>
            </article>
          ))}
        </div>
        <div className="credential-column">
          <p className="eyebrow">Honours &amp; recognition</p>
          {recognition.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section section-shell" id="about">
        <div className="about-heading">
          <p className="eyebrow">Beyond the CV</p>
          <h2>
            Curious about hard problems. Serious about making the answer useful.
          </h2>
        </div>
        <div className="about-content">
          <div className="about-portrait">
            <img
              src="/images/profile/portrait.webp"
              alt="Ashraful Islam Tanzil at United International University"
              width={1500}
              height={2000}
              loading="lazy"
            />
          </div>
          <div>
            <p>{profile.about}</p>
            <p>{profile.aboutMethod}</p>
            <div className="principles">
              {profile.principles.map((principle) => (
                <span key={principle}>{principle}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="experience-section section-shell" id="experience">
        <div>
          <p className="eyebrow">Additional experience</p>
          <h2>
            Research &amp;
            <br />
            community.
          </h2>
        </div>
        <div className="timeline">
          {experience.map((item) => (
            <article key={`${item.role}-${item.period}`}>
              <span>{item.period}</span>
              <div>
                <h3>{item.role}</h3>
                <strong>{item.organization}</strong>
                <p>{item.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
