// Helpers the glitches share: finding finished lines and swapping their text out and back.
export const NOISE = '░▒▓█▀▄▌▐■□▪◊¤§¶ØøÆæßðþ#%&@$?!<>/\\|=+*~^ΔΣΨΩλξπ';

/** Lines that are finished (not being typed). */
export function lines(output: HTMLElement) {
  return Array.from(output.querySelectorAll<HTMLElement>('.eryx-term__line')).filter((l) => !l.querySelector('.eryx-term__cursor') && l.textContent!.trim());
}

/** Text nodes inside an element, with their original text, so they can be put back exactly. */
export function texts(el: HTMLElement) {
  const out: { node: Text; text: string }[] = [];
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) out.push({ node: walk.currentNode as Text, text: (walk.currentNode as Text).nodeValue ?? '' });
  return out;
}

export const pick = <T>(arr: T[], rand: () => number) => arr[Math.floor(rand() * arr.length)];
