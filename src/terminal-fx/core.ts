// Screensavers and glitches for the fun terminal.
//
// The terminal itself is never changed: a screensaver is drawn on a layer laid over it, and a
// glitch distorts a copy of what is on screen. Waking up only removes the layer, so the lines,
// the scroll position, the command history and whatever was being typed are all still there.
import { Screen, TONE } from './screen';
import { makeInterference } from './interference';
import { runScene } from './scene';
import type { AnySaver, Glitch, FxConfig, Ghost, GlitchCtx, Loaders, PoolEntry, SceneSaver, TerminalApi } from './types';

const CSS = `
.eryx-term__fx{position:absolute;left:0;right:0;bottom:0;z-index:4;overflow:hidden;cursor:none}
.eryx-term__fx::after{content:'';position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,transparent 0 2px,rgba(0,0,0,.13) 2px 3px),radial-gradient(ellipse at center,transparent 55%,rgba(0,0,0,.45) 100%)}
.eryx-term__clip{position:absolute;left:0;right:0;z-index:3;overflow:hidden;pointer-events:none}
.eryx-term__clip>.eryx-term__output{height:100%;max-height:none;box-sizing:border-box;overflow:hidden}
.eryx-term--split .eryx-term__clip>.eryx-term__output{text-shadow:-2px 0 rgba(255,40,90,.75),2px 0 rgba(40,230,255,.75)}
.eryx-term__veil{position:absolute;left:0;right:0;bottom:0;top:30px;z-index:5;display:flex;align-items:center;justify-content:center;background:repeating-linear-gradient(to bottom,#0a0c12 0 2px,#05060a 2px 4px);color:#8890a0;letter-spacing:.3em;font-size:.8rem}
.eryx-term__veil--fail{color:#ff6a5a;letter-spacing:.08em}
`;

const rand = ([a, b]: [number, number]) => a + Math.random() * (b - a);
const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export function attach(api: TerminalApi, cfg: FxConfig, loaders: Loaders) {
  const { mount, output, inputField } = api;
  const titleEl = mount.querySelector<HTMLElement>('.eryx-term__bar-title')!;
  const bar = mount.querySelector<HTMLElement>('.eryx-term__bar')!;
  const baseTitle = titleEl.textContent ?? '';
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const style = getComputedStyle(output);
  const fontPx = parseFloat(style.fontSize) || 11.5;
  const family = style.fontFamily;

  if (!document.getElementById('eryx-term-fx-css')) {
    const el = document.createElement('style');
    el.id = 'eryx-term-fx-css'; el.textContent = CSS;
    document.head.appendChild(el);
  }
  mount.style.position = 'relative';

  let visible = true;
  if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(mount);

  // ── Screensavers ──────────────────────────────────────────────────────────
  const pool = cfg.pool.filter((p) => loaders.savers[p.saver] && (!p.sponsor || cfg.sponsors[p.sponsor]));
  let bag: PoolEntry[] = [];
  let first = true;
  function nextEntry(): PoolEntry | undefined {
    if (first) { first = false; const lead = pool.find((p) => p.saver === cfg.lead); if (lead) return lead; }
    if (!bag.length) {
      // every entry once, heavier ones nearer the front
      bag = pool.map((p) => ({ p, k: Math.random() ** (1 / (p.weight ?? 1)) })).sort((a, b) => a.k - b.k).map((x) => x.p);
    }
    return bag.pop();
  }

  let overlay: HTMLDivElement | null = null;
  let screen: Screen | null = null;
  let run = 0; // goes up each time a screensaver starts or stops, so late loads can tell they are stale
  let raf = 0, graceUntil = 0, switchAt = 0, lastDraw = 0, t0 = 0, noiseUntil = 0, startedAt = 0;
  let frame: ((t: number, dt: number) => void) | null = null;
  let saver: AnySaver | null = null;
  let disturb: null | { screen: NonNullable<Glitch['screen']>; from: number; until: number } = null;
  let voice: null | { text: string; until: number } = null;
  const screenGlitches = Object.values(loaders.glitches).filter((g) => g.screen);
  const DISTURB = [0, 0.001, 0.006, 0.02]; // chance per frame, by glitch level
  let shownId = '';
  let pinned = false;
  const interfere = makeInterference(cfg.glitch.level);
  const active = () => overlay !== null;

  async function load(entry: PoolEntry | undefined, mine: number) {
    if (!entry) return;
    let mod: AnySaver;
    let opts: Record<string, unknown> = entry.with ?? {};
    try {
      mod = await loaders.savers[entry.saver]();
      const sponsor = entry.sponsor ? cfg.sponsors[entry.sponsor] : undefined;
      // a sponsored message plays another screensaver behind its words
      if (sponsor) opts = { ...sponsor, sceneSaver: loaders.savers[sponsor.scene] ? await loaders.savers[sponsor.scene]() : undefined };
    } catch { return; }
    if (mine !== run || !screen) return;
    try {
      screen.flat = 'create' in mod;
      frame = 'create' in mod
        ? runScene(mod as SceneSaver, screen, opts, Math.random)
        : mod.start(screen, { ad: cfg.ads[entry.ad ?? entry.saver], game: cfg.game, rnd: Math.random });
    } catch { frame = null; switchAt = 0; return; }
    saver = mod; shownId = entry.saver;
    t0 = lastDraw = performance.now();
    noiseUntil = t0 + 180;
    switchAt = t0 + cfg.rotate * 1000;
    const title = entry.sponsor ? `sponsored: ${cfg.sponsors[entry.sponsor].name.split(' · ')[0]}`
      : entry.title ?? `screensaver: ${(entry.ad && cfg.ads[entry.ad]?.company) || mod.name}`;
    titleEl.textContent = `${title}  ·  any key wakes`;
  }

  function loop(now: number) {
    if (!screen) return;
    raf = requestAnimationFrame(loop);
    if (document.hidden || !visible) return;
    if (now - lastDraw < 1000 / (saver?.fps ?? (saver && 'create' in saver ? 20 : 15))) return;
    const dt = Math.min(0.2, (now - lastDraw) / 1000);
    lastDraw = now;
    screen.clear();
    if (now < noiseUntil || !frame) {
      // changing channel
      for (let i = 0; i < screen.ch.length; i++) if (Math.random() < 0.18) { screen.ch[i] = '░▒▓'[i % 3]; screen.fg[i] = TONE.rule; }
    } else {
      try {
        frame((now - t0) / 1000, dt);
        interfere(screen, now);
        // a glitch that knows how to disturb a picture
        const level = cfg.glitch.level;
        if (!disturb && screenGlitches.length && Math.random() < (DISTURB[level] ?? 0)) {
          const g = screenGlitches[Math.floor(Math.random() * screenGlitches.length)];
          disturb = { screen: g.screen!, from: now, until: now + 150 + Math.random() * level * 220 };
        }
        if (disturb) { if (now > disturb.until) disturb = null; else disturb.screen(screen, Math.random, (now - disturb.from) / (disturb.until - disturb.from)); }
        // at the worst level the interference speaks
        if (level >= 3 && !voice && cfg.whispers.length && Math.random() < 0.005) voice = { text: cfg.whispers[Math.floor(Math.random() * cfg.whispers.length)], until: now + 1500 };
        if (voice) {
          if (now > voice.until) voice = null;
          else {
            const y = Math.floor(screen.rows / 2);
            for (let j = y - 1; j <= y + 1; j++) for (let x = 0; x < screen.cols; x++) { screen.put(x, j, ' '); screen.bg[j * screen.cols + x] = '#000'; }
            screen.center(y, [...voice.text.slice(0, screen.cols - 2)].map((c) => (Math.random() < 0.1 ? '▒' : c)).join(''), '#ff5050');
          }
        }
      }
      catch { frame = null; switchAt = 0; } // a broken screensaver is skipped, the terminal carries on
    }
    screen.render();
    if (now > switchAt && !pinned) { switchAt = Infinity; frame = null; load(nextEntry(), run); }
  }

  let byHand = false, held = false;
  // hold: only a key press or a click wakes it, not the mouse moving (used by preview pages)
  function show(id?: string | PoolEntry, hold = false) {
    if (active()) { if (!id) return; wake(); } // asked for by name: swap to it
    byHand = !!id; held = hold;
    disturb = null; voice = null;
    const entry = typeof id === 'object' ? id : id ? { saver: id } : nextEntry();
    if (!entry) return;
    pinned = !!id;
    const mine = ++run;
    // Cover everything under the title bar. A nearly empty terminal is made tall enough first.
    if (mount.clientHeight - bar.offsetHeight < 230) output.style.minHeight = '250px';
    overlay = document.createElement('div');
    overlay.className = 'eryx-term__fx';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.style.top = bar.offsetHeight + 'px';
    mount.appendChild(overlay);
    screen = new Screen(overlay, fontPx, family);
    startedAt = performance.now();
    graceUntil = startedAt + 500;
    switchAt = Infinity;
    frame = null; saver = null;
    load(entry, mine);
    raf = requestAnimationFrame(loop);
  }

  function wake() {
    if (!overlay) return;
    run++;
    cancelAnimationFrame(raf);
    overlay.remove();
    overlay = null; screen = null; frame = null;
    titleEl.textContent = baseTitle;
    // Say what was on, with a link, once per screensaver.
    const link = cfg.links[shownId];
    if (link && !byHand && performance.now() - startedAt > 2500 && lastLinked !== shownId) {
      lastLinked = shownId;
      api.addLine([`  was on screen: ${link.label} >>`, 'dim', link.href]);
    }
  }
  let lastLinked = '';

  // ── Idle ──────────────────────────────────────────────────────────────────
  let last = performance.now();
  let idleMs = rand(cfg.idle) * 1000;
  function activity(e: Event) {
    if (e.type === 'mousemove' && Math.abs((e as MouseEvent).movementX) + Math.abs((e as MouseEvent).movementY) < 2) return;
    const now = performance.now();
    if (active()) {
      if (now < graceUntil || (held && e.type !== 'keydown' && e.type !== 'pointerdown')) return;
      if (e.type === 'keydown' && e.target === inputField) e.preventDefault(); // the waking key is not typed
      wake();
    }
    last = now;
  }
  const off = new AbortController(); // destroy() takes every listener away again
  let dead = false, timer = 0;
  for (const type of ['mousemove', 'pointerdown', 'keydown', 'wheel', 'touchstart']) {
    document.addEventListener(type, activity, { capture: true, passive: type !== 'keydown', signal: off.signal });
  }
  window.addEventListener('scroll', activity, { passive: true, signal: off.signal });
  window.addEventListener('resize', () => wake(), { signal: off.signal });
  if (!reduce && pool.length) {
    timer = window.setInterval(() => {
      if (!api.booted) { last = performance.now(); return; } // the wait starts once the terminal has booted
      if (active() || glitching || !visible || document.hidden) return;
      if (performance.now() - last < idleMs) return;
      idleMs = rand(cfg.idle) * 1000;
      show();
    }, 500);
  }

  // ── Glitches ──────────────────────────────────────────────────────────────
  let glitching = false;
  async function glitch(id?: string, wait = false) {
    while (wait && glitching) await sleep(100); // asked for by hand: let the running one finish first
    if (glitching || active()) return;
    const level = Math.max(1, cfg.glitch.level);
    const names = id ? [id] : Object.keys(loaders.glitches).filter((k) => (loaders.glitches[k].run || loaders.glitches[k].dom) && loaders.glitches[k].min <= level);
    if (!names.length || !loaders.glitches[names[0]]) return;
    let pickAt = Math.random() * names.reduce((a, k) => a + (loaders.glitches[k].weight ?? 1), 0);
    const name = names.find((k) => (pickAt -= loaders.glitches[k].weight ?? 1) < 0) ?? names[0];
    const made: HTMLElement[] = [];
    const undo: Array<() => void> = [];
    const layer = (over: 'output' | 'body') => {
      const el = document.createElement('div');
      el.className = 'eryx-term__clip';
      el.setAttribute('aria-hidden', 'true');
      const top = over === 'output' ? output.offsetTop : bar.offsetHeight;
      el.style.top = top + 'px';
      el.style.height = (over === 'output' ? output.offsetHeight : mount.clientHeight - top) + 'px';
      mount.appendChild(el); made.push(el);
      return el;
    };
    const ctx: GlitchCtx = {
      level, mount, output, titleEl, baseTitle, sleep,
      whispers: cfg.whispers, titles: cfg.titles, crash: cfg.crash,
      layer,
      screen: (host) => new Screen(host, fontPx, family, null),
      ghost(): Ghost {
        const clip = layer('output');
        const el = output.cloneNode(true) as HTMLElement;
        el.removeAttribute('role'); el.removeAttribute('aria-live');
        clip.appendChild(el);
        el.scrollTop = output.scrollTop;
        output.style.visibility = 'hidden';
        const release = () => { output.style.visibility = ''; clip.remove(); };
        undo.push(release);
        return { el, lines: [...el.children] as HTMLElement[], release };
      },
    };
    glitching = true;
    try {
      const g = loaders.glitches[name];
      if (g.run) await g.run(ctx);
      else if (g.dom) await g.dom({ mount, output: ctx.ghost().el, rand: Math.random, lines: cfg.whispers });
    } catch { /* a broken glitch must not break the terminal */ }
    mount.classList.remove('eryx-term--split');
    undo.forEach((f) => f());
    made.forEach((el) => el.remove());
    titleEl.textContent = active() ? titleEl.textContent : baseTitle;
    output.style.filter = ''; output.style.opacity = '';
    glitching = false;
  }
  if (!reduce && cfg.glitch.level > 0) {
    (async function schedule() {
      while (!dead) {
        await sleep(rand(cfg.glitch.every) * 1000);
        if (!dead && api.booted && visible && !document.hidden) await glitch();
      }
    })();
  }

  // ── Commands ──────────────────────────────────────────────────────────────
  const handler = (cmd: string) => {
    const [word, arg] = cmd.split(' ');
    if (word === 'screensaver' || word === 'saver' || word === 'ss') {
      if (arg === 'list') {
        api.addLine(['Screensavers:', 'accent']);
        const ids = Object.keys(loaders.savers).filter((k) => k !== 'sponsored' && k !== 'billboard').sort();
        for (let i = 0; i < ids.length; i += 3) api.addLine('  ' + ids.slice(i, i + 3).map((k) => k.padEnd(16)).join(''));
        api.addLine(['  screensaver <name> shows one. ads lists the sponsors.', 'dim']);
      } else if (arg && (!loaders.savers[arg] || arg === 'sponsored')) api.addLine([`No screensaver called ${arg}. Try: screensaver list`, 'err']);
      else show(arg);
      return true;
    }
    if (cmd === 'ads' || cmd === 'ad list') {
      api.addLine(['A WORD FROM OUR SPONSORS', 'accent']);
      for (const [k, sp] of Object.entries(cfg.sponsors)) api.addLine(`  ${k.padEnd(12)}${sp.name.split(' · ')[0]}`);
      api.addLine(['  ad <name> to watch one. Nobody is paid for this.', 'dim']);
      return true;
    }
    if (word === 'ad') {
      if (!cfg.sponsors[arg]) api.addLine(['That company does not advertise here. Try: ads', 'err']);
      else show({ saver: 'sponsored', sponsor: arg });
      return true;
    }
    if (word === 'glitch') {
      if (arg === 'list') api.addLine('  ' + Object.keys(loaders.glitches).sort().join('  '));
      else if (arg && !loaders.glitches[arg]) api.addLine([`No glitch called ${arg}. Try: glitch list`, 'err']);
      else glitch(arg, true);
      return true;
    }
    return false;
  };
  api.handlers.push(handler);

  function destroy() {
    dead = true; wake(); off.abort(); clearInterval(timer);
    api.handlers.splice(api.handlers.indexOf(handler), 1);
  }
  return { show, wake, glitch, active, destroy };
}
