import { brand, type StatusKey } from "@shared/brand.config";
import { useEffect, useState, type SVGProps } from "react";
import { Link } from "wouter";
import { useSectionNav } from "@/lib/hooks";
import { assetUrl, homeSectionUrl } from "@/lib/paths";

/* ------------------------------------------------------------ icons */

type IconProps = SVGProps<SVGSVGElement>;

export const DownloadIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" />
  </svg>
);

export const GithubIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
);

export const LinkedinIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.83v1.54h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13V21h-4v-5.02c0-1.2-.02-2.74-1.67-2.74-1.67 0-1.93 1.3-1.93 2.65V21h-4V9.75Z" />
  </svg>
);

export const YoutubeIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M23 7.5s-.22-1.56-.9-2.25c-.86-.9-1.82-.9-2.26-.96C16.7 4 12 4 12 4s-4.7 0-7.84.29c-.44.06-1.4.06-2.26.96C1.22 5.94 1 7.5 1 7.5S.78 9.33.78 11.17v1.7C.78 14.7 1 16.5 1 16.5s.22 1.56.9 2.25c.86.9 2 .87 2.5.97 1.8.17 7.6.22 7.6.22s4.7-.01 7.84-.3c.44-.06 1.4-.06 2.26-.96.68-.69.9-2.25.9-2.25s.22-1.83.22-3.67v-1.7C23.22 9.33 23 7.5 23 7.5ZM9.75 15.02V8.98L15.5 12l-5.75 3.02Z" />
  </svg>
);

export const MailIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);

export const ArrowIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <path d="M5 12h14m-6-6 6 6-6 6" />
  </svg>
);

export const BackIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <path d="M19 12H5m6 6-6-6 6-6" />
  </svg>
);

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 420);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  if (!visible) return null;
  return (
    <button
      type="button"
      className="back-to-top"
      aria-label="Back to top"
      title="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5m-6 6 6-6 6 6" />
      </svg>
      <span>Top</span>
    </button>
  );
}

export const ExternalIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <path d="M14 4h6v6m0-6-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
  </svg>
);

export const CalendarIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <rect x="3" y="5" width="18" height="16" rx="2.5" />
    <path d="M3 10h18M8 3v4m8-4v4" />
  </svg>
);

export const VerifiedIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="m12 1.8 2.6 2.2 3.4-.3.9 3.3 2.8 1.9-1.3 3.1 1.3 3.1-2.8 1.9-.9 3.3-3.4-.3L12 22.2l-2.6-2.2-3.4.3-.9-3.3-2.8-1.9L3.6 12 2.3 8.9l2.8-1.9.9-3.3 3.4.3L12 1.8Zm-1.3 13.4 5-5-1.4-1.4-3.6 3.6-1.6-1.6-1.4 1.4 3 3Z" />
  </svg>
);

/** Two-letter mono tile used for publishing platforms (dev.to, Medium, DZone, …). */
export function LetterIcon({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={`letter-icon ${className}`.trim()} aria-hidden="true">
      {text}
    </span>
  );
}

/* ------------------------------------------------------------ brand */

export function Wordmark({ className = "wordmark" }: { className?: string }) {
  if (brand.logo.wordmark) return <img src={assetUrl(brand.logo.wordmark)} alt={brand.name} className={className} />;
  return (
    <span className={`wordmark-lockup ${className}`.trim()} aria-label="AutoShiftOps">
      <img src={assetUrl(brand.logo.mark)} alt="" className="brand-mark" />
      <span>autoshiftops</span>
      <i className="caret" aria-hidden="true" />
    </span>
  );
}

export function StatusPill({ status, className = "" }: { status: StatusKey; className?: string }) {
  const tone = status === "freelance" ? "is-freelance" : status === "closed" ? "is-closed" : "";
  return <span className={`status-pill ${tone} ${className}`.trim()}>{brand.statusLabels[status]}</span>;
}

/* ------------------------------------------------------------ status bar */

export function StatusBar({ status }: { status: StatusKey }) {
  return (
    <div className="statusbar" role="note" aria-label="Status">
      <div className="statusbar-inner">
        <span className="dot" aria-hidden="true" />
        <strong>{brand.statusLabels[status]}</strong>
        <span className="sep" aria-hidden="true">|</span>
        <span>QueryTuner · SPXray · firstsignal</span>
        <span className="sep" aria-hidden="true">|</span>
        <span>{brand.city}</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ nav */

const NAV_LINKS = [
  { id: "projects", label: "Projects" },
  { id: "writing", label: "Writing" },
  { id: "about", label: "About" },
  { id: "cv", label: "CV" },
];

export function SiteNav() {
  const go = useSectionNav();
  return (
    <header className="site-nav">
      <nav className="site-nav-inner" aria-label="Main">
        <Link href="/" className="mr-auto flex min-h-[56px] items-center" aria-label={`${brand.name}, home`}>
          <Wordmark />
        </Link>
        {NAV_LINKS.map(l => (
          <a
            key={l.id}
            href={homeSectionUrl(l.id)}
            className={`nav-link ${l.id === "writing" || l.id === "about" ? "hide-mobile" : ""}`.trim()}
            onClick={e => {
              e.preventDefault();
              go(l.id);
            }}
          >
            {l.label}
          </a>
        ))}
        <a href={`mailto:${brand.contact.email}`} className="btn btn-ghost nav-pill">
          Email me
        </a>
      </nav>
    </header>
  );
}

/* ------------------------------------------------------------ CV button */

export function DownloadCvButton({
  url,
  fileName,
  className = "",
  label = "Download CV",
}: {
  url: string;
  fileName: string;
  className?: string;
  label?: string;
}) {
  return (
    <a
      href={url}
      download={fileName}
      className={`btn btn-amber ${className}`.trim()}
    >
      <DownloadIcon />
      {label}
    </a>
  );
}

/* ------------------------------------------------------------ footer */

const ELSEWHERE = [
  { label: "dev.to", href: brand.contact.devto },
  { label: "Medium", href: brand.contact.medium },
  { label: "DZone", href: brand.contact.dzone },
  { label: "Substack", href: brand.contact.substack },
  { label: "Patreon", href: brand.contact.patreon },
];

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-[var(--hairline)]">
      <div className="container-x flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <img src={assetUrl(brand.logo.mark)} alt="" className="h-12 w-12" />
          <div>
            <div className="font-bold">{brand.name}</div>
            <div className="muted">
              {brand.role} · {brand.city}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <a className="btn btn-quiet" href={`mailto:${brand.contact.email}`}>
            <MailIcon /> Email
          </a>
          <a className="btn btn-quiet" href={brand.contact.linkedin} target="_blank" rel="noopener noreferrer">
            <LinkedinIcon /> LinkedIn
          </a>
          <a className="btn btn-quiet" href={brand.contact.github} target="_blank" rel="noopener noreferrer">
            <GithubIcon /> GitHub
          </a>
          <a className="btn btn-quiet" href={brand.contact.youtube} target="_blank" rel="noopener noreferrer">
            <YoutubeIcon /> YouTube
          </a>
        </div>
      </div>
      <div className="container-x flex flex-col gap-3 pb-10 md:flex-row md:items-center md:justify-between">
        <div className="muted">
          © {year} {brand.name} · autoshiftops.com
        </div>
        <div className="muted flex flex-wrap gap-x-5 gap-y-1">
          {ELSEWHERE.map(l => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--brand-cyan)]">
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
