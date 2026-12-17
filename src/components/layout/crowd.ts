const scene = document.querySelector<HTMLButtonElement>(".scene")!;
const [rear, front] = Array.from(scene.querySelectorAll("canvas"), (canvas) =>
  canvas.getContext("2d")!,
);
const sheet = new Image();
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let visible = false,
  paused = false,
  ready = false;
let frame = 0,
  last = 0,
  elapsed = 0,
  width = 0,
  height = 0;
type Walker = {
  index: number;
  near: boolean;
  phase: number;
  size: number;
  period: number;
  layer: CanvasRenderingContext2D;
};
let people: Walker[] = [];

function paint() {
  if (!ready) return;
  rear.clearRect(0, 0, width, height);
  front.clearRect(0, 0, width, height);
  // The 15 alpha-trimmed portraits are bottom-aligned in square cells.
  const cell = sheet.width / 5;
  for (const { index, near, phase, size, period, layer } of people) {
    const side =
      Math.min(
        height * (near ? 0.59 : 0.42),
        width * (near ? 0.42 : 0.32),
        near ? 218 : 157,
      ) * size;
    const progress = (phase + elapsed / period) % 1;
    const left = (near ? 1 - progress : progress) * (width + side) - side;
    const bob = 4 * Math.sin(12 * elapsed + phase * 52);
    const y = height * (near ? 1.08 : 0.79) - side + bob;
    layer.drawImage(
      sheet,
      (index % 5) * cell,
      Math.floor(index / 5) * cell,
      cell,
      sheet.height / 3,
      left,
      y,
      side,
      side,
    );
  }
}

function resize() {
  width = scene.clientWidth;
  height = scene.clientHeight;
  const ratio = Math.min(devicePixelRatio, 2);
  for (const ctx of [rear, front]) {
    ctx.canvas.width = width * ratio;
    ctx.canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }
  const mobile = width < 600;
  people = [];
  for (const near of [false, true]) {
    const count = near ? (mobile ? 3 : 16) : mobile ? 7 : 25;
    for (let i = 0; i < count; i++) {
      // Cluster small groups so passing gaps reveal the stationary figure.
      const phase = (i + 0.4 + 0.53 * Math.sin(i * 1.8)) / count;
      people.push({
        index: (i * 7 + (near ? 5 : 0)) % 15,
        near,
        phase,
        size: 0.91 + 0.1 * Math.sin(i * 17),
        period: (near ? 10.9 : 15) + 0.25 * Math.cos(i * 4),
        layer: near || i % 5 === 1 ? front : rear,
      });
    }
  }
  paint();
}

function animate(now: number) {
  if (reduced.matches) return sync();
  if (paused || document.hidden || !visible) return;
  if (last) elapsed += Math.min(65, now - last) / 1000;
  last = now;
  paint();
  frame = requestAnimationFrame(animate);
}
function sync() {
  cancelAnimationFrame(frame);
  last = 0;
  scene.disabled = reduced.matches || !ready;
  scene.setAttribute("aria-pressed", String(paused || reduced.matches));
  scene.setAttribute(
    "aria-label",
    scene.disabled
      ? "Illustrated crowd around Belal"
      : paused
        ? "Resume crowd animation"
        : "Pause crowd animation",
  );
  if (visible && !document.hidden && !paused && !scene.disabled)
    frame = requestAnimationFrame(animate);
}
const viewport = new IntersectionObserver(
  ([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !sheet.src) sheet.src = scene.dataset.src!;
    sync();
  },
  { rootMargin: "0px" },
);
const size = new ResizeObserver(resize);
sheet.onload = () => {
  ready = true;
  resize();
  sync();
};
function toggle() {
  paused = !paused;
  sync();
}
function mount() {
  if (!front || !rear) return;
  viewport.observe(scene);
  size.observe(scene);
  scene.addEventListener("click", toggle);
  document.addEventListener("visibilitychange", sync);
  reduced.addEventListener("change", sync);
}
mount();
window.addEventListener("pagehide", () => {
  cancelAnimationFrame(frame);
  viewport.disconnect();
  size.disconnect();
  scene.removeEventListener("click", toggle);
  document.removeEventListener("visibilitychange", sync);
  reduced.removeEventListener("change", sync);
});
window.addEventListener("pageshow", (event) => {
  if (event.persisted) mount();
});
