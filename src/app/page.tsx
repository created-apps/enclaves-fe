import Image from "next/image";
import Link from "next/link";
import { BrochureGate } from "@/components/BrochureGate";
import { ProjectGlyph } from "@/components/ProjectGlyph";
import { cohorts, projects, siteConfig } from "@/lib/programme";

const faqs = [
  ["Do students need prior experience?", "Most projects are designed to be approachable without prior experience. SoundCipher and MindMusic require Python; MindMusic is offered in both Younger and Senior cohorts."],
  ["How does the online format work?", "Students join live online sessions with a subject expert mentor. Each Enclave runs Monday to Friday, with morning and evening slots available across all four cohorts."],
  ["What happens at the end of the week?", "Friday is Showcase Day. Students demonstrate what they built, explain how it works and reflect on what they learned."],
  ["Will materials be provided?", "Yes. A project kit is included for Enclaves that use physical materials or hardware. Setup details are shared before the cohort begins."],
  ["How much does an Enclave cost?", "Fees range from ₹25,000 to ₹60,000 depending on the project. All listed fees are exclusive of GST."],
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <Image className="hero-image" src="/images/enclaves-hero.png" alt="A collection of scientific, coding and design project objects" fill priority sizes="100vw" />
        <div className="hero-shade" />
        <div className="shell hero-inner">
          <p className="hero-kicker"><span>SUMMER 2027</span><span>GRADES 7–11</span></p>
          <h1>EXPLORE.<br />BUILD.<br /><em>SHOWCASE.</em></h1>
          <p className="hero-copy">Eight ambitious projects. Four fast-moving domains. One focused online week to make something real.</p>
          <div className="hero-actions">
            <a className="button" href={siteConfig.applyUrl} target="_blank" rel="noreferrer">Apply for 2027</a>
            <BrochureGate className="button button--glass" url={siteConfig.brochureUrl}>Download brochure</BrochureGate>
          </div>
          <div className="hero-badges"><span>ONLINE</span><span>KIT INCLUDED</span></div>
        </div>
        <a className="scroll-cue" href="#programme" aria-label="Scroll to programme"><span />SCROLL TO EXPLORE</a>
      </section>

      <section className="stats-strip" aria-label="Programme at a glance">
        <div className="shell stats-grid">
          {[["8", "Projects"], ["4", "Domains"], ["4", "Cohorts"], ["5", "Days"]].map(([number, label], index) => (
            <div className={`stat stat-${index + 1}`} key={label}><strong>{number}</strong><span>{label}</span></div>
          ))}
        </div>
      </section>

      <section className="intro section" id="programme">
        <div className="shell intro-grid">
          <div className="section-label" data-reveal><span>THE PROGRAMME</span><b>01</b></div>
          <div className="intro-copy" data-reveal>
            <h2>A week for the<br /><em>seriously curious.</em></h2>
            <p>CreatED Enclaves are hands-on creation labs where students explore a subject, learn practical skills and build something worth showcasing—guided by a subject expert mentor.</p>
          </div>
          <div className="manifesto-card" data-reveal="scale">
            <span>MON–THU</span><h3>Build</h3><p>Explore the problem, learn the tools, experiment and develop your project.</p>
            <div className="manifesto-divider" />
            <span>FRI</span><h3>Showcase</h3><p>Demonstrate your creation, explain how it works and share what you learned.</p>
          </div>
        </div>
      </section>

      <section className="projects-section section" id="projects">
        <div className="shell">
          <div className="section-label section-label--light" data-reveal><span>CHOOSE YOUR ENCLAVE</span><b>02</b></div>
          <div className="projects-heading" data-reveal><h2>What will you<br />build this summer?</h2><p>Pick a project. Enter a new domain. Leave with a working creation and the story behind it.</p></div>
          <div className="project-grid" data-reveal-group>
            {projects.map((project, index) => (
              <article className="project-card" data-reveal="scale" key={project.slug}>
                <ProjectGlyph slug={project.slug} domain={project.domainKey} />
                <div className="project-card-body">
                  <div className="project-meta"><span>{project.number} / {project.domainShort}</span><span>{project.grade}</span></div>
                  <h3>{project.title}</h3>
                  <p className="project-tagline">{project.tagline}</p>
                  {project.prerequisite ? <p className="project-prereq">● {project.prerequisite}</p> : null}
                  <p>{project.summary}</p>
                  <div className="project-card-footer"><Link href={`/enclave-projects/${project.slug}`}>Learn more<span aria-hidden="true">↗</span></Link></div>
                </div>
                <span className="card-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cohorts-section section" id="cohorts">
        <div className="shell">
          <div className="section-label" data-reveal><span>SUMMER CALENDAR</span><b>03</b></div>
          <div className="cohorts-layout">
            <div data-reveal><h2>Four chances<br />to make it happen.</h2><p>Morning and evening slots are available on all five days. Applications close 10 May 2027.</p></div>
            <div className="cohort-list" data-reveal-group>
              {cohorts.map((cohort, index) => (
                <div className={`cohort-row tone-${cohort.tone}`} data-reveal key={cohort.label}>
                  <span>{String(index + 1).padStart(2, "0")}</span><strong>{cohort.label}</strong><p>{cohort.dates}</p><i>5 DAYS</i>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="fit-section section">
        <div className="shell fit-grid">
          <div className="fit-heading" data-reveal><div className="section-label section-label--light"><span>WHO IT’S FOR</span><b>04</b></div><h2>Not ready to specialise.<br /><em>Ready to start.</em></h2></div>
          <div className="fit-points" data-reveal-group>
            <p data-reveal><span>01</span>Curious about new fields but looking for a focused way in.</p>
            <p data-reveal><span>02</span>More excited by making and testing than passive learning.</p>
            <p data-reveal><span>03</span>Ready to turn one week of effort into a tangible prototype.</p>
            <p data-reveal><span>04</span>Looking for a strong starting point for deeper research or creation.</p>
          </div>
        </div>
      </section>

      <section className="faq-section section" id="faq">
        <div className="shell faq-grid">
          <div data-reveal><div className="section-label"><span>GOOD TO KNOW</span><b>05</b></div><h2>Questions,<br />answered.</h2><p>Still deciding? Write to <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.</p></div>
          <div className="accordion-list" data-reveal-group>
            {faqs.map(([question, answer], index) => (
              <details data-reveal key={question} open={index === 0}><summary><span>{String(index + 1).padStart(2, "0")}</span>{question}<i>+</i></summary><p>{answer}</p></details>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="shell final-cta-inner" data-reveal>
          <p>APPLICATIONS CLOSE 10 MAY 2027</p>
          <h2>What will<br />you make?</h2>
          <div><a className="button button--dark" href={siteConfig.applyUrl} target="_blank" rel="noreferrer">Apply now</a><BrochureGate className="button button--outline-dark" url={siteConfig.brochureUrl}>Get the brochure</BrochureGate></div>
        </div>
      </section>
    </>
  );
}
