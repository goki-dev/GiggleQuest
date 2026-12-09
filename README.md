# GiggleQuest

A portal to small browser games. Plain HTML, CSS and JavaScript: no build step.

## Add a game

Add an entry to `GAMES` in [games.js](games.js) and put a 1200×750 thumbnail in `assets/`.

## Run locally

Any static server works, for example:

```sh
npx serve .
```

(Opening `index.html` straight from disk won't load the games list, because browsers block JavaScript modules on `file://`.)

## Deploy

Pushing to `main` publishes the site with GitHub Pages (see `.github/workflows/pages.yml`).
In the repository settings, set **Pages → Source** to **GitHub Actions**.
