// Extra motion. Decoration only: if the CDN fails, the site works without it.
import { animate, createAnimatable } from "animejs";

const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Counter rolls in whenever main.js changes it.
const num = document.querySelector(".num");
if (!still)
  new MutationObserver(() => animate(num, { translateY: ["40%", "0%"], rotateX: [-80, 0], opacity: [0, 1], duration: 600, ease: "outExpo" }))
    .observe(num, { childList: true });

// The front card leans toward the pointer.
if (!still && matchMedia("(hover: hover)").matches) {
  const tilts = new Map();
  const tilt = (face) => {
    if (!tilts.has(face)) tilts.set(face, createAnimatable(face, { rotateX: 500, rotateY: 500, ease: "outQuad" }));
    return tilts.get(face);
  };
  let leaning;
  const rest = () => leaning && (tilt(leaning).rotateX(0).rotateY(0), (leaning = null));
  addEventListener("pointermove", (e) => {
    const card = e.target.closest?.(".card.is-front");
    const face = card?.querySelector(".front");
    if (face !== leaning) rest();
    if (!face) return;
    const r = card.getBoundingClientRect();
    leaning = face;
    tilt(face).rotateX(((r.top + r.height / 2 - e.clientY) / r.height) * 12).rotateY(((e.clientX - r.left - r.width / 2) / r.width) * 12);
  }, { passive: true });
}
