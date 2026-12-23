// Two-option one-click switcher (Option 1: YITP Classic <-> Option 2: Visual Cinema)
// Preserves active section hash (#overview, #program, #science, #visit, #committees)
// and exports English typographic line-break helpers.
(function () {
  const OPTIONS = [
    { id: "classic", label: "Option 1 · YITP Classic", path: "index.html" },
    { id: "visual", label: "Option 2 · Visual Cinema", path: "visual.html" }
  ];

  window.escHtml = function (s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  };

  const PHRASES = [
    "Supermassive Black Hole",
    "Massive Black Holes",
    "Black Holes",
    "Little Red Dots",
    "First Galaxy Formation",
    "First Galaxies",
    "First Galaxy",
    "High-Redshift Galaxies",
    "Transient Events",
    "Gravitational Waves",
    "Yukawa International Seminar",
    "Kyoto University",
    "Yukawa Hall",
    "Long-Term Workshop",
    "Residential Program",
    "International Symposium",
    "Space Telescope",
    "Cosmic Dawn",
    "Present Day",
    "Deep Discussion",
    "Late October",
    "one another.",
    "either side.",
    "cosmic time.",
    "local universe.",
    "at YITP",
    "YKIS 2028",
    "Spring 2027",
    "Early 2028",
    "Summer 2028",
    "Autumn 2028",
    "Week 1", "Week 2", "Week 3", "Week 4", "Week 5",
    "Oct 23", "Oct 27", "Oct 30", "Nov 3", "Nov 6", "Nov 10", "Nov 13", "Nov 17", "Nov 20", "Nov 24",
    "z > 10", "2+ weeks", "30 min", "20 min", "10 min", "5–10 min"
  ];

  const NB_HYPHENS = [
    "606-8502",
    "time-domain",
    "Time-Domain",
    "star-formation",
    "high-redshift",
    "High-Redshift",
    "Long-Term",
    "long-term",
    "five-week",
    "Five-Week",
    "two-week",
    "multi-wavelength",
    "Multi-Wavelength",
    "multi-messenger",
    "Multi-Messenger",
    "early-career",
    "super-Eddington",
    "Super-Eddington",
    "Co-Evolution",
    "co-evolution"
  ];

  function bindPhrases(raw) {
    let s = String(raw || "");
    for (const h of NB_HYPHENS) {
      s = s.split(h).join(h.replace(/-/g, "\u2011"));
    }
    for (const p of PHRASES) {
      const nb = p.replace(/ /g, "\u00A0").replace(/-/g, "\u2011");
      s = s.split(p).join(nb);
    }
    s = s.replace(/ – /g, "\u00A0–\u00A0");
    return s;
  }

  window.tBody = function (raw) {
    return window.escHtml(bindPhrases(raw));
  };

  window.tHead = function (raw) {
    let s = bindPhrases(raw);
    s = s.replace(/(^|\s)(&|of|in|at|to|by|on|for|and|or|the|a|an) (\S)/gi, function (_, pre, w, nxt) {
      return pre + w + "\u00A0" + nxt;
    });
    s = s.replace(/(^|\s)(&|of|in|at|to|by|on|for|and|or|the|a|an) (\S)/gi, function (_, pre, w, nxt) {
      return pre + w + "\u00A0" + nxt;
    });
    const parts = s.split(" ");
    if (parts.length >= 3) {
      const a = parts[parts.length - 2];
      const b = parts[parts.length - 1];
      if ((a.length + b.length) <= 22) {
        parts[parts.length - 2] = a + "\u00A0" + b;
        parts.pop();
        s = parts.join(" ");
      }
    }
    return window.escHtml(s);
  };

  window.initReviewBar = function (currentId) {
    const style = document.createElement("style");
    style.textContent = `
      .sac-bar {
        position: sticky;
        top: 0;
        z-index: 9999;
        background: #141413;
        color: #d8d4cc;
        font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
        font-size: 12.5px;
        line-height: 1.3;
        border-bottom: 1px solid rgba(255,255,255,0.12);
      }
      .sac-bar-inner {
        max-width: 1320px;
        margin: 0 auto;
        padding: 7px 20px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px 18px;
        flex-wrap: wrap;
      }
      .sac-bar-note {
        color: #b2ada4;
      }
      .sac-bar-right {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
      }
      .sac-bar-prefix {
        color: #8f8a81;
        margin-right: 4px;
      }
      .sac-bar-link {
        color: #e2ded6;
        text-decoration: none;
        padding: 4px 12px;
        border-radius: 2px;
        border: 1px solid rgba(255,255,255,0.2);
        white-space: nowrap;
        transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
      }
      .sac-bar-link:hover {
        background: rgba(255,255,255,0.12);
        color: #ffffff;
      }
      .sac-bar-link.active {
        background: #8c241b;
        border-color: #8c241b;
        color: #ffffff;
        font-weight: 600;
      }
      @media (max-width: 680px) {
        .sac-bar-note, .sac-bar-prefix { display: none; }
        .sac-bar-inner { padding: 6px 12px; justify-content: center; }
        .sac-bar-link { padding: 4px 10px; font-size: 12px; }
      }
    `;
    document.head.appendChild(style);

    const bar = document.createElement("div");
    bar.className = "sac-bar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Design option switcher");

    const linksHtml = OPTIONS.map((p) => {
      const cls = p.id === currentId ? "sac-bar-link active" : "sac-bar-link";
      return `<a class="${cls}" data-base="${p.path}" href="${p.path}">${p.label}</a>`;
    }).join("");

    bar.innerHTML = `
      <div class="sac-bar-inner">
        <span class="sac-bar-note">SAC Draft Preview &middot; YITP 2028 + YKIS (dates &amp; rosters tentative)</span>
        <nav class="sac-bar-right" aria-label="Switch website design">
          <span class="sac-bar-prefix">Design:</span>
          ${linksHtml}
        </nav>
      </div>
    `;
    document.body.prepend(bar);

    function syncBarHeight() {
      document.documentElement.style.setProperty("--sac-bar-h", bar.offsetHeight + "px");
    }
    syncBarHeight();
    window.addEventListener("resize", syncBarHeight);

    function syncHashes() {
      const hash = window.location.hash || "";
      bar.querySelectorAll(".sac-bar-link").forEach((a) => {
        a.setAttribute("href", a.getAttribute("data-base") + hash);
      });
    }
    syncHashes();
    window.addEventListener("hashchange", syncHashes);
  };

  window.initViewTabs = function (defaultView) {
    const valid = ["overview", "program", "science", "visit", "committees"];
    function activate(view, updateHash) {
      const target = valid.includes(view) ? view : (defaultView || "overview");
      document.querySelectorAll("[data-view-panel]").forEach((el) => {
        const match = el.getAttribute("data-view-panel") === target;
        el.hidden = !match;
        el.classList.toggle("is-active", match);
      });
      document.querySelectorAll("[data-view-link]").forEach((el) => {
        const match = el.getAttribute("data-view-link") === target;
        el.classList.toggle("is-active", match);
        el.setAttribute("aria-current", match ? "page" : "false");
      });
      if (updateHash && window.location.hash !== "#" + target) {
        history.replaceState(null, "", "#" + target);
        window.dispatchEvent(new HashChangeEvent("hashchange"));
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    document.addEventListener("click", function (e) {
      const trigger = e.target.closest("[data-view-link]");
      if (!trigger) return;
      e.preventDefault();
      activate(trigger.getAttribute("data-view-link"), true);
    });

    window.addEventListener("hashchange", function () {
      const h = (window.location.hash || "").replace(/^#/, "");
      if (valid.includes(h)) activate(h, false);
    });

    const initial = (window.location.hash || "").replace(/^#/, "");
    activate(valid.includes(initial) ? initial : (defaultView || "overview"), false);
  };
})();
