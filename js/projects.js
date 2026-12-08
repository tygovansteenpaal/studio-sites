// Every project lives in its own repository and deploys to its own GitHub Pages site.
const BASE = 'https://tygovansteenpaal.github.io/';
const REPO = 'https://github.com/tygovansteenpaal/';

export const projects = [
  {
    slug: 'velkaro-gt1', title: 'VELKARO GT-1', concept: 'Electric car brand',
    stack: ['React', 'TypeScript', 'Vite'], color: '#ff1f6b', image: 'images/velkaro.jpg',
    about: 'Starfield hero, stacked drive scenes and a live configurator that recolours the whole site.',
  },
  {
    slug: 'zilttij-festival', title: 'Zilttij', concept: 'Beach music festival',
    stack: ['Laravel', 'Blade', 'Vite'], color: '#3fe0b5', image: 'images/zilttij.jpg',
    about: 'A line-up reel, a page per act and a staircase of photos. Rendered to static HTML by an Artisan command.',
  },
  {
    slug: 'sterrewad-planetarium', title: 'Sterrewad', concept: 'Planetarium',
    stack: ['Three.js', 'TypeScript', 'Vite'], color: '#8ec5ff', image: 'images/sterrewad.jpg',
    about: 'Warp through a starfield past all eight planets, each one a 3D sphere with real NASA figures.',
  },
  {
    slug: 'klinkvuist-boxing', title: 'Klinkvuist', concept: 'Boxing club',
    stack: ['Vue', 'TypeScript', 'Vite'], color: '#c9ff3a', image: 'images/klinkvuist.jpg',
    about: 'Editorial serif type, words that light up on scroll and a timetable you can filter by day.',
  },
  {
    slug: 'wobblequill-games', title: 'Wobblequill', concept: 'Indie game studio',
    stack: ['Svelte', 'TypeScript', 'Vite'], color: '#ff6a3d', image: 'images/wobblequill.jpg',
    about: 'Floating 3D game cards, sticky stacked games and rotated marquee bands.',
  },
].map((p) => ({ ...p, live: `${BASE}${p.slug}/`, code: `${REPO}${p.slug}` }));
