/* Subtle motion with Motion (motion.dev, the vanilla-JS sibling of Framer Motion).
   The hero settles in on load; sections rise gently the first time they scroll into view.
   Nothing is hidden unless this script runs, and reduced-motion users get a static page. */
import { animate, inView, stagger } from "https://cdn.jsdelivr.net/npm/motion@11.11.17/+esm";

window.__motion = true;
const root = document.documentElement;
const ease = [0.22, 1, 0.36, 1];

if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
  root.classList.add("motion-off");
} else {
  // hero: the photo eases back from a slight zoom, then the copy rises line by line
  const img = document.querySelector(".hero-img");
  if (img) animate(img, { scale: [1.06, 1] }, { duration: 1.8, ease });
  animate(".hero-copy > *", { opacity: [0, 1], y: [14, 0] }, { duration: 0.8, delay: stagger(0.12, { startDelay: 0.35 }), ease });

  // sections: hide only what is still below the fold, then reveal it on first view
  const groups = [
    [".c-head"], [".product", 0.08], [".cuts img", 0.06], [".banner-copy"],
    [".split-copy"], [".split-pic"], [".note-from"], [".faq h2"], [".acc details", 0.05],
  ];
  for (const [sel, gap] of groups) {
    const els = [...document.querySelectorAll(sel)].filter(el => el.getBoundingClientRect().top > innerHeight);
    if (!els.length) continue;
    els.forEach(el => { el.style.opacity = 0; });
    if (gap) {
      inView(els[0].parentElement, () => {
        animate(els, { opacity: [0, 1], y: [24, 0] }, { duration: 0.7, delay: stagger(gap), ease });
      }, { amount: 0.15 });
    } else {
      els.forEach(el => inView(el, () => {
        animate(el, { opacity: [0, 1], y: [24, 0] }, { duration: 0.7, ease });
      }, { amount: 0.2 }));
    }
  }
}
