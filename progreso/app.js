(() => {
  const data = window.UFC_PROGRESS;
  if (!data) return;

  const byId = (id) => document.getElementById(id);
  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[ch]);

  byId("overall-percent").textContent = data.overall;
  byId("current-stage").textContent = data.currentStage;
  byId("current-summary").textContent = data.currentSummary;
  byId("next-step").textContent = data.nextStep;
  byId("evidence-count").textContent = String(data.evidence.length).padStart(2, "0");

  const date = new Date(`${data.updatedAt}T12:00:00-03:00`);
  byId("updated-label").textContent = `Actualizado el ${new Intl.DateTimeFormat("es-AR", {
    day: "numeric", month: "short", year: "numeric", timeZone: "America/Argentina/Buenos_Aires"
  }).format(date)}`;

  const routeFill = byId("route-fill");
  routeFill.style.width = `${data.overall}%`;
  const route = byId("route-progress");
  route.setAttribute("aria-valuenow", data.overall);

  byId("quick-stats").innerHTML = data.quickStats.map((item) => `
    <div class="quick-stat"><strong>${escapeHTML(item.value)}</strong><span>${escapeHTML(item.label)}</span><small>${escapeHTML(item.detail)}</small></div>
  `).join("");

  byId("route-markers").innerHTML = data.route.map((item) => `
    <span class="route-marker ${escapeHTML(item.state)}" style="left:${item.at}%" aria-hidden="true"><i></i></span>
  `).join("");
  byId("route-legend").innerHTML = data.route.map((item) => `
    <div class="route-step ${escapeHTML(item.state)}" style="--step-position:${item.at}%">
      <span class="route-step-dot"></span><small>${escapeHTML(item.short)}</small><b>${escapeHTML(item.label)}</b>
    </div>
  `).join("");

  byId("evidence-list").innerHTML = data.evidence.map((item) => `
    <article class="evidence-item"><span class="evidence-tag">${escapeHTML(item.tag)}</span><div><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.text)}</p></div></article>
  `).join("");

  byId("milestone-list").innerHTML = data.milestones.map((item) => `
    <article class="milestone">
      <div class="milestone-number">${escapeHTML(item.number)}</div>
      <div class="milestone-main"><div class="milestone-title-row"><h3>${escapeHTML(item.title)}</h3><span class="milestone-owner">${escapeHTML(item.owner)}</span></div>
        <p>${escapeHTML(item.detail)}</p><div class="mini-progress"><span style="width:${Math.max(0, Math.min(100, item.progress))}%"></span></div>
      </div>
      <div class="milestone-result"><strong>${escapeHTML(item.progress)}%</strong><span>${escapeHTML(item.status)}</span></div>
    </article>
  `).join("");

  byId("timeline").innerHTML = data.timeline.map((item) => `
    <article class="timeline-item ${escapeHTML(item.tone)}"><time>${escapeHTML(item.date)}</time><div class="timeline-copy"><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.text)}</p></div></article>
  `).join("");

  const themeToggle = byId("theme-toggle");
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    const light = document.body.classList.contains("light-theme");
    themeToggle.textContent = light ? "☀" : "☾";
    themeToggle.setAttribute("aria-label", light ? "Activar tema oscuro" : "Activar tema claro");
  });
})();
