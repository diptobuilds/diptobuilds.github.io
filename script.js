const $ = (selector) => document.querySelector(selector);

$("#year").textContent = new Date().getFullYear();

const themeButton = $("#theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light") document.body.classList.add("light");
themeButton.textContent = document.body.classList.contains("light") ? "☾" : "☼";
themeButton.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const theme = document.body.classList.contains("light") ? "light" : "dark";
  localStorage.setItem("portfolio-theme", theme);
  themeButton.textContent = theme === "light" ? "☾" : "☼";
});

async function loadProjects() {
  try {
    const response = await fetch("projects.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Could not load projects.json");
    const data = await response.json();
    renderProjectList("#analytics-projects", data.analytics || [], "No data analytics projects have been added yet.");
    renderProjectList("#other-projects", data.other || [], "Other projects will appear here as they are added.");
  } catch (error) {
    console.warn(error);
  }

  try {
    const response = await fetch("latest-project.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Latest project file is not available yet.");
    const project = await response.json();
    renderLatest(project);
  } catch (error) {
    $("#latest-project").innerHTML = '<div><p class="card-index">LATEST REPOSITORY UPDATE</p><h3>No project data yet</h3><p class="muted">Once the GitHub Actions workflow runs, your latest public repository will appear here.</p></div>';
  }
}

function renderProjectList(selector, projects, emptyText) {
  const container = $(selector);
  if (!projects.length) {
    container.innerHTML = `<p class="empty-message">${emptyText}</p>`;
    return;
  }

  container.innerHTML = projects.map((project, index) => `
    <article class="project-card">
      <p class="card-index">PROJECT ${(index + 1).toString().padStart(2, "0")}</p>
      <h3>${escapeHTML(project.name)}</h3>
      <p>${escapeHTML(project.description || "A project by Dipta Sarker.")}</p>
      <div class="tags">${(project.tags || []).map(tag => `<span>${escapeHTML(tag)}</span>`).join("")}</div>
      <div class="project-links">
        <a class="card-link" href="${safeURL(project.url)}" target="_blank" rel="noreferrer">View GitHub repository ↗</a>
        ${project.live_url ? `<a class="card-link live-project-link" href="${safeURL(project.live_url)}" target="_blank" rel="noreferrer">${escapeHTML(project.live_label || "View live project")} ↗</a>` : ""}
      </div>
    </article>`).join("");
}

function renderLatest(project) {
  if (!project || !project.name || !project.url) throw new Error("No latest project data");
  const date = project.pushed_at ? new Date(project.pushed_at).toLocaleDateString(undefined, {year:"numeric",month:"short",day:"numeric"}) : "";
  $("#latest-project").innerHTML = `
    <div><p class="card-index">LATEST PUBLIC REPOSITORY</p><h3>${escapeHTML(project.name)}</h3>
    <p>${escapeHTML(project.description || "Explore this repository on GitHub.")}</p>
    <a class="card-link" href="${safeURL(project.url)}" target="_blank" rel="noreferrer">Explore repository ↗</a></div>
    <div class="latest-meta">${project.language ? escapeHTML(project.language) + " · " : ""}${date ? "Updated " + date : ""}</div>`;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function safeURL(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : "https://github.com/diptobuilds";
  } catch {
    return "https://github.com/diptobuilds";
  }
}

loadProjects();
