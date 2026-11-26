import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrochureGate } from "@/components/BrochureGate";
import { ProjectGlyph } from "@/components/ProjectGlyph";
import { getProject, projects, siteConfig } from "@/lib/programme";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const related = projects.filter((item) => item.slug !== project.slug && item.domainKey === project.domainKey).slice(0, 1);

  return (
    <>
      <section className={`project-hero tone-${project.domainKey}`}>
        <div className="shell project-hero-grid">
          <div className="project-hero-copy">
            <Link className="back-link" href="/#projects">← All Enclaves</Link>
            <p className="project-domain">{project.number} / {project.domain}</p>
            <h1>{project.title}</h1>
            <p className="project-hero-tagline">{project.tagline}</p>
            {project.prerequisite ? <p className="project-prereq project-prereq--hero">● {project.prerequisite}</p> : null}
            <div className="project-hero-actions"><a className="button button--dark" href={siteConfig.applyUrl} target="_blank" rel="noreferrer">Apply for this Enclave</a><BrochureGate className="button button--outline-dark" url={siteConfig.brochureUrl}>Get brochure</BrochureGate></div>
          </div>
          <ProjectGlyph slug={project.slug} domain={project.domainKey} eager />
        </div>
      </section>

      <section className="project-facts">
        <div className="shell facts-grid" data-reveal-group>
          <div data-reveal><span>FORMAT</span><strong>Online · 5 days</strong></div>
          <div data-reveal><span>LEVEL</span><strong>{project.grade}</strong></div>
          <div data-reveal><span>FEES</span><strong>{project.fee}</strong></div>
          <div data-reveal><span>COHORTS</span><strong>June–July 2027</strong></div>
        </div>
      </section>

      <section className="project-story section">
        <div className="shell project-story-grid">
          <div data-reveal><span className="kicker">THE CHALLENGE</span><h2>Build with a<br />reason.</h2></div>
          <div className="story-copy" data-reveal><p>{project.description}</p><h3>Your outcome</h3><p>{project.outcome}</p>{project.prerequisite ? <p className="prerequisite">● {project.prerequisite}</p> : null}</div>
          <aside data-reveal="scale"><span className="kicker">YOU’LL EXPLORE</span>{project.explore.map((item, index) => <p key={item}><b>{String(index + 1).padStart(2, "0")}</b>{item}</p>)}</aside>
        </div>
      </section>

      <section className="journey-section section">
        <div className="shell">
          <div className="journey-heading" data-reveal><span className="kicker">YOUR FIVE-DAY JOURNEY</span><h2>From first question<br />to final showcase.</h2></div>
          <div className="journey-grid" data-reveal-group>{project.journey.map((step, index) => <article data-reveal="scale" key={step.day}><span>{step.day}</span><i>{String(index + 1).padStart(2, "0")}</i><h3>{step.title}</h3><p>{step.copy}</p></article>)}</div>
        </div>
      </section>

      <section className="project-next">
        <div className="shell project-next-grid" data-reveal-group>
          <div data-reveal><span className="kicker">READY WHEN YOU ARE</span><h2>Make your<br />summer count.</h2><p>Applications close 10 May 2027.</p></div>
          <a className="button" data-reveal href={siteConfig.applyUrl} target="_blank" rel="noreferrer">Apply for {project.title}</a>
          {related.map((item) => <Link className="related-card" data-reveal="scale" href={`/enclave-projects/${item.slug}`} key={item.slug}><span>OR EXPLORE</span><strong>{item.title}</strong><i>↗</i></Link>)}
        </div>
      </section>
    </>
  );
}
