const form = document.getElementById("search-form");
const input = document.getElementById("username");
const status = document.getElementById("status");
const result = document.getElementById("result");

const LANG_COLORS = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Java: "#b07219",
  HTML: "#e34c26",
  CSS: "#563d7c",
  C: "#555555",
  "C++": "#f34b7d",
  Go: "#00ADD8",
  Rust: "#dea584",
  Ruby: "#701516",
  PHP: "#4F5D95",
  Shell: "#89e051",
  Jupyter: "#DA5B0B",
};

// ---------- Helpers ----------
function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function timeAgo(dateStr) {
  const seconds = Math.floor((Date.now() - new Date(dateStr)) / 1000);
  const units = [
    ["year", 31536000],
    ["month", 2592000],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
  ];
  for (const [name, secs] of units) {
    const n = Math.floor(seconds / secs);
    if (n >= 1) return `${n} ${name}${n > 1 ? "s" : ""} ago`;
  }
  return "just now";
}

function formatNumber(n) {
  return new Intl.NumberFormat("en-US", { notation: "compact" }).format(n);
}

function setStatus(message, isError = false) {
  if (!message) {
    status.classList.add("hidden");
    status.textContent = "";
    return;
  }
  status.classList.remove("hidden", "error");
  if (isError) status.classList.add("error");
  status.textContent = message;
}

function showLoading() {
  setStatus("");
  result.innerHTML = `
    <div class="spinner"></div>
    <div class="skeleton" style="margin-bottom:12px"></div>
    <div class="skeleton"></div>`;
}

// ---------- API ----------
async function fetchGitHub(username) {
  const headers = { Accept: "application/vnd.github+json" };
  const [userRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, { headers }),
    fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`, { headers }),
  ]);

  if (userRes.status === 404) throw new Error(`User "${username}" not found.`);
  if (userRes.status === 403 || reposRes.status === 403) {
    throw new Error("GitHub rate limit reached. Please try again in a few minutes.");
  }
  if (!userRes.ok) throw new Error(`GitHub error (${userRes.status}). Try again.`);

  const user = await userRes.json();
  const repos = reposRes.ok ? await reposRes.json() : [];
  return { user, repos };
}

// ---------- Render ----------
function renderResult({ user, repos }) {
  const stats = [
    { label: "Followers", value: user.followers },
    { label: "Following", value: user.following },
    { label: "Public Repos", value: user.public_repos },
  ];

  const statsHtml = stats
    .map(
      (s, i) => `
      <div class="stat" style="--d:${0.1 + i * 0.1}s">
        <strong>${formatNumber(s.value)}</strong>
        <span>${s.label}</span>
      </div>`
    )
    .join("");

  const reposHtml = repos.length
    ? repos
        .map((r, i) => {
          const color = LANG_COLORS[r.language] || "#8b949e";
          return `
          <a class="repo" href="${escapeHtml(r.html_url)}" target="_blank" rel="noopener" style="--d:${0.1 + i * 0.08}s">
            <div class="repo-name">${escapeHtml(r.name)}</div>
            <p class="repo-desc">${escapeHtml(r.description || "No description provided.")}</p>
            <div class="repo-meta">
              ${r.language ? `<span><span class="lang-dot" style="background:${color}"></span>${escapeHtml(r.language)}</span>` : ""}
              <span>★ ${formatNumber(r.stargazers_count)}</span>
              <span>⑂ ${formatNumber(r.forks_count)}</span>
              <span>Updated ${timeAgo(r.updated_at)}</span>
            </div>
          </a>`;
        })
        .join("")
    : `<p class="status">No public repositories found.</p>`;

  result.innerHTML = `
    <div class="profile">
      <img class="avatar" src="${escapeHtml(user.avatar_url)}" alt="${escapeHtml(user.login)}" />
      <div class="profile-info">
        <h2>${escapeHtml(user.name || user.login)}</h2>
        <a class="login" href="${escapeHtml(user.html_url)}" target="_blank" rel="noopener">@${escapeHtml(user.login)}</a>
        <p class="bio">${escapeHtml(user.bio || "This user has no bio.")}</p>
        <div class="meta">
          ${user.location ? `<span>📍 ${escapeHtml(user.location)}</span>` : ""}
          ${user.company ? `<span>🏢 ${escapeHtml(user.company)}</span>` : ""}
          ${user.blog ? `<span>🔗 ${escapeHtml(user.blog)}</span>` : ""}
          <span>📅 Joined ${new Date(user.created_at).getFullYear()}</span>
        </div>
      </div>
    </div>

    <div class="stats">${statsHtml}</div>

    <h3 class="section-title">Latest repositories</h3>
    <div class="repos">${reposHtml}</div>
  `;
}

// ---------- Events ----------
async function search(username) {
  const clean = username.trim().replace(/^@/, "");
  if (!clean) return;

  showLoading();
  try {
    const data = await fetchGitHub(clean);
    setStatus("");
    renderResult(data);
    history.replaceState(null, "", `?user=${encodeURIComponent(clean)}`);
  } catch (err) {
    result.innerHTML = "";
    setStatus(err.message, true);
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  search(input.value);
});

// Shake the input when empty
form.addEventListener("invalid", () => {
  form.animate(
    [
      { transform: "translateX(0)" },
      { transform: "translateX(-8px)" },
      { transform: "translateX(8px)" },
      { transform: "translateX(0)" },
    ],
    { duration: 300 }
  );
}, true);

// Support ?user=name in URL
const params = new URLSearchParams(location.search);
if (params.get("user")) {
  input.value = params.get("user");
  search(params.get("user"));
}
