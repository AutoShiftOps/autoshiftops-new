import { brand, projectTypeLabel } from "@shared/brand.config";
import { useMemo, useState } from "react";
import { Link } from "wouter";
import { useInView } from "@/lib/hooks";
import { improvement, unitJoiner } from "@/lib/metrics";
import type { PublicProject } from "@/lib/types";
import { ArrowIcon, ExternalIcon, GithubIcon } from "./site";

const TAG_TONES = ["", "tone-amber", "tone-magenta"];

export function ResultLine({ result }: { result: PublicProject["results"][number] }) {
  const j = unitJoiner(result.unit);
  const u = result.unit ? `${j}${result.unit}` : "";
  const change = improvement(result);
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
      <div className="min-w-0">
        <div className="mono muted">{result.label}</div>
        <div className="mono mt-1 flex items-baseline gap-3 text-[1.6rem] leading-none tracking-[-0.04em] md:text-[2rem]">
          <span className="text-[var(--before)] line-through decoration-2 opacity-80">
            {result.before}
            {u}
          </span>
          <ArrowIcon className="h-5 w-5 flex-none self-center text-[var(--brand-ink-muted)]" />
          <span className="accent">
            {result.after}
            {u}
          </span>
        </div>
      </div>
      {change ? (
        <span className="rounded-full border border-[rgba(79,209,165,0.45)] bg-[rgba(79,209,165,0.12)] px-4 py-2 mono text-[1rem] text-[var(--good)]">
          {change}
        </span>
      ) : null}
    </div>
  );
}

function ProjectCard({ project, index }: { project: PublicProject; index: number }) {
  const { ref, inView } = useInView<HTMLElement>();
  const first = project.results[0];
  return (
    <article
      ref={ref}
      className={`project-card reveal ${inView ? "is-in" : ""} glass-soft flex flex-col overflow-hidden`}
      style={{ transitionDelay: `${(index % 2) * 90}ms` }}
    >
      <Link href={`/work/${project.slug}`} className="group block" aria-label={project.title}>
        <div className="relative aspect-[16/10] overflow-hidden border-b border-[var(--border)] bg-[var(--panel)]">
          <img src={project.coverImage} alt="" loading="lazy" className="cover h-full w-full object-cover" />
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-5 p-6 md:p-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mono muted">
          <span>{project.client}</span>
          <span aria-hidden="true">·</span>
          <span>{project.year}</span>
          <span aria-hidden="true">·</span>
          <span>{projectTypeLabel(project.type)}</span>
        </div>
        <Link href={`/work/${project.slug}`} className="-my-3 block py-3">
          <h3 className="text-[1.6rem] font-extrabold leading-tight tracking-[-0.03em] hover:text-[var(--brand-cyan)] md:text-[1.9rem]">
            {project.title}
          </h3>
        </Link>
        <p className="text-[1.05rem] leading-relaxed text-[var(--ink-soft)]">{project.summary}</p>
        {first ? (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--panel-2)] p-5">
            <ResultLine result={first} />
          </div>
        ) : null}
        <div className="flex flex-wrap gap-2">
          {project.stack.slice(0, 4).map((s, i) => (
            <span key={s} className={`tag ${TAG_TONES[i % 3]}`}>
              {s}
            </span>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap gap-3 pt-2">
          <Link href={`/work/${project.slug}`} className="btn btn-cyan flex-1 sm:flex-none">
            Details <ArrowIcon />
          </Link>
          {project.liveUrl ? (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-quiet flex-1 sm:flex-none">
              <ExternalIcon /> Live site
            </a>
          ) : null}
          {project.repoUrl ? (
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-quiet flex-1 sm:flex-none">
              <GithubIcon /> Code
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection({ projects }: { projects: PublicProject[] }) {
  const [filter, setFilter] = useState<string>("all");
  const types = useMemo(
    () =>
      brand.projectTypes
        .map(t => ({ ...t, count: projects.filter(p => p.type === t.id).length }))
        .filter(t => t.count > 0),
    [projects],
  );
  const shown = filter === "all" ? projects : projects.filter(p => p.type === filter);

  return (
    <section id="projects" className="section scroll-mt-4" aria-labelledby="projects-title">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="eyebrow">ls ~/projects</div>
            <h2 id="projects-title" className="section-title mt-3">
              Projects
            </h2>
          </div>
          <div className="no-scrollbar -mx-[22px] flex gap-2 overflow-x-auto px-[22px] md:mx-0 md:px-0" role="tablist" aria-label="Filter projects">
            <button type="button" role="tab" className="tab" aria-selected={filter === "all"} onClick={() => setFilter("all")}>
              All<span className="count">{projects.length}</span>
            </button>
            {types.map(t => (
              <button key={t.id} type="button" role="tab" className="tab" aria-selected={filter === t.id} onClick={() => setFilter(t.id)}>
                {t.label}
                <span className="count">{t.count}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-14 lg:gap-8">
          {shown.map((p, i) => (
            <ProjectCard key={`${filter}-${p.id}`} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
