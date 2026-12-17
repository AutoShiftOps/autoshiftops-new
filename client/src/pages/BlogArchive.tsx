const posts = [
  { date: "Dec 28, 2025", category: "AI / LLMs", title: "CPU-Only LLM Inference Explained", summary: "A practical guide to running large language models on CPU-only hardware with quantization and llama.cpp.", href: "https://autoshiftops.com/blog/2025/12/28/cpu-only-llm-inference-explained/" },
  { date: "Dec 27, 2025", category: "AI agents", title: "Best Practices for Developing AI Agents", summary: "Patterns for robust, reliable agents: clear architecture, resilience, validation, and testing.", href: "https://autoshiftops.com/blog/2025/12/27/best-practices-for-developing-ai-agents/" },
  { date: "Dec 22, 2025", category: "Incident response", title: "New Relic to ServiceNow Incident Automation", summary: "A lab guide to creating and resolving ServiceNow incidents from New Relic alerts.", href: "https://autoshiftops.com/blog/2025/12/22/new-relic-to-service-now-incident-automation/" },
  { date: "Nov 29, 2025", category: "Incident response", title: "Building an AI Incident Copilot", summary: "How a CLI can automate the first pass of production incident triage and help engineers move toward diagnosis faster.", href: "https://autoshiftops.com/blog/2025/11/29/ai-incident-copilot/" },
  { date: "Nov 20, 2025", category: "AI / Python", title: "Building an AI-Powered Stock Trading Bot in Python", summary: "Engineering discipline, backtesting, and system thinking for an AI-powered trading bot.", href: "https://autoshiftops.com/blog/2025/11/20/Building-ai-agents-using-python-for-stocktrade/" },
  { date: "Jul 26, 2025", category: "SRE & alerting", title: "Designing an Alert Decision Layer", summary: "A transparent rule-based approach to routing alerts to a page, ticket, aggregation, or suppression.", href: "https://autoshiftops.com/monitoring/alerting/python/2025/07/26/alert-decision-layer-cli-python.html" },
  { date: "May 17, 2025", category: "DevOps", title: "End-to-End DevOps Automation", summary: "Connect code, CI/CD, infrastructure, testing, monitoring, and security into one delivery workflow.", href: "https://autoshiftops.com/blog/2025/05/17/End-to-End-DevOps-Automation/" },
  { date: "Jan 1, 2025", category: "DevOps automation", title: "DevOps Automation Breakthroughs", summary: "A tour of tools and handoffs that turn manual deployment steps into a reliable pipeline.", href: "https://autoshiftops.com/blog/2025/01/01/devops-automation-tools/" },
];
const pageSize = 4;
const page = new URLSearchParams(window.location.search).get("page") === "2" ? 2 : 1;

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
          {visiblePosts.map(post => <li key={post.title}><a href={post.href} className="glass-soft group flex h-full min-h-56 flex-col rounded-2xl p-6 transition-colors hover:border-[var(--brand-cyan)]" target="_blank" rel="noopener noreferrer">
            <span className="mono muted text-xs">{post.date} · {post.category}</span><h2 className="display mt-4 text-2xl leading-snug group-hover:text-[var(--brand-cyan)]">{post.title}</h2><p className="mt-3 leading-relaxed text-[var(--ink-soft)]">{post.summary}</p><span className="mt-auto pt-5 font-semibold text-[var(--brand-cyan)]">Read article ↗</span>
          </a></li>)}
        </ul>
        <nav className="mt-8 flex items-center gap-3" aria-label="Blog pages">
          <a className={`btn btn-quiet !min-h-10 !px-4 !text-sm ${page === 1 ? "pointer-events-none opacity-50" : ""}`} href="/blog/" aria-current={page === 1 ? "page" : undefined}>1</a>
          <a className={`btn btn-quiet !min-h-10 !px-4 !text-sm ${page === 2 ? "pointer-events-none opacity-50" : ""}`} href="/blog/?page=2" aria-current={page === 2 ? "page" : undefined}>2</a>
          {page === 1 ? <a className="btn btn-cyan !min-h-10 !px-4 !text-sm" href="/blog/?page=2">Older posts →</a> : <a className="btn btn-cyan !min-h-10 !px-4 !text-sm" href="/blog/">← Newer posts</a>}
        </nav>
        <a className="btn btn-quiet mt-8" href="/">← Back to portfolio</a>
      </section>
    </main>
  );
}
