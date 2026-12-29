/* measure.js: reads the rendered page and reports what a ruler can tell.
 *
 * Runs inside the page. Paste it into DevTools, pass it to any browser tool that
 * evaluates JavaScript, or let look.mjs run it. It changes nothing on the page.
 *
 * Every finding points at a rule in references/rules.md and is a place to look,
 * not a verdict. Taste, meaning and flow are outside its reach: see `cannotTell`.
 */
(() => {
  const VW = document.documentElement.clientWidth || innerWidth;
  const VH = innerHeight;
  const NARROW = VW < 600;
  const startY = scrollY;
  const findings = new Map();
  const facts = { viewport: `${VW}x${VH}`, title: document.title || null, lang: document.documentElement.lang || null };

  /* ---------- helpers ---------- */
  const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();
  const cut = (s, n = 44) => (s.length > n ? s.slice(0, n - 1) + '…' : s);
  const round = (n, d = 1) => Math.round(n * 10 ** d) / 10 ** d;
  const css = (el, pseudo) => getComputedStyle(el, pseudo);
  const where = (el) => {
    const cls = typeof el.className === 'string' ? el.className.trim().split(/\s+/).filter(Boolean).slice(0, 2) : [];
    const name = el.tagName.toLowerCase() + (el.id ? `#${el.id}` : '') + cls.map((c) => `.${c}`).join('');
    const text = clean(el.innerText || el.getAttribute('aria-label') || el.getAttribute('alt') || '');
    return text ? `${name} "${cut(text)}"` : name;
  };
  const note = (rule, what, el, detail) => {
    const key = `${rule}|${what}`;
    if (!findings.has(key)) findings.set(key, { rule, what, count: 0, examples: [] });
    const f = findings.get(key);
    f.count += 1;
    const line = [el && (typeof el === 'string' ? el : where(el)), detail].filter(Boolean).join(': ');
    if (f.examples.length < 5 && !f.examples.includes(line)) f.examples.push(line);
  };
  const effectiveOpacity = (el) => {
    let o = 1;
    for (let e = el; e; e = e.parentElement) o *= parseFloat(css(e).opacity);
    return o;
  };
  const shown = (el) => {
    if (el.checkVisibility && !el.checkVisibility({ visibilityProperty: true })) return false;
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1;
  };
  const hiddenFromReaders = (el) => !!el.closest('[aria-hidden="true"], [inert]');
  /* A row that walks by is cut at its ends on purpose */
  const walkers = document.getAnimations ? document.getAnimations().filter((a) => a.effect?.getComputedTiming().iterations === Infinity).map((a) => a.effect.target) : [];
  const walks = (el) => walkers.some((w) => w && w.contains(el));

  /* ---------- colour ---------- */
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const colourCache = new Map();
  const rgba = (value) => {
    if (colourCache.has(value)) return colourCache.get(value);
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = '#000';
    ctx.fillStyle = value;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
    const out = { r, g, b, a: a / 255 };
    colourCache.set(value, out);
    return out;
  };
  const over = (top, under) => {
    const a = top.a + under.a * (1 - top.a);
    if (!a) return { r: 0, g: 0, b: 0, a: 0 };
    const mix = (k) => (top[k] * top.a + under[k] * under.a * (1 - top.a)) / a;
    return { r: mix('r'), g: mix('g'), b: mix('b'), a };
  };
  const linear = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const luminance = (c) => 0.2126 * linear(c.r) + 0.7152 * linear(c.g) + 0.0722 * linear(c.b);
  const contrast = (a, b) => {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
  };
  const oklch = (c) => {
    const [r, g, b] = [linear(c.r), linear(c.g), linear(c.b)];
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
    const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
    return { l: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, c: Math.hypot(A, B), h: (Math.atan2(B, A) * 180 / Math.PI + 360) % 360 };
  };
  const hex = (c) => '#' + [c.r, c.g, c.b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
  const COLOUR = /(?:rgba?|hsla?|oklch|oklab|lab|lch|color|hwb)\([^()]*\)|#[0-9a-f]{3,8}\b/gi;

  /* ---------- text inventory ---------- */
  const texts = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = clean(node.nodeValue);
    const el = node.parentElement;
    if (!text || !el || el.closest('script, style, noscript, template, option, svg title')) continue;
    if (!shown(el)) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    const rects = [...range.getClientRects()].filter((r) => r.width > 0.5 && r.height > 0.5);
    if (!rects.length) continue;
    const s = css(el);
    texts.push({ el, text, rects, s, size: parseFloat(s.fontSize), weight: +s.fontWeight || 400, opacity: effectiveOpacity(el), y: rects[0].top + scrollY });
  }
  const visibleTexts = texts.filter((t) => t.opacity > 0.05);
  facts.words = visibleTexts.reduce((n, t) => n + t.text.split(' ').length, 0);

  /* Text that is on the page but invisible before anyone scrolls */
  texts.filter((t) => t.opacity <= 0.05 && t.y > VH).forEach((t) => note('M2', 'text stays invisible until something reveals it', t.el));

  /* ---------- contrast, measured against what is really underneath ---------- */
  const unblock = document.createElement('style');
  unblock.textContent = '*{pointer-events:auto!important;scroll-behavior:auto!important}';
  document.head.append(unblock);
  const MEDIA = /^(IMG|VIDEO|CANVAS|PICTURE|IFRAME)$/;
  const canvasColour = over(rgba(css(document.documentElement).backgroundColor), { r: 255, g: 255, b: 255, a: 1 });
  const backdrops = (t, x, y) => {
    let stack = document.elementsFromPoint(x, y);
    const at = stack.findIndex((e) => e === t.el || t.el.contains(e));
    if (at >= 0) stack = stack.slice(at);
    else { stack = []; for (let e = t.el; e; e = e.parentElement) stack.push(e); }
    let layers = [{ r: 0, g: 0, b: 0, a: 0 }];
    let unsure = false;
    for (const e of stack) {
      const s = css(e);
      if (MEDIA.test(e.tagName) && e !== t.el) { unsure = true; break; }
      if (s.backdropFilter && s.backdropFilter !== 'none') unsure = true;
      if (e !== t.el || !/^inline$/.test(s.display)) for (const side of ['::before', '::after']) {
        const q = css(e, side);
        if (q.content !== 'none' && q.content !== 'normal' && /absolute|fixed/.test(q.position) && (q.backgroundImage !== 'none' || rgba(q.backgroundColor).a > 0.05) && parseFloat(q.opacity) > 0.05) unsure = true;
      }
      const image = s.backgroundImage;
      if (image && image !== 'none' && s.webkitBackgroundClip !== 'text' && s.backgroundClip !== 'text') {
        if (/url\(/.test(image)) { unsure = true; break; }
        const stops = (image.match(COLOUR) || []).map(rgba);
        if (stops.length) {
          layers = stops.flatMap((stop) => layers.map((l) => over(l, stop)));
          layers = layers.sort((a, b) => luminance(a) - luminance(b));
          layers = [layers[0], layers[layers.length - 1]];
          if (contrast(...layers) > 1.2) unsure = true;
        }
      }
      const bg = rgba(s.backgroundColor);
      if (bg.a) layers = layers.map((l) => over(l, bg));
      if (layers.every((l) => l.a > 0.99)) break;
    }
    return { layers: layers.map((l) => over(l, canvasColour)), unsure };
  };
  const paints = (e) => {
    const s = css(e);
    if (parseFloat(s.opacity) < 0.3) return false;
    if (e.ownerSVGElement) return [s.fill, s.stroke].some((v) => v && v !== 'none' && !/^url/.test(v) && rgba(v).a > 0.3);
    return MEDIA.test(e.tagName) || rgba(s.backgroundColor).a > 0.3 || /url\(|gradient/.test(s.backgroundImage);
  };
  const pinned = (e) => { for (let p = e; p; p = p.parentElement) if (/fixed|sticky/.test(css(p).position)) return true; return false; };
  const lidOf = (t, r) => {
    for (const x of [r.left + 3, r.left + r.width / 2, r.right - 3]) {
      if (x < 1 || x > VW - 1) continue;
      const stack = document.elementsFromPoint(x, r.top + r.height / 2);
      const at = stack.findIndex((e) => e === t.el || t.el.contains(e));
      const lid = at > 0 && stack.slice(0, at).find((e) => !e.contains(t.el) && paints(e) && !pinned(e));
      if (lid) return lid;
    }
    return null;
  };
  const checkedPairs = new Set();
  /* Text whose ground only a camera can judge. look.mjs reads the pixels; without it, use your eyes */
  const onPicture = [];
  [...visibleTexts].sort((a, b) => a.y - b.y).forEach((t) => {
    if (t.el.closest(':disabled, [aria-disabled="true"]') || hiddenFromReaders(t.el)) return;
    if (css(t.el).webkitTextFillColor === 'rgba(0, 0, 0, 0)' || t.s.backgroundClip === 'text') return;
    const top = t.y - scrollY;
    if (top < 0 || top > innerHeight - 4) scrollTo(0, Math.max(0, t.y - innerHeight / 3));
    const range = document.createRange();
    const node = [...t.el.childNodes].find((n) => n.nodeType === 3 && clean(n.nodeValue));
    if (!node) return;
    range.selectNodeContents(node);
    const r = range.getClientRects()[0];
    if (!r) return;
    const x = Math.min(Math.max(r.left + Math.min(r.width / 2, 40), 1), VW - 1);
    const lid = lidOf(t, r);
    if (lid) note('L7', 'something covers the text', t.el, `covered by ${where(lid)}`);
    const { layers, unsure } = backdrops(t, x, r.top + r.height / 2);
    const ink = rgba(t.s.color);
    const large = t.size >= 24 || (t.size >= 18.66 && t.weight >= 700);
    const need = large ? 3 : 4.5;
    if (unsure) {
      const rects = t.rects.slice(0, 4).map((q) => [q.left, q.top + startY + q.height * 0.2, q.width, q.height * 0.6].map((v) => round(v)));
      onPicture.push({ where: where(t.el), ink: [ink.r, ink.g, ink.b, ink.a * t.opacity], need, rects });
      return;
    }
    const worst = Math.min(...layers.map((l) => contrast(over({ ...ink, a: ink.a * t.opacity }, l), l)));
    const key = `${t.s.color}|${layers.map(hex)}|${need}|${where(t.el)}`;
    if (worst < need - 0.005 && !checkedPairs.has(key)) {
      checkedPairs.add(key);
      note('C2', 'text contrast below the minimum', t.el, `${round(worst, 2)}:1, needs ${need}:1 (${hex(ink)} on ${hex(layers[0])})`);
    }
  });
  if (onPicture.length) facts.textOverPictures = `${onPicture.length} text pieces over a photo, gradient or glass: check them by eye`;
  scrollTo(0, startY);
  unblock.remove();

  /* ---------- type ---------- */
  const tally = (list, key) => {
    const m = new Map();
    list.forEach((t) => { const k = key(t); m.set(k, (m.get(k) || 0) + t.text.length); });
    return [...m].sort((a, b) => b[1] - a[1]);
  };
  const sizes = tally(visibleTexts, (t) => round(t.size, 1)).map(([s]) => s).sort((a, b) => b - a).filter((s, i, all) => !i || all[i - 1] - s >= 0.6);
  facts.fontSizes = sizes;
  facts.fontWeights = tally(visibleTexts, (t) => t.weight).map(([w]) => w).sort((a, b) => a - b);
  const firstFamily = (s) => s.fontFamily.split(',')[0].replace(/["']/g, '').trim();
  const families = tally(visibleTexts, (t) => firstFamily(t.s)).map(([f]) => f);
  facts.fontFamilies = families;
  if (sizes.length > 6) note('T1', `${sizes.length} font sizes on one page`, null, sizes.join(', '));
  sizes.slice(0, -1).forEach((s, i) => { if (s / sizes[i + 1] < 1.1) note('T1', 'two sizes too close to tell apart', null, `${s}px and ${sizes[i + 1]}px`); });
  if (families.length > 3) note('T2', `${families.length} font families`, null, families.join(', '));
  const GENERIC = /^(serif|sans-serif|monospace|cursive|system-ui|ui-[a-z-]+|-apple-system|BlinkMacSystemFont|inherit|initial)$/i;
  const width = (font) => { ctx.font = font; return ctx.measureText('mmmWWWiiilll0123456789').width; };
  families.filter((f) => !GENERIC.test(f)).forEach((f) => {
    const missing = ['monospace', 'serif'].every((g) => Math.abs(width(`40px "${f}", ${g}`) - width(`40px ${g}`)) < 0.01);
    if (missing) note('T2', 'font named in CSS but not loaded, a fallback is showing', null, f);
  });
  const blocks = new Map();
  visibleTexts.forEach((t) => {
    let b = t.el;
    while (b.parentElement && /^(inline|contents)/.test(css(b).display)) b = b.parentElement;
    if (!blocks.has(b)) blocks.set(b, t);
  });
  blocks.forEach((t, b) => {
    const text = clean(b.innerText);
    const lh = parseFloat(css(b).lineHeight) / t.size;
    if (text.length > 140 && !b.querySelector('p, li, div, table')) {
      const lines = Math.max(1, Math.round(b.getBoundingClientRect().height / (parseFloat(css(b).lineHeight) || t.size * 1.2)));
      const perLine = text.length / lines;
      if (perLine > 90) note('T3', 'lines too long to read comfortably', b, `about ${Math.round(perLine)} characters`);
      if (lh && lh < 1.35) note('T3', 'running text set too tight', b, `line height ${round(lh, 2)}`);
    }
    if (t.size >= 40 && lh > 1.25 && b.getBoundingClientRect().height > t.size * 1.8) note('T3', 'display text set too loose', b, `line height ${round(lh, 2)} at ${t.size}px`);
  });
  visibleTexts.filter((t) => t.size < 12 && t.text.length > 2 && !hiddenFromReaders(t.el)).forEach((t) => note('T3', 'text under 12px', t.el, `${round(t.size, 1)}px`));

  /* ---------- controls ---------- */
  const CONTROLS = 'a[href], button, input:not([type=hidden]), select, textarea, summary, [role=button], [role=link], [role=tab], [role=checkbox], [role=switch], [role=radio], [role=menuitem], [role=option], [tabindex]:not([tabindex="-1"])';
  const onPage = (e) => { const r = e.getBoundingClientRect(); return r.right > 0 && r.bottom + scrollY > 0; };
  const controls = [...document.querySelectorAll(CONTROLS)].filter((e) => shown(e) && onPage(e) && !hiddenFromReaders(e));
  const accName = (e) => {
    const by = (e.getAttribute('aria-labelledby') || '').split(/\s+/).map((id) => id && document.getElementById(id)?.textContent).filter(Boolean).join(' ');
    const label = e.labels && [...e.labels].map((l) => l.textContent).join(' ');
    const inner = [e.textContent, ...[...e.querySelectorAll('img[alt], [aria-label], svg title')].map((n) => n.getAttribute('alt') || n.getAttribute('aria-label') || n.textContent)].join(' ');
    return clean(by || e.getAttribute('aria-label') || label || (/^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName) ? (/^(submit|button|reset)$/.test(e.type) ? e.value : '') : inner) || e.getAttribute('title'));
  };
  const targets = controls.map((e) => {
    const { left: l, top: t, right: r, bottom: b } = e.getBoundingClientRect();
    const box = { e, l, t, r, b };
    /* A stretched ::after makes the target larger than the words */
    for (const side of ['::before', '::after']) {
      const q = css(e, side);
      const [top, right, bottom, left] = ['top', 'right', 'bottom', 'left'].map((k) => parseFloat(q[k]));
      if (q.content === 'none' || q.position !== 'absolute' || q.pointerEvents === 'none' || [top, right, bottom, left].some(Number.isNaN)) continue;
      let host = e;
      while (host.parentElement && css(host).position === 'static') host = host.parentElement;
      const o = host.getBoundingClientRect();
      Object.assign(box, { l: Math.min(box.l, o.left + left), t: Math.min(box.t, o.top + top), r: Math.max(box.r, o.right - right), b: Math.max(box.b, o.bottom - bottom) });
    }
    if (e.labels) [...e.labels].forEach((q) => { const o = q.getBoundingClientRect(); box.l = Math.min(box.l, o.left); box.t = Math.min(box.t, o.top); box.r = Math.max(box.r, o.right); box.b = Math.max(box.b, o.bottom); });
    return box;
  });
  const small = (o) => o.r - o.l < 23.5 || o.b - o.t < 23.5;
  const crowded = (o) => {
    const [x, y] = [(o.l + o.r) / 2, (o.t + o.b) / 2];
    return targets.some((n) => {
      if (n === o || n.e.contains(o.e) || o.e.contains(n.e)) return false;
      if (small(n)) return Math.hypot((n.l + n.r) / 2 - x, (n.t + n.b) / 2 - y) < 24;
      return Math.hypot(Math.max(n.l - x, 0, x - n.r), Math.max(n.t - y, 0, y - n.b)) < 12;
    });
  };
  targets.forEach((box) => {
    const { e } = box;
    const field = /^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName);
    if (!accName(e)) note(field ? 'X4' : 'X3', field ? 'field without a label' : 'control without a name for screen readers', e, field && e.placeholder ? `placeholder "${cut(e.placeholder, 30)}" is not a label` : '');
    const [w, h] = [box.r - box.l, box.b - box.t];
    const inline = css(e).display === 'inline' && clean(e.parentElement?.innerText).length > clean(e.innerText).length + 3;
    if (inline) return;
    if (small(box) && crowded(box)) note('X2', 'target smaller than 24 by 24, with another one close by', e, `${Math.round(w)}x${Math.round(h)}`);
    else if (NARROW && (w < 43.5 || h < 43.5)) note('X2', 'touch target smaller than 44 by 44', e, `${Math.round(w)}x${Math.round(h)}`);
  });
  const buttonLike = controls.filter((e) => {
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName) && !/^(submit|button)$/.test(e.type)) return false;
    const bg = rgba(css(e).backgroundColor);
    const label = clean(e.innerText);   // one or two letters in a circle are a person, not an action
    return bg.a > 0.5 && label.length < 40 && label.length !== 1 && label.length !== 2 && e.getBoundingClientRect().height < 90;
  });
  const strong = buttonLike.filter((e) => {
    if (e.matches('[aria-current]:not([aria-current="false"]), [aria-selected="true"], [aria-pressed="true"], [aria-checked="true"], [role=tab]')) return false;
    const r = e.getBoundingClientRect();
    if (r.top + scrollY > VH) return false;
    let p = e.parentElement;
    while (p && rgba(css(p).backgroundColor).a < 0.5) p = p.parentElement;
    return contrast(rgba(css(e).backgroundColor), p ? rgba(css(p).backgroundColor) : canvasColour) >= 3;
  });
  const strongLabels = [...new Set(strong.map((e) => clean(e.innerText) || accName(e)))].filter(Boolean);
  facts.strongButtonsOnFirstScreen = strongLabels.slice(0, 8);
  if (strongLabels.length > 1) note('F2', `${strongLabels.length} equally strong buttons on the first screen`, null, strongLabels.slice(0, 6).join(' / '));
  const VAGUE = /^(submit|ok|okay|confirm|click here|learn more|read more|get started|continue|yes|no|go|отправить|ок|подтвердить|подробнее|узнать больше|начать|да|нет)$/i;
  const isButton = (e) => /^(BUTTON|SUMMARY)$/.test(e.tagName) || e.getAttribute('role') === 'button' || buttonLike.includes(e);
  controls.forEach((e) => {
    const label = clean(e.innerText || e.value || '');
    if (VAGUE.test(label.replace(/[\s→➔➜➝⟶»›↗]+$/, ''))) note('F3', 'label does not say what will happen', e);
    if (isButton(e) && /[→➔➜➝⟶»›↗]\s*$/.test(label)) note('I4', 'arrow on a button', e);
  });

  /* ---------- structure for assistive technology ---------- */
  if (!facts.lang) note('X3', 'page language is not declared', 'html');
  if (!facts.title) note('X3', 'page has no title', 'head');
  const vp = document.querySelector('meta[name=viewport]')?.content || '';
  if (!vp) note('X1', 'no viewport meta tag', 'head');
  if (/user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?\b/.test(vp)) note('X1', 'zoom is blocked', 'meta viewport', vp);
  const heads = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(shown);
  if (!heads.some((h) => h.tagName === 'H1')) note('X3', 'no level-one heading', 'body');
  heads.forEach((h, i) => { if (i && +h.tagName[1] - +heads[i - 1].tagName[1] > 1) note('X3', 'heading level skipped', h, `${heads[i - 1].tagName} then ${h.tagName}`); });
  document.querySelectorAll('img').forEach((i) => {
    if (!i.hasAttribute('alt') && !hiddenFromReaders(i)) note('X3', 'image without alt', i, cut(i.currentSrc || i.src, 60));
    if (!shown(i)) return;
    if (i.complete && !i.naturalWidth) note('I1', 'image did not load', i, cut(i.src, 60));
    const held = css(i).position === 'absolute' || (i.computedStyleMap && String(i.computedStyleMap().get('height')) !== 'auto');
    if (css(i).aspectRatio === 'auto' && !held && !(i.getAttribute('width') && i.getAttribute('height'))) note('S3', 'image size not reserved, the page may jump', i);
  });
  if (!document.querySelector('main, [role=main]')) note('X3', 'no main landmark', 'body');

  /* ---------- layout ---------- */
  const doc = document.scrollingElement;
  if (doc.scrollWidth > VW + 1) {
    note('X1', 'page scrolls sideways', null, `${doc.scrollWidth}px wide in a ${VW}px window`);
    [...document.body.querySelectorAll('*')].filter((e) => {
      const r = e.getBoundingClientRect();
      if (r.right <= VW + 1 || r.width < 2) return false;
      for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) if (css(p).overflowX !== 'visible') return false;
      return ![...e.children].some((c) => c.getBoundingClientRect().right >= r.right - 1);
    }).slice(0, 5).forEach((e) => note('X1', 'sticks out of the window', e, `right edge at ${Math.round(e.getBoundingClientRect().right)}px`));
  }
  const edgeOf = new Map();
  blocks.forEach((t, b) => {
    if (/center|right|end/.test(css(b).textAlign) || b.closest('button, nav, table, svg, [role=tablist]')) return;
    for (let p = b, n = 0; p && n < 4; p = p.parentElement, n++) if (css(p).position === 'absolute') return;
    const x = Math.round(Math.min(...t.rects.map((r) => r.left)));
    if (x >= 0 && x < VW) (edgeOf.get(x) || edgeOf.set(x, []).get(x)).push(b);
  });
  const edges = [...edgeOf].sort((a, b) => a[0] - b[0]);
  facts.leftEdges = edges.filter(([, l]) => l.length > 1).map(([x, l]) => `${x}px x${l.length}`).slice(0, 14);
  edges.slice(0, -1).forEach(([x, l], i) => {
    const [nx, nl] = edges[i + 1];
    if (nx - x >= 2 && nx - x <= 6 && l.length + nl.length >= 3) note('L3', 'edges almost line up', nl[0], `${x}px against ${nx}px`);
  });
  /* The part of a line that carries ink: about 0.72 of the size, around the middle */
  const pieces = visibleTexts.flatMap((t) => t.rects.map((r) => {
    const middle = (r.top + r.bottom) / 2;
    return { t, l: r.left, r: r.right, top: middle - t.size * 0.36, b: middle + t.size * 0.36 };
  }));
  const cutOff = new Set();
  pieces.forEach((q) => {
    const e = q.t.el;
    if (cutOff.has(e) || hiddenFromReaders(e) || walks(e)) return;
    let scrolls = false;
    for (let p = e; p && p !== document.body; p = p.parentElement) {
      const s = css(p);
      const o = p.getBoundingClientRect();
      if (/hidden|clip/.test(s.overflowX + s.overflowY) && !/^inline$/.test(s.display)) {
        if (o.width < 3 || o.height < 3 || q.r <= o.left + 2 || q.l >= o.right - 2 || q.b <= o.top + 2 || q.top >= o.bottom - 2) return;
        const sideways = /hidden|clip/.test(s.overflowX) && (q.r > o.right + 2 || q.l < o.left - 2);
        const down = /hidden|clip/.test(s.overflowY) && (q.b > o.bottom + 2 || q.top < o.top - 2);
        if (sideways || down) { cutOff.add(e); note('S6', 'text is cut off', e); return; }
      }
      if (/auto|scroll/.test(s.overflowX)) scrolls = true;
    }
    if (!scrolls && q.r > VW + 2 && q.l < VW) { cutOff.add(e); note('S6', 'text runs out of the window', e, `ends at ${Math.round(q.r)}px of ${VW}px`); }
  });
  const related = (a, b) => a === b || a.contains(b) || b.contains(a);
  const share = (a, b) => {
    const wide = Math.min(a.r, b.r) - Math.max(a.l, b.l);
    const high = Math.min(a.b, b.b) - Math.max(a.top, b.top);
    return wide > 3 && high > 0.3 * Math.min(a.b - a.top, b.b - b.top) ? wide : 0;
  };
  const lying = pieces.filter((q) => !cutOff.has(q.t.el) && !pinned(q.t.el) && !hiddenFromReaders(q.t.el)).sort((a, b) => a.top - b.top);
  lying.forEach((a, i) => {
    for (let j = i + 1; j < lying.length && lying[j].top < a.b; j++) {
      const b = lying[j];
      if (!related(a.t.el, b.t.el) && share(a, b)) note('L7', 'text lies on other text', a.t.el, `and "${cut(b.t.text, 30)}"`);
    }
  });
  document.querySelectorAll('input[type=checkbox], input[type=radio], input[type=range], button, meter, progress').forEach((e) => {
    if (!shown(e) || effectiveOpacity(e) < 0.1 || pinned(e)) return;
    const o = e.getBoundingClientRect();
    const box = { l: o.left, r: o.right, top: o.top, b: o.bottom };
    const hit = lying.find((q) => !related(q.t.el, e) && share(q, box));
    if (hit) note('L7', 'control lies on text', e, `on "${cut(hit.t.text, 30)}"`);
  });
  const boxed = (e) => { const s = css(e); return ['Top', 'Right', 'Bottom', 'Left'].every((k) => parseFloat(s[`border${k}Width`]) > 0 && s[`border${k}Style`] !== 'none' && rgba(s[`border${k}Color`]).a > 0.05); };
  /* As the eye sees it: a scaled-down screen has smaller corners, a squircle looks 1.6 times tighter than its number */
  const radius = (e) => {
    const s = css(e);
    const value = parseFloat(s.borderTopLeftRadius) || 0;
    if (/%/.test(s.borderTopLeftRadius)) return value >= 50 ? 999 : value / 100 * e.offsetWidth;
    const scale = e.offsetWidth ? e.getBoundingClientRect().width / e.offsetWidth : 1;
    return value * (scale < 0.98 ? scale : 1) / (/squircle|superellipse\(2/.test(s.cornerShape || '') ? 1.6 : 1);
  };
  const speck = (e) => { const r = e.getBoundingClientRect(); return r.width < 30 && r.height < 30; };
  const surfaces = [...document.body.querySelectorAll('*')].filter((e) => shown(e) && (boxed(e) || rgba(css(e).backgroundColor).a > 0.05 || e.tagName === 'IMG'));
  const radii = new Map();
  surfaces.filter((e) => !hiddenFromReaders(e) && !speck(e)).forEach((e) => { const r = radius(e); if (r >= 3) radii.set(r > 90 ? 'pill' : Math.round(r), (radii.get(r > 90 ? 'pill' : Math.round(r)) || 0) + 1); });
  facts.cornerRadii = [...radii].sort((a, b) => b[1] - a[1]).map(([r, n]) => `${r}${r === 'pill' ? '' : 'px'} x${n}`).slice(0, 10);
  if (radii.size > 6) note('L6', `${radii.size} different corner radii`, null, facts.cornerRadii.join(', '));
  surfaces.forEach((e) => {
    let depth = 0;
    for (let p = e; p && p !== document.body; p = p.parentElement) if (boxed(p) && !/^(INPUT|SELECT|TEXTAREA|BUTTON|A)$/.test(p.tagName)) depth += 1;
    if (depth >= 3 && boxed(e)) note('L5', 'frame inside a frame inside a frame', e, `${depth} deep`);
    const p = e.parentElement;
    const outer = p && radius(p);
    const inner = radius(e);
    if (!outer || !inner || !surfaces.includes(p)) return;
    const a = p.getBoundingClientRect();
    const b = e.getBoundingClientRect();
    const gap = Math.min(b.left - a.left, b.top - a.top);
    if (gap < 0 || gap > 24 || inner >= b.height / 2 - 1 || outer >= a.height / 2 - 1) return;
    if (inner > outer + 1) note('L6', 'inner corner rounder than the outer one', e, `${Math.round(inner)}px inside ${Math.round(outer)}px`);
  });

  /* ---------- colour use and effects ---------- */
  const hues = new Map();
  const addHue = (value, area) => {
    const c = rgba(value);
    if (c.a < 0.3) return;
    const k = oklch(c);
    if (k.c < 0.045) return;
    const bin = Math.round(k.h / 30) * 30 % 360;
    const h = hues.get(bin) || { n: 0, sample: hex(c), area: 0 };
    h.n += 1;
    if (area > h.area) Object.assign(h, { area, sample: hex(c) });
    hues.set(bin, h);
  };
  surfaces.forEach((e) => { const r = e.getBoundingClientRect(); addHue(css(e).backgroundColor, r.width * r.height); });
  visibleTexts.forEach((t) => addHue(t.s.color, t.size * t.text.length));
  facts.hues = [...hues.values()].sort((a, b) => b.n - a.n).map((h) => `${h.sample} x${h.n}`).slice(0, 10);
  facts.pageBackground = hex(over(rgba(css(document.body).backgroundColor), canvasColour));
  const effects = { gradients: 0, gradientText: 0, glows: 0, glass: 0, sideStripes: 0 };
  [...document.body.querySelectorAll('*')].filter(shown).forEach((e) => {
    const s = css(e);
    if (/gradient\(/.test(s.backgroundImage)) {
      if (s.backgroundClip === 'text' || s.webkitBackgroundClip === 'text') { effects.gradientText += 1; note('C5', 'gradient inside text', e); }
      else effects.gradients += 1;
    }
    if (s.backdropFilter && s.backdropFilter !== 'none') effects.glass += 1;
    const sh = s.boxShadow;
    if (sh && sh !== 'none') {
      const c = (sh.match(COLOUR) || []).map(rgba).find((k) => k.a > 0.1 && oklch(k).c > 0.08);
      const blur = Math.max(...[...sh.matchAll(/(-?[\d.]+)px (-?[\d.]+)px ([\d.]+)px/g)].map((m) => +m[3]), 0);
      if (c && blur >= 16 && !hiddenFromReaders(e)) { effects.glows += 1; note('C5', 'coloured glow', e); }
    }
    const l = parseFloat(s.borderLeftWidth);
    if (l >= 2 && l > parseFloat(s.borderRightWidth) && s.borderLeftStyle !== 'none' && oklch(rgba(s.borderLeftColor)).c > 0.06 && !/^(BLOCKQUOTE|TD|TH)$/.test(e.tagName)) { effects.sideStripes += 1; note('C8', 'coloured stripe down one side', e); }
  });
  facts.effects = Object.fromEntries(Object.entries(effects).filter(([, n]) => n));

  /* ---------- words and marks ---------- */
  const HEADING = (t) => /^H[1-3]$/.test(t.el.closest('h1,h2,h3')?.tagName || '');
  visibleTexts.forEach((t, i) => {
    const caps = (t.s.textTransform === 'uppercase' || (/\p{Lu}{3}/u.test(t.text) && t.text === t.text.toUpperCase())) && /\p{L}{3}/u.test(t.text);
    const next = visibleTexts[i + 1];
    if (caps && t.size <= 15 && next && (HEADING(next) || next.size >= t.size * 1.6) && !HEADING(t) && t.text.length < 60) note('W9', 'small capitals sitting above a heading', t.el, `before "${cut(next.text, 40)}"`);
    if (/[^\s•·|]\s*[•·|]\s*[^\s•·|]/.test(t.text) && t.text.length < 160) note('W7', 'facts joined with a separator', t.el);
    if (/^0\d\.?$/.test(t.text)) note('I5', 'numbered like a sequence: is it one?', t.el, `before "${cut(next?.text || '', 40)}"`);
    if (/\p{Extended_Pictographic}/u.test(t.text.replace(/[©®™↔↕↗↘↙↖▶◀✓✔✕✖☰✦✧✨]/gu, ''))) note('I3', 'emoji in the interface', t.el);
    if (/[✦✧✨⋆✶✴]/u.test(t.text)) note('I3', 'sparkle used as a sign for AI', t.el);
    if (/(\d[\d.,\s]*[km]?\+|\b99[.,]9+\s?%|\b\d+x\b)/i.test(t.text) && t.text.length < 60) note('W5', 'claim that needs a source', t.el);
    if (/lorem ipsum|\bjohn doe\b|\bjane doe\b|\bacme\b|example\.com/i.test(t.text)) note('W5', 'placeholder left in', t.el);
    if (/^(good (morning|afternoon|evening)|welcome back|hello|hi)\b|^(доброе утро|добрый (день|вечер)|привет|здравствуйте|с возвращением)/i.test(t.text) && t.y < VH) note('W8', 'the screen opens with a greeting', t.el);
  });
  document.querySelectorAll('svg[class*=spark i], [data-lucide*=spark i], [class*=sparkle i]').forEach((e) => shown(e) && note('I3', 'sparkle used as a sign for AI', e));
  const FILLER = /\b(seamless(ly)?|effortless(ly)?|unlock|supercharge|elevate|empower|revolutioni[sz]e|cutting[- ]edge|game[- ]chang(er|ing)|next[- ]level|world[- ]class|all-in-one|streamline|leverage|delve|reimagined?|unleash|transform your)\b|бесшовн|без усилий|раскро(й|йте) потенциал|на новый уровень|инновационн|уникальн(ое|ый) решени|революцион/i;
  visibleTexts.forEach((t) => { const m = t.text.match(FILLER); if (m) note('W3', 'word that would fit any product', t.el, m[0]); });

  /* ---------- numbers in tables ---------- */
  document.querySelectorAll('table').forEach((table) => {
    const rows = [...table.querySelectorAll('tbody tr')].filter(shown);
    if (rows.length < 2) return;
    [...rows[0].children].forEach((_, col) => {
      const cells = rows.map((r) => r.children[col]).filter(Boolean);
      const numeric = cells.filter((c) => /^[-+−]?[$€£₽¥]?\s?[\d.,\s\u00a0\u202f]+\s?([%$€£₽¥]|kg|km|h|кг|км|ч)?$/.test(clean(c.innerText)) && /\d/.test(c.innerText));
      if (numeric.length < cells.length * 0.8 || numeric.length < 2) return;
      const s = css(numeric[0]);
      if (!/right|end/.test(s.textAlign)) note('D4', 'column of numbers not aligned right', numeric[0]);
      if (!/tabular-nums/.test(s.fontVariantNumeric) && !/tnum/.test(s.fontFeatureSettings)) note('D4', 'digits of different width in a column', numeric[0]);
    });
  });

  /* ---------- motion ---------- */
  const endless = document.getAnimations ? document.getAnimations().filter((a) => a.playState === 'running' && a.effect?.getComputedTiming().iterations === Infinity) : [];
  const moving = new Set(endless.map((a) => a.effect?.target?.parentElement));   // two halves of one walking row count once
  facts.endlessAnimations = endless.length;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calm && endless.length) note('M3', 'keeps moving although reduced motion is on', endless[0].effect?.target);
  else if (moving.size > 1) note('M1', 'several animations never stop', endless[0].effect?.target, `${moving.size} running`);

  /* ---------- first screen ---------- */
  const h1 = heads.find((h) => h.tagName === 'H1');
  /* How strong is the first impression: the biggest type against running text, and the biggest picture */
  const onFirst = visibleTexts.filter((t) => t.y < VH && t.size > 0);
  const lettersAt = new Map();
  visibleTexts.forEach((t) => lettersAt.set(t.size, (lettersAt.get(t.size) || 0) + t.text.length));
  const running = [...lettersAt].filter(([size]) => size >= 12).sort((x, y) => y[1] - x[1])[0]?.[0] || 16;
  const largest = Math.max(0, ...onFirst.map((t) => t.size));
  const pictures = [...document.querySelectorAll('img, svg, canvas, video, picture')].filter((el) => !el.parentElement?.closest('svg') && shown(el)).map((el) => {
    const r = el.getBoundingClientRect();
    const top = r.top + scrollY;
    return Math.max(0, Math.min(r.right, VW) - Math.max(r.left, 0)) * Math.max(0, Math.min(top + r.height, VH) - Math.max(top, 0)) / (VW * VH);
  });
  facts.firstScreen = {
    heading: h1 ? h1.getBoundingClientRect().bottom + scrollY <= VH : false,
    strongButton: strong.length > 0,
    largestText: Math.round(largest),
    runningText: running,
    timesRunningText: Math.round(largest / running * 10) / 10,
    largestPicture: Math.round(Math.max(0, ...pictures) * 100),
  };
  facts.pageHeight = `${Math.round(doc.scrollHeight / VH * 10) / 10} screens`;

  /* Finish: the numbers behind "looks well made", to compare with the look that was chosen */
  const top = onFirst.reduce((a, b) => (b.size > (a?.size || 0) ? b : a), null);
  const ground = oklch(over(rgba(css(document.body).backgroundColor), canvasColour)).l;
  const seen = (e) => { const r = e.getBoundingClientRect(); const y = r.top + scrollY; return y < VH && y + r.height > 0 && r.right > 0 && r.left < VW; };
  const areaOf = (e) => { const r = e.getBoundingClientRect(); return r.width * r.height / (VW * VH); };
  const panels = surfaces.filter((e) => seen(e) && areaOf(e) > 0.03 && areaOf(e) < 0.9 && rgba(css(e).backgroundColor).a > 0.5);
  const steps = panels.map((e) => Math.round((oklch(over(rgba(css(e).backgroundColor), canvasColour)).l - ground) * 100)).sort((a, b) => a - b);
  const gaps = [];
  panels.forEach((e) => {
    const next = e.nextElementSibling;
    if (!next || !panels.includes(next)) return;
    const [a, b] = [e.getBoundingClientRect(), next.getBoundingClientRect()];
    const gap = b.left >= a.right ? b.left - a.right : b.top - a.bottom;
    if (gap >= 0 && gap < 200) gaps.push(Math.round(gap));
  });
  const lifted = surfaces.filter((e) => seen(e) && !pinned(e) && !e.closest('dialog, [popover]') && /^(?!none)(?!.*inset).*px/.test(css(e).boxShadow)).length;
  const framed = surfaces.filter((e) => seen(e) && boxed(e) && areaOf(e) > 0.01 && !/^(INPUT|SELECT|TEXTAREA|BUTTON|A)$/.test(e.tagName)).length;
  const track = top ? parseFloat(top.s.letterSpacing) / top.size || 0 : 0;
  facts.finish = {
    largest: top ? `${Math.round(top.size)}px, weight ${top.weight}, line ${round(parseFloat(top.s.lineHeight) / top.size, 2) || 'normal'}, tracking ${round(track, 3)}em` : 'no text',
    surfaces: `${panels.length} panels${steps.length ? `, ${steps[0] === steps.at(-1) ? steps[0] : `${steps[0]} to ${steps.at(-1)}`}% lightness from the ground` : ''}${gaps.length ? `, gaps ${[...new Set(gaps)].sort((a, b) => a - b).slice(0, 4).join(' ')}px` : ''} | ${framed} framed boxes, ${lifted} with a shadow`,
  };

  return {
    facts,
    onPicture,
    findings: [...findings.values()].sort((a, b) => a.rule.localeCompare(b.rule) || b.count - a.count),
    cannotTell: [
      'whether the look belongs to this subject and no other',
      'whether the focal point is the right one',
      'whether words are true, needed and understood',
      'states that are not on screen now: empty, loading, error, offline, very long content',
      'keyboard order, focus visibility and what a screen reader says: walk through it',
    ],
  };
})()
