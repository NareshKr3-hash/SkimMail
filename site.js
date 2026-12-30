// The site never connects to Gmail. All map values come from the sample inbox.
const theme = document.querySelector('.theme');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
const currentTheme = () => document.documentElement.dataset.theme || (systemTheme.matches ? 'dark' : 'light');
function labelTheme() {
  const next = currentTheme() === 'light' ? 'dark' : 'light';
  theme.title = 'Switch to ' + next + ' mode';
  theme.setAttribute('aria-label', theme.title);
}
theme.hidden = false;
labelTheme();
theme.addEventListener('click', () => {
  document.documentElement.dataset.theme = currentTheme() === 'light' ? 'dark' : 'light';
  for (const picture of document.querySelectorAll('picture source')) {
    picture.media = currentTheme() === 'dark' ? 'all' : 'not all';
  }
  labelTheme();
});
systemTheme.addEventListener('change', labelTheme);

const menu = document.querySelector('.menu');
const nav = document.querySelector('.top');
menu.hidden = false;
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', event => {
  const open = !nav.classList.contains('open');
  setMenu(open);
  if (open && event.detail === 0) nav.querySelector('.links a').focus();
});
document.addEventListener('click', event => {
  if (!nav.contains(event.target) || event.target.closest('a')) setMenu(false);
});
nav.addEventListener('focusout', event => {
  if (!nav.contains(event.relatedTarget)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});

// Open the relevant instructions for a direct link, including a repeated click.
function revealGuide(hash) {
  const target = document.getElementById(hash.slice(1));
  if (target?.matches('details')) target.open = true;
}
revealGuide(location.hash);
window.addEventListener('hashchange', () => revealGuide(location.hash));
for (const link of document.querySelectorAll('a[href^="#"]')) {
  link.addEventListener('click', () => revealGuide(link.hash));
}

const poster = document.querySelector('#video .player');
function playTour(event) {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  let player = document.querySelector('#video iframe');
  if (!player) {
    player = document.createElement('iframe');
    player.title = 'Meet SkimMail 2.0';
    player.className = 'player';
    player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    player.allowFullscreen = true;
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    player.src = 'https://www.youtube-nocookie.com/embed/3YIaqzb6AM0?autoplay=1&playsinline=1';
    poster.replaceWith(player);
  }
  player.scrollIntoView({block: 'center'});
  player.focus({preventScroll: true});
}
poster?.addEventListener('click', playTour);
document.querySelector('.watch')?.addEventListener('click', playTour);

function setupMap(map) {
  const choices = [...map.querySelectorAll('[data-metric]')];
  const tiles = [...map.querySelectorAll('.tile')];
  const board = map.querySelector('.tiles');
  const sum = (items, key) => items.reduce((total, t) => total + Number(t.dataset[key]), 0);
  const totals = { count: sum(tiles, 'count'), mib: sum(tiles, 'mib') };
  const count = n => Number(n).toLocaleString('en-US');
  const size = n => n >= 1024 ? (n / 1024).toFixed(1) + ' GiB' : Number(n).toFixed(1) + ' MiB';
  const name = t => t.querySelector('span').textContent;
  const report = item => count(item.count) + ' messages · ' + size(item.mib);
  let metric = 'count';
  let selected;

  function describe(tile) {
    const title = tile ? name(tile) + ' · ' + (100 * tile.dataset[metric] / totals[metric]).toFixed(1) + '%' : 'Sample inbox';
    map.querySelector('#focus-name').textContent = title;
    map.querySelector('#focus-values').textContent = report(tile ? tile.dataset : totals);
  }

  // The largest group gets one side. Split the rest into proportional rows.
  // Narrow screens stack the largest group above the rows to keep labels legible.
  function layout() {
    const wide = board.clientWidth >= 490;
    const ranked = tiles.slice().sort((a, b) => b.dataset[metric] - a.dataset[metric]);
    const biggest = ranked.shift();
    const share = biggest.dataset[metric] / totals[metric];
    function place(tile, x, y, w, h) {
      tile.style.left = x * 100 + '%';
      tile.style.top = y * 100 + '%';
      tile.style.width = 'calc(' + (w * 100) + '% - var(--gap))';
      tile.style.height = 'calc(' + (h * 100) + '% - var(--gap))';
    }
    place(biggest, 0, 0, wide ? share : 1, wide ? 1 : share);
    const rows = wide && metric === 'mib'
      ? [ranked.slice(0, 2), ranked.slice(2, 3), ranked.slice(3)]
      : [ranked.slice(0, 2), ranked.slice(2)];
    let y = wide ? 0 : share;
    for (const row of rows) {
      const rowValue = sum(row, metric);
      const h = rowValue / (wide ? sum(ranked, metric) : totals[metric]);
      let x = wide ? share : 0;
      for (const tile of row) {
        const w = (wide ? 1 - share : 1) * tile.dataset[metric] / rowValue;
        place(tile, x, y, w, h);
        x += w;
      }
      y += h;
    }
    for (const tile of tiles) {
      tile.querySelector('strong').textContent = metric === 'count' ? count(tile.dataset.count) : size(tile.dataset.mib);
    }
    describe(selected);
  }

  for (const tile of tiles) {
    const label = name(tile) + ' · ' + report(tile.dataset);
    tile.setAttribute('aria-label', label);
    tile.title = label;
    tile.addEventListener('click', () => {
      selected = selected === tile ? undefined : tile;
      for (const item of tiles) item.setAttribute('aria-pressed', String(item === selected));
      describe(selected);
    });
    tile.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') describe(tile);
    });
    tile.addEventListener('pointerleave', () => describe(selected));
  }
  for (const button of choices) {
    button.addEventListener('click', () => {
      metric = button.dataset.metric;
      for (const item of choices) item.setAttribute('aria-pressed', String(item === button));
      layout();
    });
  }
  map.hidden = false;
  layout();
  new ResizeObserver(layout).observe(board);
}
const map = document.querySelector('.map');
if (map) setupMap(map);
