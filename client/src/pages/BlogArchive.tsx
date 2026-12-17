import { useEffect, useMemo, useState } from "react";
import posts from "../data/blogPosts.generated.json";

const pageSize = 12;
const topics: Record<string, { label: string; matcher: RegExp }> = {
  ai: { label: "AI & machine learning", matcher: /\b(ai|llm|llms|machine learning|chatgpt|cpu inference|lstm)\b/i },
  devops: { label: "DevOps & CI/CD", matcher: /\b(devops|devsecops|ci\/cd|gitops|kubernetes|terraform)\b/i },
  automation: { label: "Automation", matcher: /automation|automate|chatops|pipeline/i },
  cloud: { label: "Cloud", matcher: /\bcloud\b|\baws\b|\bgcp\b|\bazure\b|multi-cloud|hadoop|emr/i },
  monitoring: { label: "Monitoring & SRE", matcher: /monitor|observability|alert|\bsre\b|metrics|logging|tracing|grafana|new relic/i },
  incidents: { label: "Incident response", matcher: /incident|troubleshooting|self-healing|chaos|runbook/i },
  security: { label: "Security", matcher: /security|devsecops|vulnerability|threat/i },
};

function postsForTopic(topic: string) {
  const matcher = topics[topic]?.matcher;
  return matcher ? posts.filter(post => matcher.test([...(post.categories ?? []), ...(post.tags ?? [])].join(" "))) : posts;
}

function readArchiveState() {
  const params = new URLSearchParams(window.location.search);
  const topic = params.get("topic") ?? "";
  const requestedPage = Number(params.get("page") ?? 1);
  return { topic: topics[topic] ? topic : "", page: Number.isInteger(requestedPage) ? Math.max(1, requestedPage) : 1 };
}

function pageHref(topic: string, pageNumber: number) {
  const params = new URLSearchParams();
  if (topic) params.set("topic", topic);
  if (pageNumber > 1) params.set("page", String(pageNumber));
  return `/blog/${params.size ? `?${params.toString()}` : ""}`;
}

export default function BlogArchive() {
  const [archiveState, setArchiveState] = useState(readArchiveState);
  useEffect(() => {
    const syncFromUrl = () => setArchiveState(readArchiveState());
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, []);

  const filteredPosts = useMemo(() => postsForTopic(archiveState.topic), [archiveState.topic]);
  const pageCount = Math.max(1, Math.ceil(filteredPosts.length / pageSize));
  const page = Math.min(archiveState.page, pageCount);
  const visiblePosts = filteredPosts.slice((page - 1) * pageSize, page * pageSize);

  function navigate(topic: string, nextPage: number) {
    const pageNumber = Math.min(Math.max(1, nextPage), Math.max(1, Math.ceil(postsForTopic(topic).length / pageSize)));
    window.history.pushState({}, "", pageHref(topic, pageNumber));
    setArchiveState({ topic, page: pageNumber });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <main className="forest min-h-screen">
      <header className="site-nav"><div className="site-nav-inner container-x">
        <a href="/" className="wordmark-lockup" aria-label="AutoShiftOps home">autoshiftops<span className="accent">▮</span></a>
        <nav className="ml-auto flex items-center gap-5" aria-label="Main navigation"><a className="nav-link" href="/#projects">Projects</a><a className="nav-link" href="/">Portfolio</a></nav>
      </div></header>
      <section className="container-x mx-auto max-w-6xl py-14 md:py-20">
        <div className="eyebrow">AUTOSHIFTOPS / WRITING</div>
        <h1 className="display mt-3 max-w-4xl text-4xl md:text-6xl">Notes from building and running production systems.</h1>
        <p className="prose-site mt-5 max-w-2xl text-lg">First-party guides and field notes on DevOps automation, incident response, alerting, and AI-powered operations.</p>
        <div className="glass-soft mt-8 flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between">
          <label className="flex flex-col gap-2 text-sm font-semibold" htmlFor="blog-topic">Filter by topic
            <select id="blog-topic" className="min-w-64 rounded-lg border border-white/15 bg-slate-950 px-4 py-3 text-[var(--ink)]" value={archiveState.topic} onChange={event => navigate(event.target.value, 1)}>
              <option value="">All topics</option>
              {Object.entries(topics).map(([id, topic]) => <option key={id} value={id}>{topic.label}</option>)}
            </select>
          </label>
          <p className="muted text-sm" role="status" aria-live="polite">{filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"}{archiveState.topic ? ` in ${topics[archiveState.topic].label}` : ""} · page {page} of {pageCount}</p>
        </div>
        <ul className="mt-6 grid gap-4 md:grid-cols-2" aria-label="AutoShiftOps articles">
          {visiblePosts.map(post => <li key={post.href}><a href={post.href} className="glass-soft group flex h-full min-h-56 flex-col rounded-2xl p-6 transition-colors hover:border-[var(--brand-cyan)]">
            <span className="mono muted text-xs">{post.dateLabel} · {post.category}</span><h2 className="display mt-4 text-2xl leading-snug group-hover:text-[var(--brand-cyan)]">{post.title}</h2><p className="mt-3 leading-relaxed text-[var(--ink-soft)]">{post.summary}</p><span className="mt-auto pt-5 font-semibold text-[var(--brand-cyan)]">Read article ↗</span>
          </a></li>)}
        </ul>
        <nav className="mt-8 flex flex-wrap items-center gap-3" aria-label="Blog pages">
          {Array.from({ length: pageCount }, (_, index) => index + 1).map(pageNumber => <a key={pageNumber} className={`btn btn-quiet !min-h-10 !px-4 !text-sm ${page === pageNumber ? "pointer-events-none opacity-50" : ""}`} href={pageHref(archiveState.topic, pageNumber)} onClick={event => { event.preventDefault(); navigate(archiveState.topic, pageNumber); }} aria-current={page === pageNumber ? "page" : undefined}>{pageNumber}</a>)}
          {page < pageCount ? <a className="btn btn-cyan !min-h-10 !px-4 !text-sm" href={pageHref(archiveState.topic, page + 1)} onClick={event => { event.preventDefault(); navigate(archiveState.topic, page + 1); }}>Older posts →</a> : null}
          {page > 1 ? <a className="btn btn-cyan !min-h-10 !px-4 !text-sm" href={pageHref(archiveState.topic, page - 1)} onClick={event => { event.preventDefault(); navigate(archiveState.topic, page - 1); }}>← Newer posts</a> : null}
        </nav>
        <a className="btn btn-quiet mt-8" href="/">← Back to portfolio</a>
      </section>
    </main>
  );
}
