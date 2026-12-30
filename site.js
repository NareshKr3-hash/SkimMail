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

// This miniature inbox only changes the sample objects in this page.
function setupInbox(panel, openMap) {
  const messages = [
    {from: 'Skyways', subject: 'Your flight itinerary', label: 'Travel', day: 24,
      text: 'Hi Nora, your flight to Mumbai is confirmed.', flight: true},
    {from: 'Maya Chen', subject: 'Design review', label: 'Work', day: 23, starred: true,
      text: 'Hi Nora, shall we meet at 10 on Monday to review the new layouts? I’ll bring the printed proofs.'},
    {from: 'Field Notes', subject: 'A weekend in Goa', label: 'Travel', day: 22,
      text: 'Start in Fontainhas for a morning walk past the painted houses. Stop for fresh bread before taking the ferry to Divar Island.'},
    {from: 'Studio North', subject: 'Your order is on its way', label: 'Shopping', day: 21, attachment: true,
      text: 'Your blue notebook and fountain pen are packed. Expect your parcel on Thursday.'},
    {from: 'Arjun Rao', subject: 'Sunday brunch', label: 'Personal', day: 20, starred: true,
      text: 'I booked a table on the terrace for 11. Bring your camera so we can walk through the park afterwards!'},
    {from: 'Oak & Pine', subject: 'December receipt', label: 'Shopping', day: 19, folder: 'Archive',
      text: 'Thanks for visiting our shop, Nora. We received your payment for the oak desk lamp.'},
    {from: 'City Gallery', subject: 'Opening night', label: 'Personal', day: 18, folder: 'Archive',
      text: 'Your two seats are reserved for the photography exhibition. Doors open at 6 pm on Friday.'}
  ];
  const find = selector => panel.querySelector(selector);
  const list = find('.mail-list');
  const folders = panel.querySelectorAll('[data-folder]');
  const picker = find('select');
  const search = find('input');
  const pane = find('.reading-pane');
  const draft = find('.sample-draft');
  const text = find('textarea');
  const notice = find('.mail-notice');
  const star = find('[data-action="star"]');
  let selected = messages[0];
  let undo;

  for (const msg of messages) {
    msg.folder ??= 'Inbox';
    const row = document.createElement('button');
    row.type = 'button';
    row.innerHTML = '<strong></strong><span></span><span></span>';
    row.firstChild.textContent = msg.from;
    row.children[1].textContent = msg.subject;
    row.lastChild.textContent = msg.label;
    row.addEventListener('click', () => {
      selected = msg;
      render();
    });
    msg.row = row;
    list.append(row);
  }

  function matches(msg) {
    const folder = picker.value;
    if (msg.folder === 'Trash' && folder !== 'Trash') return false;
    const inFolder = folder === 'All mail' || folder === msg.folder ||
      folder === msg.label || (folder === 'Starred' && msg.starred);
    if (!inFolder) return false;
    return [msg.from, msg.subject, msg.label, msg.text].join(' ').toLowerCase()
      .includes(search.value.trim().toLowerCase());
  }

  function closeDraft() {
    text.value = '';
    draft.hidden = true;
  }
  function render() {
    closeDraft();
    const shown = messages.filter(matches);
    if (!shown.includes(selected)) selected = shown[0];
    for (const button of folders) button.setAttribute('aria-pressed', button.dataset.folder === picker.value);
    find('.inbox-toolbar h2').textContent = picker.value;
    for (const msg of messages) {
      msg.row.hidden = !shown.includes(msg);
      msg.row.setAttribute('aria-pressed', msg === selected);
      msg.row.classList.toggle('starred', !!msg.starred);
    }
    find('.empty-mail').hidden = !!selected;
    find('.empty-mail').textContent = search.value ? 'No matching messages' : 'No messages here';
    find('.mail-actions').hidden = find('.open-message').hidden = !selected;
    pane.scrollTop = 0;
    if (!selected) return;
    const {from, subject, text: body, day, label, starred, flight, folder} = selected;
    find('.open-message h3').textContent = subject;
    find('.from-line strong').textContent = from;
    find('.avatar').textContent = from[0];
    find('.avatar').dataset.label = label;
    find('.received').textContent = 'Dec ' + day;
    find('.open-message p').textContent = body;
    find('.boarding').hidden = !flight;
    find('.sample-file').hidden = !selected.attachment;
    find('.sample-file').open = false;
    star.setAttribute('aria-pressed', String(!!starred));
    find('[data-action="archive"]').hidden = folder !== 'Inbox';
    find('[data-action="trash"]').hidden = folder === 'Trash';
  }

  function chooseFolder(folder) {
    picker.value = folder;
    search.value = '';
    list.scrollTop = list.scrollLeft = 0;
    selected = null;
    render();
  }
  for (const button of folders) button.addEventListener('click', () => chooseFolder(button.dataset.folder));
  picker.addEventListener('change', () => chooseFolder(picker.value));
  search.addEventListener('input', render);

  function compose(action) {
    const reply = action === 'reply';
    const forward = action === 'forward';
    find('.sample-draft h3').textContent = reply ? 'Reply' : forward ? 'Forward' : 'New message';
    find('.draft-recipient').textContent = 'To ' + (reply ? selected.from : 'Sam · sample contact');
    find('.draft-subject').textContent = reply ? 'Re: ' + selected.subject :
      forward ? 'Fwd: ' + selected.subject : 'Weekend plans';
    text.value = forward ? '\n\n' + selected.from + '\n' + selected.text : '';
    draft.hidden = false;
    pane.scrollTop = 0;
    text.focus({preventScroll: true});
    text.setSelectionRange(0, 0);
  }

  panel.addEventListener('click', event => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const action = button.dataset.action;
    notice.hidden = true;
    if (action === 'show-map') return openMap();
    if (action === 'compose' || action === 'reply' || action === 'forward') return compose(action);
    if (action === 'discard') {
      closeDraft();
      find('[data-action="compose"]').focus({preventScroll: true});
      return;
    }
    if (action === 'undo') {
      selected = undo.message;
      selected.folder = undo.folder;
      picker.value = undo.view;
      search.value = undo.query;
      undo = undefined;
    } else if (action === 'star') {
      selected.starred = !selected.starred;
    } else if (action === 'archive' || action === 'trash') {
      undo = {message: selected, folder: selected.folder, view: picker.value, query: search.value};
      selected.folder = action === 'trash' ? 'Trash' : 'Archive';
      notice.querySelector('span').textContent = action === 'trash' ? 'Moved to Trash' : 'Archived';
      notice.hidden = false;
    }
    render();
  });
  render();
}

function setupDemoDialog(map, stop) {
  const dialog = document.querySelector('#mailbox-view');
  const home = map.parentElement;
  const expand = map.querySelector('.expand-demo');
  function setLabel(label) {
    expand.title = label;
    expand.querySelector('span').textContent = dialog.contains(map) ? 'Close' : 'Expand';
    expand.setAttribute('aria-label', label);
  }
  expand.addEventListener('click', () => {
    if (dialog.open) return dialog.close();
    stop();
    home.style.minHeight = home.offsetHeight + 'px';
    dialog.append(map);
    setLabel('Close expanded demo');
    dialog.showModal();
    expand.focus({preventScroll: true});
  });
  dialog.addEventListener('close', () => {
    home.prepend(map);
    home.style.removeProperty('min-height');
    setLabel('Expand demo');
    expand.focus({preventScroll: true});
  });
}

// A page-only comparison. Switching the sample never selects a different download.
function setupEditions(map) {
  const stage = map.querySelector('#demo-stage');
  const lite = map.querySelector('#lite-demo');
  const reader = map.querySelector('#full-demo');
  const bar = map.querySelector('.demo-bar');
  const modes = map.querySelectorAll('[data-edition]');
  const playback = map.querySelector('.play-demo');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let full = false;
  let timer;
  let remaining = 0;
  let drag;
  let moved = false;

  const back = lite.querySelector('.back-to-mail');
  const mapButton = reader.querySelector('[data-action="show-map"]');
  function overview(open) {
    map.classList.toggle('view-map', open);
    lite.inert = full && !open;
    reader.inert = !full || open;
  }
  setupInbox(reader, () => {
    overview(true);
    back.focus({preventScroll: true});
  });
  back.addEventListener('click', () => {
    overview(false);
    mapButton.focus({preventScroll: true});
  });
  setupDemoDialog(map, stop);

  function show(isFull) {
    full = isFull;
    map.classList.toggle('is-full', full);
    overview(false);
    for (const mode of modes) {
      mode.setAttribute('aria-pressed', String((mode.dataset.edition === 'full') === full));
    }
    bar.setAttribute('aria-label', full ? 'Show SkimMail Lite' : 'Show SkimMail Full');
    bar.querySelector('.hint').textContent = full ? 'Pull up for Lite' : 'Pull down for Full';
  }

  // Play one round trip when the demo is in view. Any manual interaction takes over.
  function stop(pause = false) {
    observer.disconnect();
    clearTimeout(timer);
    timer = undefined;
    if (!pause) remaining = 0;
    playback.classList.remove('playing');
    playback.querySelector('span').textContent = pause ? 'Resume demo' : 'Replay demo';
  }

  function play(automatic = false) {
    observer.disconnect();
    if (reduced.matches || document.hidden) return;
    const resuming = remaining > 0;
    if (!resuming) remaining = 2;
    playback.classList.add('playing');
    playback.querySelector('span').textContent = 'Pause demo';
    function advance() {
      show(!full);
      remaining--;
      if (remaining) timer = setTimeout(advance, full ? 8500 : 4200);
      else stop();
    }
    if (automatic || resuming) timer = setTimeout(advance, resuming ? 2500 : 3400);
    else advance();
  }

  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.intersectionRatio >= .55)) play(true);
  }, {threshold: .55});

  function motionPreference() {
    playback.hidden = reduced.matches;
    if (reduced.matches) stop();
  }
  motionPreference();
  reduced.addEventListener('change', motionPreference);
  if (!reduced.matches) observer.observe(stage);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && timer) stop(true);
  });
  playback.addEventListener('click', () => {
    if (timer) stop(true);
    else play();
  });
  for (const mode of modes) {
    mode.addEventListener('click', () => {
      stop();
      show(mode.dataset.edition === 'full');
    });
  }
  function manualControl() { stop(); }
  stage.addEventListener('focusin', manualControl);
  stage.addEventListener('pointerdown', manualControl);
  stage.addEventListener('click', manualControl);
  stage.addEventListener('pointermove', () => {
    if (remaining) stop();
  }, {passive: true});

  // A direct link to the reader should stay there, even when autoplay is enabled.
  function openReaderLink() {
    if (location.hash !== '#full-demo') return;
    stop();
    show(true);
    map.scrollIntoView({block: 'center'});
  }
  window.addEventListener('hashchange', openReaderLink);
  openReaderLink();

  // Use the rendered position so reversing a slide mid-animation stays smooth.
  bar.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    const distance = stage.clientHeight - bar.offsetHeight;
    const offset = bar.getBoundingClientRect().top - stage.getBoundingClientRect().top;
    drag = {id: event.pointerId, y: event.clientY, offset, distance};
    moved = false;
    bar.setPointerCapture(event.pointerId);
  });
  bar.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    const delta = event.clientY - drag.y;
    if (!moved && Math.abs(delta) < 5) return;
    moved = true;
    drag.progress = Math.max(0, Math.min(1, (drag.offset + delta) / drag.distance));
    stage.classList.add('dragging');
    stage.style.setProperty('--edge', (drag.progress * 100) + '%');
  });
  function release(event) {
    if (drag?.id !== event.pointerId) return;
    if (moved && event.type === 'pointerup') show(drag.progress >= .5);
    drag = undefined;
    stage.classList.remove('dragging');
    stage.style.removeProperty('--edge');
  }
  bar.addEventListener('pointerup', release);
  bar.addEventListener('lostpointercapture', release);
  bar.addEventListener('pointercancel', release);
  bar.addEventListener('click', event => {
    if (!moved || !event.detail) show(!full);
    moved = false;
  });
}

const map = document.querySelector('.map');
if (map) {
  setupMap(map);
  setupEditions(map);
}
