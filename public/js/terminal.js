/* Retro terminal widget. Carried over from the Publii theme. Mounts into #eryx-terminal-mount. */
(function () {
  'use strict';
  /* ═══════════════════════════════════════════════════════════════════════════
     TERMINAL CONFIG — edit everything here
     ─────────────────────────────────────────────────────────────────────────
     SEQUENCE: Array of line objects typed in order. Each line is:
       { text, color, delay, link, linkLabel }
         text      — string to type out ('' for blank line)
         color     — CSS colour string  (optional, defaults to green)
         delay     — extra pause BEFORE this line starts (ms, optional)
         link      — URL to open on click  (optional)
         linkLabel — anchor text, replaces text if set (optional)

     EASTER_EGGS: Map of command → response lines array.
       Type the command into the terminal prompt and press Enter.
       Each response is { text, color }.

     SCROLL FADE:
       terminalScrollFade.enabled      — fade terminal on scroll (recommended for mobile)
       terminalScrollFade.desktopWidth — px breakpoint above which fade is skipped
       terminalScrollFade.fadeDuration — CSS transition duration in ms
       terminalScrollFade.threshold    — scroll px past which terminal is hidden
                                         (0 = use IntersectionObserver on #intro instead)
  ═══════════════════════════════════════════════════════════════════════════ */
  const TERMINAL = {

    // ── Scroll fade behaviour ─────────────────────────────────────────────────
    scrollFade: {
      enabled:      true,   // fade out terminal when page is scrolled
      desktopWidth: 900,    // px — skip fade on screens wider than this
      fadeDuration: 400,    // ms — CSS opacity transition speed
      // How far to scroll (px) before the terminal starts fading.
      // Set to 0 to use IntersectionObserver on #intro instead (smarter).
      threshold:    0,
    },

    // ── Appearance ────────────────────────────────────────────────────────────
    typeSpeed:    38,    // ms per character (lower = faster)
    lineDelay:   320,    // ms pause between lines
    cursorBlink: 530,    // ms blink interval
    maxLines:     28,    // lines kept visible before scrolling old ones off
    showPrompt:  true,   // show interactive prompt after sequence ends

    // ── Boot sequence lines ───────────────────────────────────────────────────
    sequence: [
      { text: 'ERYXIAN OS  v0.9.1-alpha',          color: '#7B61FF', delay: 200 },
      { text: '────────────────────────────',        color: '#333'                },
      { text: 'Booting subsystems...',               color: '#555', delay: 100    },
      { text: '[  OK  ] Stellar cartography',        color: '#0f8'                },
      { text: '[  OK  ] Quantum drive interface',    color: '#0f8'                },
      { text: '[ WARN ] Dark matter readings high',  color: '#f90'                },
      { text: '[  OK  ] Particle mesh active',       color: '#0f8'                },
      { text: '',                                                                   },
      { text: 'SCANNING SECTOR  Ω-7 ...',            color: '#4af', delay: 400    },
      { text: '  Coordinates  : 47.3°N  18.9°E',    color: '#aaa'                },
      { text: '  Anomalies    : 3 detected',         color: '#f66'                },
      { text: '  Signal depth : 9,847 ly',           color: '#aaa'                },
      { text: '  Flux index   : 0.0034 ΔΨ/s',       color: '#aaa'                },
      { text: '',                                                                   },
      { text: 'UPLINK ESTABLISHED',                  color: '#7B61FF', delay: 300 },
      {
        text:      '  >> WIKI  — Eryxian Universe',
        color:     '#4af',
        link:      'https://github.com/eryxgames/eryxian/wiki',
        linkLabel: '  >> WIKI  — Eryxian Universe',
      },
      {
        text:      '  >> REPO  — eryxgames / GitHub',
        color:     '#4af',
        link:      'https://github.com/eryxgames',
        linkLabel: '  >> REPO  — eryxgames / GitHub',
      },
      { text: '',                                                                   },
      { text: 'STATUS: NOMINAL. AWAITING INPUT.',    color: '#555'                },
      { text: '────────────────────────────',        color: '#333'                },
    ],

    // ── Interactive prompt ────────────────────────────────────────────────────
    promptText: 'eryx@ω7 ~$ ',

    // ── Easter egg commands ───────────────────────────────────────────────────
    easterEggs: {
      'help': [
        { text: 'Available commands:', color: '#7B61FF' },
        { text: '  scan      — rescan current sector',      color: '#aaa' },
        { text: '  status    — system diagnostics',         color: '#aaa' },
        { text: '  lore      — fragment from the archives', color: '#aaa' },
        { text: '  clear     — clear terminal',             color: '#aaa' },
        { text: '  ls        — list directory',             color: '#aaa' },
        { text: '  whoami    — current operator ID',        color: '#aaa' },
        { text: '  uptime    — session uptime',             color: '#aaa' },
        { text: '  sudo rm -rf /',                          color: '#f66' },
        { text: '  neofetch  — system info',                color: '#aaa' },
      ],
      'scan': [
        { text: 'SCANNING...', color: '#4af' },
        { text: '  New anomaly at 12.4°, 091h — class Ψ-4', color: '#f90' },
        { text: '  Residual chronon signature: 0.0071',      color: '#aaa' },
        { text: '  Recommend further observation.',           color: '#0f8' },
      ],
      'status': [
        { text: '── SYSTEM STATUS ──────────────', color: '#7B61FF' },
        { text: '  CPU   ████████░░  82%',          color: '#0f8'   },
        { text: '  MEM   █████░░░░░  51%',          color: '#0f8'   },
        { text: '  FLUX  ███████████ 99% !!',       color: '#f66'   },
        { text: '  HULL  ████████░░  80% nominal',  color: '#0f8'   },
      ],
      'lore': [
        { text: '"The Eryxian Gate has no lock —', color: '#7B61FF' },
        { text: ' only those who forget time',       color: '#aaa'   },
        { text: ' may pass through it."',            color: '#aaa'   },
        { text: '  — Fragment Σ-12, Archives of Ω', color: '#555'   },
      ],
      'ls': [
        { text: 'total 7',                                         color: '#aaa' },
        { text: 'drwxr-x  chronicles/    the recorded ages',       color: '#4af' },
        { text: 'drwxr-x  artifacts/     recovered technology',    color: '#4af' },
        { text: '-rw-r--  manifest.txt   sector manifest',         color: '#0f8' },
        { text: '-rw-r--  anomaly.log    ongoing readings',        color: '#f90' },
        { text: '-r-----  classified     [ACCESS DENIED]',         color: '#f66' },
      ],
      'whoami': [
        { text: 'operator: UNKNOWN',                color: '#f90' },
        { text: 'clearance: DELTA-3 (provisional)', color: '#aaa' },
        { text: 'origin: unverified',               color: '#f66' },
      ],
      'uptime': [
        { text: 'Session uptime: calculating...', color: '#aaa' },
        { text: 'Ship time: [REDACTED]',           color: '#f66' },
        { text: 'Earth time: irrelevant',           color: '#555' },
      ],
      'neofetch': [
        { text: '       .    .     .  ',             color: '#7B61FF' },
        { text: '    .   *  Eryxian OS',             color: '#7B61FF' },
        { text: '  .      OS   : EryxOS v0.9.1a',   color: '#0f8'    },
        { text: '     .   Kern : quantum-6.1.4',     color: '#0f8'    },
        { text: '  *      Shell: eryx-sh 3.2',       color: '#0f8'    },
        { text: '    .    GPU  : void-render',        color: '#0f8'    },
        { text: '         RAM  : ∞ / ∞ (warped)',    color: '#0f8'    },
      ],
      'clear': [{ text: '__CLEAR__' }],
      'sudo rm -rf /': [
        { text: 'Whoa. Bold.',                      color: '#f66' },
        { text: 'Permission denied. (Nice try.)',   color: '#f90' },
      ],
      'sudo rm -rf /*': [
        { text: '...',                              color: '#f66' },
        { text: 'You are still here.',              color: '#f90' },
        { text: 'The universe is still here.',      color: '#0f8' },
        { text: 'Consider this a lesson.',          color: '#555' },
      ],
    },

    // ── "Unknown command" fallbacks (one picked at random) ───────────────────
    unknownResponses: [
      [{ text: 'Command not found. Try: help',          color: '#f66' }],
      [{ text: 'Unknown input. The void stares back.',  color: '#555' }],
      [{ text: '[ERR] Signal unrecognised.', color: '#f66' }, { text: 'Try: help', color: '#aaa' }],
      [{ text: 'Sector Ω-7 has no record of that.',     color: '#555' }],
    ],
  };

  function initTerminal (mount) {
    const cfg = TERMINAL;

    // ── Build DOM ─────────────────────────────────────────────────────────────
    mount.innerHTML = '';
    mount.className = 'eryx-term';

    const titleBar = document.createElement('div');
    titleBar.className = 'eryx-term__bar';
    titleBar.innerHTML =
      '<span class="eryx-term__dot eryx-term__dot--r"></span>'
      + '<span class="eryx-term__dot eryx-term__dot--y"></span>'
      + '<span class="eryx-term__dot eryx-term__dot--g"></span>'
      + '<span class="eryx-term__bar-title">eryx-terminal — sector Ω-7</span>';

    const output = document.createElement('div');
    output.className = 'eryx-term__output';

    const inputRow = document.createElement('div');
    inputRow.className = 'eryx-term__input-row';
    inputRow.style.display = 'none';

    const promptSpan = document.createElement('span');
    promptSpan.className = 'eryx-term__prompt';
    promptSpan.textContent = cfg.promptText;

    const inputField = document.createElement('input');
    inputField.className = 'eryx-term__input';
    inputField.setAttribute('type', 'text');
    inputField.setAttribute('autocomplete', 'off');
    inputField.setAttribute('spellcheck', 'false');
    inputField.setAttribute('aria-label', 'Terminal input');

    inputRow.appendChild(promptSpan);
    inputRow.appendChild(inputField);
    mount.appendChild(titleBar);
    mount.appendChild(output);
    mount.appendChild(inputRow);

    // ── Scroll fade ───────────────────────────────────────────────────────────
    // On screens narrower than desktopWidth, fade the terminal out when the
    // user scrolls the intro section out of view, and fade it back on return.
    if (cfg.scrollFade.enabled) {
      const dur = cfg.scrollFade.fadeDuration;
      mount.style.transition = `opacity ${dur}ms ease, transform ${dur}ms ease`;

      function setVisible (visible) {
        mount.style.opacity         = visible ? '1' : '0';
        mount.style.transform       = visible ? 'translateY(0)' : 'translateY(-8px)';
        mount.style.pointerEvents   = visible ? 'auto' : 'none';
      }

      function shouldApplyFade () {
        return window.innerWidth < cfg.scrollFade.desktopWidth;
      }

      if (cfg.scrollFade.threshold > 0) {
        // Simple scroll-position threshold
        window.addEventListener('scroll', () => {
          if (!shouldApplyFade()) { setVisible(true); return; }
          setVisible(window.scrollY < cfg.scrollFade.threshold);
        }, { passive: true });

      } else {
        // IntersectionObserver on #intro — hides when intro leaves viewport
        const intro = document.getElementById('intro')
                   || document.getElementById('header')
                   || document.querySelector('#wrapper > .bg');

        if (intro && 'IntersectionObserver' in window) {
          const observer = new IntersectionObserver(
            ([entry]) => {
              if (!shouldApplyFade()) { setVisible(true); return; }
              setVisible(entry.isIntersecting);
            },
            {
              // Fire when intro is at least 10% visible
              threshold: 0.10,
            }
          );
          observer.observe(intro);

          // Also re-evaluate on resize (e.g. rotation between portrait/landscape)
          window.addEventListener('resize', () => {
            if (!shouldApplyFade()) setVisible(true);
          }, { passive: true });

        } else {
          // Fallback: basic scroll listener at 80px threshold
          window.addEventListener('scroll', () => {
            if (!shouldApplyFade()) { setVisible(true); return; }
            setVisible(window.scrollY < 80);
          }, { passive: true });
        }
      }
    }

    // ── Helpers ───────────────────────────────────────────────────────────────
    function addLine (text, color, link) {
      while (output.children.length >= cfg.maxLines) {
        output.removeChild(output.firstChild);
      }
      const line = document.createElement('div');
      line.className = 'eryx-term__line';
      if (link) {
        const a = document.createElement('a');
        a.href = link; a.target = '_blank'; a.rel = 'noopener noreferrer';
        a.className = 'eryx-term__link';
        a.textContent = text;
        if (color) a.style.color = color;
        line.appendChild(a);
      } else {
        line.textContent = text;
        if (color) line.style.color = color;
      }
      output.appendChild(line);
      output.scrollTop = output.scrollHeight;
      return line;
    }

    function typeLine (text, color, link) {
      return new Promise(resolve => {
        if (!text) { addLine('', color, link); resolve(); return; }

        const line = document.createElement('div');
        line.className = 'eryx-term__line';
        if (color) line.style.color = color;

        let content;
        if (link) {
          content = document.createElement('a');
          content.href = link; content.target = '_blank'; content.rel = 'noopener noreferrer';
          content.className = 'eryx-term__link';
          if (color) content.style.color = color;
          line.appendChild(content);
        } else {
          content = line;
        }

        while (output.children.length >= cfg.maxLines) output.removeChild(output.firstChild);

        const cursor = document.createElement('span');
        cursor.className = 'eryx-term__cursor';
        cursor.textContent = '▋';
        line.appendChild(cursor);
        output.appendChild(line);

        let i = 0;
        function typeChar () {
          if (i < text.length) {
            const char = document.createTextNode(text[i++]);
            if (link) { content.appendChild(char); }
            else       { line.insertBefore(char, cursor); }
            output.scrollTop = output.scrollHeight;
            setTimeout(typeChar, cfg.typeSpeed + (Math.random()-.5)*cfg.typeSpeed*.5);
          } else {
            cursor.remove();
            resolve();
          }
        }
        typeChar();
      });
    }

    function showResponse (lines) {
      if (!lines) return;
      lines.forEach(l => {
        if (l.text === '__CLEAR__') { output.innerHTML = ''; return; }
        addLine(l.text, l.color || '#0f8');
      });
      output.scrollTop = output.scrollHeight;
    }

    // ── Boot sequence ─────────────────────────────────────────────────────────
    async function runSequence () {
      for (const line of cfg.sequence) {
        if (line.delay) await sleep(line.delay);
        if (line.text === '') { addLine(''); await sleep(cfg.lineDelay * .4); continue; }
        await typeLine(line.linkLabel || line.text, line.color || '#0c0', line.link);
        await sleep(cfg.lineDelay);
      }
      if (cfg.showPrompt) {
        await sleep(cfg.lineDelay * 1.5);
        inputRow.style.display = 'flex';
        inputField.focus();
      }
    }

    // ── Input handler ─────────────────────────────────────────────────────────
    inputField.addEventListener('keydown', e => {
      if (e.key !== 'Enter') return;
      const raw = inputField.value.trim();
      inputField.value = '';
      if (!raw) return;
      addLine(cfg.promptText + raw, '#fff');
      const cmd = raw.toLowerCase();
      const response = cfg.easterEggs[cmd] || cfg.easterEggs[raw];
      if (response) {
        showResponse(response);
      } else {
        const fallbacks = cfg.unknownResponses;
        showResponse(fallbacks[Math.floor(Math.random()*fallbacks.length)]);
      }
    });

    mount.addEventListener('click', () => { if (cfg.showPrompt) inputField.focus(); });

    runSequence();
  }
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  function start () {
    const mount = document.getElementById('eryx-terminal-mount');
    if (!mount) return;
    initTerminal(mount);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
