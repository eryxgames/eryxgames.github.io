// Wires the add-ons to the site. Every file in savers/ is a screensaver and every file in
// glitches/ is a glitch, named after its file; a screensaver is only downloaded when it is shown.
import { attach } from './core';
import { fxFor } from '../data/terminal-fx';
import type { AnySaver, Glitch, Loaders, TerminalApi } from './types';

const name = (path: string) => path.split('/').pop()!.replace(/\.ts$/, '');
const saverFiles = import.meta.glob<AnySaver>('./savers/*.ts', { import: 'default' });
const glitchFiles = import.meta.glob<Glitch>('./glitches/*.ts', { import: 'default', eager: true });

const loaders: Loaders = {
  savers: Object.fromEntries(Object.entries(saverFiles).map(([p, load]) => [name(p), load])),
  glitches: Object.fromEntries(Object.entries(glitchFiles).map(([p, g]) => [name(p), g])),
};

export function start(api: TerminalApi) {
  return attach(api, fxFor(api.cfg.game ?? ''), loaders);
}
