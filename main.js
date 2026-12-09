// GAMES comes from games.js, loaded just before this file.

const grid = document.getElementById('games');
for (const game of GAMES) grid.appendChild(card(game));

/** One game card: a big thumbnail with the name on it. Only live games are links. */
function card(game) {
  const live = game.status === 'live';
  const el = document.createElement(live ? 'a' : 'div');
  el.className = `card${live ? '' : ' card--soon'}`;
  el.style.setProperty('--accent', game.color);
  if (live) el.href = game.url;

  if (game.image) {
    const img = document.createElement('img');
    img.src = game.image;
    img.alt = '';
    img.width = 1200;
    img.height = 750;
    el.appendChild(img);
  } else {
    const icon = document.createElement('span');
    icon.className = 'card__icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = game.icon || '?';
    el.appendChild(icon);
  }

  const title = document.createElement('span');
  title.className = 'card__title';
  title.textContent = game.title;
  el.appendChild(title);

  return el;
}
