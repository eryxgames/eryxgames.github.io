// Gallery. One entry per picture, video or 3D model.
// The hub is /development-and-worldbuilding-gallery.html and every topic with at least one entry
// gets its own page at /gallery/<topic>/. How to add pictures: docs/EDITING.md ("Gallery").

// 'render' is for AI-augmented renders, 'render3d' for renders of 3D models.
export type GalleryType = 'concept' | 'sketch' | 'blueprint' | 'render' | 'render3d' | 'screenshot' | 'model' | 'video';

export interface GalleryItem {
  id: string; // unique, lower case with dashes
  title: string; // what it shows, e.g. "Colony Support Ship"
  note?: string; // second line, e.g. "Blueprint, section view"
  alt?: string; // description for screen readers and image search; made from title and note when left out
  type: GalleryType;
  topics: string[]; // ids from galleryTopics below
  src: string; // /media/gallery/name.webp, or a full address (Cloudinary and others)
  thumb?: string; // smaller version; found automatically for Cloudinary and for add-gallery pictures
  width?: number; // size of the picture, when known
  height?: number;
  shape?: 'portrait'; // for pictures without a known size that are taller than wide
  video?: string; // address of an .mp4 file; src is then the poster picture
  youtube?: string; // or a YouTube video id
  model?: string; // Sketchfab model id; src is then the poster picture
}

export const galleryTypes: Record<GalleryType, string> = {
  concept: 'Concept art', sketch: 'Sketches', blueprint: 'Blueprints', render: 'Renders', render3d: '3D renders', screenshot: 'Screenshots', model: '3D models', video: 'Videos',
};
export const typeLabel: Record<GalleryType, string> = {
  concept: 'Concept', sketch: 'Sketch', blueprint: 'Blueprint', render: 'Render', render3d: '3D render', screenshot: 'Screenshot', model: '3D model', video: 'Video',
};

export interface GalleryTopic {
  id: string; // address: /gallery/<id>/
  title: string;
  description: string; // for search engines and link previews
  intro: string; // shown at the top of the topic page
  more?: { label: string; href: string }[]; // game page, interactive app, lore
  cover?: string; // id of the item used as the preview picture; the first item when left out
}

// The order here is the order on the gallery hub. A topic without pictures has no page yet;
// if it has a link in "more", the hub shows that link under "Interactive".
export const galleryTopics: GalleryTopic[] = [
  {
    id: 'ships-and-vehicles',
    title: 'Ships and vehicles',
    description: 'Blueprints, sketches, renders and 3D models of the ships, stations and vehicles of the Eryxian universe.',
    intro: 'Ships, stations and surface vehicles, from the first sketch to the blueprint and the final render.',
  },
  {
    id: 'characters',
    title: 'Characters and units',
    description: 'Character and unit design for the Eryxian universe: sketches, renders, 3D models and design process videos.',
    intro: 'Character and unit development, with sketches, working renders, 3D models and a look at the design process.',
  },
  {
    id: 'the-collective',
    title: 'The Collective',
    description: 'Design work for the Collective, one of the factions of the Eryxian universe: sketches, renders and 3D models.',
    intro: 'Character development for the Collective.',
    more: [{ label: 'Card Codex: The Collective', href: '/eryxian-tcg-codex-the-collective.html' }],
  },
  {
    id: 'cargo',
    title: 'Cargo',
    description: 'Concept art, blueprints and renders of the haulers, landers and refineries behind the Cargo games.',
    intro: 'The working ships of the Eryxian universe: transporters, crawlers, landers and refineries, as sketches, blueprints and renders.',
    more: [{ label: 'Cargo trilogy', href: '/games/cargo/' }],
  },
  {
    id: 'civilizations',
    title: 'Eryxian Civilizations',
    description: 'Concept art and blueprints for Eryxian Civilizations: colony ships, outposts and orbital stations.',
    intro: 'Colony ships, outposts and stations drawn for Eryxian Civilizations.',
    more: [{ label: 'Eryxian Civilizations', href: '/games/eryxian-civilizations/' }],
  },
  {
    id: 'tcg',
    title: 'Eryxian TCG',
    description: 'Concept art and blueprint illustrations made for the cards of Eryxian TCG.',
    intro: 'Concept art and blueprint illustrations made for the cards of Eryxian TCG.',
    more: [{ label: 'Eryxian TCG', href: '/games/eryxian-tcg/' }, { label: 'Card Codex', href: '/eryxian-tcg-codex-humans.html' }],
  },
  {
    id: 'labyrinths',
    title: 'Eryxian Labyrinths',
    description: 'Design work for the Eryxian Labyrinths.',
    intro: 'Design work for the Eryxian Labyrinths.',
    more: [{ label: 'Open Eryxian Labyrinths', href: '/Eryxian/eryxian-labyrinths.html' }],
  },
  {
    id: 'hyperstructures',
    title: 'Eryxian Hyperstructures',
    description: 'Design work for the Eryxian Hyperstructures.',
    intro: 'Design work for the Eryxian Hyperstructures.',
    more: [{ label: 'Open Eryxian Hyperstructures', href: '/Eryxian/eryxian_hyperstructure_v2.html' }],
  },
];

export const galleryItems: GalleryItem[] = [
  { id: 'eryxian-civilizations-promo-sketch', title: 'Eryxian Civilizations', note: 'Concept art', type: 'concept', topics: ['civilizations'], src: '/media/posts/7/gallery/eryxian-promoimage-sketch.webp', width: 527, height: 461 },
  { id: 'eryxian-card-game-concept-art', title: 'Eryxian card game', note: 'Concept art', type: 'concept', topics: ['tcg'], src: '/media/posts/7/gallery/eryxian-gallery.webp', width: 1536, height: 1152, thumb: '/media/posts/7/gallery/eryxian-gallery-800.webp' },
  { id: 'eryxian-alien-species-concept-art', title: 'Alien species', note: 'Concept art for the card game', type: 'concept', topics: ['tcg', 'civilizations'], src: '/media/posts/7/gallery/itch-eryxian-promo4.webp', width: 630, height: 500 },
  { id: 'colony-support-ship-blueprint', title: 'Colony Support Ship', note: 'Blueprint, Eryxian Legacy TCG', type: 'blueprint', topics: ['ships-and-vehicles', 'civilizations', 'tcg'], src: 'https://res.cloudinary.com/dnfbskuf4/image/upload/v1773942556/colonyship-bp_vf8y2f.jpg' },
  { id: 'colony-support-ship-section', title: 'Colony Support Ship', note: 'Blueprint, section view', type: 'blueprint', topics: ['ships-and-vehicles', 'civilizations', 'tcg'], src: 'https://res.cloudinary.com/dnfbskuf4/image/upload/v1773942545/colonyship-close_udyp0x.jpg', shape: 'portrait' },
  { id: 'colony-outpost-site-render', title: 'Colony Outpost Site', note: 'Render, final lighting pass', type: 'render', topics: ['civilizations', 'tcg'], src: 'https://res.cloudinary.com/dnfbskuf4/image/upload/v1773942550/colonyship-viz_vrumua.jpg' },
  { id: 'transporter-blueprint', title: 'Transporter', note: 'Blueprint, Eryxian Legacy TCG', type: 'blueprint', topics: ['ships-and-vehicles', 'cargo', 'tcg'], src: 'https://res.cloudinary.com/dnfbskuf4/image/upload/v1773942077/cargo-transporter_ujqg3q.jpg' },
  { id: 'transporter-render', title: 'Transporter', note: 'Render', type: 'render', topics: ['ships-and-vehicles', 'cargo', 'tcg'], src: 'https://res.cloudinary.com/dnfbskuf4/image/upload/v1773942083/cargo-transporter-render_go3b6s.jpg', shape: 'portrait' },
  { id: 'neurodroid-pod-armor-blueprint', title: 'Neurodroid Pod Armor', note: 'Blueprint, Eryxian Legacy TCG', type: 'blueprint', topics: ['characters', 'tcg'], src: 'https://res.cloudinary.com/dnfbskuf4/image/upload/v1773942216/col-cyborg-sketch_l4ukjd.jpg' },
  { id: 'neurodroid-pod-armor-cross-section', title: 'Neurodroid Pod Armor', note: 'Blueprint, cross-section view', type: 'blueprint', topics: ['characters', 'tcg'], src: 'https://res.cloudinary.com/dnfbskuf4/image/upload/v1773942211/colcyborg-sketchcard_elozlw.png', shape: 'portrait' },
  { id: 'orbital-research-hub-blueprint', title: 'Orbital Research Hub', note: 'Blueprint, Eryxian Legacy TCG', type: 'blueprint', topics: ['ships-and-vehicles', 'civilizations', 'tcg'], src: 'https://res.cloudinary.com/dnfbskuf4/image/upload/v1773947384/research-observatory-bpb_gjhszf.jpg' },
  { id: 'orbital-research-hub-section', title: 'Orbital Research Hub', note: 'Blueprint, section view', type: 'blueprint', topics: ['ships-and-vehicles', 'civilizations', 'tcg'], src: 'https://res.cloudinary.com/dnfbskuf4/image/upload/v1773947398/research-observatory_sby0pw.jpg', shape: 'portrait' },
  { id: 'tam-surface-cargo-crawler-blueprint', title: 'TAM Surface Cargo Crawler', note: 'Blueprint, Eryxian Legacy TCG', type: 'blueprint', topics: ['ships-and-vehicles', 'cargo', 'tcg'], src: 'https://res.cloudinary.com/dnfbskuf4/image/upload/v1773942073/cargo-surface-mover_kjpbhv.jpg' },
  { id: 'tam-surface-cargo-crawler-cross-section', title: 'TAM Surface Cargo Crawler', note: 'Blueprint, cross-section view', type: 'blueprint', topics: ['ships-and-vehicles', 'cargo', 'tcg'], src: 'https://res.cloudinary.com/dnfbskuf4/image/upload/v1773942070/cargo-surface-mover_i9n92l.jpg', shape: 'portrait' },
  { id: 'typhoon-interceptor-concept', title: 'Typhoon Interceptor', note: 'Concept', type: 'concept', topics: ['ships-and-vehicles'], src: 'https://res.cloudinary.com/dnfbskuf4/image/upload/v1773942434/racer-typhoon-01_oehfbf.jpg' },
  { id: 'typhoon-interceptor-render', title: 'Typhoon Interceptor', note: 'Render', type: 'render', topics: ['ships-and-vehicles'], src: 'https://res.cloudinary.com/dnfbskuf4/image/upload/v1773942429/racertyphoon-viz_fgzz9c.jpg' },
  { id: 'modular-cargo-hauler-blueprint', title: 'Modular Cargo Hauler', note: 'Blueprint', type: 'blueprint', topics: ['ships-and-vehicles', 'cargo'], src: 'https://res.cloudinary.com/dnfbskuf4/image/upload/v1773942655/cargomodule-bp_yratr0.jpg' },
  { id: 'modular-cargo-hauler-render', title: 'Modular Cargo Hauler', note: 'Render', type: 'render', topics: ['ships-and-vehicles', 'cargo'], src: 'https://res.cloudinary.com/dnfbskuf4/image/upload/v1773942649/cargomodule-viz_r0xjnw.jpg' },
  { id: 'cargo-lander-trailer-sketch', title: 'Cargo Lander / Trailer', note: 'Sketch, initial concept', type: 'sketch', topics: ['ships-and-vehicles', 'cargo'], src: 'https://res.cloudinary.com/dnfbskuf4/image/upload/v1773943035/trailership_rakzic.jpg', shape: 'portrait' },
  { id: 'cargo-lander-trailer-blueprint', title: 'Cargo Lander / Trailer', note: 'Blueprint, final version', type: 'blueprint', topics: ['ships-and-vehicles', 'cargo'], src: 'https://res.cloudinary.com/dnfbskuf4/image/upload/v1773943029/trailership-bp_btu75j.jpg', shape: 'portrait' },
  { id: 'asteroid-mining-refinery-sketch', title: 'Asteroid Mining Refinery', note: 'Sketch, initial concept', type: 'sketch', topics: ['ships-and-vehicles', 'cargo'], src: 'https://res.cloudinary.com/dnfbskuf4/image/upload/v1773946799/mining-refinery_hjopmf.jpg', shape: 'portrait' },
  { id: 'asteroid-mining-refinery-blueprint', title: 'Asteroid Mining Refinery', note: 'Blueprint, final version', type: 'blueprint', topics: ['ships-and-vehicles', 'cargo'], src: 'https://res.cloudinary.com/dnfbskuf4/image/upload/v1773946805/mining-refinerz-bp_fiqx8b.jpg', shape: 'portrait' },
  { id: 'cybercommander-sketch', title: 'Cybercommander', note: 'Sketch, initial concept and details', type: 'sketch', topics: ['characters', 'the-collective'], src: 'https://res.cloudinary.com/dnfbskuf4/image/upload/v1773950716/plasmalauncher-collective_rfuu63.png' },
  { id: 'cyberscorpion-render', title: 'Cyberscorpion', note: 'Render, working version', type: 'render', topics: ['characters', 'the-collective'], src: 'https://res.cloudinary.com/dnfbskuf4/image/upload/v1773950710/cyberscorpion-collective_q0vph5.png' },
  { id: 'cyberscorpion-video', title: 'Cyberscorpion', note: 'Video, character development and design process', type: 'video', topics: ['characters', 'the-collective'], src: 'https://res.cloudinary.com/dnfbskuf4/video/upload/v1773950062/cyberscorpion_intnaf.jpg', video: 'https://res.cloudinary.com/dnfbskuf4/video/upload/v1773950062/cyberscorpion_intnaf.mp4' },
  { id: 'surface-forgehauler-3d-model', title: 'Surface Forgehauler (TAM-FH Mk. I)', note: '3D model', type: 'model', topics: ['ships-and-vehicles'], src: 'https://res.cloudinary.com/dnfbskuf4/image/upload/v1774213625/haulerforge-jpg-sketchfab-model_tbruob.jpg', model: '4fd0c290089f41da9a7ee0db9059f78a' },
  { id: 'surface-forgehauler-front', title: 'Surface Forgehauler (TAM-FH Mk. I)', note: 'Render, front view', type: 'render', topics: ['ships-and-vehicles'], src: 'https://res.cloudinary.com/dnfbskuf4/image/upload/v1774213740/01_bya9pk.jpg' },
  { id: 'surface-forgehauler-back', title: 'Surface Forgehauler (TAM-FH Mk. I)', note: 'Render, back view', type: 'render', topics: ['ships-and-vehicles'], src: 'https://res.cloudinary.com/dnfbskuf4/image/upload/v1774213738/01back_jzuzyg.jpg' },
  { id: 'meltdown-enforcer-3d-model', title: 'Meltdown Enforcer', note: '3D model', type: 'model', topics: ['characters', 'the-collective'], src: 'https://res.cloudinary.com/dnfbskuf4/image/upload/v1774226513/corecyborg-sketchfab-model_gxkbgb.jpg', model: '11cdc4347d38485897bcfc398b9d839c' },
  { id: 'neurokron-master-3d-model', title: 'Neurokron Master', note: '3D model, conceptual sketch', type: 'model', topics: ['characters', 'the-collective'], src: 'https://res.cloudinary.com/dnfbskuf4/image/upload/v1774283104/neurokron_c618gb.png', model: 'b481ba2b6e27409aaa75464b4fd465b5' },
  // add-gallery puts new entries above this line
];

export const galleryHub = '/development-and-worldbuilding-gallery.html';

// Large picture at the top of the gallery hub. It is also the preview when the gallery is shared.
// One picture is shown as it is; with two or three the hub cross-fades between them.
// Each needs a smaller "-800.webp" version beside it (npm run add-image makes both).
export const galleryHero = [
  { src: '/media/posts/7/worldbuilding-bp-illus05bc.webp', alt: 'Eryxian cyborg exosuit design for Eryxian TTRPG, blueprint illustration.', width: 1570, height: 672 },
];
export const itemsOf = (topic: string) => galleryItems.filter((i) => i.topics.includes(topic));
export const activeTopics = () => galleryTopics.filter((t) => itemsOf(t.id).length > 0);
export const getTopic = (id: string) => galleryTopics.find((t) => t.id === id);
export const itemAlt = (i: GalleryItem) => i.alt ?? (i.note ? `${i.title}: ${i.note}` : i.title);

const cloud = (src: string, t: string) => (src.includes('res.cloudinary.com') && src.includes('/upload/') ? src.replace('/upload/', `/upload/${t}/`) : src);
// Small picture for the grid and large picture for the full view.
export const thumbOf = (i: GalleryItem) => i.thumb ?? cloud(i.src, 'w_800,f_auto,q_auto');
export const fullOf = (i: GalleryItem) => cloud(i.src, 'w_1600,f_auto,q_auto');
export const coverOf = (t: GalleryTopic) => {
  const list = itemsOf(t.id);
  return list.find((i) => i.id === t.cover) ?? list.find((i) => i.type !== 'model' && i.type !== 'video') ?? list[0];
};
