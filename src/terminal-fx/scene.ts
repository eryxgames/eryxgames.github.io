// Lets a screensaver written for grid.ts (create(scene)) run on the Screen like any other.
import type { Screen } from './screen';
import { Grid, Dots, Pixels } from './grid';
import type { SceneSaver } from './types';

export function runScene(mod: SceneSaver, s: Screen, opts: Record<string, unknown>, rand: () => number) {
  const g = new Grid(s.cols, s.rows, '#aaa');
  const scene = { g, dots: new Dots(g), pix: new Pixels(g), rand, opts };
  const draw = mod.create(scene);
  return (t: number, dt: number) => {
    g.clear(); scene.dots.clear(); scene.pix.clear();
    draw(t, dt);
    for (let i = 0; i < g.ch.length; i++) { s.ch[i] = g.ch[i]; s.fg[i] = g.fg[i]; s.bg[i] = g.bg[i]; }
  };
}
