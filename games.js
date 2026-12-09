/**
 * The game library. To add a game, add an entry here: that's all.
 *
 *   id     unique slug
 *   title  name shown on the card
 *   blurb  one or two sentences about the game
 *   url    where the game is played (opens in the same tab)
 *   image  thumbnail, ideally 1200×750 (16:10)
 *   tags   short labels shown as chips
 *   color  accent color for the card
 *   status 'live' or 'soon'
 */
export const GAMES = [
  {
    id: 'holes',
    title: 'Holes',
    blurb:
      'Steer a hungry hole through a busy city. Swallow cones, cars, people and whole buildings to grow bigger than the rival holes before time runs out.',
    url: 'https://goki-dev.github.io/HolesGame/',
    image: 'assets/holes.jpg',
    tags: ['Arcade', '2-minute rounds', 'iPad ready'],
    color: '#2f6bff',
    status: 'live',
  },
  {
    id: 'next',
    title: 'Next quest',
    blurb: 'Something new is being cooked up in the giggle lab. Check back soon!',
    tags: ['Coming soon'],
    color: '#ff8a3d',
    status: 'soon',
  },
];
