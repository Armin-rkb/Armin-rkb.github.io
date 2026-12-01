(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pageZoom = () => parseFloat(getComputedStyle(document.documentElement).zoom) || 1;

  /* ---------- Language: English is in the HTML, Dutch comes from i18n.js ---------- */
  let lang = detectLang();
  const S = () => STR[lang];
  // a project's field in the current language (Dutch overrides live in PROJECTS_NL)
  const T = (p, field) => (lang === "nl" && PROJECTS_NL[p.title]?.[field]) || p[field];
  const L = (v) => (typeof v === "string" ? v : v[lang]);

  function applyStatic() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => {
      if (el._en == null) el._en = el.innerHTML;
      el.innerHTML = lang === "nl" ? NL[el.dataset.i18n] ?? el._en : el._en;
    });
    $$("[data-i18n-attr]").forEach((el) => {
      el._enAttr ??= {};
      for (const pair of el.dataset.i18nAttr.split(";")) {
        const [attr, key] = pair.split(":");
        if (el._enAttr[attr] == null) el._enAttr[attr] = el.getAttribute(attr);
        el.setAttribute(attr, lang === "nl" ? NL[key] ?? el._enAttr[attr] : el._enAttr[attr]);
      }
    });
    const desc = $('meta[name="description"]');
    desc._en ??= desc.content;
    desc.content = lang === "nl" ? NL["meta.desc"] : desc._en;
    $$(".lang-btn [data-l]").forEach((s) => s.classList.toggle("on", s.dataset.l === lang));
    $(".lang-btn").dataset.lang = lang;
    fillBands();
  }
  // marquee bands: applyStatic leaves one copy of the text; repeat it so the loop is seamless
  function fillBands() {
    $$(".band .track").forEach((t) => {
      const unit = t.dataset.i18n ? t.innerHTML : (t._unit ??= t.innerHTML);
      t.innerHTML = Array(4).fill(`<span>${unit}&nbsp;</span>`).join("");
    });
  }
  // "a man of many colors": every letter gets its own colour from the photo's palette
  const TAG_COLORS = ["#e0457b", "#1f9e62", "#e39b12", "#3b74c4", "#d4652a", "#8a5cd6", "#14a39a"];
  function paintTag() {
    const tag = $(".tag");
    if (!tag) return;
    const text = tag.textContent;
    let k = 0;
    tag.innerHTML = `<span class="sr-only">${text}</span>` + text.split(" ").map((word) => `<span class="word" aria-hidden="true">${[...word].map((ch) =>
      `<span class="lt" style="color:${TAG_COLORS[k++ % TAG_COLORS.length]}">${ch}</span>`).join("")}</span>`).join(" ");
  }
  applyStatic();
  paintTag();

  /* ---------- Starfield: flies toward you, tilts with the mouse, speeds up on scroll ---------- */
  const canvas = $("#stars");
  const ctx = canvas.getContext("2d");
  const COLORS = ["#ffffff", "#7ef2c4", "#ff8fc8", "#ffb35c", "#6fa8ff"];
  let w, h, dpr, stars = [];
  let speed = 0.6, targetSpeed = 0.6, warp = 0;
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

  function resize() {
    dpr = Math.min((devicePixelRatio || 1) * pageZoom(), 3);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(700, (w * h) / 2200));
    stars = Array.from({ length: count }, newStar);
  }
  function newStar(_, i, z) {
    return {
      x: (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * 2,
      z: z ?? Math.random(), pz: 0,
      c: Math.random() < 0.85 ? COLORS[0] : COLORS[1 + ((Math.random() * 4) | 0)],
    };
  }
  function frame() {
    speed += (targetSpeed + warp - speed) * 0.06;
    warp *= 0.985;
    mouse.x += (mouse.tx - mouse.x) * 0.05;
    mouse.y += (mouse.ty - mouse.y) * 0.05;
    ctx.fillStyle = warp > 1 ? "rgba(7,6,13,.25)" : "#07060d";
    ctx.fillRect(0, 0, w, h);
    const cx = w / 2 - mouse.x * 40, cy = h / 2 - mouse.y * 40;
    const scale = Math.max(w, h) * 0.5;
    for (const s of stars) {
      s.pz = s.z;
      s.z -= 0.0025 * speed;
      if (s.z <= 0.02) { Object.assign(s, newStar(0, 0, 1)); s.pz = 1; continue; }
      const sx = cx + (s.x / s.z) * scale, sy = cy + (s.y / s.z) * scale;
      const px = cx + (s.x / s.pz) * scale, py = cy + (s.y / s.pz) * scale;
      if (sx < -50 || sx > w + 50 || sy < -50 || sy > h + 50) { Object.assign(s, newStar(0, 0, 1)); continue; }
      const a = Math.min(1, (1 - s.z) * 1.4);
      ctx.globalAlpha = a;
      ctx.strokeStyle = s.c;
      ctx.lineWidth = Math.max(0.5, (1 - s.z) * 2.4);
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(sx, sy); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    if (heroVisible) requestAnimationFrame(frame); else running = false;
  }
  let heroVisible = true, running = false;
  function start() { if (!running && !reduced) { running = true; requestAnimationFrame(frame); } }
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; if (heroVisible) start(); }).observe($(".hero"));
  addEventListener("resize", resize);
  addEventListener("pointermove", (e) => { mouse.tx = e.clientX / innerWidth - 0.5; mouse.ty = e.clientY / innerHeight - 0.5; });
  resize();
  if (reduced) { speed = 0; frame(); } else start();

  /* ---------- Hero title: letters rise in one by one ---------- */
  let delay = 0.15;
  $$(".split").forEach((el) => {
    const text = el.textContent;
    el.textContent = "";
    const plain = document.createElement("span");
    plain.className = "sr-only";
    plain.textContent = text.endsWith(" ") ? text : text + " ";
    el.appendChild(plain);
    for (const ch of text) {
      const span = document.createElement("span");
      span.className = "ch";
      span.setAttribute("aria-hidden", "true");
      span.textContent = ch === " " ? " " : ch;
      span.style.animationDelay = `${delay}s`;
      delay += 0.035;
      el.appendChild(span);
    }
  });
  // one gradient runs across every coloured letter (Karimi, then Birgani): each letter shows its own slice
  {
    const chars = $$(".split.grad .ch"), n = chars.length;
    chars.forEach((c, i) => {
      c.style.setProperty("--gw", `${n * 100}%`);
      c.style.setProperty("--gx", `${n > 1 ? (i / (n - 1)) * 100 : 0}%`);
    });
  }

  /* ---------- Wavy rainbow underline under the name: flat at the start, bigger waves toward the end, flowing ---------- */
  const wave = $(".name-wave path");
  // waveBoost: 0 normally; the Konami code sets it to 1 and it eases back to 0
  let waveBoost = 0, wavePhase = 0;
  function wavePath(phase, boost = 0) {
    const W = 400, mid = 12, lam = 34;
    let d = "";
    for (let x = 0; x <= W; x += 2) {
      // normal: flat at the start, wavier toward the end; boosted: big waves all along the line
      const amp = 9 * Math.pow(x / W, 1.8) * (1 + boost * 0.6) + boost * 7;
      d += `${x ? " L" : "M"}${x},${(mid + amp * Math.sin((2 * Math.PI * x) / lam - phase)).toFixed(2)}`;
    }
    return d;
  }
  wave.setAttribute("d", wavePath(0));
  if (!reduced) {
    let last = performance.now();
    (function flow(t) {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      if (heroVisible && !document.hidden) {
        wavePhase += dt * (3.2 + waveBoost * 22);     // speeds up with the warp
        waveBoost = Math.max(0, waveBoost - dt * 0.45); // and settles back in about two seconds
        wave.setAttribute("d", wavePath(wavePhase, waveBoost * waveBoost * (3 - 2 * waveBoost)));
      }
      requestAnimationFrame(flow);
    })(last);
  }

  /* ---------- Typed role line ---------- */
  const typed = $(".typed");
  let r = 0, i = 0, del = false;
  const sizeRole = () => {
    const longest = S().roles.reduce((a, b) => (b.length > a.length ? b : a));
    $(".role-size").textContent = `${$("[data-i18n='hero.role']").textContent} ${longest}_`;
  };
  const resetTyped = () => { r = 0; i = 0; del = false; sizeRole(); if (reduced) typed.textContent = S().roles[0]; };
  sizeRole();
  if (reduced) resetTyped();
  else {
    (function tick() {
      const roles = S().roles;
      const word = roles[r % roles.length];
      typed.textContent = word.slice(0, i);
      if (!del && i === word.length) { del = true; return setTimeout(tick, 1800); }
      if (del && i === 0) { del = false; r = (r + 1) % roles.length; }
      i += del ? -1 : 1;
      setTimeout(tick, del ? 28 : 60 + Math.random() * 50);
    })();
  }

  /* ---------- Projects ---------- */
  const grid = $("#grid");
  const small = (src) => src.replace("assets/", "assets/thumbs/");
  const thumbOf = (p) => (p.video ? `https://i.ytimg.com/vi/${p.video}/hqdefault.jpg` : small(p.image));
  let filter = "all";
  function renderProjects(revealNow = false) {
    grid.replaceChildren();
    PROJECTS.forEach((p, idx) => {
      const card = document.createElement("button");
      card.className = "card" + (p.featured ? " featured" : "") + (revealNow ? " pop" : "");
      card.dataset.kind = p.kind;
      card.dataset.idx = idx;
      card.style.setProperty("--d", revealNow ? "0s" : `${(idx % 3) * 0.08}s`);
      card.innerHTML = `
        <div class="thumb">
          <img src="${thumbOf(p)}" alt="" loading="lazy" decoding="async" width="640" height="360" />
          <span class="badge">${S().kind[p.kind]}</span>
          ${p.video ? '<span class="play" aria-hidden="true"></span>' : ""}
        </div>
        <div class="card-body">
          <h3>${T(p, "title")}<span class="sr-only">, ${S().openDetails}</span></h3>
          <p class="sub">${p.company ? p.company + " · " : ""}${T(p, "genre")}</p>
          <div class="tags">${[T(p, "engine"), p.language].filter(Boolean).map((t) => `<span>${t}</span>`).join("")}${T(p, "time") ? `<span>${T(p, "time")}</span>` : ""}</div>
        </div>`;
      card.classList.toggle("hide", filter !== "all" && p.kind !== filter);
      grid.appendChild(card);
    });
  }
  renderProjects();

  // 3D tilt and a light that follows the pointer
  if (!reduced && matchMedia("(hover: hover)").matches) {
    grid.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.setProperty("--ry", `${(x - 0.5) * 10}deg`);
      card.style.setProperty("--rx", `${(0.5 - y) * 10}deg`);
      card.style.setProperty("--mx", `${x * 100}%`);
      card.style.setProperty("--my", `${y * 100}%`);
    });
    grid.addEventListener("pointerout", (e) => {
      const card = e.target.closest(".card");
      if (card && !card.contains(e.relatedTarget)) { card.style.setProperty("--rx", "0deg"); card.style.setProperty("--ry", "0deg"); }
    });
  }

  // Filters
  $$(".chip").forEach((chip) => chip.addEventListener("click", () => {
    $$(".chip").forEach((c) => { c.classList.toggle("active", c === chip); c.setAttribute("aria-selected", c === chip); });
    const f = (filter = chip.dataset.filter);
    let n = 0;
    $$(".card").forEach((card) => {
      const show = f === "all" || card.dataset.kind === f;
      card.classList.toggle("hide", !show);
      card.classList.remove("pop");
      if (show) { card.style.setProperty("--d", `${n++ * 0.05}s`); void card.offsetWidth; card.classList.add("pop"); }
    });
  }));

  // Detail dialog
  const modal = $("#modal");
  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (card) openProject(PROJECTS[card.dataset.idx]);
  });
  function openProject(p) {
    const title = T(p, "title"), media = $(".m-media", modal);
    if (p.video) {
      media.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${p.video}?autoplay=1&rel=0" title="${title} video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    } else {
      const imgs = p.gallery || [p.image];
      media.innerHTML = `<img class="m-main" src="${imgs[0]}" alt="${S().imageOf(title, 1)}" />` + (imgs.length > 1
        ? `<div class="m-thumbs">${imgs.map((src, i) => `<button class="${i ? "" : "on"}" data-src="${src}" aria-label="${S().imageOf(title, i + 1)}"><img src="${small(src)}" alt="" loading="lazy" /></button>`).join("")}</div>`
        : "");
    }
    $(".m-kind", modal).textContent = S().kindLong[p.kind];
    $("#m-title").textContent = title;
    const f = S().facts;
    const facts = [[f.role, T(p, "role")], [f.company, p.company], [f.genre, T(p, "genre")], [f.platform, T(p, "platform")],
      [f.engine, T(p, "engine")], [f.language, p.language], [f.team, T(p, "team")], [f.time, T(p, "time")], [f.status, T(p, "status")]];
    $(".m-facts", modal).innerHTML = facts.filter(([, v]) => v).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
    $(".m-points", modal).innerHTML = T(p, "points").map((t) => `<li>${t}</li>`).join("");
    let linkText = "";
    if (p.link) linkText = T(p, "linkText") || p.link.text || (p.link.label === "GitHub" ? S().github : S().playOn(p.link.label));
    $(".m-link", modal).innerHTML = p.link ? `<a class="btn primary" href="${p.link.href}" target="_blank" rel="noopener">${linkText}</a>` : "";
    modal.showModal();
  }
  modal.addEventListener("click", (e) => {
    const b = e.target.closest(".m-thumbs button");
    if (!b) return;
    $(".m-main", modal).src = b.dataset.src;
    $(".m-main", modal).alt = b.getAttribute("aria-label");
    $$(".m-thumbs button", modal).forEach((x) => x.classList.toggle("on", x === b));
  });
  const closeModal = () => modal.close();
  $(".close", modal).addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  modal.addEventListener("close", () => { $(".m-media", modal).innerHTML = ""; });

  /* ---------- Skills ---------- */
  const renderSkills = () => {
    $("#skills").innerHTML = SKILLS.map((g) =>
      `<div class="skill-group" style="--n:${g.items.reduce((sum, it) => sum + L(it).length + 6, 0)}"><h3>${g[lang]}</h3><ul>${g.items.map((s, i) => `<li style="--d:${i * 0.06}s">${L(s)}</li>`).join("")}</ul></div>`).join("");
  };
  renderSkills();

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add(e.target.classList.contains("card") ? "pop" : "in");
    io.unobserve(e.target);
  }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal, .card").forEach((el) => io.observe(el));
  $$(".hero .reveal").forEach((el, i) => el.style.setProperty("--d", `${0.5 + i * 0.12}s`));

  /* ---------- Counters ---------- */
  const countIO = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    countIO.unobserve(e.target);
    const end = +e.target.dataset.count, t0 = performance.now(), dur = reduced ? 1 : 1400;
    (function step(t) {
      const k = Math.min(1, (t - t0) / dur);
      e.target.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }), { threshold: 0.6 });
  $$("[data-count]").forEach((el) => countIO.observe(el));

  /* ---------- Scroll: progress bar, nav state, timeline fill, active link ---------- */
  const nav = $(".nav"), bar = $(".progress"), timeline = $(".timeline");
  const hero = $(".hero"), ghosts = $$(".bigword"), zoneEl = $(".color-zone");
  const sections = $$("main section[id]");
  function onScroll() {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight, vh = innerHeight;
    // read everything first
    const tr = timeline.getBoundingClientRect();
    const ghostRects = reduced ? [] : ghosts.map((g) => g.parentElement.getBoundingClientRect());
    const zr = reduced ? null : zoneEl.getBoundingClientRect();
    let current = "";
    for (const s of sections) if (s.getBoundingClientRect().top < vh * 0.4) current = s.id;
    // then write
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    nav.classList.toggle("scrolled", y > 30);
    targetSpeed = 0.6 + Math.min(y / 200, 6);
    timeline.style.setProperty("--fill", Math.max(0, Math.min(1, (vh * 0.7 - tr.top) / tr.height)));
    if (!reduced) {
      if (y < vh * 1.5) hero.style.setProperty("--sy", y);
      ghosts.forEach((g, k) => {
        const r = ghostRects[k];
        if (r.bottom < 0 || r.top > vh) return;
        g.style.setProperty("--shift", ((r.top - vh / 2) * (k % 2 ? 0.35 : -0.35)).toFixed(1));
      });
      zoneEl.style.setProperty("--open", Math.max(0, Math.min(1, (vh - zr.top) / (vh * 0.75))).toFixed(3));
    }
    if (current !== onScroll.last) {
      onScroll.last = current;
      $$(".links a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
    }
  }
  let scrollQueued = false;
  const queueScroll = () => { if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(() => { scrollQueued = false; onScroll(); }); } };
  addEventListener("scroll", queueScroll, { passive: true });
  addEventListener("resize", queueScroll);
  onScroll();

  /* ---------- Mobile menu ---------- */
  const menuBtn = $(".menu-btn"), links = $(".links");
  menuBtn.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "";
  });
  links.addEventListener("click", (e) => {
    if (e.target.tagName === "A") { links.classList.remove("open"); menuBtn.setAttribute("aria-expanded", false); document.body.style.overflow = ""; }
  });

  /* ---------- Button spotlight ---------- */
  document.addEventListener("pointermove", (e) => {
    const b = e.target.closest?.(".btn");
    if (!b) return;
    const r = b.getBoundingClientRect();
    b.style.setProperty("--x", `${e.clientX - r.left}px`);
    b.style.setProperty("--y", `${e.clientY - r.top}px`);
  });

  /* ---------- Copy email ---------- */
  const toast = $(".toast");
  const showToast = (msg) => { toast.textContent = msg; toast.classList.add("show"); clearTimeout(showToast.t); showToast.t = setTimeout(() => toast.classList.remove("show"), 2200); };
  $(".copy").addEventListener("click", async (e) => {
    const email = e.currentTarget.dataset.email;
    try { await navigator.clipboard.writeText(email); showToast(S().copied); }
    catch { location.href = "mailto:" + email; }
  });

  /* ---------- Konami code: hyperspace ---------- */
  const code = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let pos = 0;
  addEventListener("keydown", (e) => {
    pos = e.key.toLowerCase() === code[pos].toLowerCase() ? pos + 1 : (e.key === code[0] ? 1 : 0);
    if (pos === code.length) {
      pos = 0; warp = 40; waveBoost = 1;
      document.body.classList.add("warp");
      setTimeout(() => document.body.classList.remove("warp"), 1600);
      scrollTo({ top: 0 }); showToast(S().konami);
      if (!running) { reduced || start(); }
    }
  });

  $("#year").textContent = new Date().getFullYear();

  /* ---------- Paint drips from the About room into Contact ---------- */
  const PAINT = ["#f6bfd2", "#b5e6c0", "#3fae5a", "#f4e1c6", "#9fe0d0", "#d9804a", "#f5b52e", "#4f86c6"];
  const drips = $(".drips");
  const DRIPS = [[7, 18, 70], [13, 26, 150], [21, 14, 56], [30, 30, 190], [41, 18, 96], [52, 24, 130], [61, 14, 64], [70, 32, 210], [80, 20, 110], [89, 16, 78]];
  drips.innerHTML = DRIPS.map(([x, w, h], k) =>
    `<span style="--x:${x}%;--w:${w}px;--h:${h}px;--c:${PAINT[(k * 3) % PAINT.length]};--d:${(k % 5) * 0.12}s"></span>`).join("");
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { drips.classList.add("in"); o.disconnect(); } }, { rootMargin: "0px 0px -15% 0px" }).observe(drips);

  /* ---------- Contact: click anywhere to splat paint ---------- */
  const splats = $(".splats"), contact = $("#contact");
  function blobPath(n = 22) {
    const pts = Array.from({ length: n }, (_, k) => {
      const a = (k / n) * Math.PI * 2 + (Math.random() - 0.5) * 0.2;
      const r = k % 2 ? 26 + Math.random() * 8 : 38 + Math.random() * (Math.random() < 0.25 ? 26 : 12);
      return [50 + Math.cos(a) * r, 50 + Math.sin(a) * r];
    });
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let d = `M${mid(pts[n - 1], pts[0]).join(",")}`;
    pts.forEach((p, k) => { d += ` Q${p.join(",")} ${mid(p, pts[(k + 1) % n]).join(",")}`; });
    return d + "Z";
  }
  const splatScale = () => Math.max(0.45, Math.min(1, splats.clientWidth / 1100));
  function splat(x, y, size = (90 + Math.random() * 110) * splatScale()) {
    const el = document.createElement("div");
    el.className = "splat";
    el.style.cssText = `left:${x}px;top:${y}px;--size:${size}px;--c:${PAINT[(Math.random() * PAINT.length) | 0]};--rot:${(Math.random() * 360) | 0}deg`;
    const drops = Array.from({ length: 4 + ((Math.random() * 4) | 0) }, () => {
      const a = Math.random() * Math.PI * 2, r = 58 + Math.random() * 26;
      return `<circle cx="${50 + Math.cos(a) * r}" cy="${50 + Math.sin(a) * r}" r="${2 + Math.random() * 5}" fill="currentColor"/>`;
    }).join("");
    el.innerHTML = `<svg viewBox="0 0 100 100"><path d="${blobPath()}" fill="currentColor"/>${drops}</svg>`;
    splats.appendChild(el);
    while (splats.children.length > 40) splats.firstChild.remove();
    setTimeout(() => el.classList.add("fade"), 7000);
    setTimeout(() => el.remove(), 8400);
  }
  // the splat area is the full screen width, wider than the content column, so listen on the page
  document.addEventListener("click", (e) => {
    if (e.target.closest("a, button, dialog, .nav")) return;
    const r = splats.getBoundingClientRect(), z = pageZoom();
    if (e.clientY < r.top || e.clientY > r.bottom) return;
    splat((e.clientX - r.left) / z, (e.clientY - r.top) / z);
  });
  // a few splats land on their own the first time Contact comes into view
  new IntersectionObserver(([e], o) => {
    if (!e.isIntersecting) return;
    o.disconnect();
    const w = splats.clientWidth, h = splats.clientHeight, k0 = splatScale();
    // keep the automatic splats out at the edges, clear of the heading and links
    const spots = w < 700 ? [[0.02, 0.3], [0.98, 0.5], [0.02, 0.92], [0.98, 0.96]] : [[0.1, 0.3], [0.9, 0.42], [0.12, 0.8], [0.88, 0.84]];
    spots.forEach(([fx, fy], k) =>
      setTimeout(() => splat(w * fx, h * fy, (120 + k * 20) * k0), 250 + k * 260));
  }, { threshold: 0.35 }).observe(contact);

  /* ---------- Palette swatches: repaint the About room ---------- */
  const zone = $(".color-zone");
  $$(".swatches button").forEach((sw) => sw.addEventListener("click", async () => {
    const hex = sw.dataset.hex;
    zone.style.setProperty("--tint", hex);
    drips.style.setProperty("--tint", hex);
    $$(".swatches button").forEach((b) => b.classList.toggle("on", b === sw));
    try { await navigator.clipboard.writeText(hex); } catch {}
    showToast(S().swatch(hex));
  }));

  /* ---------- EN / NL switch ---------- */
  $(".lang-btn").addEventListener("click", (e) => {
    const btn = e.currentTarget;
    btn.classList.remove("flip"); void btn.offsetWidth; btn.classList.add("flip");
    lang = lang === "nl" ? "en" : "nl";
    try { localStorage.setItem("lang", lang); } catch {}
    if (modal.open) modal.close();
    applyStatic();
    paintTag();
    renderProjects(true);
    renderSkills();
    resetTyped();
  });
})();
