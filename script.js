document.documentElement.classList.add('js');
const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
menu.hidden = false;
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
});
navigation.addEventListener('click', (event) => {
  if (!event.target.closest('a')) return;
  menu.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('is-open');
});

// Keep the full video out of the loading path, even on mobile networks.
const tourScreen = document.querySelector('[data-tour-screen]');
const tourTemplate = document.querySelector('#tour-player');
const tourError = document.querySelector('.tour-error');
function createTourPlayer(start = 0) {
  const player = tourTemplate.content.querySelector('video').cloneNode();
  const smallScreen = window.matchMedia('(max-width: 760px)').matches;
  const src = smallScreen || navigator.connection?.saveData ? player.dataset.mobile : player.dataset.hd;
  player.src = start ? src + '#t=' + start : src;
  return player;
}
function playTour(event) {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button > 0) return;
  event.preventDefault();
  let player = tourScreen.querySelector('video');
  if (!player || player.error) {
    player = createTourPlayer();
    const cover = tourScreen.querySelector('.tour-poster img');
    if (cover) player.poster = cover.currentSrc || cover.src;
    tourError.hidden = true;
    player.addEventListener('error', () => {
      tourError.hidden = false;
    });
    tourScreen.replaceChildren(player);
  }
  // Start on the tap itself so iOS can play inline with audio.
  player.play().catch(() => {
    if (player.error) tourError.hidden = false;
  });
  if (event.detail === 0) player.focus({ preventScroll: true });
  tourScreen.scrollIntoView({ block: 'center' });
}
document.querySelectorAll('[data-play-tour]').forEach((link) => link.addEventListener('click', playTour));

// Floor plans and price comparisons share keyboard and focus behavior.
function setupTabs(tablist, onSelect) {
  const tabs = Array.from(tablist.querySelectorAll('button'));
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  tablist.setAttribute('role', 'tablist');
  function select(index, focus = false) {
    tabs.forEach((tab, i) => {
      const active = index === i;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[i].hidden = !active;
    });
    if (onSelect) onSelect(panels[index]);
    if (focus) tabs[index].focus();
  }
  tabs.forEach((tab, index) => {
    tab.setAttribute('role', 'tab');
    panels[index].setAttribute('role', 'tabpanel');
    panels[index].setAttribute('aria-labelledby', tab.id);
    tab.addEventListener('click', () => select(index));
    tab.addEventListener('keydown', (event) => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== undefined) { event.preventDefault(); select(next, true); }
    });
  });
  select(0);
  return select;
}
setupTabs(document.querySelector('.plan-tabs'));

const floorPhoto = document.querySelector('.floor-photo img');
const floorCaption = document.querySelector('.floor-photo figcaption');
const selectFloor = setupTabs(document.querySelector('.price-tabs'), (panel) => {
  if (floorPhoto.getAttribute('src') !== panel.dataset.photo) floorPhoto.src = panel.dataset.photo;
  floorCaption.textContent = panel.dataset.caption + ' · Immagine illustrativa';
});

// Keep existing links to individual apartments and floors working.
function openPriceLink() {
  const target = document.getElementById(location.hash.slice(1));
  const panel = target?.closest('.floor-comparison');
  if (!panel) return;
  selectFloor(Number(panel.id.replace('floor-', '')));
  document.querySelector('#prezzi').scrollIntoView({ block: 'start' });
}
window.addEventListener('hashchange', openPriceLink);
openPriceLink();

const dialog = document.querySelector('.image-dialog');
const dialogImage = dialog.querySelector('.dialog-image');
const zoomButton = dialog.querySelector('[data-zoom]');
const imageWrap = dialog.querySelector('.dialog-image-wrap');
let imageTrigger;
document.querySelectorAll('[data-image-title]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || typeof dialog.showModal !== 'function') return;
    event.preventDefault();
    imageTrigger = link;
    dialogImage.src = link.href;
    dialogImage.alt = link.querySelector('img')?.alt || link.dataset.imageTitle;
    dialog.querySelector('#image-dialog-title').textContent = link.dataset.imageTitle;
    dialog.querySelector('[data-original]').href = link.href;
    dialog.classList.remove('is-zoomed');
    zoomButton.setAttribute('aria-pressed', 'false');
    zoomButton.textContent = 'Ingrandisci';
    imageWrap.scrollTo(0, 0);
    dialog.showModal();
    document.body.classList.add('dialog-open');
  });
});
dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  imageTrigger?.focus({ preventScroll: true });
});
zoomButton.addEventListener('click', () => {
  const zoomed = dialog.classList.toggle('is-zoomed');
  zoomButton.setAttribute('aria-pressed', String(zoomed));
  zoomButton.textContent = zoomed ? 'Adatta alla finestra' : 'Ingrandisci';
  imageWrap.scrollTo(0, 0);
});

// The same eight links work as YouTube chapters if JavaScript is unavailable.
function initRooms() {
  const section = document.querySelector('#stanze');
  const preview = section.querySelector('.room-open');
  const photo = preview.querySelector('img');
  const caption = preview.querySelector('.room-name');
  const count = section.querySelector('.room-count');
  const youtube = section.querySelector('.room-youtube');
  const time = youtube.querySelector('time');
  const drawing = section.querySelector('.room-drawing');
  const plan = drawing.querySelector('img');
  const viewer = document.querySelector('.room-viewer');
  const screen = viewer.querySelector('.room-screen');
  const failure = viewer.querySelector('.room-error');
  const number = (value) => String(value).padStart(2, '0');
  let selected;

  const rooms = Array.from(section.querySelectorAll('.room-list a'), (link, index) => {
    const { x, y, title, still } = link.dataset;
    const label = link.textContent.trim();
    const seconds = Number(new URL(link.href).searchParams.get('t'));
    const option = document.createElement('button');
    option.type = 'button';
    option.textContent = label;
    option.dataset.number = number(index + 1);
    link.replaceWith(option);

    // Keep the points in the original plan's coordinate system at any scale.
    const pin = document.createElement('button');
    pin.type = 'button';
    pin.className = 'room-pin';
    pin.title = title || label;
    pin.setAttribute('aria-label', label);
    pin.style.left = (100 * x / plan.getAttribute('width')) + '%';
    pin.style.top = (100 * y / plan.getAttribute('height')) + '%';
    pin.dataset.number = index + 1;
    drawing.append(pin);

    for (const control of [option, pin]) {
      control.addEventListener('click', (event) => {
        selectRoom(index);
        // Keyboard users can press Enter again to play the selected room.
        if (event.detail === 0) preview.focus({ preventScroll: true });
      });
    }
    return { option, pin, title: title || label, still, seconds, href: link.href };
  });

  function selectRoom(index, reveal = true) {
    const room = rooms[index];
    selected = room;
    rooms.forEach(({ option, pin }, i) => {
      option.setAttribute('aria-pressed', String(i === index));
      pin.setAttribute('aria-pressed', String(i === index));
    });
    const src = 'assets/stanze/' + room.still + '.webp';
    if (photo.getAttribute('src') !== src) photo.src = src;
    caption.textContent = room.title;
    count.textContent = number(index + 1) + ' / ' + number(rooms.length);
    time.dateTime = 'PT' + room.seconds + 'S';
    time.textContent = Math.floor(room.seconds / 60) + ':' + number(room.seconds % 60);
    preview.href = youtube.href = room.href;
    preview.setAttribute('aria-label', room.title + ' · Guarda il tour da ' + time.textContent);
    if (!reveal) return;
    const bounds = preview.getBoundingClientRect();
    if (bounds.top < 0 || bounds.bottom > window.innerHeight) {
      preview.scrollIntoView({ block: 'start' });
    }
  }

  selectRoom(Math.max(0, rooms.findIndex(room => room.href === preview.href)), false);

  if (typeof viewer.showModal !== 'function') return;
  function showScene(event) {
    const player = event.currentTarget;
    if (player !== screen.firstElementChild) return;
    if (player.error) failure.hidden = false;
    if (player.error || (!player.seeking && player.readyState >= 2)) {
      screen.removeAttribute('aria-busy');
    }
  }

  preview.setAttribute('aria-haspopup', 'dialog');
  preview.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button > 0) return;
    event.preventDefault();
    document.querySelectorAll('video').forEach(video => video.pause());
    const room = selected;
    viewer.querySelector('h2').textContent = room.title;
    viewer.querySelector('a').href = room.href;
    failure.hidden = true;
    // Keep the correct room visible while Safari decodes the first frame and seeks.
    screen.style.setProperty('--room-still', 'url("' + photo.src + '")');
    screen.setAttribute('aria-busy', 'true');
    viewer.showModal();
    document.body.classList.add('dialog-open');

    // Seek within the same film on subsequent visits instead of downloading clips.
    let player = screen.querySelector('video');
    if (!player || player.error || !player.readyState) {
      player = createTourPlayer(room.seconds);
      player.addEventListener('loadedmetadata', () => {
        if (!player.seeking && player.currentTime < room.seconds) player.currentTime = room.seconds;
      }, { once: true });
      for (const type of ['seeked', 'playing', 'error']) player.addEventListener(type, showScene);
      screen.replaceChildren(player);
    } else {
      player.currentTime = room.seconds;
    }
    player.setAttribute('aria-label', 'Tour virtuale · ' + room.title);
    player.play().catch(() => {
      if (player !== screen.firstElementChild) return;
      screen.removeAttribute('aria-busy');
      if (player.error) failure.hidden = false;
    });
  });
  viewer.querySelector('button').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', (event) => { if (event.target === viewer) viewer.close(); });
  viewer.addEventListener('close', () => {
    screen.querySelector('video')?.pause();
    document.body.classList.remove('dialog-open');
    preview.focus({ preventScroll: true });
  });
}
initRooms();
