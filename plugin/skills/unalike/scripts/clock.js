/* clock.js: a clock the camera turns by hand.
 *
 * look.mjs --film puts this into the page before the page's own scripts run. From then on
 * time stands still. __clock.to(600) moves timers, animation frames, transitions and CSS or
 * script animations to the 600th millisecond, so a film shows exact moments and looks the
 * same on a slow computer. Nothing here belongs into a product.
 */
(() => {
  if (window.__clock) return;
  const frame = window.requestAnimationFrame.bind(window);
  const later = window.setTimeout.bind(window);
  const RealDate = window.Date;
  const started = RealDate.now();
  const FRAME = 1000 / 60;
  let now = 0;
  let ids = 0;
  const frames = new Map();
  const timers = new Map();
  const held = new Map();

  performance.now = () => now;
  window.Date = class extends RealDate {
    constructor(...args) { if (args.length) super(...args); else super(started + now); }
    static now() { return started + now; }
  };
  window.requestAnimationFrame = (f) => { ids += 1; frames.set(ids, f); return ids; };
  window.cancelAnimationFrame = (i) => { frames.delete(i); };
  const timer = (least, repeat) => (f, ms = 0, ...args) => {
    const wait = Math.max(least, Number(ms) || 0);
    ids += 1;
    timers.set(ids, { at: now + wait, every: repeat ? wait : 0, f, args });
    return ids;
  };
  window.setTimeout = timer(0, false);
  window.setInterval = timer(4, true);
  window.clearTimeout = (i) => { timers.delete(i); };
  window.clearInterval = window.clearTimeout;

  /* an error in the page is reported as usual and does not stop the clock */
  const call = (f, args) => { try { if (typeof f === 'function') f(...args); } catch (e) { later(() => { throw e; }); } };

  /* every animation that runs on time is paused and set to the time of this clock */
  const hold = () => {
    for (const a of document.getAnimations()) {
      if (a.timeline !== document.timeline || a.playState === 'finished') continue;
      if (!held.has(a)) {
        if (a.playState === 'paused') continue;
        held.set(a, now);
        a.pause();
      }
      const t = (now - held.get(a)) * (a.playbackRate || 1);
      const end = a.effect?.getComputedTiming().endTime ?? Infinity;
      if (t < end) a.currentTime = t;
      else { held.delete(a); try { a.finish(); } catch { a.currentTime = t; } }
    }
  };
  const drawn = () => new Promise((done) => { frame(() => frame(() => done())); });
  const watch = () => { if (now === 0) { hold(); frame(watch); } };
  frame(watch);

  window.__clock = {
    drawn,
    async to(goal) {
      hold();
      while (now < goal - 1e-6) {
        now = Math.min(goal, now + FRAME);
        for (const [i, t] of [...timers].sort((a, b) => a[1].at - b[1].at)) {
          if (t.at > now || !timers.has(i)) continue;
          if (t.every) t.at += t.every; else timers.delete(i);
          call(t.f, t.args);
          await null;
        }
        const due = [...frames.values()];
        frames.clear();
        due.forEach((f) => call(f, [now]));
        await null;
        await null;
        hold();
      }
      await drawn();
      hold();
      return now;
    },
  };
})();
