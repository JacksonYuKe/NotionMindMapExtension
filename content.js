(() => {
  if (window.__nmeAutoReplaceLoaded) return;
  window.__nmeAutoReplaceLoaded = true;

  const SCAN_INTERVAL_MS = 1000;
  const BUTTON_SELECTOR = "button, [role='button']";

  function normalize(value) {
    return (value || "").replace(/\s+/g, " ").trim().toLowerCase();
  }

  function isReplaceButton(element) {
    if (!(element instanceof HTMLElement)) return false;
    if (element.getAttribute("aria-disabled") === "true") return false;
    if (element instanceof HTMLButtonElement && element.disabled) return false;

    const label = normalize(element.getAttribute("aria-label"));
    const text = normalize(element.textContent);
    const combined = `${label} ${text}`;

    return combined.includes("replace my content") || combined.includes("replace me content");
  }

  function clickTargets(root = document) {
    if (!(root instanceof Document || root instanceof Element)) return;

    root.querySelectorAll(BUTTON_SELECTOR).forEach((element) => {
      if (!(element instanceof HTMLElement)) return;
      if (!isReplaceButton(element)) return;
      if (element.dataset.nmeClicked === "1") return;

      element.dataset.nmeClicked = "1";
      element.click();
    });
  }

  function start() {
    clickTargets();

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === "attributes") {
          if (mutation.target instanceof Element) clickTargets(mutation.target);
          return;
        }

        mutation.addedNodes.forEach((node) => {
          if (node instanceof Element) clickTargets(node);
        });
      });
    });

    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["aria-label", "class"]
    });

    setInterval(clickTargets, SCAN_INTERVAL_MS);
    setTimeout(clickTargets, 250);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();