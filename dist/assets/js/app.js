(function () {
  "use strict";

  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const data = window.portfolioData;

  const escapeHtml = (value) => String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

  const pad = (n) => String(n).padStart(2, "0");
  const tags = (items) => `<div class="tag-list">${items.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}</div>`;

  /* ---------- Theme ---------- */
  function setupTheme() {
    const button = document.querySelector("[data-theme-toggle]");
    const sync = () => {
      const dark = root.dataset.theme === "dark";
      if (button) {
        button.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
        button.setAttribute("aria-pressed", String(dark));
      }
      const meta = document.querySelectorAll('meta[name="theme-color"]');
      meta.forEach((m) => { m.setAttribute("content", dark ? "#0b0c0b" : "#f2eee5"); m.removeAttribute("media"); });
    };
    sync();
    if (!button) return;

    button.addEventListener("click", (event) => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      const apply = () => {
        root.dataset.theme = next;
        try { localStorage.setItem("theme", next); } catch (e) { /* storage unavailable */ }
        sync();
        window.dispatchEvent(new Event("themechange"));
      };

      if (!document.startViewTransition || reduceMotion) { apply(); return; }
      const rect = button.getBoundingClientRect();
      const x = event.clientX || rect.left + rect.width / 2;
      const y = event.clientY || rect.top + rect.height / 2;
      const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      const transition = document.startViewTransition(apply);
      transition.ready.then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 650, easing: "cubic-bezier(.7,0,.2,1)", pseudoElement: "::view-transition-new(root)" }
        );
      }).catch(() => {});
    });
  }

  /* ---------- Rendering ---------- */
  // Text written as "[PLACEHOLDER: ...]" in content.js is shown in a marked style so it is easy to spot.
  const isPlaceholder = (value) => typeof value === "string" && value.startsWith("[PLACEHOLDER");
  const text = (value) => isPlaceholder(value) ? `<span class="ph">${escapeHtml(value)}</span>` : escapeHtml(value);

  function mediaSlot(item, variant = "") {
    const cls = `media-slot${variant ? ` media-${variant}` : ""}`;
    if (item.media && item.media.src) {
      return `<figure class="${cls}"><img src="${escapeHtml(item.media.src)}" alt="${escapeHtml(item.media.alt || item.mediaAlt || "")}" loading="lazy" decoding="async" /></figure>`;
    }
    return `<figure class="${cls}"><div class="media-placeholder" role="img" aria-label="${escapeHtml(item.mediaAlt || "Image coming soon")}"><span>${escapeHtml(item.mediaPlaceholder || "[PLACEHOLDER: image]")}</span></div></figure>`;
  }

  function projectCard(project, index) {
    const links = [
      project.caseStudy ? `<a class="case" href="${escapeHtml(project.caseStudy)}">Read case study <span>→</span></a>` : "",
      project.live ? `<a class="live" href="${escapeHtml(project.live)}" target="_blank" rel="noreferrer"><i aria-hidden="true"></i>Live demo <span>↗</span></a>` : "",
      !project.live && project.livePlaceholder ? `<span class="ph">${escapeHtml(project.livePlaceholder)}</span>` : "",
      project.github ? `<a href="${escapeHtml(project.github)}" target="_blank" rel="noreferrer">GitHub <span>↗</span></a>` : "",
    ].join("");
    const highlights = project.highlights?.length
      ? `<ul class="project-highlights">${project.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`
      : "";

    return `<article class="project-card reveal" data-category="${escapeHtml(project.category)}" style="--i:${index}">
      <div class="project-card-top"><span class="project-no">P/${pad(index + 1)}</span>${project.client ? `<span class="client-tag">Client project</span>` : ""}<span class="project-category"><i class="dot dot-${escapeHtml(project.category)}"></i>${escapeHtml(project.categoryLabel)}</span></div>
      ${mediaSlot(project)}
      <h3>${escapeHtml(project.title)}</h3>
      <p class="project-date">${escapeHtml(project.date)}</p>
      <p class="project-desc">${escapeHtml(project.description)}</p>
      ${highlights}
      ${tags(project.technologies)}
      <div class="project-links">${links}</div>
    </article>`;
  }

  function clientCard(item, index) {
    const store = item.playStore
      ? (isPlaceholder(item.playStore) ? `<span class="ph">${escapeHtml(item.playStore)}</span>` : `<a href="${escapeHtml(item.playStore)}" target="_blank" rel="noreferrer">Play Store <span>↗</span></a>`)
      : "";
    return `<article class="client-card reveal" style="--i:${index}">
      ${mediaSlot(item, "phone")}
      <div class="client-body">
        <p class="client-meta">C/${pad(index + 1)} · ${escapeHtml(item.client)}</p>
        <h3>${text(item.title)}</h3>
        <dl class="client-facts">
          <div><dt>Need</dt><dd>${text(item.need)}</dd></div>
          <div><dt>Built</dt><dd>${text(item.built)}</dd></div>
          <div><dt>Delivered</dt><dd>${text(item.delivered)}</dd></div>
        </dl>
        <figure class="client-quote"><div class="review-stars" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“${escapeHtml(item.quote)}”</blockquote><figcaption>Fiverr review</figcaption></figure>
        <div class="project-links">${store}</div>
      </div>
    </article>`;
  }

  function renderHome() {
    const expertise = document.querySelector("#expertise-grid");
    if (expertise) {
      expertise.innerHTML = data.expertise.map((item) => `<article class="expertise-row reveal"><span class="expertise-no">${escapeHtml(item.number)}</span><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p>${tags(item.skills)}</article>`).join("");
    }

    const featured = document.querySelector("#featured-projects");
    if (featured) featured.innerHTML = data.projects.filter((project) => project.featured).map(projectCard).join("");

    const client = data.clientWork;
    const trust = document.querySelector("#client-trust");
    if (trust && client) trust.innerHTML = client.trustLine.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    const clientGrid = document.querySelector("#client-cases");
    if (clientGrid && client) clientGrid.innerHTML = client.cases.map(clientCard).join("");

    const experience = document.querySelector("#experience-list");
    if (experience) {
      experience.innerHTML = data.experience.map((item) => {
        const body = item.bullets ? `<ul class="timeline-bullets">${item.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : `<p>${escapeHtml(item.description)}</p>`;
        return `<article class="timeline-item"><time>${escapeHtml(item.date)}</time><div><h4>${escapeHtml(item.title)}</h4><p class="org">${escapeHtml(item.organization)}</p>${body}</div></article>`;
      }).join("");
    }

    const education = document.querySelector("#education-list");
    if (education) {
      education.innerHTML = data.education.map((item) => `<article class="timeline-item compact"><time>${escapeHtml(item.date)}</time><div><h4>${escapeHtml(item.title)}</h4><p class="org">${escapeHtml(item.organization)}</p><p class="detail">${escapeHtml(item.detail)}</p>${item.notes ? item.notes.map((n) => `<p class="note">${escapeHtml(n)}</p>`).join("") : ""}</div></article>`).join("");
    }

    const freelance = data.freelance;
    const hireStats = document.querySelector("#hire-stats");
    if (hireStats && freelance) {
      hireStats.innerHTML = freelance.stats.map((stat) => `<div class="hire-stat"><dt>${escapeHtml(stat.label)}</dt><dd>${escapeHtml(stat.value)}${stat.suffix ? `<span aria-hidden="true">${escapeHtml(stat.suffix)}</span>` : ""}</dd></div>`).join("");
    }
    const hireServices = document.querySelector("#hire-services");
    if (hireServices && freelance) {
      hireServices.innerHTML = freelance.services.map((item, i) => `<article class="service-card reveal" style="--i:${i}"><div class="service-top"><span class="service-no">${escapeHtml(item.number)}</span><span class="service-arrow" aria-hidden="true">↗</span></div><h3>${escapeHtml(item.title)}</h3><p class="service-offer">${escapeHtml(item.offer)}</p><p>${escapeHtml(item.description)}</p>${tags(item.skills)}</article>`).join("")
        + (freelance.terms ? `<p class="service-extra reveal">${escapeHtml(freelance.terms)}</p>` : "");
    }
    const hireReview = document.querySelector("#hire-review");
    if (hireReview && freelance?.review) {
      hireReview.innerHTML = `<div class="review-stars" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“${escapeHtml(freelance.review.quote)}”</blockquote><figcaption>Fiverr client · ${escapeHtml(freelance.review.country)}</figcaption>`;
    }
    const gigs = document.querySelector("#gig-list");
    if (gigs && freelance?.gigs) {
      gigs.innerHTML = freelance.gigs.map((gig, i) => {
        const action = gig.url
          ? `<a class="gig-order" href="${escapeHtml(gig.url)}" target="_blank" rel="noreferrer">Order on Fiverr <span aria-hidden="true">↗</span></a>`
          : `<a class="gig-order" href="#contact">Email me to order <span aria-hidden="true">→</span></a>${gig.urlPlaceholder ? `<span class="ph">${escapeHtml(gig.urlPlaceholder)}</span>` : ""}`;
        return `<article class="gig-card reveal" style="--i:${i}"><div class="gig-top"><span class="gig-no">G/${pad(i + 1)}</span><span class="gig-tag">${escapeHtml(gig.tag)}</span></div><h3>${escapeHtml(gig.title)}</h3><p>${escapeHtml(gig.description)}</p><p class="gig-price">Pricing discussed per project</p><div class="gig-actions">${action}</div></article>`;
      }).join("");
    }

    const skills = document.querySelector("#skills-grid");
    if (skills) skills.innerHTML = data.skillGroups.map((group, i) => `<article class="skill-group reveal" style="--i:${i}"><div class="skill-head"><h3>${escapeHtml(group.title)}</h3><span>${pad(group.items.length)}</span></div>${tags(group.items)}</article>`).join("");

    const ticker = document.querySelector("[data-ticker]");
    if (ticker && data.ticker) {
      const row = data.ticker.map((s) => `<span>${escapeHtml(s)}</span>`).join("");
      ticker.innerHTML = `<div>${row}</div><div>${row}</div>`;
    }
  }

  // Shows "Book a call" links only once a booking URL is set in content.js.
  function setupBooking() {
    const url = data?.freelance?.bookingUrl;
    document.querySelectorAll("[data-booking]").forEach((link) => {
      if (url) { link.href = url; link.hidden = false; } else { link.hidden = true; }
    });
  }

  function renderProjects() {
    const grid = document.querySelector("#all-projects");
    const count = document.querySelector("#project-count");
    const filterGroup = document.querySelector("#project-filters");
    if (!grid || !filterGroup) return;

    document.querySelectorAll("[data-count]").forEach((el) => {
      const key = el.dataset.count;
      el.textContent = pad(key === "all" ? data.projects.length : data.projects.filter((p) => p.category === key).length);
    });

    function applyFilter(category) {
      const visible = category === "all" ? data.projects : data.projects.filter((project) => project.category === category);
      grid.innerHTML = visible.map(projectCard).join("");
      if (count) count.textContent = `Showing ${visible.length} project${visible.length === 1 ? "" : "s"}`;
      observeReveals(grid);
      setupSpotlight(grid);
    }

    filterGroup.addEventListener("click", (event) => {
      const button = event.target.closest("[data-filter]");
      if (!button) return;
      filterGroup.querySelectorAll("[data-filter]").forEach((item) => { item.classList.remove("active"); item.setAttribute("aria-pressed", "false"); });
      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");
      applyFilter(button.dataset.filter);
    });

    applyFilter("all");
  }

  /* ---------- Interactions ---------- */
  function setupNavigation() {
    const button = document.querySelector("[data-menu-button]");
    const nav = document.querySelector("[data-nav]");
    const header = document.querySelector(".site-header");
    if (header) {
      const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    if (!button || !nav) return;
    const close = () => { button.setAttribute("aria-expanded", "false"); nav.classList.remove("open"); document.body.classList.remove("nav-open"); };
    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("open", !open);
      document.body.classList.toggle("nav-open", !open);
    });
    nav.addEventListener("click", (event) => { if (event.target.closest("a")) close(); });
    document.addEventListener("keydown", (event) => { if (event.key === "Escape") close(); });
  }

  let revealObserver;
  function observeReveals(scope = document) {
    const items = scope.querySelectorAll(".reveal:not(.is-visible)");
    if (reduceMotion || !("IntersectionObserver" in window)) { items.forEach((el) => el.classList.add("is-visible")); return; }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) { entry.target.classList.add("is-visible"); revealObserver.unobserve(entry.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    }
    items.forEach((el) => revealObserver.observe(el));
  }

  function setupSpotlight(scope = document) {
    scope.querySelectorAll(".project-card, .skill-group, .service-card, .gig-card, .client-card").forEach((card) => {
      if (card.dataset.spot) return;
      card.dataset.spot = "1";
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        card.style.setProperty("--my", `${event.clientY - rect.top}px`);
      });
    });
  }

  function setupCopy() {
    document.querySelectorAll("[data-copy]").forEach((button) => {
      button.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(button.dataset.copy);
          button.textContent = "Copied ✓";
        } catch (e) {
          button.textContent = "Press ⌘/Ctrl+C";
        }
        setTimeout(() => { button.textContent = "Copy"; }, 1800);
      });
    });
  }

  function setupTyped() {
    const el = document.querySelector("[data-typed]");
    if (!el) return;
    const lines = [
      "./p2p-chat --peers 4 --non-blocking",
      "python evaluate.py  # 26/27 correct, 0/5 hallucinated",
      "ask \"How do I report a lost laptop?\"  # p.2, quote verified",
      "solve --steiner --fault-tolerant",
      "npm run dev  # morfynx",
      "open fiverr.com/sunnyjaiswalwor  # hire me",
    ];
    if (reduceMotion) { el.textContent = lines[0]; return; }
    let line = 0; let char = 0; let deleting = false;
    const tick = () => {
      const text = lines[line];
      char += deleting ? -1 : 1;
      el.textContent = text.slice(0, char);
      let delay = deleting ? 22 : 55 + Math.random() * 60;
      if (!deleting && char === text.length) { deleting = true; delay = 2200; }
      else if (deleting && char === 0) { deleting = false; line = (line + 1) % lines.length; delay = 400; }
      setTimeout(tick, delay);
    };
    setTimeout(tick, 900);
  }

  /* ---------- Hero graph: a fault-tolerant network that reroutes when nodes fail ---------- */
  function setupGraph() {
    const canvas = document.querySelector("[data-graph]");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let width = 0; let height = 0; let nodes = []; let colors = {}; let running = true; let frame;
    const pointer = { x: -9999, y: -9999 };
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const readColors = () => {
      const s = getComputedStyle(root);
      colors = {
        line: s.getPropertyValue("--graph-line").trim(),
        node: s.getPropertyValue("--graph-node").trim(),
        accent: s.getPropertyValue("--accent").trim(),
        fail: s.getPropertyValue("--graph-fail").trim(),
      };
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width; height = rect.height;
      canvas.width = width * dpr; canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(70, Math.max(26, (width * height) / 16000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: 1.4 + Math.random() * 2.2,
        down: 0,
        hub: Math.random() < 0.12,
      }));
    };

    const maxDist = () => Math.min(170, Math.max(110, width / 9));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const md = maxDist();
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (a.down > 0) continue;
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          if (b.down > 0) continue;
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < md) {
            const near = Math.hypot((a.x + b.x) / 2 - pointer.x, (a.y + b.y) / 2 - pointer.y) < 140;
            ctx.strokeStyle = near ? colors.accent : colors.line;
            ctx.globalAlpha = (1 - d / md) * (near ? 0.9 : 0.55);
            ctx.lineWidth = near ? 1.2 : 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      nodes.forEach((n) => {
        ctx.beginPath();
        if (n.down > 0) {
          ctx.strokeStyle = colors.fail; ctx.lineWidth = 1.2;
          ctx.arc(n.x, n.y, n.r + 2.5, 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(n.x - 3, n.y - 3); ctx.lineTo(n.x + 3, n.y + 3); ctx.moveTo(n.x + 3, n.y - 3); ctx.lineTo(n.x - 3, n.y + 3); ctx.stroke();
        } else {
          ctx.fillStyle = n.hub ? colors.accent : colors.node;
          ctx.arc(n.x, n.y, n.hub ? n.r + 1.4 : n.r, 0, Math.PI * 2); ctx.fill();
        }
      });
    };

    const step = () => {
      nodes.forEach((n) => {
        n.x += n.vx; n.y += n.vy;
        if (n.x < -20) n.x = width + 20; if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20; if (n.y > height + 20) n.y = -20;
        const dx = n.x - pointer.x; const dy = n.y - pointer.y; const d = Math.hypot(dx, dy);
        if (d < 90 && d > 0) { n.x += (dx / d) * 0.6; n.y += (dy / d) * 0.6; }
        if (n.down > 0) n.down -= 1;
      });
      if (Math.random() < 0.012) {
        const victim = nodes[Math.floor(Math.random() * nodes.length)];
        if (victim && !victim.hub) victim.down = 160;
      }
      draw();
      if (running) frame = requestAnimationFrame(step);
    };

    readColors(); resize();
    if (reduceMotion) { draw(); }
    else {
      frame = requestAnimationFrame(step);
      const io = new IntersectionObserver(([entry]) => {
        running = entry.isIntersecting;
        if (running) { cancelAnimationFrame(frame); frame = requestAnimationFrame(step); }
      });
      io.observe(canvas);
    }
    let resizeTimer;
    window.addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { resize(); draw(); }, 150); });
    window.addEventListener("themechange", () => { readColors(); draw(); });
    const hero = canvas.parentElement;
    hero.addEventListener("pointermove", (e) => { const r = canvas.getBoundingClientRect(); pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top; });
    hero.addEventListener("pointerleave", () => { pointer.x = -9999; pointer.y = -9999; });
  }

  document.querySelectorAll("[data-current-year]").forEach((item) => { item.textContent = new Date().getFullYear(); });
  setupTheme();
  setupNavigation();
  if (data && document.body.dataset.page === "home") renderHome();
  if (data && document.body.dataset.page === "projects") renderProjects();
  observeReveals();
  setupSpotlight();
  setupBooking();
  setupCopy();
  setupTyped();
  setupGraph();
})();
