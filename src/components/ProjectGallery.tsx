"use client";

import { useState } from "react";
import Link from "next/link";
import { ProjectGlyph } from "@/components/ProjectGlyph";
import type { EnclaveProject } from "@/lib/programme";

type ProjectFilter = "all" | "Grades 7–9" | "Grades 9–11";

const filters: { value: ProjectFilter; label: string }[] = [
  { value: "all", label: "All Projects" },
  { value: "Grades 7–9", label: "Grades 7–9" },
  { value: "Grades 9–11", label: "Grades 9–11" },
];

function matchesFilter(project: EnclaveProject, filter: ProjectFilter) {
  return filter === "all" || project.grade === filter || project.slug === "mindmusic";
}

export function ProjectGallery({ projects }: { projects: EnclaveProject[] }) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("all");

  return (
    <>
      <div className="project-filter" role="group" aria-label="Filter projects by grade">
        {filters.map((filter) => (
          <button
            className={activeFilter === filter.value ? "is-active" : undefined}
            type="button"
            aria-pressed={activeFilter === filter.value}
            aria-controls="project-grid"
            onClick={() => setActiveFilter(filter.value)}
            key={filter.value}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="project-grid" id="project-grid" data-reveal-group>
        {projects.map((project, index) => (
          <article
            className="project-card"
            data-reveal="scale"
            hidden={!matchesFilter(project, activeFilter)}
            key={project.slug}
          >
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
    </>
  );
}
