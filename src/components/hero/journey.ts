const area = document.querySelector<HTMLElement>(".journey")!;
const portrait = area.querySelector<HTMLElement>(".portrait")!;
const start = area.querySelector<HTMLElement>(".start")!;
const end = area.querySelector<HTMLElement>(".finish")!;
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const canvas = area.querySelector("canvas")!;
const ctx = canvas.getContext("2d");
const code = [
  "public sealed class BasketCheckoutEvent : IntegrationEvent",
  "await publishEndpoint.Publish(checkoutEvent);",
  "builder.AddServiceDefaults();",
  "var basket = await repository.GetBasketAsync(userName);",
  "await mediator.Send(new CheckoutOrderCommand());",
  "services.AddMassTransit(bus => {",
  "    bus.AddConsumer<BasketOrderingConsumer>();",
  "});  // RabbitMQ → Ordering.API",
  "return Accepted();",
  "var discount = await client.GetDiscountAsync(request);",
  "app.MapControllers();",
  "// Belal Saied   ·   Cairo, Egypt",
];
let x = -500,
  y = -500,
  pending = false;
let from = 0,
  to = 0,
  w = 0,
  target = 0,
  limit = 0;
function draw() {
  pending = false;
  const scroll = -area.getBoundingClientRect().top;
  const progress = motion.matches
    ? 0
    : Math.max(0, Math.min(1, scroll / limit));
  const turn = progress * progress * (3 - 2 * progress);
  const top = from + (to - from) * progress;
  const scale = 1 + (target / w - 1) * turn;
  portrait.style.transform = `translate3d(-50%,${top}px,0) perspective(1200px) rotateY(${turn * 180}deg) rotateZ(${Math.sin(turn * 6.28) * 4}deg) scale(${scale})`;
  portrait.querySelector("img")!.style.transform =
    turn > 0.5 ? "scaleX(-1)" : "";
  if (!ctx || scroll > canvas.height) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = "12px monospace";
  ctx.fillStyle = getComputedStyle(area).color;
  for (let col = 0; col < canvas.width; col += 440) {
    for (let row = 0; row < canvas.height; row += 19) {
      const line = code[(row / 19 + (col / 440) * 7) % code.length];
      const left = col + 12 + 32 * Math.sin(row * 77);
      const d = Math.hypot(
        Math.max(0, Math.abs(x - left - 145) - 145),
        y - row,
      );
      ctx.globalAlpha =
        0.025 +
        0.035 * (1 + Math.sin(row * 13 + col)) * 0.5 +
        0.38 * Math.max(0, 1 - d / 115);
      ctx.fillText(line, left, row);
    }
  }
}
function schedule() {
  if (!pending) {
    pending = true;
    requestAnimationFrame(draw);
  }
}
function measure() {
  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;
  const origin = area.getBoundingClientRect().top;
  const a = start.getBoundingClientRect(),
    b = end.getBoundingClientRect();
  from = a.top - origin + a.height / 2;
  to = b.top - origin + b.height / 2;
  w = a.width;
  target = b.width;
  limit = Math.max(1, to - innerHeight / 2);
  portrait.style.width = w + "px";
  portrait.style.marginTop = -a.height / 2 + "px";
  schedule();
}
area.addEventListener("pointermove", (e) => {
  if (!motion.matches) {
    x = e.clientX;
    y = e.clientY - canvas.getBoundingClientRect().top;
    schedule();
  }
});
area.addEventListener("pointerleave", () => {
  x = y = -500;
  schedule();
});
new ResizeObserver(measure).observe(area);
new MutationObserver(schedule).observe(document.body, {
  attributes: true,
  attributeFilter: ["class"],
});
motion.addEventListener("change", measure);
window.addEventListener("resize", measure);
window.addEventListener("scroll", schedule, { passive: true });
measure();
