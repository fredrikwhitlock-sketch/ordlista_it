// ─────────────────────────────────────────────────────────────────────────────
// app.js — Sökning, filtrering och rendering av IT-ordlistan
// ─────────────────────────────────────────────────────────────────────────────

// Category → CSS class slug mapping
const CAT_SLUG = {
  "Miljö":              "miljö",
  "Versionshantering":  "versionshantering",
  "DevOps":             "devops",
  "Moln":               "moln",
  "Webb & API":         "webb-api",
  "AI/ML":              "ai-ml",
  "Databaser":          "databaser",
  "Säkerhet":           "säkerhet",
  "Nätverk":            "nätverk",
  "Verktyg":            "verktyg",
  "Process":            "process",
  "Allmänt":            "allmänt"
};

// Category → emoji
const CAT_EMOJI = {
  "Miljö":             "🌱",
  "Versionshantering": "📝",
  "DevOps":            "⚙️",
  "Moln":              "☁️",
  "Webb & API":        "🌐",
  "AI/ML":             "🤖",
  "Databaser":         "🗄️",
  "Säkerhet":          "🔐",
  "Nätverk":           "📡",
  "Verktyg":           "🛠️",
  "Process":           "🔄",
  "Allmänt":           "📚"
};

// ── State ─────────────────────────────────────────────────────────────────────
let activeCategory = "Alla";
let searchQuery    = "";

// ── DOM refs ──────────────────────────────────────────────────────────────────
const glossaryEl    = document.getElementById("glossary");
const searchEl      = document.getElementById("search");
const clearBtn      = document.getElementById("clearSearch");
const statsEl       = document.getElementById("stats");
const noResultsEl   = document.getElementById("noResults");
const filtersEl     = document.getElementById("categoryFilters");

// ── Helpers ───────────────────────────────────────────────────────────────────
function slugify(cat) {
  return CAT_SLUG[cat] || cat.toLowerCase().replace(/[^a-z0-9]/g, "-");
}

function escapeHTML(str) {
  return str.replace(/[&<>"']/g, m => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[m]));
}

function highlight(text, query) {
  if (!query) return escapeHTML(text);
  const safe = escapeHTML(text);
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return safe.replace(new RegExp(`(${escaped})`, "gi"), "<mark>$1</mark>");
}

// ── Build category filter buttons ─────────────────────────────────────────────
function buildFilters() {
  const cats = ["Alla", ...Object.keys(CAT_EMOJI)];
  filtersEl.innerHTML = "";
  cats.forEach(cat => {
    const btn = document.createElement("button");
    btn.className = "filter-btn" + (cat === activeCategory ? " active" : "");
    btn.dataset.cat = cat;

    if (cat === "Alla") {
      btn.style.background = activeCategory === "Alla" ? "#4f46e5" : "";
      btn.style.color = activeCategory === "Alla" ? "white" : "";
      btn.textContent = "🔍 Alla";
    } else {
      const slug = slugify(cat);
      const cssVar = (prop) =>
        getComputedStyle(document.documentElement).getPropertyValue(`--cat-${slug}${prop}`).trim();

      const color = cssVar("");
      const soft  = cssVar("-soft");

      btn.style.background = activeCategory === cat ? color : soft;
      btn.style.color      = activeCategory === cat ? "white" : color;
      btn.textContent      = `${CAT_EMOJI[cat]} ${cat}`;
    }

    btn.addEventListener("click", () => {
      activeCategory = cat;
      buildFilters();
      render();
    });

    filtersEl.appendChild(btn);
  });
}

// ── Render glossary cards ─────────────────────────────────────────────────────
function render() {
  const q = searchQuery.toLowerCase().trim();

  const filtered = TERMS.filter(t => {
    const matchesCat = activeCategory === "Alla" || t.category === activeCategory;
    if (!matchesCat) return false;
    if (!q) return true;
    return (
      t.term.toLowerCase().includes(q) ||
      (t.abbrev && t.abbrev.toLowerCase().includes(q)) ||
      t.body.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      (t.analogy && t.analogy.toLowerCase().includes(q))
    );
  });

  // Sort alphabetically
  filtered.sort((a, b) => a.term.localeCompare(b.term, "sv"));

  // Stats
  const total = TERMS.length;
  const shown = filtered.length;
  statsEl.textContent = shown === total
    ? `${total} begrepp`
    : `${shown} av ${total} begrepp`;

  // No results
  noResultsEl.style.display = filtered.length === 0 ? "flex" : "none";
  noResultsEl.style.flexDirection = "column";
  noResultsEl.style.alignItems = "center";

  glossaryEl.innerHTML = "";

  filtered.forEach(t => {
    const slug    = slugify(t.category);
    const cssVar  = `var(--cat-${slug})`;
    const emoji   = CAT_EMOJI[t.category] || "📌";

    const card = document.createElement("article");
    card.className = "card";
    card.style.setProperty("--cat-color", cssVar);

    card.innerHTML = `
      <div class="card-header">
        <span class="card-term">${highlight(t.term, searchQuery.trim())}</span>
        ${t.abbrev ? `<span class="card-abbrev" title="${escapeHTML(t.abbrev)}">${highlight(t.abbrev, searchQuery.trim())}</span>` : ""}
      </div>
      <span class="card-tag cat-${slug}">${emoji} ${escapeHTML(t.category)}</span>
      <p class="card-body">${highlight(t.body, searchQuery.trim())}</p>
      ${t.analogy ? `<p class="card-analogy">${highlight(t.analogy, searchQuery.trim())}</p>` : ""}
    `;

    glossaryEl.appendChild(card);
  });
}

// ── Event listeners ───────────────────────────────────────────────────────────
searchEl.addEventListener("input", () => {
  searchQuery = searchEl.value;
  clearBtn.style.display = searchQuery ? "block" : "none";
  render();
});

clearBtn.addEventListener("click", clearAll);

function clearAll() {
  searchEl.value = "";
  searchQuery    = "";
  activeCategory = "Alla";
  clearBtn.style.display = "none";
  buildFilters();
  render();
}

// Expose for inline HTML onclick
window.clearAll = clearAll;

// ── Init ──────────────────────────────────────────────────────────────────────
buildFilters();
render();
