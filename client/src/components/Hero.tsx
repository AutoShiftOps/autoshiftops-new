import { brand, type StatusKey } from "@shared/brand.config";
import { useState } from "react";
import { Link } from "wouter";
import type { PublicProject } from "@/lib/types";
import { assetUrl } from "@/lib/paths";
import { DownloadCvButton, ExternalIcon, GithubIcon, StatusPill } from "./site";

const TAG_TONES = ["", "tone-amber", "tone-magenta"];

/** Terminal-style transcript for the selected project. Text comes from the project's own "what it does" list. */
export function HeroEditor({
  projects,
  status,
  cvUrl,
  cvFileName,
}: {
  projects: PublicProject[];
  status: StatusKey;
  cvUrl: string;
  cvFileName: string;
}) {
  const featured = projects.filter(p => p.featured);
  const tabs = (featured.length ? featured : projects).slice(0, 3);
  const [index, setIndex] = useState(0);
  const current = tabs[Math.min(index, tabs.length - 1)];

  return (
    <section className="editor glass anim-panel" aria-label="Selected projects and CV" style={{ ["--d" as string]: "0.9s" }}>
      <div className="ed">
        <div className="ed-tabs no-scrollbar" role="tablist" aria-label="Projects">
          {tabs.map((p, i) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              className="tab"
              aria-selected={i === index}
              onClick={() => setIndex(i)}
            >
              {p.tabLabel}
            </button>
          ))}
        </div>
        <StatusPill status={status} className="ed-status" />
        <div className="ed-rule" aria-hidden="true" />
        <div className="ed-term" role="tabpanel">
          {current ? (
            <Link href={`/work/${current.slug}`} className="ed-term-link" aria-label={`${current.title}: open details`}>
              <div className="ln cmd">
                <span className="sig">$</span>
                <span className="tx">cat {current.slug}.md</span>
              </div>
              {current.changes.slice(0, 3).map(c => (
                <div className="ln" key={c}>
                  <span className="sig">▸</span>
                  <span className="tx">{c}</span>
                </div>
              ))}
              <div className="ln meta">
                <span className="sig">●</span>
                <span className="tx">
                  {current.client} · {current.year} · open details →
                </span>
              </div>
            </Link>
          ) : null}
        </div>
        <div className="ed-stack">
          {(current?.stack ?? []).slice(0, 3).map((s, i) => (
            <span key={s} className={`tag ${TAG_TONES[i % 3]}`}>
              {s}
            </span>
          ))}
        </div>
        <div className="ed-actions">
          {current?.liveUrl ? (
            <a href={current.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-cyan ed-live">
              <ExternalIcon /> Try it live
            </a>
          ) : current?.repoUrl ? (
            <a href={current.repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-cyan ed-live">
              <GithubIcon /> View code
            </a>
          ) : null}
          <DownloadCvButton url={cvUrl} fileName={cvFileName} className="ed-cta" />
        </div>
      </div>
    </section>
  );
}

export function Hero({
  projects,
  status,
  cvUrl,
  cvFileName,
}: {
  projects: PublicProject[];
  status: StatusKey;
  cvUrl: string;
  cvFileName: string;
}) {
  const { lineOne, lineTwo } = brand.hero;
  return (
    <section className="hero" aria-labelledby="hero-title">
      <h1 id="hero-title" className="hero-title display">
        <span className="line anim-rise" style={{ ["--d" as string]: "0.12s" }}>
          {lineOne.before}
          <em>{lineOne.accent}</em>
          {lineOne.after}
        </span>
        <span className="line anim-rise" style={{ ["--d" as string]: "0.23s" }}>
          {lineTwo}
        </span>
      </h1>
      <p className="hero-meta anim-rise" style={{ ["--d" as string]: "0.34s" }}>
        <span>{brand.role}</span>
        <span className="sep" aria-hidden="true" />
        <span>{brand.city}</span>
      </p>
      <div className="hero-portrait anim-rise" style={{ ["--d" as string]: "0.1s" }}>
        <div className="frame">
          <div className="frame-bar" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>sajja@autoshiftops:~</span>
          </div>
          <img src={assetUrl(brand.portrait.src)} alt={brand.portrait.alt} fetchPriority="high" />
          <div className="frame-tag">
            <span className="dot" aria-hidden="true" />
            13+ yrs in production ops
          </div>
        </div>
      </div>
      <div className="hero-panel">
        <div className="syntax-light anim-panel" aria-hidden="true" style={{ ["--d" as string]: "0.9s" }}>
          <div className="blob cyan" />
          <div className="blob amber" />
          <div className="blob magenta" />
        </div>
        <HeroEditor projects={projects} status={status} cvUrl={cvUrl} cvFileName={cvFileName} />
      </div>
    </section>
  );
}
