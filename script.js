(function () {
  "use strict";
  const D = window.PORTFOLIO, P = D.PROFILE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  const isArcade = () => document.body.classList.contains("arcade");

  /* ---------------- MODE (pro / arcade) ---------------- */
  function applyLabels() {
    const key = isArcade() ? "arc" : "pro";
    $$("[data-pro]").forEach(el => { el.textContent = el.dataset[key] ?? el.dataset.pro; });
  }
  function setMode(arcade, announce) {
    document.body.classList.toggle("arcade", arcade);
    $("#modeBtn").setAttribute("aria-pressed", String(arcade));
    store.set("mode", arcade ? "arcade" : "pro");
    applyLabels();
    retype();
    if (announce) { toast(arcade ? "INSERT COIN · ARCADE MODE ON" : "Professional mode"); beep(arcade ? 880 : 440, .08); }
  }
  $("#modeBtn").addEventListener("click", () => setMode(!isArcade(), true));

  /* ---------------- HERO ---------------- */
  $("#heroName").textContent = P.name;
  $("#heroOrg").textContent = P.org;
  $("#heroNow").textContent = P.now || "";
  $("#heroGit").href = P.github;
  $("#heroMail").href = "mailto:" + P.email;
  $$("[data-icon]").forEach(el => el.innerHTML = iconSVG(el.dataset.icon, 20));

  let typeTimer;
  function retype() {
    const el = $("#typed"), text = isArcade() ? P.tagline.toUpperCase() : P.tagline;
    clearTimeout(typeTimer);
    if (reduced) { el.textContent = text; return; }
    let i = 0;
    (function step() { el.textContent = text.slice(0, ++i); if (i < text.length) typeTimer = setTimeout(step, 38); })();
  }

  /* ---------------- ABOUT ---------------- */
  const links = [
    P.github && `<a class="btn sm" href="${esc(P.github)}" target="_blank" rel="noopener">GitHub</a>`,
    P.linkedin && `<a class="btn sm" href="${esc(P.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`,
    P.scholar && `<a class="btn sm" href="${esc(P.scholar)}" target="_blank" rel="noopener">Scholar</a>`,
    P.orcid && `<a class="btn sm" href="${esc(P.orcid)}" target="_blank" rel="noopener">ORCID</a>`,
    P.cv && `<a class="btn sm" href="${esc(P.cv)}" download>CV ↓</a>`
  ].filter(Boolean).join("");
  $("#playerCard").innerHTML = `
    <div class="player-top">
      <img class="avatar" src="${esc(P.avatar)}" alt="Photo of ${esc(P.name)}" width="108" height="108" loading="lazy"
           onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'avatar',innerHTML:iconSVG('brain',104,'avatar')}))">
      <div>
        <h3>${esc(P.name)}</h3>
        <div class="kv">
          <div><span class="k">CLASS:</span> <b>${esc(P.title)}</b></div>
          <div><span class="k">GUILD:</span> ${esc(P.org)}</div>
        </div>
      </div>
    </div>
    <p class="bio">${esc(P.bio)}</p>
    <div class="player-links">${links}</div>`;

  $("#stats").innerHTML = D.STATS.map(s => `
    <div class="stat"><div class="stat-row"><span>${esc(s.label)}</span><span>${s.value}</span></div>
    <div class="bar" role="progressbar" aria-label="${esc(s.label)}" aria-valuenow="${s.value}" aria-valuemin="0" aria-valuemax="100"><i data-w="${s.value}"></i></div></div>`).join("");

  $("#education").innerHTML = D.EDUCATION.map(e => `
    <div class="panel save ${e.current ? "current" : ""}">
      <span class="saveslot">${esc(e.save)}</span>
      ${e.current ? '<span class="tag">CURRENT</span>' : ""}
      <h4>${esc(e.degree)}</h4>
      <p>${esc(e.school)} · ${esc(e.years)} · <b>${esc(e.score)}</b></p>
      <p>${esc(e.note)}</p>
    </div>`).join("");

  /* ---------------- EXPERIENCE ---------------- */
  $("#timeline").innerHTML = D.EXPERIENCE.map((q, i) => `
    <li class="quest panel reveal ${i === 0 ? "open" : ""}">
      <button class="quest-head" aria-expanded="${i === 0}">
        ${iconSVG(q.icon, 32)}
        <span class="quest-meta"><h3><span class="world">WORLD ${esc(q.world)}</span>${esc(q.org)}</h3><p>${esc(q.role)}</p></span>
        <span class="date">${esc(q.dates)}</span><span class="chev" aria-hidden="true">›</span>
      </button>
      <div class="quest-body"><div><ul>${q.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul></div></div>
    </li>`).join("");
  $$(".quest-head").forEach(b => b.addEventListener("click", () => {
    const li = b.parentElement, open = li.classList.toggle("open");
    b.setAttribute("aria-expanded", String(open)); beep(open ? 660 : 330, .05);
  }));

  /* ---------------- PAPERS ---------------- */
  const STATUS = {
    published: ["Published", "DEFEATED"], accepted: ["Accepted", "DEFEATED"],
    review: ["Under review", "IN BATTLE"], manuscript: ["Manuscript", "IN BATTLE"]
  };
  const boldMe = a => esc(a).replace(/Akhshan P\*?/g, m => `<b>${m}</b>`);
  $("#papers").innerHTML = D.PAPERS.map(p => {
    const [pro, arc] = STATUS[p.status] || STATUS.manuscript;
    const btns = [p.pdf && `<a class="btn sm" href="${esc(p.pdf)}" target="_blank" rel="noopener">PDF</a>`,
                  p.code && `<a class="btn sm" href="${esc(p.code)}" target="_blank" rel="noopener">Code</a>`].filter(Boolean).join("");
    return `<article class="panel paper reveal" data-score>
      <div class="paper-top">${iconSVG(p.icon, 36)}<span class="status ${p.status}" data-pro="${pro}" data-arc="${arc}"></span></div>
      <h3>${esc(p.title)}</h3>
      <p class="authors">${boldMe(p.authors)}</p>
      <p class="venue">${esc(p.venue)}</p>
      <div class="chips">${p.stats.map(s => `<span class="chip">${esc(s)}</span>`).join("")}</div>
      <p class="summary">${esc(p.summary)}</p>
      ${btns ? `<div class="links">${btns}</div>` : ""}
    </article>`;
  }).join("");

  /* ---------------- PROJECTS ---------------- */
  const TAGS = [["all", "All", "ALL"], ["vision", "Vision", "VISION"], ["genai", "Gen AI", "GEN-AI"], ["optim", "Optimisation", "OPTIM"], ["hardware", "Hardware", "HARDWARE"], ["systems", "Systems & tools", "SYSTEMS"]];
  $("#filters").innerHTML = TAGS.map(([k, pro, arc], i) =>
    `<button class="filter" data-f="${k}" aria-pressed="${i === 0}" data-pro="${pro}" data-arc="${arc}"></button>`).join("");
  function renderCarts(f) {
    const list = D.PROJECTS.filter(p => f === "all" || p.tags.includes(f));
    $("#carts").innerHTML = list.map(p => {
      const tag = p.link ? "a" : "div";
      const href = p.link ? ` href="${esc(p.link)}" target="_blank" rel="noopener"` : "";
      return `<${tag} class="panel cart in-anim"${href} data-score>
        <div class="cart-top">${iconSVG(p.icon, 32)}${p.link ? `<span class="play" data-pro="View code ↗" data-arc="▶ PLAY"></span>` : `<span class="private" data-pro="Private / WIP" data-arc="LOCKED"></span>`}</div>
        <h3>${esc(p.title)}</h3><p>${esc(p.hook)}</p>
        <div class="chips">${p.stack.map(s => `<span class="chip">${esc(s)}</span>`).join("")}</div>
      </${tag}>`;
    }).join("");
    applyLabels();
  }
  $("#filters").addEventListener("click", e => {
    const b = e.target.closest(".filter"); if (!b) return;
    $$(".filter", $("#filters")).forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    beep(520, .05);
    const cards = $$(".cart");
    if (reduced || !cards.length) return renderCarts(b.dataset.f);
    cards.forEach(c => c.classList.add("out"));
    setTimeout(() => renderCarts(b.dataset.f), 180);
  });
  renderCarts("all");

  /* ---------------- OPEN SOURCE ---------------- */
  const OSS = D.OPENSOURCE || [];
  if (!OSS.length) { $("#opensource").remove(); $('.nav a[href="#opensource"]').remove(); }
  $("#ossList").innerHTML = OSS.map(o => `
    <article class="panel oss-card reveal" data-score>
      <div class="oss-head">
        ${iconSVG(o.icon, 40)}
        <div class="oss-title">
          <h3>${esc(o.name)}</h3>
          <p>${esc(o.hook)}</p>
        </div>
        <div class="oss-badges">
          ${o.pypi ? `<span class="chip badge-pypi">PyPI <b data-pypi-ver="${esc(o.pypi)}">v${esc(o.version || "")}</b></span>` : ""}
          ${o.license ? `<span class="chip">${esc(o.license)}</span>` : ""}
        </div>
      </div>
      ${o.pypi ? `<div class="install"><code>pip install ${esc(o.pypi)}</code><button class="copy" data-copy="pip install ${esc(o.pypi)}" aria-label="Copy install command">Copy</button></div>` : ""}
      <ul class="oss-points">${(o.points || []).map(p => `<li>${esc(p)}</li>`).join("")}</ul>
      <div class="chips">${(o.stack || []).map(s => `<span class="chip">${esc(s)}</span>`).join("")}</div>
      <div class="links">
        ${o.github ? `<a class="btn sm" href="${esc(o.github)}" target="_blank" rel="noopener">GitHub</a>` : ""}
        ${o.pypiUrl ? `<a class="btn sm" href="${esc(o.pypiUrl)}" target="_blank" rel="noopener">PyPI</a>` : ""}
      </div>
    </article>`).join("");
  $("#ossList").addEventListener("click", e => {
    const b = e.target.closest(".copy"); if (!b) return;
    const done = () => { b.textContent = "Copied"; setTimeout(() => b.textContent = "Copy", 1500); beep(880, .06); };
    if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.copy).then(done, () => toast(b.dataset.copy));
    else toast(b.dataset.copy);
  });
  // live version from PyPI (falls back to the version in data.js)
  $$("[data-pypi-ver]").forEach(el => {
    fetch(`https://pypi.org/pypi/${encodeURIComponent(el.dataset.pypiVer)}/json`)
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(d => { if (d.info && d.info.version) el.textContent = "v" + d.info.version; })
      .catch(() => {});
  });

  /* ---------------- RECENT (GitHub API) ---------------- */
  const LANG = { Python: "#3572A5", TypeScript: "#3178c6", "Jupyter Notebook": "#DA5B0B", "C++": "#f34b7d", C: "#555555", HTML: "#e34c26", JavaScript: "#f1e05a" };
  const FALLBACK = [
    { name: "JaxForMe", description: "Learning JAX", language: "Jupyter Notebook", pushed_at: "2026-11-27T08:21:51Z" },
    { name: "EEG-Relay", description: "The amp-to-network relay for Net Station", language: "Python", pushed_at: "2026-11-24T05:11:16Z" },
    { name: "SyrecConverter", description: "SyReC circuit converter", language: "Python", pushed_at: "2026-08-01T19:32:44Z" },
    { name: "LLMTrainer", description: "FineTune Studio: train, fine-tune, evaluate and serve LLMs locally", language: "TypeScript", pushed_at: "2026-07-30T16:23:00Z" },
    { name: "OptimZoo", description: "Optimization libraries", language: "Python", pushed_at: "2026-07-29T16:08:42Z" },
    { name: "TorchPthScope", description: "Torch weight analyser", language: "Python", pushed_at: "2026-07-26T22:19:58Z" }
  ];
  function ago(iso) {
    const d = (Date.now() - new Date(iso)) / 864e5;
    if (d < 1) return "today"; if (d < 2) return "yesterday"; if (d < 30) return Math.floor(d) + " days ago";
    if (d < 365) return Math.floor(d / 30) + " mo ago"; return Math.floor(d / 365) + " yr ago";
  }
  function renderRepos(repos, live) {
    $("#recentList").innerHTML = repos.slice(0, 6).map((r, i) => `
      <a class="panel repo reveal in" href="https://github.com/${esc(P.githubUser)}/${esc(r.name)}" target="_blank" rel="noopener" data-score>
        <div class="repo-h"><h3>${esc(r.name)}</h3>${i === 0 && live ? '<span class="live">latest</span>' : ""}</div>
        <p>${esc(r.description || "No description yet.")}</p>
        <div class="repo-meta">${r.language ? `<span><i class="dot" style="background:${LANG[r.language] || "#888"}"></i>${esc(r.language)}</span>` : ""}<span>updated ${ago(r.pushed_at)}</span>${r.stargazers_count ? `<span>★ ${r.stargazers_count}</span>` : ""}</div>
      </a>`).join("");
  }
  renderRepos(FALLBACK, false);
  fetch(`https://api.github.com/users/${P.githubUser}/repos?sort=pushed&per_page=12`)
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(list => {
      const repos = list.filter(r => !r.fork && r.name.toLowerCase() !== P.githubUser.toLowerCase());
      if (repos.length) renderRepos(repos, true);
    }).catch(() => {});

  /* ---------------- ACHIEVEMENTS ---------------- */
  $("#scores").innerHTML = D.ACHIEVEMENTS.map(a => `
    <tr class="row"><td class="rank">${esc(a.rank)}</td><td><span class="nm">${esc(a.name)}</span><span class="dt">${esc(a.detail)}</span></td>
    <td class="sc hide-sm">${String(a.score).padStart(6, "0")}</td></tr>`).join("");

  /* ---------------- CERTS ---------------- */
  if (D.CERTS && D.CERTS.length) {
    $("#certs").hidden = false;
    const issuers = ["All", ...new Set(D.CERTS.map(c => c.issuer))];
    $("#certFilters").innerHTML = issuers.map((x, i) => `<button class="filter" aria-pressed="${i === 0}" data-i="${esc(x)}">${esc(x)}</button>`).join("");
    const draw = f => $("#badges").innerHTML = D.CERTS.filter(c => f === "All" || c.issuer === f).map(c => `
      <div class="panel badge reveal">${iconSVG("star", 32)}<div><h3>${esc(c.name)}</h3><p>${esc(c.issuer)} · ${esc(c.date)}</p>
      ${c.url ? `<a class="btn sm" href="${esc(c.url)}" target="_blank" rel="noopener" style="margin-top:8px">Verify</a>` : ""}</div></div>`).join("");
    $("#certFilters").addEventListener("click", e => {
      const b = e.target.closest(".filter"); if (!b) return;
      $$(".filter", $("#certFilters")).forEach(x => x.setAttribute("aria-pressed", String(x === b)));
      draw(b.dataset.i); $$(".badge").forEach(x => x.classList.add("in"));
    });
    draw("All");
  } else {
    $(".nav-certs").remove();
  }

  /* ---------------- SKILLS ---------------- */
  $("#inventory").innerHTML = Object.entries(D.SKILLS).map(([name, g]) => `
    <div class="panel inv-group reveal">
      <h3>${iconSVG(g.icon, 22)}<span data-pro="${esc(name)}" data-arc="${esc(g.arc)}"></span></h3>
      <div class="slots">${g.items.map(s => `<span class="slot" tabindex="0" title="${esc(s)}">${esc(s)}</span>`).join("")}</div>
    </div>`).join("");

  /* ---------------- CONTACT ---------------- */
  $("#contactBtns").innerHTML = [
    `<a class="btn primary" href="mailto:${esc(P.email)}">✉ ${esc(P.email)}</a>`,
    `<a class="btn" href="${esc(P.linkedin)}" target="_blank" rel="noopener">in LinkedIn</a>`,
    `<a class="btn" href="${esc(P.github)}" target="_blank" rel="noopener">⌂ GitHub</a>`,
    P.cv && `<a class="btn" href="${esc(P.cv)}" download>⬇ Download CV</a>`
  ].filter(Boolean).join("");

  /* ---------------- REVEAL / OBSERVERS ---------------- */
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target;
    if (el.matches(".sec-title")) { if (isArcade() && !reduced) el.classList.add("glitch"); }
    else if (el.matches(".stats")) $$(".bar i", el).forEach(b => b.style.width = b.dataset.w + "%");
    else if (el.matches(".scores")) $$("tr.row", el).forEach((r, i) => setTimeout(() => r.classList.add("in"), reduced ? 0 : i * 140));
    else { el.classList.add("in"); if (el.matches(".badge")) beep(1320, .05); }
    io.unobserve(el);
  }), { threshold: .15 });
  $$(".reveal, .sec-title, .stats, .scores").forEach(el => io.observe(el));

  // active nav link
  const navLinks = $$(".nav a");
  const secIO = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main .section").forEach(s => secIO.observe(s));

  // mobile menu
  $("#menuBtn").addEventListener("click", () => {
    const open = $("#nav").classList.toggle("open");
    $("#menuBtn").setAttribute("aria-expanded", String(open));
  });
  navLinks.forEach(a => a.addEventListener("click", () => { $("#nav").classList.remove("open"); $("#menuBtn").setAttribute("aria-expanded", "false"); }));

  /* ---------------- TOAST ---------------- */
  let toastT;
  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2200); }

  /* ---------------- SOUND ---------------- */
  let soundOn = false, actx;
  function beep(freq, dur) {
    if (!soundOn || !isArcade()) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = "square"; o.frequency.value = freq; g.gain.value = .04;
      g.gain.exponentialRampToValueAtTime(.0001, actx.currentTime + dur);
      o.connect(g).connect(actx.destination); o.start(); o.stop(actx.currentTime + dur);
    } catch (e) {}
  }
  $("#soundBtn").addEventListener("click", () => {
    soundOn = !soundOn;
    $("#soundBtn").textContent = soundOn ? "🔊 ON" : "🔈 OFF";
    $("#soundBtn").setAttribute("aria-pressed", String(soundOn));
    beep(988, .08); setTimeout(() => beep(1319, .12), 90);
  });

  /* ---------------- HUD SCORE ---------------- */
  let score = 0, scrollScore = 0, clickScore = 0, hi = parseInt(store.get("hiscore") || "0", 10) || 0;
  $("#lives").innerHTML = iconSVG("heart", 14) + iconSVG("heart", 14) + iconSVG("heart", 14);
  $("#lives").style.display = "inline-flex"; $("#lives").style.gap = "3px";
  const pad = n => String(Math.min(n, 999999)).padStart(6, "0");
  function updateScore() {
    score = scrollScore + clickScore;
    $("#score").textContent = pad(score);
    if (score > hi) { hi = score; store.set("hiscore", hi); }
    $("#hiscore").textContent = pad(hi);
  }
  addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    scrollScore = Math.max(scrollScore, Math.round((scrollY / Math.max(max, 1)) * 1000) * 10);
    updateScore();
  }, { passive: true });
  document.addEventListener("click", e => {
    const card = e.target.closest("[data-score]");
    if (!card || !isArcade()) return;
    clickScore += 100; updateScore(); beep(1046, .07);
    const f = document.createElement("div"); f.className = "float"; f.textContent = "+100";
    f.style.left = e.clientX + "px"; f.style.top = e.clientY + "px";
    document.body.appendChild(f); setTimeout(() => f.remove(), 900);
  });
  updateScore();

  /* ---------------- COUNTDOWN ---------------- */
  let cd = 9, cdTimer = null;
  new IntersectionObserver(([en]) => {
    clearInterval(cdTimer);
    if (en.isIntersecting && !reduced) cdTimer = setInterval(() => { cd = cd <= 0 ? 9 : cd - 1; $("#countdown").textContent = cd; if (isArcade()) beep(cd ? 440 : 220, .06); }, 1000);
  }).observe($("#contact"));

  /* ---------------- ENTER = PRESS START ---------------- */
  document.addEventListener("keydown", e => {
    if (e.key === "Enter" && scrollY < innerHeight / 2 && document.activeElement === document.body) {
      $("#research").scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    }
  });

  /* =====================================================
     SEARCH & DESTROY (SnD) SWARM — hero canvas
     Initiator (explore, Lévy jumps) · Duelist (fast exploit)
     Controller (local consensus) · Sentinel (refine near best)
     ===================================================== */
  const cv = $("#swarm"), ctx = cv.getContext("2d");
  const ROLE_COL = ["#00e5ff", "#ff4fd8", "#39ff14", "#ffd23f"];
  let W = 0, H = 0, dpr = 1, agents = [], mouse = null, running = true, heroVisible = true, chaos = 0, t0 = performance.now();

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function spawn() {
    const n = W < 700 ? 44 : 96;
    agents = Array.from({ length: n }, (_, i) => {
      const r = i / n;
      return { x: Math.random() * W, y: Math.random() * H, vx: 0, vy: 0,
               role: r < .30 ? 0 : r < .55 ? 1 : r < .80 ? 2 : 3, trail: [] };
    });
  }
  function target(t) {
    if (mouse) return mouse;
    return { x: W / 2 + Math.sin(t * .00031) * W * .34, y: H / 2 + Math.sin(t * .00047 + 1) * H * .3 };
  }
  function levy() { return Math.min(Math.pow(Math.random(), -1 / 1.5), 25); }

  function step(t) {
    const T = target(t);
    for (const a of agents) {
      let ax = 0, ay = 0;
      const dx = T.x - a.x, dy = T.y - a.y, d = Math.hypot(dx, dy) || 1;
      if (a.role === 0) {                       // Initiator: explore
        ax += (Math.random() - .5) * .9; ay += (Math.random() - .5) * .9;
        if (Math.random() < .006) { const ang = Math.random() * 6.283, L = levy() * 9; a.x += Math.cos(ang) * L; a.y += Math.sin(ang) * L; }
      } else if (a.role === 1) {                // Duelist: aggressive exploit
        ax += dx / d * .55 + (Math.random() - .5) * .6; ay += dy / d * .55 + (Math.random() - .5) * .6;
      } else if (a.role === 2) {                // Controller: centroid of 5 nearest
        let near = [];
        for (const b of agents) if (b !== a) {
          const dd = (b.x - a.x) ** 2 + (b.y - a.y) ** 2;
          if (near.length < 5) { near.push([dd, b]); near.sort((p, q) => p[0] - q[0]); }
          else if (dd < near[4][0]) { near[4] = [dd, b]; near.sort((p, q) => p[0] - q[0]); }
        }
        let cx = 0, cy = 0; near.forEach(([, b]) => { cx += b.x; cy += b.y; }); cx /= near.length; cy /= near.length;
        ax += (cx - a.x) * .004 + dx / d * .06; ay += (cy - a.y) * .004 + dy / d * .06;
      } else {                                  // Sentinel: slow refine, orbit near best
        const orbit = d < 60 ? -1 : 1;
        ax += dx / d * .12 * orbit + (-dy / d) * .08; ay += dy / d * .12 * orbit + (dx / d) * .08;
      }
      if (chaos) { ax += (Math.random() - .5) * 3; ay += (Math.random() - .5) * 3; }
      a.vx = (a.vx + ax) * .93; a.vy = (a.vy + ay) * .93;
      const sp = Math.hypot(a.vx, a.vy), max = a.role === 1 ? 6 : 3.2;
      if (sp > max) { a.vx *= max / sp; a.vy *= max / sp; }
      a.x += a.vx; a.y += a.vy;
      if (a.x < 0) a.x += W; if (a.x > W) a.x -= W; if (a.y < 0) a.y += H; if (a.y > H) a.y -= H;
      a.trail.push(a.x, a.y); if (a.trail.length > 12) a.trail.splice(0, 2);
    }
    return T;
  }
  function draw(T, t) {
    ctx.clearRect(0, 0, W, H);
    const arc = isArcade();
    // target crosshair
    ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(T.x, T.y, 14 + Math.sin(t * .004) * 3, 0, 6.283); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(T.x - 22, T.y); ctx.lineTo(T.x + 22, T.y); ctx.moveTo(T.x, T.y - 22); ctx.lineTo(T.x, T.y + 22); ctx.stroke();
    for (const a of agents) {
      const col = chaos ? `hsl(${(t * .3 + a.x) % 360},100%,60%)` : ROLE_COL[a.role];
      if (!arc && a.trail.length > 3) {
        ctx.strokeStyle = col; ctx.globalAlpha = .18; ctx.beginPath(); ctx.moveTo(a.trail[0], a.trail[1]);
        for (let i = 2; i < a.trail.length; i += 2) {
          if (Math.abs(a.trail[i] - a.trail[i - 2]) > 50 || Math.abs(a.trail[i + 1] - a.trail[i - 1]) > 50) ctx.moveTo(a.trail[i], a.trail[i + 1]);
          else ctx.lineTo(a.trail[i], a.trail[i + 1]);
        }
        ctx.stroke(); ctx.globalAlpha = 1;
      }
      ctx.fillStyle = col; ctx.globalAlpha = .9;
      if (arc) ctx.fillRect(Math.round(a.x) - 2, Math.round(a.y) - 2, 4, 4);
      else { ctx.beginPath(); ctx.arc(a.x, a.y, 2, 0, 6.283); ctx.fill(); }
      ctx.globalAlpha = 1;
    }
  }
  function loop(t) {
    if (running && heroVisible && !document.hidden) { const T = step(t); draw(T, t); }
    if (chaos && t - chaos > 5000) chaos = 0;
    requestAnimationFrame(loop);
  }
  resize(); spawn();
  addEventListener("resize", () => { const oldW = W; resize(); if (Math.abs(oldW - W) > 200) spawn(); });
  const hero = $(".hero");
  hero.addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); mouse = { x: e.clientX - r.left, y: e.clientY - r.top }; });
  hero.addEventListener("pointerleave", () => mouse = null);
  hero.addEventListener("click", e => { if (e.target.closest("a,button")) return; spawn(); beep(220, .1); });
  new IntersectionObserver(([en]) => heroVisible = en.isIntersecting).observe(hero);
  if (reduced) { for (let i = 0; i < 120; i++) step(t0 + i * 16); draw(target(t0), t0); running = false; }
  requestAnimationFrame(loop);

  /* ---------------- KONAMI ---------------- */
  const KON = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let kp = 0;
  document.addEventListener("keydown", e => {
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    kp = k === KON[kp] ? kp + 1 : (k === KON[0] ? 1 : 0);
    if (kp === KON.length) {
      kp = 0; chaos = performance.now();
      if (!isArcade()) setMode(true, false);
      toast("+30 LIVES · CHEAT ACTIVATED");
      clickScore += 3000; updateScore();
      [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => beep(f, .1), i * 100));
    }
  });

  /* ---------------- INIT ---------------- */
  const qMode = new URLSearchParams(location.search).get("mode");   // ?mode=arcade or ?mode=pro
  setMode(qMode ? qMode === "arcade" : store.get("mode") === "arcade", false);
})();
