import { GAMES } from './games.js';

const grid = document.getElementById('games');
const count = document.getElementById('game-count');

const live = GAMES.filter((g) => g.status === 'live').length;
count.textContent = `${live} ${live === 1 ? 'game' : 'games'} to play`;

for (const game of GAMES) grid.appendChild(card(game));

document.getElementById('year').textContent = String(new Date().getFullYear());

/** One game card. Live games are a single big link; upcoming ones are not clickable. */
function card(game) {
  const live = game.status === 'live';
  const el = document.createElement(live ? 'a' : 'article');
  el.className = `card${live ? '' : ' card--soon'}`;
  el.style.setProperty('--accent', game.color);
  if (live) {
    el.href = game.url;
    el.setAttribute('aria-label', `Play ${game.title}`);
  }

  const art = document.createElement('div');
  art.className = 'card__art';
  if (game.image) {
    const img = document.createElement('img');
    img.src = game.image;
    img.alt = '';
    img.loading = 'lazy';
    img.width = 1200;
    img.height = 750;
    art.appendChild(img);
  } else {
    art.innerHTML = '<span class="card__mystery" aria-hidden="true">?</span>';
  }

  const body = document.createElement('div');
  body.className = 'card__body';
  const title = document.createElement('h3');
  title.textContent = game.title;
  const blurb = document.createElement('p');
  blurb.textContent = game.blurb;
  const tags = document.createElement('ul');
  tags.className = 'tags';
  for (const t of game.tags) {
    const li = document.createElement('li');
    li.textContent = t;
    tags.appendChild(li);
  }
  body.append(title, blurb, tags);

  if (live) {
    const play = document.createElement('span');
    play.className = 'card__play';
    play.innerHTML = '<span>Play</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
    body.appendChild(play);
  }

  el.append(art, body);
  return el;
}
