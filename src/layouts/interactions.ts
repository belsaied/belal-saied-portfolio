const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const wordmark = document.querySelector<HTMLElement>(".wordmark")!;
let last = scrollY;
let distance = 0;
let rotation: Animation | undefined;
window.addEventListener(
  "scroll",
  () => {
    const delta = scrollY - last;
    last = scrollY;
    if (reduced.matches || rotation?.playState === "running") return;
    distance += delta;
    if (Math.abs(distance) < innerHeight * 0.82) return;
    rotation = wordmark.animate(
      [{ rotate: "0deg" }, { rotate: (distance > 0 ? 360 : -360) + "deg" }],
      { duration: 850, easing: "cubic-bezier(.55,.05,.22,1)" },
    );
    distance = 0;
  },
  { passive: true },
);

// Move each letter through a clipped window. The original text stays accessible.
for (const link of document.querySelectorAll<HTMLElement>(
  "a:not(.wordmark),button.pill,.next,.dismiss,.stops button,.folder-info>span",
)) {
  if (
    !link.hasAttribute("aria-label") &&
    !link.matches(".next,.folder-info>span")
  ) {
    link.setAttribute("aria-label", link.textContent!.trim());
  }
  const wrap = () => {
    for (const node of Array.from(link.childNodes)) {
      if (node.nodeType !== Node.TEXT_NODE || !node.textContent?.trim())
        continue;
      const label = document.createElement("span");
      label.className = "roll";
      const text = node.textContent.trim();
      for (const [i, char] of Array.from(text).entries()) {
        const glyph = document.createElement("span");
        glyph.textContent = char;
        glyph.style.setProperty("--lag", Math.min(i * 16, 210) + "ms");
        label.append(glyph);
      }
      node.replaceWith(label);
    }
  };
  wrap();
  if (link.matches(".next"))
    new MutationObserver(wrap).observe(link, { childList: true });
}
export {};
