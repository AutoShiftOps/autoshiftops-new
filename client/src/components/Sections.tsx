import { brand } from "@shared/brand.config";
import { useInView } from "@/lib/hooks";
import { assetUrl } from "@/lib/paths";
import {
  ArrowIcon,
  DownloadCvButton,
  ExternalIcon,
  GithubIcon,
  LetterIcon,
  LinkedinIcon,
  MailIcon,
  VerifiedIcon,
  YoutubeIcon,
} from "./site";

const TONE_CLASS: Record<string, string> = { cyan: "", amber: "tone-amber", magenta: "tone-magenta" };

const fmtDay = new Intl.DateTimeFormat(brand.locale, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/* ------------------------------------------------------------ about */

export function AboutSection() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <section id="about" className="section scroll-mt-4" aria-labelledby="about-title">
      <div ref={ref} className={`container-x reveal ${inView ? "is-in" : ""}`}>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-20">
          <div>
            <div className="eyebrow">cat about.md</div>
            <h2 id="about-title" className="section-title mt-3 max-w-[16ch]">
              {brand.about.heading}
            </h2>
            <div className="prose-site mt-8 max-w-[62ch]">
              {brand.about.paragraphs.map(p => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {brand.skills.map(group => (
                <div key={group.group}>
                  <div className="mb-3 font-bold">{group.group}</div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map(item => (
                      <span key={item} className={`tag ${TONE_CLASS[group.tone] ?? ""}`}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-6 md:p-8">
            <div className="eyebrow">career.log</div>
            <h3 className="display mt-3 text-[1.7rem] md:text-[2rem]">Experience</h3>
            <div className="hairline my-6" />
            <ol className="flex flex-col gap-5">
              {brand.experience.map(job => (
                <li key={job.title} className="grid grid-cols-[1fr] gap-1 sm:grid-cols-[110px_1fr] sm:gap-4">
                  <span className="mono muted">{job.years}</span>
                  <span>
                    <span className="block font-bold">{job.title}</span>
                    <span className="muted">{job.org}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ resume */

export function ResumeSection({ cvUrl, cvFileName, cvUpdatedAt }: { cvUrl: string; cvFileName: string; cvUpdatedAt: string | null }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const updated = cvUpdatedAt
    ? new Intl.DateTimeFormat(brand.locale, { month: "long", year: "numeric" }).format(new Date(cvUpdatedAt))
    : null;
  return (
    <section id="cv" className="section scroll-mt-4" aria-labelledby="cv-title">
      <div ref={ref} className={`container-x reveal ${inView ? "is-in" : ""}`}>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-20">
          <div>
            <div className="eyebrow">cat resume.pdf</div>
            <h2 id="cv-title" className="section-title mt-3">Resume</h2>
            <p className="prose-site mt-6 max-w-[50ch]">
              A concise overview of my application architecture, AI-powered DevOps, and production operations experience.
            </p>
          </div>
          <div className="glass p-6 md:p-8">
            <div className="flex items-center gap-5">
              <div className="glass-soft flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[var(--hairline)] p-3">
                <img src={assetUrl(brand.logo.mark)} alt="" className="h-full w-full object-contain" />
              </div>
              <div className="min-w-0">
                <div className="font-bold">{brand.name} · Resume PDF</div>
                <div className="mono mt-2 break-all text-sm">{cvFileName}</div>
                <div className="muted mt-1">{brand.cv.pages} pages · PDF{updated ? ` · ${updated}` : ""}</div>
              </div>
            </div>
            <div className="glass-soft mt-6 rounded-2xl border border-[var(--hairline)] p-4 md:p-5">
              <div className="mono text-xs text-[var(--brand-cyan)]">Resume highlights</div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                Tech Lead with 13+ years in DevOps and cloud automation, leading a six-person team across AWS/GCP migrations and AI-enabled operations. Built Jenkins/Ansible tooling that cut manual Oracle patching effort by 50%.
              </p>
            </div>
            <DownloadCvButton url={cvUrl} fileName={cvFileName} className="mt-4 w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ credentials */

export function CredentialsSection() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <section id="credentials" className="section scroll-mt-4" aria-labelledby="credentials-title">
      <div ref={ref} className={`container-x reveal ${inView ? "is-in" : ""}`}>
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="eyebrow">ls ~/credentials</div>
            <h2 id="credentials-title" className="section-title credential-title">
              Credentials
            </h2>
          </div>
          <p className="muted hidden max-w-[32ch] text-sm md:block">Verified cloud, architecture, and AI credentials.</p>
        </div>
        <ul className="credential-grid mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {brand.credentials.map(c => (
            <li key={c.name}>
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="cred-card glass-soft group flex h-full min-h-[100px] items-center gap-2 p-2.5 sm:gap-2.5 sm:p-3"
                aria-label={`${c.name} by ${c.issuer} — verify badge`}
              >
                <img src={assetUrl(c.image)} alt="" loading="lazy" className="h-14 w-14 flex-none object-contain" />
                <span className="min-w-0">
                  <span className="block text-[0.8rem] font-bold leading-snug sm:text-[0.84rem]">{c.name}</span>
                  <span className="muted mono mt-1 block text-[0.72rem]">{c.issuer}</span>
                  <span className="mt-1.5 flex items-center gap-1 text-[0.72rem] font-semibold text-[var(--brand-cyan)]">
                    <VerifiedIcon className="h-4 w-4" /> Verify badge
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ writing */

export function WritingSection() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <section id="writing" className="section scroll-mt-4" aria-labelledby="writing-title">
      <div ref={ref} className={`container-x reveal ${inView ? "is-in" : ""}`}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="eyebrow">tail -f ~/blog</div>
            <h2 id="writing-title" className="section-title mt-3">
              Writing
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2 lg:justify-end">
            <span className="mono muted mr-1 text-xs">Also on</span>
            {[
              { label: "DEV.to", href: brand.contact.devto },
              { label: "Substack", href: brand.contact.substack },
            ].map(source => (
              <a key={source.label} href={source.href} target="_blank" rel="noopener noreferrer" className="btn btn-quiet !min-h-10 !px-3 !text-sm">
                {source.label} <ExternalIcon />
              </a>
            ))}
            <a href={brand.writing.allUrl} target="_blank" rel="noopener noreferrer" className="btn btn-cyan !min-h-10 !px-3 !text-sm">
              {brand.writing.allLabel} <ExternalIcon />
            </a>
          </div>
        </div>
        <ol className="mt-10 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
          {brand.writing.posts.map(post => {
            const rowLayout = "grid grid-cols-[minmax(0,1fr)] gap-1 px-1 py-5 md:grid-cols-[130px_minmax(0,1fr)_auto] md:items-baseline md:gap-6";
            const content = (
              <>
                <span className="mono muted text-[0.9rem]">{fmtDay.format(new Date(`${post.date}T12:00:00Z`))}</span>
                <span className="flex min-w-0 flex-col gap-1">
                  <span className="text-[1.15rem] font-bold leading-snug transition-colors group-hover:text-[var(--brand-cyan)]">{post.title}</span>
                  <span className="mono muted text-[0.85rem]">{post.tag} · {post.minutes} min read</span>
                </span>
                {post.href ? (
                  <span className="hidden text-[var(--brand-ink-muted)] transition-colors group-hover:text-[var(--brand-cyan)] md:block" aria-hidden="true">
                    <ArrowIcon className="h-5 w-5" />
                  </span>
                ) : null}
              </>
            );
            return (
              <li key={post.title}>
                {post.href ? (
                  <a href={post.href} target="_blank" rel="noopener noreferrer" className={`post-row group ${rowLayout}`}>
                    {content}
                  </a>
                ) : (
                  <div className={rowLayout}>{content}</div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ contact + booking */

export function ContactSection() {
  const rows = [
    { href: `mailto:${brand.contact.email}`, icon: <MailIcon />, label: "Email", value: brand.contact.email, external: false },
    { href: brand.contact.linkedin, icon: <LinkedinIcon />, label: "LinkedIn", value: brand.contact.linkedin.replace(/^https?:\/\/(www\.)?/, ""), external: true },
    { href: brand.contact.github, icon: <GithubIcon />, label: "GitHub", value: brand.contact.github.replace(/^https?:\/\//, ""), external: true },
    { href: brand.contact.youtube, icon: <YoutubeIcon />, label: "YouTube", value: brand.contact.youtube.replace(/^https?:\/\//, ""), external: true },
    { href: brand.contact.devto, icon: <LetterIcon text="DEV" />, label: "dev.to", value: brand.contact.devto.replace(/^https?:\/\//, ""), external: true },
    { href: brand.contact.medium, icon: <LetterIcon text="M" />, label: "Medium", value: brand.contact.medium.replace(/^https?:\/\//, ""), external: true },
    { href: brand.contact.dzone, icon: <LetterIcon text="DZ" />, label: "DZone", value: "dzone.com/users/5524033", external: true },
    { href: brand.contact.substack, icon: <LetterIcon text="SS" />, label: "Substack", value: brand.contact.substack.replace(/^https?:\/\//, ""), external: true },
  ];
  return (
    <section id="call" className="section scroll-mt-4" aria-labelledby="call-title">
      <div className="container-x grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <div>
          <div className="eyebrow">contact --help</div>
          <h2 id="call-title" className="section-title mt-3 max-w-[13ch]">
            Get in touch
          </h2>
          <p className="prose-site mt-6 max-w-[46ch]">
            <span>
              Open to conversations about DevOps consulting, AI-tooling collaborations, speaking, or general questions about QueryTuner.
            </span>
          </p>
          <a href={`mailto:${brand.contact.email}`} className="btn btn-amber mt-8 w-full sm:w-auto">
            <MailIcon /> Email me directly
          </a>
          <p className="muted mt-4">Based in Mississauga, Ontario (EST) — I usually reply within 2–3 business days.</p>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {rows.map(r => (
              <li key={r.label}>
                <a className="link-row" href={r.href} target={r.external ? "_blank" : undefined} rel={r.external ? "noopener noreferrer" : undefined}>
                  <span className="icon">{r.icon}</span>
                  <span className="min-w-0">
                    <span className="block font-bold">{r.label}</span>
                    <span className="muted block truncate">{r.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="glass flex flex-col justify-center gap-6 p-6 md:p-8">
          <div>
            <div className="eyebrow">start a conversation</div>
            <h3 className="display mt-4 text-[2rem] md:text-[2.6rem]">Let’s talk through the challenge.</h3>
          </div>
          <p className="leading-relaxed text-[var(--ink-soft)]">
            Share a little context by email and we can arrange a time to talk. This static portfolio does not collect or store booking requests.
          </p>
          <a
            href={`mailto:${brand.contact.email}?subject=${encodeURIComponent("Portfolio conversation")}`}
            className="btn btn-amber self-start"
          >
            <MailIcon /> Email to arrange a call
          </a>
          <p className="muted text-sm">I usually reply within 2–3 business days.</p>
        </div>
      </div>
    </section>
  );
}
