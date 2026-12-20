// =========================================================================
// SHARED LAYOUT — Right Olive Rail, Mobile Drawer, and Utilities
// =========================================================================

window.PortfolioUI = (function () {
  const esc = (str = "") =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  function copyText(text, btn, originalLabel) {
    const done = () => {
      btn.textContent = "Copied!";
      setTimeout(() => (btn.textContent = originalLabel), 1400);
    };
    const fallback = () => {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      done();
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else {
      fallback();
    }
  }

  function formatAuthors(authors = "", selfName = "") {
    const safe = esc(authors);
    if (!selfName) return safe;
    const safeName = esc(selfName);
    return safe.replaceAll(safeName, `<strong>${safeName}</strong>`);
  }

  function renderFooterBand(p) {
    return `
      <section class="band band-stone footer-band">
        <div class="band-inner">
          <footer class="page-footer">
            <span>&copy; ${new Date().getFullYear()} ${esc(p.name)}</span>
            <span>Last updated: ${esc(p.lastUpdated || "")}</span>
          </footer>
        </div>
      </section>
    `;
  }

  function init(activeKey, pageTitlePrefix = "") {
    const data = window.PORTFOLIO_DATA;
    const main = document.getElementById("appMain");

    if (!data) {
      if (main) {
        main.innerHTML =
          '<section class="band band-cream band-grow"><div class="band-inner"><p>Could not load <code>data.js</code>. Make sure <code>data.js</code> is in the same folder as this HTML file.</p></div></section>';
      }
      return null;
    }

    const p = data.profile;
    const emptyLabel = esc(data.emptyText || "To be added.");
    document.title = pageTitlePrefix ? `${pageTitlePrefix} — ${p.name}` : `${p.name} — Portfolio`;

    const navItems = [
      { key: "home",       href: "index.html",      label: "Home" },
      { key: "about",      href: "about.html",      label: "About" },
      { key: "experience", href: "experience.html", label: "Experience" },
      { key: "writing",    href: "writing.html",    label: "Writing" },
      { key: "contact",    href: "contact.html",    label: "Contact" }
    ];

    const monogram = esc(p.monogram || p.name.slice(0, 2).toUpperCase());
    const roleLine = esc([p.role, p.college].filter(Boolean).join(" · "));
    const socialsHtml = (p.links || [])
      .map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`)
      .join("");

    // Inject Mobile Menu Button, Backdrop, and Fixed Solid Olive Right Rail
    const shellHtml = `
      <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Open navigation" aria-expanded="false">
        <span>&#9776;</span><span>Menu</span>
      </button>
      <div class="mobile-backdrop" id="mobileBackdrop"></div>

      <aside class="right-rail" id="rightRail" aria-label="Primary navigation">
        <div class="rail-progress-track">
          <div class="rail-progress-bar" id="railProgress"></div>
        </div>
        <button class="mobile-close-btn" id="mobileCloseBtn" aria-label="Close navigation">&times;</button>

        <div class="rail-identity">
          <a class="rail-identity-link" href="index.html">
            <div class="monogram">${monogram}</div>
            <div class="rail-name">${esc(p.name)}</div>
            <div class="rail-role">${roleLine}</div>
          </a>
        </div>

        <ul class="rail-nav">
          ${navItems
            .map(
              (item) =>
                `<li><a href="${item.href}" class="${item.key === activeKey ? "active" : ""}">${item.label}</a></li>`
            )
            .join("")}
        </ul>

        <div class="rail-footer">
          ${p.resumeUrl ? `<a class="rail-cv-btn" href="${esc(p.resumeUrl)}" target="_blank" rel="noopener">Resume / CV (PDF)</a>` : ""}
          <button class="rail-copy-email" id="railEmailBtn" title="Click to copy email">${esc(p.email)}</button>
          <div class="rail-socials">${socialsHtml}</div>
        </div>
      </aside>
    `;

    document.body.insertAdjacentHTML("afterbegin", shellHtml);

    // Copy email in rail
    const railEmailBtn = document.getElementById("railEmailBtn");
    if (railEmailBtn) {
      railEmailBtn.addEventListener("click", () => copyText(p.email, railEmailBtn, p.email));
    }

    // Reading progress hairline
    const progressBar = document.getElementById("railProgress");
    function updateProgress() {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
      progressBar.style.height = pct + "%";
    }
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    updateProgress();

    // Mobile slide-over drawer controls
    const rail = document.getElementById("rightRail");
    const backdrop = document.getElementById("mobileBackdrop");
    const menuBtn = document.getElementById("mobileMenuBtn");

    const openDrawer = () => {
      rail.classList.add("open");
      backdrop.classList.add("open");
      document.body.classList.add("drawer-open");
      menuBtn.setAttribute("aria-expanded", "true");
    };
    const closeDrawer = () => {
      rail.classList.remove("open");
      backdrop.classList.remove("open");
      document.body.classList.remove("drawer-open");
      menuBtn.setAttribute("aria-expanded", "false");
    };

    menuBtn.addEventListener("click", openDrawer);
    document.getElementById("mobileCloseBtn").addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", closeDrawer);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDrawer();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 960) closeDrawer();
    });

    return { data, p, emptyLabel, main };
  }

  return { init, esc, copyText, formatAuthors, renderFooterBand };
})();