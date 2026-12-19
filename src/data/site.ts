// Site-wide settings. Edit values here; every page reads them.
export const site = {
  name: 'Eryxian',
  url: 'https://eryxian.com',
  tagline: 'Explore. Encounter. Evolve.',
  description:
    'Eryxian is an open-source science fiction universe grounded in physics and explorative science. It is the setting for free-to-play card games, a tabletop RPG, terminal games and stories.',
  author: 'Eryx Games',
  creator: 'Daniel Sandner',
  socialImage: '/media/website/social-preview.jpg',
  // Active skin: one of the [data-skin] blocks in src/styles/global.css ("default", "collective", "beta").
  skin: 'default',
  // Google Analytics ID. It loads only after the visitor accepts analytics cookies. Leave empty to switch analytics off.
  gaId: 'G-9YZM2XHGL8',
  // Where the beta signup form posts. Until this is set, the beta page sends people to Discord.
  betaFormEndpoint: '',
  // Contact address shown on the privacy page. Leave empty to point to GitHub Discussions instead.
  contactEmail: '',
  links: {
    // This invite opens #welcome-rules, where the rules and the way to #get-access are.
    discord: 'https://discord.gg/byK5wznYqX',
    telegram: 'https://t.me/eryxian',
    x: 'https://x.com/eryxians',
    instagram: 'https://www.instagram.com/eryxian/',
    youtube: 'https://www.youtube.com/@eryxian',
    itch: 'https://eryxgames.itch.io/',
    github: 'https://github.com/eryxgames',
    wiki: 'https://github.com/eryxgames/Eryxian/wiki',
    discussions: 'https://github.com/eryxgames/eryxian/discussions',
  },
};

// Announcement bar shown at the top of every page. Change "id" for each new announcement
// so visitors who closed the previous one see the new one. Set enabled to false to hide it.
export const announcement = {
  enabled: true,
  id: 'tcg-beta-open-2026-12',
  text: 'The Eryxian TCG beta is open. Round 1 started on 17 December.',
  cta: 'Join the beta',
  href: '/beta/',
};
