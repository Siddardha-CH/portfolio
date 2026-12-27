import { worlds } from "./content";
import { toys } from "./toys";
import type { Guide } from "./guide";

const $ = <T extends Element>(s: string, r: ParentNode = document) => r.querySelector<T>(s)!;
const $$ = <T extends Element>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

document.documentElement.classList.add("js");
const run = $<HTMLElement>(".run"), stage = $<HTMLElement>(".stage"), strip = $<HTMLElement>(".strip");
const sheets = $$<HTMLElement>(".sheet"), N = sheets.length, solo = N === 1; // the open source page has one screen
const at = sheets.map((s) => +s.dataset.i!); // which world each screen shows
const cards = $$<HTMLElement>(".card");
const layer = $<HTMLElement>(".guide"), shadow = $<HTMLElement>(".guide .shadow"), canvas = $<HTMLCanvasElement>(".guide canvas");
const theme = $<HTMLMetaElement>('meta[name="theme-color"]');

cards.forEach((c, i) => toys[worlds[at[i]].id](c, calm));

/* ---- speech: the line is always laid out in full, so the bubble keeps its size while he talks ---- */
let guide: Guide | null = null;
let timer = 0;
const lines = sheets.map((s) => $<HTMLElement>(".line", s));
function show(i: number, n: number) {
  const t = worlds[at[i]].line;
  lines[i].innerHTML = `<span class="said"></span><span class="unsaid"></span>`;
  lines[i].firstElementChild!.textContent = t.slice(0, n);
  lines[i].lastElementChild!.textContent = t.slice(n);
}
function quiet(i: number) {
  clearTimeout(timer);
  guide?.talk(false);
  if (i >= 0) show(i, worlds[at[i]].line.length);
}
function say(i: number) {
  clearTimeout(timer);
  if (calm) return;
  const t = worlds[at[i]].line;
  let n = 0;
  (function step() {
    show(i, ++n);
    const c = t[n - 1], wait = /[.?]/.test(c) && t[n] === " " ? 280 : c === "," ? 130 : 20;
    guide?.talk(wait < 100 && n < t.length);
    if (n < t.length) timer = window.setTimeout(step, wait);
  })();
}

/* ---- scrolling: each project holds still for a while, then the next colour wipes up over it ---- */
let active = -1, arrived = false;
const runLength = () => run.offsetHeight - stage.offsetHeight;
const hold = (f: number) => { const x = Math.min(1, Math.max(0, (f - 0.22) / 0.56)); return x * x * (3 - 2 * x); };

function place() {
  const raw = solo ? 0 : Math.min(1, Math.max(0, (scrollY - run.offsetTop) / runLength())) * (N - 1);
  const low = Math.max(0, Math.min(N - 2, Math.floor(raw)));
  const f = hold(raw - low), pos = low + f, now = Math.round(pos);
  sheets.forEach((s, i) => {
    const on = (i === low && f < 1) || (i === low + 1 && f > 0);
    s.classList.toggle("on", on);
    s.style.clipPath = i === low + 1 && f < 1 ? `inset(${((1 - f) * 100).toFixed(3)}% 0 0 0)` : "none";
  });
  const h = cards[0].offsetHeight, gap = parseFloat(getComputedStyle(cards[0]).marginBottom);
  strip.style.transform = `translate3d(0,${((strip.parentElement!.clientHeight - h) / 2 - pos * (h + gap)).toFixed(1)}px,0)`;
  if (now !== active) enter(now);
}

function enter(i: number) {
  const first = active < 0;
  quiet(active);
  active = i;
  sheets.forEach((s, n) => (s.inert = n !== i));
  cards.forEach((c, n) => (c.inert = n !== i));
  theme.content = worlds[at[i]].bg;
  if (first) { if (!calm) show(i, 0); return; }
  history.replaceState(null, "", `#${i + 1}`);
  hop();
}

function hop() {
  const i = active;
  if (calm || !guide || !arrived) {
    guide?.dress(at[i]);
    if (arrived) say(i); else if (!calm) show(i, 0);
    return;
  }
  guide.hop(at[i]);
  shadow.animate([{ transform: "scale(1)" }, { transform: "scale(0.5)", offset: 0.5 }, { transform: "scale(1)" }], { duration: 620 });
  $(".bubble", sheets[i]).animate([{ transform: "scale(0.9)" }, { transform: "scale(1.02)", offset: 0.6 }, { transform: "none" }], { duration: 320, easing: "ease-out" });
  show(i, 0);
  clearTimeout(timer);
  timer = window.setTimeout(() => say(i), 480);
}

function go(i: number) {
  i = Math.max(0, Math.min(N - 1, i));
  scrollTo({ top: run.offsetTop + (i / (N - 1)) * runLength(), behavior: calm ? "auto" : "smooth" });
}

/* ---- listening ---- */
let queued = false;
const later = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => { queued = false; place(); });
};
addEventListener("scroll", later, { passive: true });
addEventListener("resize", () => { guide?.resize(); later(); });
document.addEventListener("click", (e) => {
  const b = (e.target as Element).closest<HTMLElement>("[data-go]");
  if (b) { e.preventDefault(); go(+b.dataset.go!); }
});
addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || (e.target instanceof Element && e.target.matches("input, textarea"))) return;
  if (solo || !/^\d$/.test(e.key)) return;
  const n = +e.key || 10; // 0 is the tenth screen
  if (n <= N) go(n - 1);
});
layer.addEventListener("click", () => hop());
addEventListener("pointermove", (e) => {
  if (!guide) return;
  const r = layer.getBoundingClientRect();
  guide.look((e.clientX - r.left - r.width / 2) / (innerWidth * 0.5), (e.clientY - r.top - r.height * 0.35) / (innerHeight * 0.5));
}, { passive: true });

const swap = document.querySelector<HTMLButtonElement>(".portrait button");
swap?.addEventListener("click", () => {
  const off = swap.parentElement!.classList.toggle("is-off");
  swap.setAttribute("aria-pressed", String(off));
});

/* ---- start ---- */
const start = /^#(\d{1,2})$/.exec(location.hash);
if (!solo && start && +start[1] >= 1 && +start[1] <= N) {
  history.scrollRestoration = "manual";
  scrollTo({ top: run.offsetTop + ((+start[1] - 1) / (N - 1)) * runLength(), behavior: "instant" });
}
place();

import("./guide").then(({ createGuide }) => {
  guide = createGuide(canvas, calm);
  guide.dress(at[active]);
  layer.style.visibility = "visible";
  // His portrait further down is drawn the first time the reader gets near it.
  const stand = document.querySelector<HTMLImageElement>(".stand-in");
  if (stand) new IntersectionObserver(([x], self) => {
    if (!x.isIntersecting) return;
    self.disconnect();
    stand.src = guide!.portrait();
    stand.hidden = false;
  }, { rootMargin: "60%" }).observe(stand.parentElement!);
  new IntersectionObserver(([x]) => guide!.awake(x.isIntersecting)).observe(stage);
  if (calm) { arrived = true; return; }
  guide.walk(true);
  const entrance = layer.animate([{ transform: "translateX(-340px)" }, { transform: "none" }], { duration: 1100, easing: "linear" });
  setTimeout(() => {
    entrance.cancel(); // even if the browser paused the walk, he is in place now
    arrived = true;
    guide!.walk(false);
    guide!.wave();
    say(active);
  }, 1100);
}).catch((err) => {
  // No 3D on this device: the bubble carries on without him.
  console.warn("The 3D guide could not start.", err);
  guide = null;
  layer.style.display = "none";
  arrived = true;
  say(active);
});
