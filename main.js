// Edit this list to add work. type: case (opens), shot or info (flips).
// img and video are optional: the picture covers the colour block, the muted loop plays on hover.
const WORK = [
  { type: "case", title: "Salt Road", img: "https://assets.mixkit.co/videos/41537/41537-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/41537/41537-360.mp4", meta: "Colour grade · 2026", color: "#ff4a1c", text: "Warm, high-contrast grade for a short road film." },
  { type: "shot", title: "Nightbus", img: "https://assets.mixkit.co/videos/42571/42571-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/42571/42571-720.mp4", meta: "Poster study · 2025", color: "#1a12ff", text: "Three inks, one evening." },
  { type: "case", title: "Orchard", img: "https://images.pexels.com/videos/35123994/pexels-photo-35123994.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=750", video: "https://videos.pexels.com/video-files/35123994/14879749_960_540_24fps.mp4", meta: "Identity · 2026", color: "#1f9d55", text: "Wordmark, packaging and motion rules for a cider maker." },
  { type: "info", title: "Say hello", img: "https://images.pexels.com/videos/8684258/pexels-photo-8684258.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=675", video: "https://videos.pexels.com/video-files/8684258/8684258-sd_960_540_25fps.mp4", meta: "Contact", color: "#ff2e63", text: "xvsankit@gmail.com" },
  { type: "shot", title: "Loop 14", img: "https://assets.mixkit.co/videos/44827/44827-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/44827/44827-720.mp4", meta: "Motion · 2024", color: "#c8169c", text: "A fourteen-frame experiment." },
  { type: "case", title: "Low Tide", img: "https://images.pexels.com/videos/11176898/boat-clouds-colors-holiday-11176898.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=750", video: "https://videos.pexels.com/video-files/11176898/11176898-sd_960_540_30fps.mp4", meta: "Film titles · 2025", color: "#0f6e8c", text: "Title sequence built around tide tables." },
  { type: "shot", title: "Brick", img: "https://images.pexels.com/videos/34373735/18th-century-architecture-4k-4k-background-4k-footage-34373735.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=750", video: "https://videos.pexels.com/video-files/34373735/14561657_960_540_60fps.mp4", meta: "Type study · 2023", color: "#8a3b1f", text: "Letters cut from one rectangle." },
  { type: "info", title: "What we do", img: "https://assets.mixkit.co/videos/44069/44069-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/44069/44069-360.mp4", meta: "Services", color: "#ff8a00", text: "Colour, identity and motion." },
  { type: "case", title: "Field Notes", img: "https://assets.mixkit.co/videos/42655/42655-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/42655/42655-720.mp4", meta: "Editorial · 2024", color: "#7a5cff", text: "A quarterly printed journal." },
  { type: "shot", title: "Sunday", img: "https://assets.mixkit.co/videos/41611/41611-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/41611/41611-720.mp4", meta: "Illustration · 2022", color: "#d98e04", text: "Drawn without undo." },
  { type: "info", title: "Colour Lab", img: "https://assets.mixkit.co/videos/41813/41813-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/41813/41813-720.mp4", meta: "Studio notes", color: "#00a6a6", text: "Where we try out new looks." },
  { type: "case", title: "Neon Diner", img: "https://images.pexels.com/videos/36032432/diner-miami-36032432.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=675", video: "https://videos.pexels.com/video-files/36032432/15280582_960_540_24fps.mp4", meta: "Commercial · 2026", color: "#d1185a", text: "Night-time grade for a diner campaign." },
  { type: "shot", title: "Dune", img: "https://assets.mixkit.co/videos/4149/4149-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/4149/4149-720.mp4", meta: "Landscape study · 2025", color: "#c9761f", text: "Warm sand, long shadows." },
  { type: "case", title: "Paper Moon", img: "https://assets.mixkit.co/videos/4081/4081-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/4081/4081-360.mp4", meta: "Music video · 2025", color: "#2b3a8f", text: "Blue-hour look for a music video." },
  { type: "shot", title: "Rush Hour", img: "https://assets.mixkit.co/videos/11/11-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/11/11-720.mp4", meta: "City study · 2024", color: "#8a6d1d", text: "Traffic as light." },
  { type: "case", title: "Bloom", img: "https://assets.mixkit.co/videos/40294/40294-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/40294/40294-720.mp4", meta: "Beauty film · 2026", color: "#b8327c", text: "Soft, saturated macro grade." },
  { type: "shot", title: "Deep Blue", img: "https://assets.mixkit.co/videos/4133/4133-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/4133/4133-720.mp4", meta: "Underwater test · 2023", color: "#0a4f8a", text: "Keeping colour below the surface." },
  { type: "case", title: "Night Sky", img: "https://assets.mixkit.co/videos/1610/1610-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/1610/1610-720.mp4", meta: "Title sequence · 2026", color: "#5b3cc4", text: "Star-field plates graded for an opening title." },
  { type: "shot", title: "Cascade", img: "https://assets.mixkit.co/videos/2213/2213-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/2213/2213-720.mp4", meta: "Nature study · 2025", color: "#0f8a5f", text: "Keeping detail in falling water." },
  { type: "case", title: "Portrait", img: "https://assets.mixkit.co/videos/4883/4883-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/4883/4883-720.mp4", meta: "Beauty grade · 2026", color: "#c2562f", text: "Natural skin tones for a close-up campaign." },
  { type: "shot", title: "Meadow", img: "https://assets.mixkit.co/videos/4075/4075-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/4075/4075-720.mp4", meta: "Landscape study · 2024", color: "#4f8f1a", text: "Summer greens without the glare." },
];

const $ = (s) => document.querySelector(s);
const stage = $(".stage");
const sheet = $(".sheet");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const time = (s) => (still ? 0 : s);

// The colour block shows through if the image is missing or fails to load.
const art = (w) =>
  (w.img ? `<img src="${w.img}" alt="" onerror="this.remove()">` : "") +
  (w.video && !still ? `<video src="${w.video}" muted loop playsinline preload="none" aria-hidden="true"></video>` : "") +
  `<b>${w.title}</b>`;

const cards = WORK.map((w) => {
  const el = document.createElement("button");
  el.type = "button";
  el.className = "card";
  el.style.setProperty("--c", w.color);
  el.setAttribute("aria-label", `${w.title}, ${w.meta}`);
  el.innerHTML = `<span class="inner">
    <span class="face front">${art(w)}<small>${w.meta}</small></span>
    <span class="face back"><strong>${w.title}</strong><span>${w.text}</span></span>
  </span>`;
  el.work = w;
  stage.append(el);
  return el;
});

let mode = "reel";
let list = cards;
const state = { p: 0 };
let target = 0;
let snapTimer;
let dragged = false;
let hovered = null;
const canHover = matchMedia("(hover: hover)").matches;

const front = () => list[((Math.round(target) % list.length) + list.length) % list.length];

function play(v, on) {
  if (!v) return;
  // play() rejects when paused before it starts, or when autoplay is blocked
  if (on) return v.play().then(() => v.paused || v.classList.add("on"), () => {});
  v.classList.remove("on");
  if (!v.paused) (v.pause(), (v.currentTime = 0));
}

// Hover or keyboard focus plays a card's video; without hover only the front card does.
function sync() {
  cards.forEach((c) =>
    play(c.querySelector("video"),
      !sheet.open && !c.hidden && !c.classList.contains("flipped") && c.style.visibility !== "hidden" &&
      (canHover ? c === hovered || c.matches(":focus-visible") : c === front()))
  );
}

function render() {
  const h = list[0].offsetHeight;
  list.forEach((el, i) => {
    const s = pose(mode, i, state.p, list.length);
    el.style.transform = `perspective(1400px) translateY(${s.y * h}px) rotateX(${s.tilt}deg) scale(${s.scale})`;
    el.style.opacity = s.opacity;
    el.style.zIndex = s.z;
    el.style.visibility = s.opacity ? "visible" : "hidden";
  });
}

function go(to) {
  target = to;
  cards.forEach((c) => {
    c.classList.remove("flipped");
    c.tabIndex = -1;
  });
  const hadFocus = stage.contains(document.activeElement);
  front().tabIndex = 0;
  now(front());
  cards.forEach((c) => c.classList.toggle("is-front", c === front()));
  if (still) ((state.p = to), settle());
  if (hadFocus) front().focus({ preventScroll: true });
  sync();
}

// Every frame, close part of the gap to the target; dt keeps the speed the same at any refresh rate.
gsap.ticker.add((_, dt) => {
  const gap = target - state.p;
  if (!gap) return;
  if (Math.abs(gap) < 0.001) return ((state.p = target), settle());
  state.p += gap * (1 - Math.exp(-dt / 120));
  render();
});

// After the cards stop: hover whatever is now under the mouse, and buffer the videos nearby.
let mouse;
addEventListener("pointermove", (e) => e.pointerType === "mouse" && (mouse = [e.clientX, e.clientY]), { passive: true });
function settle() {
  render();
  if (mouse) hovered = document.elementFromPoint(...mouse)?.closest(".card") ?? null;
  const n = list.length;
  const at = list.indexOf(front());
  [-1, 0, 1].forEach((d) => {
    const v = list[(at + d + n) % n].querySelector("video");
    if (v) v.preload = "auto";
  });
  sync();
}

// "Now showing" panel
const two = (n) => String(n).padStart(2, "0");
function now(card) {
  $(".num").textContent = two(list.indexOf(card) + 1);
  $(".total").textContent = `/ ${two(list.length)}`;
  const text = `${card.work.title} · ${card.work.meta}`;
  if ($(".name").textContent === text) return;
  $(".name").textContent = text;
  // the glow and the giant title take the front card's colour
  [".aura", ".big"].forEach((s) => $(s).style.setProperty("--accent", card.work.color));
  let i = 0;
  $(".big").style.setProperty("--len", Math.max(4, ...card.work.title.split(" ").map((w) => w.length)));
  $(".big").innerHTML = card.work.title.split(" ")
    .map((word) => `<span>${[...word].map((c) => `<i style="--i:${i++}">${c}</i>`).join("")}</span>`)
    .join("");
}

// Free movement while the input runs, then settle on a whole card.
function drive(delta) {
  clearTimeout(snapTimer);
  go(target + delta);
  snapTimer = setTimeout(() => go(delta >= 0 ? Math.ceil(target - 0.001) : Math.floor(target + 0.001)), 160);
}

gsap.registerPlugin(Observer);
const input = Observer.create({
  target: window,
  type: "wheel,touch,pointer",
  dragMinimum: 6,
  onPress: () => (dragged = false),
  onDragStart: () => (dragged = true),
  onChangeY: (self) => {
    const wheel = self.event.type === "wheel";
    if (!wheel && !self.isDragging) return;
    // wheel down and drag up both move forward
    drive(wheel ? self.deltaY * 0.01 : -self.deltaY * 0.008);
  },
});

addEventListener("keydown", (e) => {
  const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
  if (!step || sheet.open) return;
  e.preventDefault();
  go(Math.round(target) + step);
});

// Card -> full sheet: the panel grows out of the card's rectangle.
let from;
function open(card) {
  const w = card.work;
  const r = card.getBoundingClientRect();
  sheet.style.setProperty("--c", w.color);
  $(".sheet .hero").innerHTML = art(w);
  $("#sheet-title").textContent = w.title;
  $(".sheet .meta").textContent = w.meta;
  $(".sheet .body").textContent = w.text;
  input.disable();
  sheet.showModal();
  sheet.scrollTop = 0;
  sync();
  play($(".sheet .hero video"), true);
  const s = sheet.getBoundingClientRect();
  from = { x: r.left - s.left, y: r.top - s.top, scaleX: r.width / s.width, scaleY: r.height / s.height };
  gsap.fromTo(sheet, { ...from, transformOrigin: "0 0" }, { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: time(0.56), ease: "expo.out", clearProps: "transform" });
}

function close() {
  gsap.to(sheet, { ...from, transformOrigin: "0 0", duration: time(0.4), ease: "power3.inOut", onComplete: () => {
    sheet.close();
    gsap.set(sheet, { clearProps: "transform" });
  } });
}

$(".close").addEventListener("click", (e) => (e.preventDefault(), close()));
sheet.addEventListener("cancel", (e) => (e.preventDefault(), close()));
sheet.addEventListener("close", () => (input.enable(), play($(".sheet .hero video"), false), sync()));
stage.addEventListener("pointerover", (e) => ((hovered = e.target.closest(".card")), sync()));
stage.addEventListener("pointerleave", () => ((hovered = null), sync()));
stage.addEventListener("focusin", sync);
stage.addEventListener("focusout", sync);

stage.addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  // detail is 0 for keyboard clicks, which must work even after a drag
  if (!card || (dragged && e.detail)) return;
  if (card !== front()) {
    const n = list.length;
    let d = (((list.indexOf(card) - Math.round(target)) % n) + n) % n;
    if (mode === "reel" && d > n / 2) d -= n;
    go(Math.round(target) + d);
  } else if (card.work.type === "case") open(card);
  else {
    card.classList.toggle("flipped");
    sync();
  }
});

// Filters and the sliding pill
const filters = [...document.querySelectorAll("[data-filter]")];
function movePill() {
  const b = $('[data-filter][aria-pressed="true"]');
  Object.assign($(".pill").style, { width: `${b.offsetWidth}px`, height: `${b.offsetHeight}px`, transform: `translate(${b.offsetLeft}px, ${b.offsetTop}px)` });
}

filters.forEach((b) =>
  b.addEventListener("click", () => {
    filters.forEach((x) => x.setAttribute("aria-pressed", x === b));
    movePill();
    clearTimeout(snapTimer);
    const f = b.dataset.filter;
    list = cards.filter((c) => f === "all" || c.work.type === f);
    cards.forEach((c) => (c.hidden = !list.includes(c)));
    state.p = 0;
    go(0);
    render();
    gsap.from(list.map((c) => c.firstElementChild), { y: 46, opacity: 0, duration: time(0.6), stagger: time(0.04), ease: "expo.out", clearProps: "all" });
  })
);

$(".view").addEventListener("click", (e) => {
  mode = mode === "reel" ? "deck" : "reel";
  document.body.dataset.mode = mode;
  e.currentTarget.textContent = `View: ${mode === "reel" ? "Reel" : "Deck"}`;
  e.currentTarget.setAttribute("aria-pressed", mode === "deck");
  cards.forEach((c) => c.classList.add("moving"));
  render();
  setTimeout(() => cards.forEach((c) => c.classList.remove("moving")), 700);
});

const mail = $(".mail");
["mouseenter", "focus"].forEach((t) => mail.addEventListener(t, () => (mail.textContent = mail.dataset.hover)));
["mouseleave", "blur"].forEach((t) => mail.addEventListener(t, () => (mail.textContent = "Contact")));

addEventListener("resize", () => (render(), movePill()));
document.fonts.ready.then(movePill);
document.body.dataset.mode = mode;
go(0);
settle();
movePill();

// Loader, then header, work and text in turn.
const ease = "expo.out";
gsap
  .timeline()
  .to(".loader", { yPercent: -100, duration: time(0.8), delay: time(0.7), ease: "power4.inOut" })
  .set(".loader", { display: "none" })
  .from(".top", { opacity: 0, duration: time(0.6) }, "<")
  .from(".stage", { opacity: 0, y: 100, duration: time(1), ease }, "-=0.4")
  .from(".about, .filters", { opacity: 0, y: 60, duration: time(1), stagger: time(0.1), ease }, "-=0.8");
