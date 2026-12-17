import posts from "../data/blogPosts.generated.json";

const pageSize = 12;
const pageCount = Math.ceil(posts.length / pageSize);
const requestedPage = Number(new URLSearchParams(window.location.search).get("page") ?? 1);
const page = Number.isInteger(requestedPage) ? Math.min(pageCount, Math.max(1, requestedPage)) : 1;

function pageHref(pageNumber: number) {
  return pageNumber === 1 ? "/blog/" : `/blog/?page=${pageNumber}`;
}

export default function BlogArchive() {
  const visiblePosts = posts.slice((page - 1) * pageSize, page * pageSize);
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
        <ul className="mt-10 grid gap-4 md:grid-cols-2" aria-label="AutoShiftOps articles">
          {visiblePosts.map(post => <li key={post.href}><a href={post.href} className="glass-soft group flex h-full min-h-56 flex-col rounded-2xl p-6 transition-colors hover:border-[var(--brand-cyan)]">
            <span className="mono muted text-xs">{post.dateLabel} · {post.category}</span><h2 className="display mt-4 text-2xl leading-snug group-hover:text-[var(--brand-cyan)]">{post.title}</h2><p className="mt-3 leading-relaxed text-[var(--ink-soft)]">{post.summary}</p><span className="mt-auto pt-5 font-semibold text-[var(--brand-cyan)]">Read article ↗</span>
          </a></li>)}
        </ul>
        <nav className="mt-8 flex flex-wrap items-center gap-3" aria-label="Blog pages">
          {Array.from({ length: pageCount }, (_, index) => index + 1).map(pageNumber => <a key={pageNumber} className={`btn btn-quiet !min-h-10 !px-4 !text-sm ${page === pageNumber ? "pointer-events-none opacity-50" : ""}`} href={pageHref(pageNumber)} aria-current={page === pageNumber ? "page" : undefined}>{pageNumber}</a>)}
          {page < pageCount ? <a className="btn btn-cyan !min-h-10 !px-4 !text-sm" href={pageHref(page + 1)}>Older posts →</a> : null}
          {page > 1 ? <a className="btn btn-cyan !min-h-10 !px-4 !text-sm" href={pageHref(page - 1)}>← Newer posts</a> : null}
        </nav>
        <a className="btn btn-quiet mt-8" href="/">← Back to portfolio</a>
      </section>
    </main>
  );
}
