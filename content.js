(() => {
  const fixOverflow = () => {
    const body = document.body;
    const html = document.documentElement;

    if (!body) {
      return;
    }

    // First try removing source class
    if (body.classList.contains("tp-modal-open")) {
      body.classList.remove("tp-modal-open");
    }

    const bodyOverflow = getComputedStyle(body).overflow;
    const htmlOverflow = html ? getComputedStyle(html).overflow : "";

    // If either element ends up preventing scroll, undo it
    if (bodyOverflow === "hidden") {
      body.style.setProperty("overflow", "auto", "important");
      body.style.removeProperty("overflow-y");
      body.style.removeProperty("overflow-x");
    }

    if (html && htmlOverflow === "hidden") {
      html.style.setProperty("overflow", "auto", "important");
      html.style.removeProperty("overflow-y");
      html.style.removeProperty("overflow-x");
    }
  };

  // Run once ASAP
  fixOverflow();

  // Watch for changes that might re-apply overflow hidden (common with paywalls/modals)
  const observer = new MutationObserver(() => fixOverflow());

  const start = () => {
    // documentElement exists immediately; body might appear slightly later
    observer.observe(document.documentElement, {
      attributes: true,
      subtree: true,
      attributeFilter: ["style", "class"]
    });

    // Also run on a small interval for a short time in case style gets applied in bursts
    let ticks = 0;
    const interval = setInterval(() => {
      fixOverflow();
      ticks++;
      if (ticks > 40) clearInterval(interval); // ~10s total
    }, 250);
  };

  // Ensure we start even if body isn't ready yet
  if (document.readyState === "loading") {
    start();
  } else {
    start();
  }
})();
