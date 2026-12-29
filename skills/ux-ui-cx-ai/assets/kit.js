/* kit.js: the few movements that need a script. Copy what you use into the page.
 * Everything works without it: values change at once, nothing stays hidden. */
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Things below the first screen enter when their first line is seen. Until then they simply stand there */
const enter = (root = document) => {
  const seen = new IntersectionObserver((list) => {
    for (const { target, isIntersecting } of list) if (isIntersecting) { target.classList.remove('wait'); seen.unobserve(target); }
  });
  for (const el of root.querySelectorAll('[data-enter]')) if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('wait'); seen.observe(el); }
};

/* One word or number rolls into the next: roll(el, 'Two'). Give el the class "roll" */
const roll = (el, text, up = true) => {
  if (el.dataset.now === text || (!el.dataset.now && el.textContent === text)) return;
  const before = el.dataset.now ?? el.textContent;
  el.dataset.now = text;
  if (still()) { el.textContent = text; return; }
  const [old, next] = [before, text].map((t) => Object.assign(document.createElement('span'), { textContent: t }));
  old.ariaHidden = 'true';
  el.replaceChildren(old, next);
  const go = { duration: 460, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', fill: 'both' };
  old.animate({ transform: ['none', `translateY(${up ? -105 : 105}%)`] }, go);
  next.animate({ transform: [`translateY(${up ? 105 : -105}%)`, 'none'] }, go).finished.then(() => { if (el.dataset.now === text) el.textContent = text; });
};

/* A number runs to its value: count(el, 0, 4218, (v) => v.toLocaleString('en-GB')). Once, when it arrives */
const count = (el, from, to, write = (v) => String(Math.round(v)), lasts = 900) => {
  el.setAttribute('aria-label', write(to));
  if (still()) { el.textContent = write(to); return; }
  const start = performance.now();
  const step = (t) => {
    const p = Math.min(1, (t - start) / lasts);
    el.textContent = write(from + (to - from) * (1 - (1 - p) ** 4));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

/* A calm line through points: path.setAttribute('d', curve([[0, 90], [120, 40], [240, 62]])). Never overshoots the values */
const curve = (p) => {
  const s = p.slice(1).map(([x, y], i) => (y - p[i][1]) / (x - p[i][0]));
  const m = p.map((_, i) => (i === 0 ? s[0] : i === s.length ? s[i - 1] : s[i - 1] * s[i] <= 0 ? 0 : (2 * s[i - 1] * s[i]) / (s[i - 1] + s[i])));
  return p.slice(1).reduce((d, [x, y], i) => {
    const [a, b] = p[i], w = (x - a) / 3, n = (v) => +v.toFixed(1);
    return `${d}C${n(a + w)} ${n(b + m[i] * w)} ${n(x - w)} ${n(y - m[i + 1] * w)} ${n(x)} ${n(y)}`;
  }, `M${p[0][0]} ${p[0][1]}`);
};

/* Two states of the page, shared things travel: morph(() => render()). Give them the same view-transition-name */
const morph = (change) => (document.startViewTransition && !still() ? document.startViewTransition(change).finished : Promise.resolve(change()));

/* The result of an action with a way back: say('Oleg has the key', 'Undo', () => putBack()) */
const say = (text, back, undo) => {
  const box = document.querySelector('.note') || document.body.appendChild(Object.assign(document.createElement('div'), { className: 'note' }));
  box.setAttribute('role', 'status');
  const words = Object.assign(document.createElement('span'), { textContent: text });
  box.replaceChildren(words);
  if (back) box.append(Object.assign(document.createElement('button'), { type: 'button', textContent: back, onclick() { box.classList.remove('on'); undo?.(); } }));
  requestAnimationFrame(() => box.classList.add('on'));
  clearTimeout(say.timer);
  const leave = () => { say.timer = setTimeout(() => box.classList.remove('on'), back ? 8000 : 4000); };
  box.onpointerenter = box.onfocusin = () => clearTimeout(say.timer);
  box.onpointerleave = box.onfocusout = leave;
  leave();
};
