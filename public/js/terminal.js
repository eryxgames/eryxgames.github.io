/* Retro terminal widget, carried over from the Publii theme. Mounts into #eryx-terminal-mount.
   The words come from the page: <script id="eryx-terminal-data">, made from src/data/terminal.ts.
   This file only runs them. */
(function () {
  'use strict';

  const SETTINGS = {
    typeSpeed:   38,   // ms per character (lower = faster)
    lineDelay:  320,   // ms pause between lines
    maxLines:    28,   // lines kept before old ones scroll off
    minWidth:   901,   // px. The terminal is hidden below this width and does not start there.
  };

  // Colours for the tones used in src/data/terminal.ts.
  const TONES = {
    text: '#aaa', accent: '#7B61FF', info: '#4af', ok: '#0f8', warn: '#f90',
    err: '#f66', dim: '#555', rule: '#333', bright: '#fff',
  };

  const FALLBACK = {
    title: 'eryx-terminal: sector Ω-7',
    prompt: 'eryx@ω7 ~$ ',
    boot: [['ERYXIAN OS  v0.9.1-alpha', 'accent'], ['STATUS: NOMINAL. AWAITING INPUT.', 'dim']],
    commands: {},
    unknown: [[['Command not found. Try: help', 'err']]],
  };

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sleep = ms => new Promise(r => setTimeout(r, reduceMotion ? 0 : ms));

  // A line is "text", [text, tone] or [text, tone, href].
  function unpack (l) {
    if (typeof l === 'string') return { text: l, color: TONES.text };
    return { text: l[0], color: TONES[l[1]] || TONES.text, href: l[2] };
  }

  function readData () {
    const el = document.getElementById('eryx-terminal-data');
    if (!el) return FALLBACK;
    try { return Object.assign({}, FALLBACK, JSON.parse(el.textContent)); }
    catch (e) { return FALLBACK; }
  }

  function initTerminal (mount, cfg) {
    mount.innerHTML = '';
    mount.className = 'eryx-term';

    const titleBar = document.createElement('div');
    titleBar.className = 'eryx-term__bar';
    titleBar.innerHTML =
      '<span class="eryx-term__dot eryx-term__dot--r"></span>'
      + '<span class="eryx-term__dot eryx-term__dot--y"></span>'
      + '<span class="eryx-term__dot eryx-term__dot--g"></span>'
      + '<span class="eryx-term__bar-title"></span>';
    titleBar.lastChild.textContent = cfg.title;

    const output = document.createElement('div');
    output.className = 'eryx-term__output';
    output.setAttribute('role', 'log');
    output.setAttribute('aria-live', 'polite');

    const inputRow = document.createElement('div');
    inputRow.className = 'eryx-term__input-row';
    inputRow.style.display = 'none';

    const promptSpan = document.createElement('span');
    promptSpan.className = 'eryx-term__prompt';
    promptSpan.textContent = cfg.prompt;

    const inputField = document.createElement('input');
    inputField.className = 'eryx-term__input';
    inputField.type = 'text';
    inputField.autocomplete = 'off';
    inputField.spellcheck = false;
    inputField.setAttribute('aria-label', 'Terminal input. Type help for commands.');

    inputRow.append(promptSpan, inputField);
    mount.append(titleBar, output, inputRow);

    // What add-ons (src/terminal-fx: screensavers and glitches) get to work with.
    // A handler returns true when it has answered a command itself.
    const api = { mount, titleBar, output, inputRow, inputField, cfg, tones: TONES, handlers: [], booted: false };
    mount.eryxTerminal = api;

    // ── Lines ──
    function makeLine (line) {
      while (output.children.length >= SETTINGS.maxLines) output.removeChild(output.firstChild);
      const div = document.createElement('div');
      div.className = 'eryx-term__line';
      div.style.color = line.color;
      let target = div;
      if (line.href) {
        const a = document.createElement('a');
        a.href = line.href;
        a.className = 'eryx-term__link';
        if (/^https?:/.test(line.href) && !line.href.startsWith(location.origin)) {
          a.target = '_blank'; a.rel = 'noopener noreferrer';
        }
        div.appendChild(a);
        target = a;
      }
      output.appendChild(div);
      return { div, target };
    }

    function addLine (line) {
      makeLine(line).target.textContent = line.text || '\u00a0';
      output.scrollTop = output.scrollHeight;
    }

    function typeLine (line) {
      if (reduceMotion || !line.text) { addLine(line); return Promise.resolve(); }
      return new Promise(resolve => {
        const { div, target } = makeLine(line);
        const cursor = document.createElement('span');
        cursor.className = 'eryx-term__cursor';
        cursor.textContent = '▋';
        div.appendChild(cursor);
        let i = 0;
        (function typeChar () {
          if (i < line.text.length) {
            target.insertBefore(document.createTextNode(line.text[i++]), target === div ? cursor : null);
            output.scrollTop = output.scrollHeight;
            setTimeout(typeChar, SETTINGS.typeSpeed + (Math.random() - .5) * SETTINGS.typeSpeed * .5);
          } else { cursor.remove(); resolve(); }
        })();
      });
    }

    function respond (lines) {
      lines.forEach(l => addLine(unpack(l)));
    }

    async function boot () {
      for (const raw of cfg.boot) {
        const line = unpack(raw);
        await typeLine(line);
        await sleep(line.text ? SETTINGS.lineDelay : SETTINGS.lineDelay * .4);
      }
      await sleep(SETTINGS.lineDelay * 1.5);
      inputRow.style.display = 'flex';
      api.booted = true;
    }

    // ── Input ──
    const history = [];
    let back = 0;
    inputField.addEventListener('keydown', e => {
      if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        if (!history.length) return;
        back = Math.max(0, Math.min(history.length, back + (e.key === 'ArrowUp' ? 1 : -1)));
        inputField.value = back ? history[history.length - back] : '';
        e.preventDefault();
        return;
      }
      if (e.key !== 'Enter') return;
      const raw = inputField.value.trim();
      inputField.value = '';
      back = 0;
      if (!raw) return;
      history.push(raw);
      addLine({ text: cfg.prompt + raw, color: TONES.bright });
      const cmd = raw.toLowerCase().replace(/\s+/g, ' ');
      if (cmd === 'clear' || cmd === 'cls') { output.innerHTML = ''; return; }
      if (api.handlers.some(h => h(cmd, raw))) return;
      const answer = cfg.commands[cmd];
      if (answer) respond(answer);
      else respond(cfg.unknown[Math.floor(Math.random() * cfg.unknown.length)]);
    });

    mount.addEventListener('click', e => { if (!e.target.closest('a')) inputField.focus({ preventScroll: true }); });

    api.addLine = l => addLine(unpack(l));
    api.respond = respond;
    document.dispatchEvent(new CustomEvent('eryx-terminal:ready', { detail: api }));

    boot();
  }

  // Start only when the terminal is on a wide enough screen and scrolled into view.
  function start () {
    const mount = document.getElementById('eryx-terminal-mount');
    if (!mount) return;
    const wide = window.matchMedia(`(min-width: ${SETTINGS.minWidth}px)`);
    let started = false;
    let observer = null;
    const go = () => {
      if (started) return;
      started = true;
      if (observer) observer.disconnect();
      wide.removeEventListener && wide.removeEventListener('change', check);
      initTerminal(mount, readData());
    };
    function check () {
      if (!wide.matches || started) return;
      if (!('IntersectionObserver' in window)) { go(); return; }
      if (!observer) {
        observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) go(); }, { rootMargin: '100px' });
        observer.observe(mount.parentElement || mount);
      }
    }
    if (wide.addEventListener) wide.addEventListener('change', check);
    check();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
