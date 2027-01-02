// Renders both pages from window.SITE (js/data.js).
{
const S = window.SITE;
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const root = document.documentElement;

/* ---------- theme toggle (remembered) ---------- */
const themeBtn = $("theme");
const setTheme = (t) => {
  if (t) root.dataset.theme = t; else delete root.dataset.theme;
  const dark = t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  if (themeBtn) themeBtn.innerHTML = `<i class="fa-solid fa-${dark ? "sun" : "moon"}"></i>`;
};
let savedTheme = null;
try { savedTheme = localStorage.getItem("ma-theme"); } catch (e) {}
setTheme(savedTheme || root.dataset.theme);
themeBtn?.addEventListener("click", () => {
  const cur = root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const next = cur === "dark" ? "light" : "dark";
  setTheme(next);
  try { localStorage.setItem("ma-theme", next); } catch (e) {}
});

/* ---------- mobile menu ---------- */
const menu = $("menu"), links = $("links");
menu?.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  menu.setAttribute("aria-expanded", open);
  menu.innerHTML = `<i class="fa-solid fa-${open ? "xmark" : "bars"}"></i>`;
});
links?.addEventListener("click", (e) => { if (e.target.closest("a") && links.classList.contains("open")) menu.click(); });

/* ---------- copy helpers ---------- */
const copy = async (text, okMsg, el) => {
  let msg;
  try { await navigator.clipboard.writeText(text); msg = okMsg; }
  catch { msg = "Copy didn't work here: " + text; }
  const out = $("copied"); if (out) out.textContent = msg;
  if (el) { const old = el.innerHTML; el.classList.add("copied"); el.innerHTML = `<i class="fa-solid fa-check"></i> Copied`; setTimeout(() => { el.innerHTML = old; el.classList.remove("copied"); }, 1600); }
};

/* ---------- share menu ---------- */
const share = $("share");
if (share) {
  const url = location.href.split("#")[0];
  const u = encodeURIComponent(url), t = encodeURIComponent(S.name + " — " + S.title);
  share.innerHTML = `<button class="share-btn" id="sharebtn" type="button" aria-expanded="false" aria-haspopup="true"><i class="fa-solid fa-share-nodes"></i> Share</button>
    <div class="share-menu" id="sharemenu">
      <a href="https://wa.me/?text=${t}%20${u}" rel="noopener"><i class="fa-brands fa-whatsapp"></i>WhatsApp</a>
      <a href="https://www.linkedin.com/sharing/share-offsite/?url=${u}" rel="noopener"><i class="fa-brands fa-linkedin"></i>LinkedIn</a>
      <a href="https://twitter.com/intent/tweet?url=${u}&text=${t}" rel="noopener"><i class="fa-brands fa-x-twitter"></i>X (Twitter)</a>
      <button type="button" data-copy="email"><i class="fa-solid fa-envelope"></i>Copy email address</button>
      <div class="share-sep"></div>
      <button type="button" data-copy="link"><i class="fa-solid fa-link"></i>Copy link</button>
      ${S.cv ? `<a href="${esc(S.cv)}" download><i class="fa-solid fa-file-arrow-down"></i>Download CV (PDF)</a>` : ""}
    </div>`;
  const btn = $("sharebtn"), m = $("sharemenu");
  btn.addEventListener("click", (e) => { e.stopPropagation(); const o = m.classList.toggle("open"); btn.setAttribute("aria-expanded", o); });
  document.addEventListener("click", (e) => { if (!share.contains(e.target)) { m.classList.remove("open"); btn.setAttribute("aria-expanded", false); } });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") m.classList.remove("open"); });
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-copy]");
  if (!b) return;
  if (b.dataset.copy === "email") copy(S.email, "Email address copied: " + S.email, b.closest(".share-menu") ? b : null);
  else copy(location.href.split("#")[0], "Page link copied.", b);
});

/* ---------- socials ---------- */
const socialList = [["linkedin", "fa-brands fa-linkedin", "LinkedIn"], ["github", "fa-brands fa-github", "GitHub"], ["scholar", "fa-brands fa-google-scholar", "Google Scholar"]]
  .filter(([k]) => S.links[k]);
if ($("socials")) $("socials").innerHTML = socialList.map(([k, ic, n]) => `<a href="${esc(S.links[k])}" rel="noopener" aria-label="${n}"><i class="${ic}"></i></a>`).join("")
  + `<a href="#contact" aria-label="Email"><i class="fa-solid fa-envelope"></i></a>`;
if ($("navsocial")) $("navsocial").innerHTML = socialList.slice(0, 2).map(([k, ic, n]) => `<a class="icon-link" href="${esc(S.links[k])}" rel="noopener" aria-label="${n}"><i class="${ic}"></i></a>`).join("");
if ($("li-btn")) $("li-btn").href = S.links.linkedin;
document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

/* ---------- back to top ---------- */
const top = $("top");
if (top) {
  addEventListener("scroll", () => top.classList.toggle("show", scrollY > 600), { passive: true });
  top.addEventListener("click", () => scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
}

/* ---------- generated project covers (used when a project has no image) ---------- */
const hash = (s) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const rnd = (seed) => () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
function cover(p) {
  const r = rnd(hash(p.id)), gid = "g" + p.id;
  const tone = [["#1e1b4b", "#4338ca"], ["#312e81", "#6d28d9"], ["#2e1065", "#5b21b6"], ["#1e1b4b", "#3730a3"]][hash(p.id) % 4];
  let g = `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${tone[0]}"/><stop offset="1" stop-color="${tone[1]}"/></linearGradient></defs><rect width="400" height="200" fill="url(#${gid})"/>`;
  if (p.cat === "gis") {
    const cx = 110 + r() * 180, cy = 60 + r() * 80, ph = r() * 6;
    for (let l = 1; l <= 9; l++) {
      let d = "";
      for (let i = 0; i <= 48; i++) {
        const t = (i / 48) * Math.PI * 2, R = l * 16 * (1 + 0.2 * Math.sin(3 * t + ph) + 0.08 * Math.sin(5 * t + ph * 2));
        d += (i ? "L" : "M") + (cx + R * 1.6 * Math.cos(t)).toFixed(1) + " " + (cy + R * Math.sin(t)).toFixed(1);
      }
      g += `<path d="${d}Z" fill="none" stroke="#c7d2fe" stroke-opacity="${l % 3 ? 0.28 : 0.6}" stroke-width="${l % 3 ? 1 : 1.6}"/>`;
    }
  } else if (p.cat === "dev") {
    for (let i = 0; i < 18; i++) { const x = r() * 400, y = r() * 200, s = 4 + r() * 16; g += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${s.toFixed(1)}" fill="#c7d2fe" fill-opacity="${(0.1 + r() * 0.25).toFixed(2)}"/>`; }
    g += `<rect x="90" y="40" width="220" height="125" rx="10" fill="#ffffff" fill-opacity=".1" stroke="#c7d2fe" stroke-opacity=".5"/><rect x="90" y="40" width="220" height="20" rx="10" fill="#c7d2fe" fill-opacity=".2"/>`;
    for (let i = 0; i < 4; i++) g += `<rect x="106" y="${74 + i * 20}" width="${50 + r() * 120}" height="7" rx="3" fill="#c7d2fe" fill-opacity=".5"/>`;
  } else if (p.cat === "eng") {
    const w = 34, h = 30;
    for (let row = 0; row < 8; row++) for (let col = 0; col < 14; col++) {
      const x = col * w * 0.87 + (row % 2) * w * 0.435 - 10, y = row * h * 0.75 - 10;
      const pts = [0, 1, 2, 3, 4, 5].map((k) => { const a = Math.PI / 3 * k + Math.PI / 6; return (x + 16 * Math.cos(a)).toFixed(1) + "," + (y + 16 * Math.sin(a)).toFixed(1); }).join(" ");
      g += `<polygon points="${pts}" fill="#c7d2fe" fill-opacity="${(0.05 + r() * 0.3).toFixed(2)}"/>`;
    }
  } else {
    for (let i = 0; i < 14; i++) for (let j = 0; j < 7; j++) {
      const v = Math.max(0, Math.min(1, 0.5 + 0.45 * Math.sin(i / 2.4 + 1) * Math.cos(j / 1.7 - 1) + (r() - 0.5) * 0.25));
      g += `<rect x="${4 + i * 28.3}" y="${4 + j * 28}" width="25" height="25" fill="#c7d2fe" fill-opacity="${(0.06 + v * 0.55).toFixed(2)}"/>`;
    }
  }
  return `<svg class="project-image" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g}</svg>`;
}

function card(p) {
  return `<article class="project-card" id="p-${esc(p.id)}">
    ${p.image ? `<img class="project-image" src="${esc(p.image)}" alt="${esc(p.title)}" style="object-fit:cover;object-position:top">` : cover(p)}
    <div class="project-content">
      <span class="project-date">${esc(p.meta)}</span>
      <h3 class="project-title">${esc(p.title)}</h3>
      <p class="project-description">${esc(p.text)}</p>
      ${p.more ? `<p class="project-extra" hidden>${esc(p.more)}</p>` : ""}
      <div class="project-tags">${p.tools.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
      <div class="project-acts">
        ${p.link ? `<a class="btn-solid" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.linkText || "View Project")} <i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : ""}
        ${(p.links || []).map(([label, url]) => `<a class="btn-solid" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} <i class="fa-solid fa-arrow-up-right-from-square"></i></a>`).join("")}
        ${p.more ? `<button class="btn-line" type="button" data-more aria-expanded="false">Read more</button>` : ""}
      </div>
    </div>
  </article>`;
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-more]");
  if (!b) return;
  const ex = b.closest(".project-card").querySelector(".project-extra");
  const open = ex.hidden;
  ex.hidden = !open;
  b.setAttribute("aria-expanded", open);
  b.textContent = open ? "Show less" : "Read more";
});

const tlItem = (date, title, org, body) => `<div class="timeline-item"><div class="timeline-content">
  <div class="timeline-date">${esc(date)}</div>
  <h3 class="timeline-title">${esc(title)}</h3>
  ${org ? `<div class="timeline-company">${esc(org)}</div>` : ""}
  ${body || ""}</div></div>`;

/* ---------- home page ---------- */
/* ---------- current-project spotlight (both pages) ---------- */
{
  const box = $("current"), c = S.current, p = c && S.projects.find((x) => x.id === c.id);
  if (box && p) {
    const links = [...(p.link ? [[p.linkText || "View Project", p.link]] : []), ...(p.links || [])];
    box.innerHTML = `<article class="spotlight">
      <a class="spotlight-media" ${links[0] ? `href="${esc(links[0][1])}" target="_blank" rel="noopener"` : ""} tabindex="-1" aria-hidden="true">
        ${c.image || p.image ? `<img src="${esc(c.image || p.image)}" alt="">` : cover(p)}</a>
      <div class="spotlight-body">
        <span class="live-badge">${esc(c.status || "Current project")}</span>
        <h2>${esc(c.title || p.title)}</h2>
        <p>${esc(c.text || p.text)}</p>
        ${c.points?.length ? `<ul>${c.points.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
        <div class="project-tags">${p.tools.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
        <div class="project-acts">${links.map(([l, u]) => `<a class="btn-solid" href="${esc(u)}" target="_blank" rel="noopener">${esc(l)} <i class="fa-solid fa-arrow-up-right-from-square"></i></a>`).join("")}</div>
      </div></article>`;
  } else if (box) box.remove();
}

if ($("home")) {
  const ini = S.short.split(" ").map((w) => w[0]).join("");
  $("photo").innerHTML = S.photo ? `<img src="${esc(S.photo)}" alt="${esc(S.name)}">` : esc(ini);

  $("impact").innerHTML = S.stats.map(([n, l]) => `<div class="impact-item"><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join("");

  const icons = ["fa-satellite", "fa-cloud-sun-rain", "fa-house-medical", "fa-code", "fa-chart-column", "fa-map-location-dot", "fa-database", "fa-clipboard-list"];
  $("comp").innerHTML = S.competencies.map(([h, t], i) => `<div class="skill-card"><i class="fa-solid ${icons[i % icons.length]}"></i><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join("");

  $("xp").innerHTML = S.experience.map((x) => tlItem(x.when, x.role, x.org,
    `<ul class="timeline-description">${x.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>`)).join("");

  $("edu").innerHTML = S.education.map((e) => tlItem(e.when, e.degree, e.school, `<p class="timeline-description">${esc(e.note)}</p>`)).join("");

  $("featured").innerHTML = S.projects.filter((p) => p.featured).slice(0, 6).map(card).join("");

  $("pubs").innerHTML = S.publications.map((p) => `<article class="pub-card${p.image ? " has-thumb" : ""}">
    ${p.image ? (p.link ? `<a class="pub-thumb" href="${esc(p.link)}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">` : `<div class="pub-thumb">`)
      + `<img src="${esc(p.image)}" alt="" loading="lazy">` + (p.link ? `</a>` : `</div>`) : ""}
    <h3>${p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.title)}</a>` : esc(p.title)}</h3>
    <span class="pub-badge">${esc(p.type || (/thesis/i.test(p.venue) ? "Thesis" : "Conference paper"))}</span>
    <div class="pub-authors">${esc(p.authors)}</div>
    <div class="pub-venue">${esc(p.venue)}</div></article>`).join("");

  $("certs").innerHTML = S.certifications.map(([d, t, by]) => tlItem(d, t, by, "")).join("");
  $("talkslist").innerHTML = S.talks.map(([d, t, s]) => tlItem(d, t, "", `<p class="timeline-description">${esc(s)}</p>`)).join("");
  $("awardslist").innerHTML = S.awards.map(([d, t, s]) => tlItem(d, t, "", s ? `<p class="timeline-description">${esc(s)}</p>` : "")).join("");
  $("mail").textContent = S.email;

  // highlight the nav link of the section in view
  const navA = [...document.querySelectorAll(".nav-links a[href^='#']")];
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) navA.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  navA.forEach((a) => { const s = document.querySelector(a.getAttribute("href")); if (s) spy.observe(s); });
}

/* ---------- projects page ---------- */
if ($("catalog")) {
  $("catalog").innerHTML = S.categories.map(([id, name]) => {
    const ps = S.projects.filter((p) => p.cat === id);
    return `<section class="section" id="${id}">
      <h2 class="cat-title">${esc(name)} Projects</h2>
      <p class="cat-intro">${esc(S.catBlurb?.[id] || "")}</p>
      <div class="projects-grid">${ps.map(card).join("")}</div></section>`;
  }).join("");
  if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
}
}
