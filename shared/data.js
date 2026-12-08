/* Shared profile and project data, used by every portfolio style. */
const IMG = '../shared/img/';

const ME = {
  name: 'Tygo van Steenpaal',
  first: 'Tygo',
  role: 'Full-stack developer',
  location: 'The Netherlands',
  intro: 'Full-stack developer from the Netherlands. I build games, web apps and tools.',
  offClock: 'Off the clock: gym and gaming.',
  skills: ['TypeScript', 'JavaScript', 'PHP', 'C++', 'Python', 'Three.js', 'Tailwind'],
  builds: [
    { t: 'Games', d: 'Browser games and 3D worlds, built with Three.js.', img: IMG + 'gameworld.jpg' },
    { t: 'Web apps', d: 'Full-stack web applications, from interface to server.', img: IMG + 'code.jpg' },
    { t: 'Tools', d: 'Utilities and tools that make work faster.', img: IMG + 'desk.jpg' }
  ],
  links: {
    portfolio: 'https://tygovansteenpaal.github.io/portfolio/',
    github: 'https://github.com/tygovansteenpaal',
    linkedin: 'https://www.linkedin.com/in/tygo-van-steen-37715a3a9'
  },
  logos: { flat: IMG + 'logo-flat.jpg', chrome: IMG + 'logo-chrome.jpg', star: IMG + 'logo-star.jpg' }
};

const PROJECTS = [
  { id: 'orvel', title: 'ORVEL GT-1', type: 'Car brand concept', year: '2026',
    desc: 'A fictional electric car brand site that mixes all my styles: starfield hero, serif statements, counters, stacked scenes and a live configurator.',
    img: IMG + 'p-orvel.jpg', url: '../orvel/', color: '#ff1f6b' },
  { id: 'studio', title: 'Studio Sites', type: 'Website collection', year: '2026',
    desc: 'Four portfolio styles and a car concept, each a single HTML file with hand-written CSS and JavaScript. Images generated with Higgsfield.',
    img: IMG + 'screens.jpg', url: '../', color: '#3fe0b5' },
  { id: 'portfolio', title: 'Portfolio', type: 'Personal site', year: '2026',
    desc: 'My main portfolio website.',
    img: IMG + 'desk.jpg', url: 'https://tygovansteenpaal.github.io/portfolio/', color: '#ffb300' },
  { id: 'kader', title: 'Reel Edition', type: 'Portfolio style 01', year: '2026',
    desc: 'This portfolio as a production reel: animated gradient, bracketed menu, project lists and a staircase built on scroll.',
    img: IMG + 'p-kader.jpg', url: '../kader/', color: '#ff2d6f' },
  { id: 'noorderlicht', title: 'Night Sky Edition', type: 'Portfolio style 02', year: '2026',
    desc: 'This portfolio as a trip through space: a warp-speed starfield with every project as a planet.',
    img: IMG + 'nebula.jpg', url: '../noorderlicht/', color: '#8ec5ff' },
  { id: 'northpaw', title: 'Editorial Edition', type: 'Portfolio style 03', year: '2026',
    desc: 'This portfolio as an editorial: oversized serif type, a giant monogram and words that light up as you scroll.',
    img: IMG + 'p-northpaw.jpg', url: '../northpaw/', color: '#c9ff3a' },
  { id: 'unscripted', title: 'Experience Edition', type: 'Portfolio style 04', year: '2026',
    desc: 'This portfolio as a brand experience: floating 3D cards, stacked work cards and rotated marquees.',
    img: IMG + 'p-unscripted.jpg', url: '../unscripted/', color: '#ff6a3d' }
];

/* Projects without the page you are on */
function otherProjects(selfId) { return PROJECTS.filter(p => p.id !== selfId); }
