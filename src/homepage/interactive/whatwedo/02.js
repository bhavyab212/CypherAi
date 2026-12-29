          } });
        // Pin only when the entire section fits. Short viewports and touch layouts
        // retain native scrolling, so content can never become trapped off-screen.
        motionMedia = gsap.matchMedia();
        motionMedia.add("(min-width: 810px) and (min-height: 600px)", () => {
          if (section.offsetHeight > window.innerHeight + 2) return;
          section.classList.add("wwd-has-story");
          let lastChapter = -1;
          const progress = { value: 0 };
          gsap.to(progress, {
            value: 1, ease: "none",
            scrollTrigger: { trigger: section, start: "top top", end: "+=220%", pin: true, pinSpacing: true, scrub: .5, anticipatePin: 1, invalidateOnRefresh: true },
            onUpdate() {
              section.style.setProperty("--wwd-scroll", progress.value);
              const chapter = Math.min(CARDS.length - 1, Math.floor(progress.value * CARDS.length));
              if (chapter !== lastChapter) {
                lastChapter = chapter;
                select(chapter, false);
              }
            }
          });
          return () => section.classList.remove("wwd-has-story");
        });
      }, section);
    }
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      lastAdvance = performance.now();
    }, { threshold: .45 });
    visibility.observe(section);
    [navigation, imageButton].forEach((element) => {
      element.addEventListener("pointerenter", () => { hovering = true; }, { signal: abort.signal });
      element.addEventListener("pointerleave", () => { hovering = false; lastAdvance = performance.now(); }, { signal: abort.signal });
    });
    section.addEventListener("focusout", () => { lastAdvance = performance.now(); }, { signal: abort.signal });
    const autoplay = setInterval(() => {
      if (!section.isConnected || !visible || document.hidden || autoPaused || hovering || navigation.contains(document.activeElement) || document.activeElement === imageButton || dialog.open) return;
      const elapsed = performance.now() - lastAdvance;
      section.style.setProperty("--wwd-progress", String(Math.min(elapsed / advanceDelay, 1)));
      if (elapsed >= advanceDelay) select((active + 1) % CARDS.length, false);
    }, 100);

    cleanup = () => {
      clearInterval(autoplay);
      visibility.disconnect();
      abort.abort();
      if (motionMedia) motionMedia.revert();
      if (context) context.revert();
      currentSection = null;
    };
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  };
})();
