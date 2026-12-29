              <p class="cypher-about-card__desc">Secure, scalable, and built to handle your growing needs.</p>
            </div>
          </div>

          <!-- 6. Innovation First -->
          <div class="cypher-about-card">
            <div class="cypher-about-card__icon">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
              </svg>
            </div>
            <div class="cypher-about-card__content">
              <h4 class="cypher-about-card__title">Innovation First</h4>
              <p class="cypher-about-card__desc">Always exploring new tech to keep you ahead of the curve.</p>
            </div>
          </div>
        </div>
      `;
    });

    // 2. Target the Image Info below Priyansh's photo
    const imageInfoContainers = document.querySelectorAll('.framer-at3twr, [data-framer-name="Image Info"]');
    imageInfoContainers.forEach(info => {
      if (info.querySelector('.cypher-founder-bottom')) return;
      info.innerHTML = `
        <div class="cypher-founder-bottom">
          <div class="cypher-social-links">
            <a href="https://www.instagram.com/thepriyansh06/" target="_blank" rel="noopener noreferrer" class="cypher-social-link" aria-label="Instagram">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
            <a href="https://www.linkedin.com/in/priyansh-razz-293154372" target="_blank" rel="noopener noreferrer" class="cypher-social-link" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                <rect x="2" y="9" width="4" height="12"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
            </a>
            <a href="https://x.com/Priyans90072914" target="_blank" rel="noopener noreferrer" class="cypher-social-link" aria-label="X">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
          </div>
          <div class="cypher-founder-meta">
            <strong class="cypher-founder-name">Priyansh Razz</strong>
            <span class="cypher-founder-role">Cypher Ai, Founder</span>
          </div>
        </div>
      `;
    });
  }

  let resolveSectionsReady;
  window.__cypherSectionsReady = new Promise((resolve) => { resolveSectionsReady = resolve; });

  async function inject() {
    try {
      const [res, res2, res3, res4] = await Promise.all([
        fetch("/repeatless-import/section.html"),
        fetch("/repeatless-import/antimetal-section.html"),
        fetch("/repeatless-import/whatwedo-section.html"),
        fetch("/repeatless-import/intro2-section.html"),
      ]);
      html = await res.text();
      antimetalHtml = await res2.text();
      whatWeDoHtml = await res3.text();
      intro2Html = await res4.text();
    } catch (e) {
      console.error("Failed to fetch repeatless-import section:", e);
      resolveSectionsReady();
      return;
    }
    try {
      place(html, antimetalHtml, whatWeDoHtml, intro2Html);
    } finally {
      resolveSectionsReady();
    }

    // Fonts/late-decoding images finishing after the initial refresh can
    // still shift section heights slightly; a couple of follow-up refreshes
    // keep every pin-spacer's reserved scroll distance matched to the DOM.
    setTimeout(function () { if (window.ScrollTrigger) window.ScrollTrigger.refresh(); initAboutSection(); relocateRecentWorkShowcase(); }, 1200);
    setTimeout(function () { if (window.ScrollTrigger) window.ScrollTrigger.refresh(); initAboutSection(); relocateRecentWorkShowcase(); }, 3000);

    // initAboutSection() rewrites container innerHTML, so calling it straight
    // from this callback re-triggered the very observer that invoked it — a
    // self-feeding microtask loop that starved rendering and timers, which is
    // what froze the boot loader partway through its progress bar. Coalesce to
    // at most one pass per 250ms so the browser can paint in between, and cap
    // the passes so a tug-of-war with Framer's own re-render can't spin
    // forever if React keeps restoring its version of that container.
    let aboutQueued = false;
    let aboutPasses = 0;
    const observer = new MutationObserver(() => {
      if (!aboutQueued && aboutPasses < 12) {
        aboutQueued = true;
        setTimeout(() => {
          aboutQueued = false;
          aboutPasses += 1;
          initAboutSection();
          relocateRecentWorkShowcase();
        }, 250);
      }
      if (reinjectedOnce) return;
      if (
        !document.getElementById("rl-solutions") ||
        !document.getElementById("am-demo-stage") ||
        !document.getElementById("wwd-section") ||
        !document.getElementById("intro2-section")
      ) {
        reinjectedOnce = true;
        observer.disconnect();
        place(html, antimetalHtml, whatWeDoHtml, intro2Html);
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    // Stop watching once the page has clearly settled — avoids paying the
    // observer cost for the lifetime of the session.
    setTimeout(() => observer.disconnect(), 15000);
  }

  // Run initAboutSection as early as possible
  initAboutSection();
  if (document.readyState === "complete") {
    inject();
  } else {
    window.addEventListener("DOMContentLoaded", initAboutSection);
    window.addEventListener("load", inject);
  }
})();

