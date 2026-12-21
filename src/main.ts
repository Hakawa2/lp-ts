import "./theme";
import { currentYear } from "./year";
import "./portfolio";
import { clamp, layers, stops } from "./motion/progress";
const get = <T extends HTMLElement = HTMLElement>(s: string) =>
  document.querySelector<T>(s)!;
get("#copyright-year").textContent = currentYear();
const story = get(".story"),
  hero = get(".hero"),
  stage = get(".stage"),
  steps = get(".steps"),
  label = get(".skip b");
const buttons = [...steps.querySelectorAll("button")];
const logo = get<HTMLImageElement>(".signature"),
  plan = get(".plan"),
  outline = get(".outline");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const saving = (navigator as Navigator & { connection?: { saveData: boolean } })
  .connection?.saveData;
let scene: ReturnType<typeof import("./scene").createScene> | undefined;
let loading = false,
  failed = false,
  active = false,
  frame = 0;
const distance = () => story.offsetHeight - hero.offsetHeight;
function update() {
  frame = 0;
  if (!active) return;
  const p = clamp(scrollY / distance());
  if (p > 0.03 && scrollY <= distance() + 1 && !loading && !scene) {
    loading = true;
    Promise.all([import("./scene"), logo.decode()])
      .then(([mod]) => {
        if (active && scrollY <= distance() + 1)
          scene = mod.createScene(stage, logo, fail);
        loading = false;
        schedule();
      })
      .catch(fail);
  }
  const state = layers(scene ? p : Math.min(0.35, p));
  logo.style.opacity = String(state.signature);
  outline.style.opacity = String(state.outline);
  outline.style.strokeDashoffset = String(state.dash);
  plan.style.opacity = String(state.plan);
  buttons.forEach((b, i) =>
    b.setAttribute(
      "aria-current",
      String(
          p >= (i ? (stops[i - 1] + stops[i]) / 2 : 0) &&
          p < (stops[i + 1] ? (stops[i] + stops[i + 1]) / 2 : 2),
      ),
    ),
  );
  if (scene) {
    scene.canvas.style.opacity = String(state.volume);
    if (
      state.volume &&
      scrollY <= distance() + hero.offsetHeight &&
      !document.hidden
    ) {
      try {
        scene.draw(p);
      } catch {
        fail();
      }
    }
  }
}
function schedule() {
  if (!frame && active) frame = requestAnimationFrame(update);
}
function fail() {
  failed = true;
  configure();
}
function configure() {
  const fits =
    hero.offsetHeight + get("header").offsetHeight <= innerHeight + 2;
  const enable = !failed && !saving && !reduced.matches && fits;
  story.classList.toggle("static", !enable);
  if (active === enable) {
    schedule();
    return;
  }
  const oldDistance = distance(),
    y = scrollY;
  active = enable;
  story.classList.toggle("active", active);
  steps.hidden = !active;
  label.textContent = active ? "Pular apresentação" : "Ir aos serviços";
  if (!active) {
    scene?.dispose();
    scene = undefined;
    for (const el of [logo, outline, plan]) el.removeAttribute("style");
    if (y > 0) window.scrollTo(0, Math.max(0, y - oldDistance));
  } else {
    if (location.hash && location.hash !== "#inicio" && y > 0)
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    schedule();
  }
}
buttons.forEach((button, i) =>
  button.addEventListener("click", () =>
    window.scrollTo({
      top: Math.round(distance() * stops[i]),
      behavior: "smooth",
    }),
  ),
);
window.addEventListener("scroll", schedule, { passive: true });
window.addEventListener("resize", configure);
reduced.addEventListener("change", configure);
document.addEventListener("visibilitychange", schedule);
new ResizeObserver(configure).observe(hero);
configure();
