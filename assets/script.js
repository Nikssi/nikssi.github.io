(function () {
  const projects = window.PROJECTS;
  const categories = window.CATEGORIES;
  const label = id => (categories.find(c => c.id === id) || {}).label || id;
  const coverOf = p => {
    if (p.cover) return "assets/img/" + p.cover;
    const m = p.media[0];
    return "assets/img/" + (m.img || m.poster);
  };

  document.getElementById("year").textContent = new Date().getFullYear();

  // Nav border on scroll
  const nav = document.querySelector(".nav");
  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 10), { passive: true });

  // ---------- Grid ----------
  const grid = document.getElementById("grid");
  projects.forEach((p, i) => {
    const card = document.createElement("button");
    card.className = "card" + (p.feature ? " feature" : "");
    card.dataset.cats = p.category.join(" ");
    card.innerHTML = `
      <div class="thumb${p.coverFit === "contain" ? " contain" : ""}">
        <img src="${coverOf(p)}" alt="" loading="lazy">
        <span class="badge">${label(p.category[0])}</span>
      </div>
      <div class="body"><h3>${p.title}</h3><p>${p.short}</p></div>`;
    card.addEventListener("click", () => openViewer(i));
    grid.appendChild(card);
  });

  // ---------- Filters ----------
  const filters = document.querySelector(".filters");
  categories.forEach(c => {
    const b = document.createElement("button");
    b.textContent = c.label;
    b.setAttribute("role", "tab");
    b.setAttribute("aria-selected", c.id === "all");
    b.addEventListener("click", () => {
      filters.querySelectorAll("button").forEach(x => x.setAttribute("aria-selected", x === b));
      grid.querySelectorAll(".card").forEach(card => {
        const show = c.id === "all" || card.dataset.cats.split(" ").includes(c.id);
        card.classList.toggle("hide", !show);
        // Big tiles only make sense in the unfiltered view
        card.style.gridColumn = c.id === "all" ? "" : "auto";
      });
    });
    filters.appendChild(b);
  });

  // ---------- Viewer ----------
  const viewer = document.getElementById("viewer");
  const stage = document.getElementById("stage");
  const thumbs = document.getElementById("v-thumbs");
  let current = 0, index = 0, lastFocus = null;

  function openViewer(i) {
    current = i; index = 0; lastFocus = document.activeElement;
    const p = projects[i];
    document.getElementById("v-cat").textContent = p.category.map(label).join(" · ");
    document.getElementById("v-title").textContent = p.title;
    document.getElementById("v-text").textContent = p.text;
    document.getElementById("v-tools").innerHTML = p.tools.map(t => `<li>${t}</li>`).join("");
    thumbs.innerHTML = "";
    p.media.forEach((m, k) => {
      const b = document.createElement("button");
      b.className = m.video ? "is-video" : "";
      b.setAttribute("aria-label", m.caption || "Item " + (k + 1));
      b.innerHTML = `<img src="assets/img/${m.img || m.poster}" alt="" loading="lazy">`;
      b.addEventListener("click", () => show(k));
      thumbs.appendChild(b);
    });
    viewer.hidden = false;
    document.body.style.overflow = "hidden";
    show(0);
    viewer.querySelector(".viewer-close").focus();
    history.replaceState(null, "", "#" + p.id);
  }

  function show(k) {
    const media = projects[current].media;
    index = (k + media.length) % media.length;
    const m = media[index];
    stage.innerHTML = m.video
      ? `<video src="assets/video/${m.video}" poster="assets/img/${m.poster}" controls autoplay muted loop playsinline></video>`
      : `<img src="assets/img/${m.img}" alt="${m.caption || ""}">`;
    document.getElementById("v-caption").textContent = `${index + 1} / ${media.length}${m.caption ? " — " + m.caption : ""}`;
    thumbs.querySelectorAll("button").forEach((b, j) => b.classList.toggle("active", j === index));
    const multi = media.length > 1;
    viewer.querySelectorAll(".nav-btn").forEach(b => (b.style.display = multi ? "" : "none"));
  }

  function closeViewer() {
    viewer.hidden = true;
    stage.innerHTML = "";
    document.body.style.overflow = "";
    history.replaceState(null, "", "#work");
    if (lastFocus) lastFocus.focus();
  }

  viewer.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeViewer));
  viewer.querySelector(".prev").addEventListener("click", () => show(index - 1));
  viewer.querySelector(".next").addEventListener("click", () => show(index + 1));
  addEventListener("keydown", e => {
    if (viewer.hidden) return;
    if (e.key === "Escape") closeViewer();
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });

  // Open a project straight from a link like index.html#frog
  const fromHash = projects.findIndex(p => "#" + p.id === location.hash);
  if (fromHash >= 0) openViewer(fromHash);
})();
