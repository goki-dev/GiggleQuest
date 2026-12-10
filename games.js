/**
 * The game library. To add a game, add an entry here: that's all.
 *
 *   title  name shown on the card
 *   url    where the game is played (opens in the same tab)
 *   image  thumbnail, ideally 1200×750 (16:10)
 *   color  accent color for the card
 *   status 'live' or 'soon'
 *   icon   emoji shown in place of a thumbnail (placeholders)
 */
const GAMES = [
  {
    title: 'Holes',
    url: 'https://goki-dev.github.io/HolesGame/',
    image: 'assets/holes.jpg',
    color: '#2f6bff',
    status: 'live',
  },
  {
    title: 'Dog Escape',
    url: 'https://goki-dev.github.io/DogEscape/',
    image: 'assets/dog-escape.jpg',
    color: '#ff8a3d',
    status: 'live',
  },
  // Placeholders: turn one into a real game when it's ready
  // (give it a title, url and image, and set status: 'live').
  { title: 'Coming soon', icon: '🎨', color: '#1fb978', status: 'soon' },
  { title: 'Coming soon', icon: '🦄', color: '#ff4d6d', status: 'soon' },
];
