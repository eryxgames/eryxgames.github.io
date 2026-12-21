# Terminal screensavers and glitches

An add-on to the fun terminal (`public/js/terminal.js`). The terminal works without it; this folder is fetched only after a terminal has started on a wide screen.

- A **screensaver** starts after 10 to 15 seconds without mouse or keyboard, and the next one takes over every 24 seconds. Any key or mouse movement brings the terminal back exactly as it was: the screensaver is drawn on a layer over the terminal, which is never touched.
- A **glitch** distorts a copy of what is on screen for a moment. Gordian Moon glitches often and hard, the other terminals rarely and mildly.
- Typed commands: `screensaver` (or `saver`), `screensaver list`, `screensaver <name>`, `ads`, `ad <name>`, `glitch`, `glitch list`, `glitch <name>`.
- Visitors who ask their system for reduced motion get neither by themselves; the commands still work.

## Where things are

| | |
| --- | --- |
| `src/data/terminal-fx.ts` | All words and settings: both sets of advert copy, timing, which game plays and prefers what, glitch level, whispers |
| `savers/*.ts` | One screensaver per file. The file name is its name |
| `glitches/*.ts` | One glitch per file |
| `core.ts` | Idle timer, the layer, rotation, the glitch scheduler, the commands |
| `screen.ts` | The character grid a screensaver draws on (`Screen`), and braille dots for fine lines (`Dots`). It paints everything |
| `grid.ts`, `scene.ts`, `pixfont.ts` | The second way to write a screensaver: a grid with backgrounds, braille dots and half-block pixels, and options from the data file |
| `ad.ts`, `bigfont.ts`, `util.ts`, `glitch-util.ts` | The advert frame, big logo letters, noise and other helpers |
| `interference.ts` | Disturbance on a running screensaver, by glitch level |
| `site.ts` | Collects the files above for the site |

## Add an advert with no code

The words of every advert are in `ads` in `src/data/terminal-fx.ts`: change slogans and small print there. For a new company without a picture of its own, add its words under a new key and add that key to `fx.billboards`. It is shown by the plain `billboard` screensaver: logo, slogans, small print, over stars, rain or a pulse (`backdrop`).

## Two sets, one system

This folder holds two sets of effects that were written separately and then joined. They sit side by side and either kind can be used for new work.

- Screensavers with `start(s, env)` draw straight on the `Screen`. Screensavers with `create({ g, dots, pix, rand, opts })` draw on a `Grid` (see `grid.ts`), can colour the background of a cell, and take options (`with`) from the data file, so one file can serve several games with different captions. `starfield.ts` is a short example.
- Each company has two adverts: one with a picture of its own (`inco.ts`, `hansa.ts`, ..., words in `ads`), and one shown by `sponsored.ts` (words in `sponsors`), which puts any `create()` screensaver behind the slogans.
- Glitches with `run(c)` get helpers (a copy of the screen, layers); glitches with `dom(live)` get the copy directly. A glitch may also have `screen(g, rand, k)`, which disturbs a running screensaver.

## Add a screensaver

Create `savers/my-thing.ts`:

```ts
import { TONE } from '../screen';
import type { Saver } from '../types';

const saver: Saver = {
  name: 'My thing',          // shown in the title bar
  kind: 'science',           // 'ad', 'game' or 'science'
  start(s, env) {            // s is the Screen: s.cols by s.rows characters
    return (t, dt) => {      // called for every frame; the screen is cleared before each call
      s.center(s.rows / 2, 'hello', TONE.ok);
      s.put((t * 8) % s.cols, 2, '*', TONE.warn);
    };
  },
};
export default saver;
```

Then add `'my-thing'` to `fx.nods`, `fx.adverts` or `fx.science` in `src/data/terminal-fx.ts`. Draw for any size: terminals are about 48 to 58 characters wide and 18 to 21 high. A screensaver that throws an error is skipped.

To remove one, delete its file and its name from the data file. To switch one off for a single game, list it under that game's `skip`.

## Add a glitch

Create `glitches/my-glitch.ts` exporting `{ min, weight, run(c) }` (or `dom(live)`, see `split.ts` for a short one). `min` is the lowest glitch level at which it happens by itself. In `run`, `c.ghost()` gives a copy of the visible lines to distort, `c.layer()` an empty layer and `c.screen(layer)` a character grid on it. Everything made this way is removed when `run` ends.
