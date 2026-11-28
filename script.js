/* =========================================================
   DATA — edit these arrays/objects to update site content.
   In a production build this would come from a CMS or JSON files;
   here it's inline so the whole site stays plain HTML/CSS/JS.
========================================================= */

const SKILLS = [
  { group: "Languages", items: ["C#", "JavaScript", "TypeScript", "SQL"] },
  { group: "Frontend", items: ["Bootstrap", , "HTML"] },
  { group: "Backend", items: [".ASP.NET Core", "Node.js", "Express", "Nextjs", "Django", "REST APIs"] },
  { group: "Databases", items: ["MSSQL", "MySQL", "MongoDB", "Redis"] },
  { group: "Cloud & DevOps", items: [ "Kubernetes","Jenkins", "GitHub" ,"Actions","Jenkins", "CI/CD"] },
  { group: "Architecture", items: ["Microservices", "Event-driven design", "Distributed systems", "Domain-driven design", "System design"] },
];

const EXPERIENCE = [
  {
    role: "Senior Software Developer",
    org: "SWift Technology private ltd.",
    date: "2025 — Present",
    points: [
      "Designed and built scalable backend services handling thousands of daily requests",
      "Mentored junior developers through code review and pairing",
      "Designed REST  APIs consumed by web and mobile clients",
      // "Implemented CI/CD pipelines cutting deploy time from hours to minutes",
    ],
    metrics: ["-99.99% API response time", "Weekly → multiple deploys/day", "Serves 10M+ requests/month"],
  },
  {
    role: "Senior Software Developer",
    org: "IME Digital Solution private ltd.",
    date: "2019 — 2025",
    points: [
      "Senior roles responsible for writing high-performance, multithreaded TCP/IP or REST sockets to handle high-volume card transactions.",
      "Solution Architect (ISO8583 Digital Payments)",
      "APi integration with third-party payment gateways and financial institutions.",
      "Web application development using .NET Core, C#, and SQL Server.",

    ],
    metrics: ["99% service uptime"],
  },
  {
    role: "Backend Engineer",
    org: "Nimble Infosys",
    date: "NOv 2018 — Feb 2019",
    points: [
       "Web application development using .NET Core, C#, and SQL Server.",
    ],
     metrics: [],//["First engineering hire", "Shipped v1 in 4 months"],
  },
];

const PROJECTS = [
     {
     title: "Japan Money Transfer",
     desc: "A secure remittance platform for processing and managing international money transfers to Japan, with API integrations, transaction processing, beneficiary management, and banking-system communication.",
     tags: ["C#", ".net","Javascript"],
     cats: ["web","Api"],
     highlights: ["Remittance"],
    // github: "https://github.com/alexrivera/design-dashboard",
   // demo: "https://japanremit.com/"
   },
  {
    title: "IME Pay (wallet)",
    desc: "A scalable analytics platform designed to process large volumes of real-time transactions  .",
    tags: ["C#","ISO8583",".netcore", "Mssql", "Redis"],
    cats: ["backend", "infra","fintech","web"],
    highlights: ["Event-driven architecture", "Horizontal scaling", "Real-time processing", "Distributed caching"],
   // github: "https://github.com/alexrivera/analytics-platform",
 //   demo: "#",
  },
  {
    title: "HR Management System",
    desc: "A web-based HR management system for employee data, leave management, and payroll processing.",
    tags: ["c#", ".net", "Gitlab", "mssql","javascript", "jquery", "bootstrap"],
    cats: ["backend", "web"],
    highlights: [],
    //github: "https://github.com/alexrivera/checkout-service",
    //demo: "#"
  },
  {
    title: "Hotel Booking System",
    desc: "online hotel booking system with payment gateway integration.",
    tags: ["C#", ".netcore", "Mssql", "javascript", "bootstrap", "jquery", "github"],
    cats: ["backend","web"],
    highlights: [],
    // github: "https://github.com/alexrivera/openapi-lint",
   // demo: "#",
  },
  {
    title: "Restaurant Management System",
    desc: "A web-based restaurant management system for order processing, inventory management, and reporting.",
   tags: ["C#", ".netcore", "Mssql", "javascript", "bootstrap", "jquery" ,"github"],
    cats: ["webAPI", "backend"],
    highlights: [],
  //  github: "https://github.com/alexrivera/ticket-summarizer",
   // demo: "#",
  },
  // {
  //   title: "Design System Dashboard",
  //   desc: "A component and usage-analytics dashboard for a shared design system.",
  //   tags: ["React", "Next.js", "Tailwind CSS"],
  //   cats: ["web"],
  //   highlights: ["Adopted across 12 product teams", "Automated visual regression tests"],
  //   github: "https://github.com/alexrivera/design-dashboard",
  //   demo: "#",
  // },
  // {
  //   title: "Infra-as-Code Starter Kit",
  //   desc: "A Terraform + GitHub Actions template for standing up a production-ready AWS environment.",
  //   tags: ["Terraform", "AWS", "GitHub Actions"],
  //   cats: ["infra", "opensource"],
  //   highlights: ["Used as the team's default bootstrap", "Bakes in least-privilege IAM"],
  //   github: "https://github.com/alexrivera/infra-starter",
  //   demo: "#",
  // },
];

// const REPOS = [
//   { name: "openapi-lint", desc: "CLI that catches breaking OpenAPI changes before they ship.", lang: "TypeScript", stars: "1.2k", forks: 84 },
//   { name: "infra-starter", desc: "Terraform + GitHub Actions starter kit for AWS.", lang: "HCL", stars: "640", forks: 51 },
//   { name: "pg-ledger", desc: "Lightweight double-entry ledger primitives for Postgres.", lang: "Go", stars: "410", forks: 33 },
// ];


/* =========================================================
   THEME
========================================================= */
(function initTheme() {
  const saved = localStorage.getItem("theme");
  if (saved) document.documentElement.setAttribute("data-theme", saved);
  else {
    const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    document.documentElement.setAttribute("data-theme", prefersLight ? "light" : "dark");
  }
})();

document.getElementById("theme-toggle").addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

/* =========================================================
   MOBILE NAV
========================================================= */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");
hamburger.addEventListener("click", () => {
  const open = navLinks.classList.toggle("is-open");
  hamburger.classList.toggle("is-open", open);
  hamburger.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    hamburger.classList.remove("is-open");
    hamburger.setAttribute("aria-expanded", "false");
  })
);

/* =========================================================
   HERO TERMINAL TYPING
========================================================= */
(function typeTerminal() {
  const el = document.getElementById("terminal-body");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lines = [
    { prompt: "$ whoami", out: "senior-software-developer" },
    { prompt: "$ focus", out: "scalable systems\nclean architecture\ndeveloper experience" },
    { prompt: "$ status", out: "building..." },
  ];

  if (reduce) {
    el.innerHTML = lines
      .map((l) => `<span class="tk-prompt">${l.prompt}</span>\n<span class="tk-out">${l.out}</span>`)
      .join("\n\n");
    return;
  }

  let out = "";
  let li = 0;
  function typeLine() {
    if (li >= lines.length) {
      el.innerHTML = out + '<span class="cursor"></span>';
      return;
    }
    const line = lines[li];
    let i = 0;
    const promptText = line.prompt;
    const typing = setInterval(() => {
      i++;
      el.innerHTML = out + `<span class="tk-prompt">${promptText.slice(0, i)}</span><span class="cursor"></span>`;
      if (i >= promptText.length) {
        clearInterval(typing);
        setTimeout(() => {
          out += `<span class="tk-prompt">${promptText}</span>\n<span class="tk-out">${line.out}</span>\n\n`;
          li++;
          setTimeout(typeLine, 260);
        }, 180);
      }
    }, 28);
  }
  typeLine();
})();

/* =========================================================
   SKILLS
========================================================= */
(function renderSkills() {
  const grid = document.getElementById("skills-grid");
  grid.innerHTML = SKILLS.map(
    (g) => `
    <div class="skill-group">
      <h3>${g.group}</h3>
      <div class="skill-badges">
        ${g.items.map((i) => `<span class="skill-badge">${i}</span>`).join("")}
      </div>
    </div>`
  ).join("");
})();

/* =========================================================
   EXPERIENCE
========================================================= */
(function renderExperience() {
  const el = document.getElementById("timeline");
  el.innerHTML = EXPERIENCE.map(
    (job) => `
    <li class="timeline-item">
      <div class="timeline-head">
        <span class="timeline-role">${job.role}</span>
        <span class="timeline-date">${job.date}</span>
      </div>
      <span class="timeline-org">${job.org}</span>
      <ul class="timeline-list">
        ${job.points.map((p) => `<li>${p}</li>`).join("")}
      </ul>
      <div class="timeline-metrics">
        ${job.metrics.map((m) => `<span class="metric-pill">${m}</span>`).join("")}
      </div>
    </li>`
  ).join("");
})();

/* =========================================================
   PROJECTS
========================================================= */
function renderProjects(filter) {
  const grid = document.getElementById("project-grid");
  const list = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.cats.includes(filter));
  grid.innerHTML = list
    .map(
      (p, idx) => `
    <article class="project-card" data-idx="${idx}">
      <h3>${p.title}</h3>
      <p class="project-desc">${p.desc}</p>
      <div class="project-tags">${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
      <ul class="project-highlights">${p.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>
      <div class="project-actions">
        <button class="btn btn-outline btn-sm js-toggle-case">View case study</button>
      </div>
    </article>`
    )
    .join("");

  grid.querySelectorAll(".js-toggle-case").forEach((btn) =>
    btn.addEventListener("click", (e) => {
      const card = e.target.closest(".project-card");
      const open = card.classList.toggle("is-open");
      e.target.textContent = open ? "Hide case study" : "View case study";
    })
  );
}
renderProjects("all");

document.getElementById("project-filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  document.querySelectorAll("#project-filters .filter-btn").forEach((b) => b.classList.remove("is-active"));
  btn.classList.add("is-active");
  renderProjects(btn.dataset.filter);
});

/* =========================================================
   OPEN SOURCE REPOS
   To use live data: fetch(`https://api.github.com/users/alexrivera/repos?sort=updated`)
   and map the response into the same card markup below.
========================================================= */
/*(function renderRepos() {
  const grid = document.getElementById("repo-grid");
  grid.innerHTML = REPOS.map(
    (r) => `
    <div class="repo-card">
      <span class="repo-name">${r.name}</span>
      <p class="repo-desc">${r.desc}</p>
      <div class="repo-meta">
        <span>● ${r.lang}</span>
        <span>★ ${r.stars}</span>
        <span>⑂ ${r.forks}</span>
      </div>
    </div>`
  ).join("");
})();*/

/* =========================================================
   MISCELLANEOUS — personal creations. Add an entry to list a new one.
========================================================= */
const CREATIONS = [
  {
    title: "Markdown Live Preview",
    desc: "Write Markdown on the left and see it rendered on the right as you type. Open or download .md files and export to HTML.",
    tags: ["markdown", "editor", "tool"],
    url: "tools/markdown-preview.html",
    label: "Open editor",
  },
];

(function renderCreations() {
  document.getElementById("creation-grid").innerHTML = CREATIONS.map(
    (c) => `
    <article class="project-card creation-card">
      <h3>${c.title}</h3>
      <p class="project-desc">${c.desc}</p>
      <div class="project-tags">${c.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
      <div class="project-actions">
        <a class="btn btn-primary btn-sm" href="${c.url}">${c.label} →</a>
      </div>
    </article>`
  ).join("");
})();

/* =========================================================
   BLOG — posts are Markdown files in /posts.
   To add a post: create posts/my-post.md (with front matter,
   see posts/README.md) and add "my-post.md" to posts/index.json.
========================================================= */
let POSTS = [];
let searchTerm = "";

const overlay = document.getElementById("article-overlay");
const articleContent = document.getElementById("article-content");

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  return isNaN(d) ? iso : d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

// Parses a "---" front matter block: `key: value` lines, `tags: [a, b]` lists.
function parseMarkdownFile(text) {
  const meta = {};
  let body = text.replace(/^﻿/, "");
  const m = body.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (m) {
    body = body.slice(m[0].length);
    m[1].split(/\r?\n/).forEach((line) => {
      const idx = line.indexOf(":");
      if (idx === -1) return;
      const key = line.slice(0, idx).trim();
      let val = line.slice(idx + 1).trim();
      if (/^\[.*\]$/.test(val)) {
        val = val.slice(1, -1).split(",").map((v) => v.trim().replace(/^["']|["']$/g, "")).filter(Boolean);
      } else {
        val = val.replace(/^["']|["']$/g, "");
        if (val === "true") val = true;
        else if (val === "false") val = false;
      }
      meta[key] = val;
    });
  }
  return { meta, body };
}

function excerptFrom(body) {
  const plain = body
    .replace(/```[\s\S]*?```/g, "")
    .replace(/^#.*$/gm, "")
    .replace(/[*_`>#\[\]()!-]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return plain.length > 160 ? plain.slice(0, 157) + "…" : plain;
}

async function loadPosts() {
  const res = await fetch("posts/index.json", { cache: "no-cache" });
  if (!res.ok) throw new Error("Could not load posts/index.json");
  const files = await res.json();

  const loaded = await Promise.all(
    files.map(async (file) => {
      try {
        const r = await fetch(`posts/${file}`, { cache: "no-cache" });
        if (!r.ok) return null;
        const { meta, body } = parseMarkdownFile(await r.text());
        if (meta.draft === true) return null;
        const words = body.split(/\s+/).filter(Boolean).length;
        return {
          slug: file.replace(/\.md$/i, ""),
          title: meta.title || file,
          sub: meta.subtitle || "",
          excerpt: meta.excerpt || excerptFrom(body),
          tags: Array.isArray(meta.tags) ? meta.tags : meta.tags ? [meta.tags] : [],
          date: meta.date || "",
          updated: meta.updated || meta.date || "",
          readingTime: `${Math.max(1, Math.round(words / 220))} min`,
          featured: meta.featured === true,
          body,
        };
      } catch {
        return null;
      }
    })
  );

  return loaded.filter(Boolean).sort((a, b) => String(b.date).localeCompare(String(a.date)));
}

function renderFeatured() {
  const el = document.getElementById("featured-post");
  const featured = POSTS.find((p) => p.featured);
  if (!featured || searchTerm.trim()) { el.hidden = true; return; }
  el.hidden = false;
  el.dataset.slug = featured.slug;
  el.innerHTML = `
    <div class="fp-visual"><span>Featured</span></div>
    <div class="fp-copy">
      <div class="fp-meta"><span>${formatDate(featured.date)}</span><span>${featured.readingTime}</span></div>
      <h3>${escapeHtml(featured.title)}</h3>
      <p>${escapeHtml(featured.excerpt)}</p>
    </div>`;
}

function renderPosts() {
  renderFeatured();
  const grid = document.getElementById("post-grid");
  const empty = document.getElementById("blog-empty");
  const featuredEl = document.getElementById("featured-post");
  const featuredSlug = featuredEl.hidden ? null : featuredEl.dataset.slug;
  const q = searchTerm.trim().toLowerCase();

  const list = POSTS.filter((p) => {
    if (p.slug === featuredSlug) return false;
    const text = `${p.title} ${p.excerpt} ${p.tags.join(" ")} ${p.body}`.toLowerCase();
    return q === "" || text.includes(q);
  });

  grid.style.display = list.length ? "" : "none";
  empty.hidden = list.length !== 0 || !!featuredSlug;
  empty.textContent = q ? "No posts match that search." : "No posts here yet.";

  grid.innerHTML = list
    .map(
      (p) => `
    <article class="post-card" data-slug="${p.slug}" tabindex="0">
      <h3>${escapeHtml(p.title)}</h3>
      <p class="post-excerpt">${escapeHtml(p.excerpt)}</p>
      <div class="post-meta"><span>${formatDate(p.date)}</span><span>${p.readingTime}</span></div>
      <div class="post-tags">${p.tags.map((t) => `<span class="tag">#${escapeHtml(t)}</span>`).join("")}</div>
    </article>`
    )
    .join("");
}

function renderMarkdown(md) {
  const html = window.marked ? marked.parse(md) : `<pre>${escapeHtml(md)}</pre>`;
  return window.DOMPurify ? DOMPurify.sanitize(html) : html;
}

function openArticle(slug, pushHash = true) {
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) return;
  articleContent.innerHTML = `
    <div class="a-meta">
      ${post.date ? `<span>Published ${formatDate(post.date)}</span>` : ""}
      ${post.updated && post.updated !== post.date ? `<span>Updated ${formatDate(post.updated)}</span>` : ""}
      <span>${post.readingTime} read</span>
    </div>
    <h1 id="article-title">${escapeHtml(post.title)}</h1>
    ${post.sub ? `<p class="a-sub">${escapeHtml(post.sub)}</p>` : ""}
    <div class="md-body">${renderMarkdown(post.body)}</div>
    <div class="a-tags">${post.tags.map((t) => `<span class="tag">#${escapeHtml(t)}</span>`).join("")}</div>
  `;
  overlay.hidden = false;
  overlay.scrollTop = 0;
  document.body.style.overflow = "hidden";
  document.getElementById("article-close").focus();
  if (pushHash) history.replaceState(null, "", `#post/${slug}`);
}

function closeArticle() {
  overlay.hidden = true;
  document.body.style.overflow = "";
  if (location.hash.startsWith("#post/")) history.replaceState(null, "", "#blog");
}

document.getElementById("blog-search").addEventListener("input", (e) => {
  searchTerm = e.target.value;
  renderPosts();
});

function onCardActivate(e) {
  const card = e.target.closest("[data-slug]");
  if (!card) return;
  if (e.type === "keydown" && e.key !== "Enter") return;
  openArticle(card.dataset.slug);
}
["click", "keydown"].forEach((evt) => {
  document.getElementById("post-grid").addEventListener(evt, onCardActivate);
  document.getElementById("featured-post").addEventListener(evt, onCardActivate);
});

document.getElementById("article-close").addEventListener("click", closeArticle);
overlay.addEventListener("click", (e) => { if (e.target === overlay) closeArticle(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !overlay.hidden) closeArticle(); });

loadPosts()
  .then((posts) => {
    POSTS = posts;
    renderPosts();
    // Support direct links like index.html#post/hello-world
    const m = location.hash.match(/^#post\/(.+)$/);
    if (m) openArticle(decodeURIComponent(m[1]), false);
  })
  .catch((err) => {
    console.error(err);
    const empty = document.getElementById("blog-empty");
    empty.hidden = false;
    empty.textContent = location.protocol === "file:"
      ? "Posts can't load from a local file — run a local web server (e.g. `npx serve`) or view the live site."
      : "Couldn't load posts right now.";
  });

/* =========================================================
   VISITOR COUNTER — uses the free Abacus counter API
   (https://abacus.jasoncameron.dev), no account needed.
   Counts once per browser session, so refreshes don't inflate it.
   Hidden if the service is unreachable or the page is opened locally.
========================================================= */
(function visitorCounter() {
  const COUNTER_URL = "https://abacus.jasoncameron.dev";
  const NAMESPACE = "thapadeepak-com-np";
  const KEY = "site-visits";
  if (location.protocol === "file:") return;

  let alreadyCounted = false;
  try { alreadyCounted = sessionStorage.getItem("visit-counted") === "1"; } catch (e) {}
  const action = alreadyCounted ? "get" : "hit";

  fetch(`${COUNTER_URL}/${action}/${NAMESPACE}/${KEY}`)
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((data) => {
      if (typeof data.value !== "number") return;
      try { sessionStorage.setItem("visit-counted", "1"); } catch (e) {}
      document.getElementById("visitor-number").textContent = data.value.toLocaleString();
      document.getElementById("visitor-count").hidden = false;
    })
    .catch(() => {});
})();

/* =========================================================
   NEWSLETTER FORM (client-side demo — wire to a real
   provider such as Mailchimp/Buttondown via their API for production)
========================================================= */
document.getElementById("newsletter-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const note = document.getElementById("newsletter-note");
  const email = document.getElementById("newsletter-email").value;
  note.textContent = `Thanks — a confirmation would be sent to ${email} once this form is connected to an email provider.`;
  e.target.reset();
});

/* =========================================================
   CONTACT FORM — validation + honeypot spam guard.
   Submission is a client-side demo; connect to a form backend
   (e.g. an API route or a service like Formspree) to send real email.
========================================================= */
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target;
  const note = document.getElementById("contact-note");

  if (form.company.value !== "") return; // honeypot triggered — silently drop

  let valid = true;
  form.querySelectorAll(".field-error").forEach((el) => (el.textContent = ""));

  const fields = [
    { id: "cf-name", label: "Name" },
    { id: "cf-email", label: "Email" },
    { id: "cf-subject", label: "Subject" },
    { id: "cf-message", label: "Message" },
  ];

  fields.forEach(({ id, label }) => {
    const input = document.getElementById(id);
    const errorEl = form.querySelector(`.field-error[data-for="${id}"]`);
    if (!input.value.trim()) {
      errorEl.textContent = `${label} is required.`;
      valid = false;
    } else if (id === "cf-email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
      errorEl.textContent = "Enter a valid email address.";
      valid = false;
    }
  });

  if (!valid) return;

  note.textContent = "Message captured — connect this form to a backend or service (e.g. Formspree) to deliver it by email.";
  form.reset();
});
