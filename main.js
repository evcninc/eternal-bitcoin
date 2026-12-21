// Eternal Bitcoin website — copy-to-clipboard, FAQ accordion, scroll reveal.

// Copy buttons (genesis hash).
document.querySelectorAll("[data-copy]").forEach((button) => {
  const original = button.textContent;
  button.addEventListener("click", async () => {
    const target = document.querySelector(button.dataset.copy);
    if (!target) return;
    const text = target.textContent.trim();
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = "Copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(target);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = "Selected";
    }
    setTimeout(() => { button.textContent = original; }, 2000);
  });
});

// FAQ accordion — one open at a time, smooth height animation.
const accordionItems = document.querySelectorAll(".accordion-item");
accordionItems.forEach((item) => {
  const button = item.querySelector(".accordion-btn");
  const panel = item.querySelector(".accordion-panel");
  button.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");
    accordionItems.forEach((other) => {
      other.classList.remove("open");
      other.querySelector(".accordion-btn").setAttribute("aria-expanded", "false");
      other.querySelector(".accordion-panel").style.maxHeight = "0px";
    });
    if (!isOpen) {
      item.classList.add("open");
      button.setAttribute("aria-expanded", "true");
      panel.style.maxHeight = panel.scrollHeight + "px";
    }
  });
});

// Reveal sections as they enter the viewport. Progressive enhancement:
// only elements below the fold are hidden first, so content is never
// invisible if the observer is unavailable.
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
  revealEls.forEach((el) => {
    if (el.getBoundingClientRect().top > window.innerHeight * 0.92) {
      el.classList.add("reveal-init");
      observer.observe(el);
    }
  });
}
