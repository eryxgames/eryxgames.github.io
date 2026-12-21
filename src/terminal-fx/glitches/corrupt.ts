// Characters turn to garbage, then heal.
import type { Glitch } from '../types';

const JUNK = '▓▒░#%&@$?/\\|<>=+*¤§Ψ';
const glitch: Glitch = {
  min: 2, weight: 2,
  async run(c) {
    const g = c.ghost();
    const nodes: Array<[Text, string]> = [];
    for (const line of g.lines.slice(-16)) {
      const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
      for (let n = walker.nextNode(); n; n = walker.nextNode()) nodes.push([n as Text, (n as Text).data]);
    }
    const steps = 5 + c.level;
    for (let i = 0; i < steps; i++) {
      const p = (0.06 + c.level * 0.07) * (1 - i / steps);
      for (const [node, orig] of nodes) node.data = [...orig].map((ch) => (ch !== ' ' && ch !== '\u00a0' && Math.random() < p ? JUNK[Math.floor(Math.random() * JUNK.length)] : ch)).join('');
      await c.sleep(70);
    }
  },
};
export default glitch;
