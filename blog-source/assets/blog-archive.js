(() => {
  const data = document.getElementById("archive-post-data");
  const list = document.getElementById("archive-articles");
  const pager = document.getElementById("archive-pagination");
  const filter = document.getElementById("topic-filter");
  const results = document.getElementById("archive-results");
  if (!data || !list || !pager || !filter || !results) return;

  const posts = JSON.parse(data.textContent || "[]");
  const perPage = 12;
  const topics = [
    { id: "ai", label: "AI & machine learning", pattern: /\b(ai|llm|llms|machine learning|chatgpt|cpu inference|lstm)\b/i },
    { id: "devops", label: "DevOps & CI/CD", pattern: /\b(devops|devsecops|ci\/cd|gitops|kubernetes|terraform)\b/i },
    { id: "automation", label: "Automation", pattern: /automation|automate|chatops|pipeline/i },
    { id: "cloud", label: "Cloud", pattern: /\bcloud\b|\baws\b|\bgcp\b|\bazure\b|multi-cloud|hadoop|emr/i },
    { id: "monitoring", label: "Monitoring & SRE", pattern: /monitor|observability|observability|alert|\bsre\b|metrics|logging|tracing|grafana|new relic/i },
    { id: "incidents", label: "Incident response", pattern: /incident|troubleshooting|self-healing|chaos|runbook/i },
    { id: "security", label: "Security", pattern: /security|devsecops|vulnerability|threat/i },
  ];
  const topicById = new Map(topics.map(topic => [topic.id, topic]));
  const allTopicsOption = filter.options[0];
  for (const topic of topics) {
    const count = posts.filter(post => topic.pattern.test([...post.categories, ...post.tags].join(" "))).length;
    if (!count) continue;
    const option = document.createElement("option");
    option.value = topic.id;
    option.textContent = `${topic.label} (${count})`;
    filter.append(option);
  }
  allTopicsOption.textContent = `All topics (${posts.length})`;

  function topicFromUrl(url) {
    const topic = url.searchParams.get("topic") || "";
    return topicById.has(topic) ? topic : "";
  }

  function pageFromUrl(url) {
    const queryPage = Number(url.searchParams.get("page"));
    const pathPage = Number(url.pathname.match(/\/blog\/page\/(\d+)\/?$/)?.[1]);
    return Number.isInteger(queryPage) && queryPage > 0 ? queryPage : Number.isInteger(pathPage) && pathPage > 0 ? pathPage : 1;
  }

  function archiveUrl(topicId, pageNumber) {
    const url = new URL("/blog/", window.location.origin);
    if (topicId) url.searchParams.set("topic", topicId);
    if (pageNumber > 1) url.searchParams.set("page", String(pageNumber));
    return `${url.pathname}${url.search}`;
  }

  function postMatches(post, topicId) {
    const topic = topicById.get(topicId);
    return !topic || topic.pattern.test([...post.categories, ...post.tags].join(" "));
  }

  function makeCard(post) {
    const anchor = document.createElement("a");
    anchor.className = "article";
    anchor.href = post.url;
    const meta = document.createElement("span");
    meta.className = "meta";
    meta.textContent = `${post.date} · ${post.categories.slice(0, 2).join(" / ") || "AutoShiftOps"}`;
    const title = document.createElement("h2");
    title.textContent = post.title;
    const summary = document.createElement("p");
    summary.textContent = post.summary;
    const read = document.createElement("span");
    read.className = "read";
    read.textContent = "Read article →";
    anchor.append(meta, title, summary, read);
    return anchor;
  }

  function renderPager(topicId, currentPage, totalPages) {
    pager.replaceChildren();
    if (currentPage > 1) {
      const newer = document.createElement("a");
      newer.href = archiveUrl(topicId, currentPage - 1);
      newer.dataset.page = String(currentPage - 1);
      newer.textContent = "← Newer";
      pager.append(newer);
    }
    for (let pageNumber = 1; pageNumber <= totalPages; pageNumber++) {
      const link = document.createElement("a");
      link.href = archiveUrl(topicId, pageNumber);
      link.dataset.page = String(pageNumber);
      link.textContent = String(pageNumber);
      if (pageNumber === currentPage) link.setAttribute("aria-current", "page");
      pager.append(link);
    }
    if (currentPage < totalPages) {
      const older = document.createElement("a");
      older.href = archiveUrl(topicId, currentPage + 1);
      older.dataset.page = String(currentPage + 1);
      older.textContent = "Older →";
      pager.append(older);
    }
  }

  function render() {
    const url = new URL(window.location.href);
    const topicId = topicFromUrl(url);
    const filtered = posts.filter(post => postMatches(post, topicId));
    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    const currentPage = Math.min(totalPages, pageFromUrl(url));
    const visible = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);
    filter.value = topicId;
    list.replaceChildren(...visible.map(makeCard));
    renderPager(topicId, currentPage, totalPages);
    results.textContent = `${filtered.length} ${filtered.length === 1 ? "article" : "articles"}${topicId ? ` in ${topicById.get(topicId).label}` : ""} · page ${currentPage} of ${totalPages}`;
  }

  filter.addEventListener("change", () => {
    const url = archiveUrl(filter.value, 1);
    window.history.pushState({}, "", url);
    render();
  });
  pager.addEventListener("click", event => {
    const link = event.target.closest("a[data-page]");
    if (!link) return;
    event.preventDefault();
    const topic = topicFromUrl(new URL(window.location.href));
    window.history.pushState({}, "", archiveUrl(topic, Number(link.dataset.page)));
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  window.addEventListener("popstate", render);
  render();
})();
