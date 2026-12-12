import { sceneFor } from './erzaehlung.js?v=3';
import { filledJar, mountExercise } from './uebungen.js?v=3';
import { archaeology, evidenceCards } from './funde.js?v=3';
import { discovery } from './dorf.js?v=3';

const game = document.querySelector('#game');
const panel = document.querySelector('#panel');
const saveKey = 'pytales:feuer-und-feld:vier-tage:1';
const draftKey = saveKey + ':figur';
const motionKey = saveKey + ':bewegung';
function artPath(name) {
  return './bilder/neu/' + name + '.webp?v=3';
}
const objects = [
  {
    id: 'stein',
    type: 'Werkzeug',
    title: 'Der Mahlstein',
    source: 'grinding',
    description:
      'Die Mulde ist glatt. Nio legt den kleinen Reibstein genau dort ab, wo deine Hand ihn findet.',
  },
  {
    id: 'hasel',
    type: 'Sammelfrucht',
    title: 'Der Haselzweig',
    source: 'gather',
    description:
      'Unter den Blättern klappert es. Ela schüttelt den Zweig noch einmal. Eine Nuss fällt dir vor die Füße.',
  },
  {
    id: 'topf',
    type: 'Gefäß',
    title: 'Der Saattopf',
    source: 'storedGrain',
    description:
      'Zwei Linien laufen um den Bauch des Topfes. Auch im Halbdunkel spürst du die Rillen mit dem Daumen.',
  },
];

const icons = {
  book: '<path d="M12 5c-3-2-6-2-10-1v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-4-1-7-1-10 1Zm0 0v15"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  out: '<path d="M6 17 18 5M7 5h11v11"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
  path: '<circle cx="5" cy="16" r="2"/><circle cx="19" cy="5" r="2"/><path d="M7 16h7c4 0 4-6 0-6h-3c-3 0-3-5 0-5h6"/>',
  layers: '<path d="m2 8 10-5 10 5-10 5-10-5Zm1 5 9 5 9-5M4 18l8 4 8-4"/>',
  marker: '<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
  expand: '<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
  back: '<path d="m10 5-7 7 7 7M4 12h16"/>',
};
function icon(key) {
  const box = document.createElement('span');
  box.className = 'icon';
  box.setAttribute('aria-hidden', 'true');
  box.innerHTML =
    '<svg focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
    icons[key] +
    '</svg>';
  return box;
}
function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}
function btn(label, cls, action, glyph) {
  const node = el('button', cls, label);
  node.type = 'button';
  if (glyph) node.append(icon(glyph));
  if (action) node.addEventListener('click', action);
  return node;
}
function photo(id, alt, cls = '') {
  const img = el('img', cls);
  img.src = artPath(id);
  img.alt = alt;
  return img;
}
function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}
let storageOK = true;
function write(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    storageOK = false;
  }
}
function restore() {
  const v = read(saveKey);
  if (
    v?.version !== 1 ||
    typeof v.name !== 'string' ||
    !v.name.trim() ||
    !['ina', 'ela'].includes(v.bond) ||
    !Array.isArray(v.cards) ||
    !v.exercise
  )
    return null;
  try {
    return sceneFor(v.id, v)?.title ? v : null;
  } catch {
    return null;
  }
}
let state = restore();
let view = 'cover';
let opener;
const dayNames = ['Der Regen', 'Die Suche', 'Dein Wort', 'Am Mahlstein'];
function modal(label, title, ...nodes) {
  if (!panel.open) opener = document.activeElement;
  document.querySelector('#panel-label').textContent = label;
  document.querySelector('#panel-title').textContent = title;
  document.querySelector('#panel-body').replaceChildren(...nodes);
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
  panel.querySelector('.close').focus({ preventScroll: true });
}
panel.querySelector('.close').onclick = () => panel.close();
panel.addEventListener('close', () => {
  if (opener?.isConnected) opener.focus({ preventScroll: true });
});
panel.addEventListener('click', (e) => {
  if (e.target !== panel) return;
  const r = panel.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) panel.close();
});
function cite(key, expanded = false) {
  const item = archaeology[key];
  const box = el('details', 'citation');
  box.open = expanded;
  box.append(el('summary', '', item.title), el('p', '', item.find), el('p', 'fiction', item.fiction));
  const link = el('a', 'source-link', item.source.author + ' · ' + item.source.title);
  link.href = item.source.url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  const pin = el('p', 'reference', item.source.journal + '. ' + item.location);
  box.append(link, pin);
  if (item.source.textUrl && item.source.textUrl !== link.href) {
    const copy = el('a', 'copy-link', 'Zweiter Zugang zur Quelle ↗');
    copy.href = item.source.textUrl;
    copy.target = '_blank';
    copy.rel = 'noopener noreferrer';
    box.append(copy);
  }
  return box;
}
function showSources() {
  const intro = el(
    'p',
    '',
    'Das Dorf, die Namen und die Erlebnisse in diesen vier Tagen sind erfunden. Die Zeichnungen zeigen, wie es ausgesehen haben könnte. In diesen Arbeiten kannst du die Funde selbst ansehen.',
  );
  modal(
    'Archäologie',
    'Funde hinter der Geschichte',
    intro,
    ...Object.keys(archaeology).map((k) => cite(k)),
    el(
      'p',
      'reference',
      'Die Szenen und Objektbilder wurden für Feuer und Feld mit KI-Unterstützung gestaltet. Die interaktiven Zeichnungen wurden für die Übungen angefertigt.',
    ),
  );
}
function showObject(o) {
  const pic = photo('objekt-' + o.id, o.title, 'object-large');
  const personal = state ? '„Schau mal, ' + state.name + '.“ ' : '';
  modal(
    'Alltagskarte · ' + o.type,
    o.title,
    pic,
    el('p', 'reading', personal + o.description),
    cite(archaeology[o.source] ? o.source : 'grain', true),
  );
}
function checkFinds() {
  const cards = evidenceCards(state);
  const saved = state.exercise.funde;
  const index = cards[saved?.index] ? saved.index : 0;
  const card = cards[index];
  const last = index === cards.length - 1;
  const box = el('div', 'evidence');
  const illustration = photo(card.image, '', 'evidence-art');
  const answers = el('div', 'choices');
  const reply = el('p', 'discovery-feedback');
  reply.setAttribute('role', 'status');
  const next = btn(
    last ? 'Zum Mahlstein zurück' : 'Nächster Fund',
    'primary',
    () => {
      if (last) delete state.exercise.funde;
      else state.exercise.funde = { index: index + 1 };
      write(saveKey, state);
      if (last) panel.close();
      else checkFinds();
    },
    'arrow',
  );
  const source = cite(card.source);
  function answer(i) {
    const solved = i === card.answer;
    for (const [j, button] of Array.from(answers.children).entries())
      button.setAttribute('aria-pressed', String(i === j));
    next.hidden = !solved;
    source.hidden = !solved;
    reply.textContent = solved ? card.reason : card.hint + ' Wähle noch einmal.';
    state.exercise.funde = { index, selected: i };
    write(saveKey, state);
  }
  card.lines.forEach((text, i) => answers.append(btn(text, 'choice', () => answer(i))));
  box.append(illustration, answers, reply, next, source);
  next.hidden = source.hidden = true;
  if ([0, 1].includes(saved?.selected)) answer(saved.selected);
  modal('Spurensuche · ' + (index + 1) + ' von ' + cards.length, 'Welche Aussage belegt der Fund?', box);
}
function notebook() {
  const content = [];
  if (state) {
    content.push(el('h3', 'book-part', 'Unterwegs mit ' + state.name));
    const list = el('ol', 'log');
    const cards = [...state.cards];
    const scene = sceneFor(state.id, state);
    if (scene.ending) cards.push({ day: 4, title: scene.title, text: scene.paragraphs[0] });
    for (const card of cards) {
      const row = el('li');
      row.append(
        el('small', 'eyebrow', 'Tag ' + card.day),
        el('strong', '', card.title),
        el('p', '', card.text),
      );
      list.append(row);
    }
    content.push(list);
  }
  content.push(el('h3', 'book-part', 'Alltagskarten'));
  for (const o of objects) content.push(btn(o.title, 'book-link', () => showObject(o), 'out'));
  content.push(btn('Archäologische Quellen', 'book-link', showSources, 'out'));
  modal('Deine Sammlung', 'Fundbuch', ...content);
}
function help() {
  const motion = el('input');
  motion.type = 'checkbox';
  motion.id = 'reduce-motion';
  motion.checked = document.body.classList.contains('still');
  motion.addEventListener('change', () => {
    document.body.classList.toggle('still', motion.checked);
    write(motionKey, motion.checked);
  });
  const label = el('label', 'motion');
  label.append(motion, document.createTextNode('Animationen ausschalten'));
  modal(
    'Spielhilfe',
    'So spielst du',
    el(
      'p',
      '',
      'Untersuche den Speicher und wähle einen Weg auf der Karte. Bei Mera vergleichst du Töpfe. Mit Ela suchst du Nüsse. Deine Aufteilung des Korns kannst du dir merken und mit einer anderen vergleichen.',
    ),
    el(
      'p',
      '',
      'Mit Tab erreichst du alle Knöpfe. Mit Eingabe oder Leertaste wählst du sie aus. Bei der Wahl deiner Beziehung bewegst du dich auch mit den Pfeiltasten. Escape schließt ein offenes Fenster.',
    ),
    el(
      'p',
      '',
      'Dein Spielstand liegt in diesem Browser. Vom Titelbild aus kannst du weiterspielen. Im Fundbuch findest du deine Absprachen und die Quellen.',
    ),
    label,
  );
}
document.body.classList.toggle('still', read(motionKey) === true);
document.querySelector('#home').onclick = (e) => {
  e.preventDefault();
  go('cover');
};
document.querySelector('#fundbuch').append(icon('book'), document.createTextNode('Fundbuch'));
document.querySelector('#fundbuch').onclick = notebook;
document.querySelector('#hilfe').onclick = help;
document.querySelector('#credits').onclick = showSources;

function go(nextView, focus = true) {
  view = nextView;
  game.replaceChildren();
  delete game.dataset.scene;
  if (view === 'cover') renderCover();
  if (view === 'setup') renderSetup();
  if (view === 'play') renderScene();
  if (!storageOK)
    game.prepend(
      el(
        'p',
        'storage-note',
        'Dein Browser kann hier nicht speichern. Du kannst im offenen Fenster weiterspielen.',
      ),
    );
  if (focus) {
    const heading = game.querySelector('h1');
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}
function startAgain() {
  if (!state) return go('setup');
  const replay = [];
  if (sceneFor(state.id, state).ending) {
    replay.push(
      el(
        'p',
        '',
        'Du kannst mit ' + state.name + ' noch einmal wählen. Ab da ersetzt dein neuer Weg den alten.',
      ),
      btn('Korn anders verteilen', 'book-link', () => rewind('gefaesse'), 'back'),
      btn('Dorfweg neu wählen', 'book-link', () => rewind('aufbruch'), 'back'),
    );
  }
  modal(
    'Neuer Spielweg',
    replay.length ? 'Wo willst du wieder anfangen?' : 'Eine neue Figur beginnen?',
    ...replay,
    el('p', '', 'Sobald du deine neue Figur bestätigst, ersetzt sie den Spielstand von ' + state.name + '.'),
    btn(
      'Figur anlegen',
      'primary',
      () => {
        panel.close();
        go('setup');
      },
      'arrow',
    ),
    btn('Zurück', 'text-button', () => panel.close()),
  );
}
function rewind(point) {
  // Ältere Spielstände haben noch keine Karte für die Suche bei Mera oder Ela.
  const { version, name, bond, breakfast, exercise, cards, route } = state;
  if (point === 'aufbruch') {
    state = {
      version,
      name,
      bond,
      breakfast,
      id: 'aufbruch',
      exercise: { speicher: exercise.speicher },
      cards: cards.slice(0, 3), // Beziehung, Frühstück, Spur im Speicher
    };
  } else {
    const { food, store, seed } = exercise.gefaesse;
    state = {
      version,
      name,
      bond,
      breakfast,
      id: route + '-schalen',
      route,
      promise: state.promise,
      exercise: {
        speicher: exercise.speicher,
        karte: exercise.karte,
        dorf: exercise.dorf,
        gefaesse: { food, store, seed, comparison: { food, store, seed } },
      },
      cards: cards.slice(0, -2), // Verteilung und Einlösen der Absprache werden neu gespielt
    };
  }
  write(saveKey, state);
  panel.close();
  go('play');
}
function lightbox(id, caption) {
  const viewport = el('div', 'picture-window');
  viewport.setAttribute('role', 'group');
  viewport.setAttribute('aria-label', 'Szenenbild');
  const picture = photo(id, caption, 'full-picture');
  viewport.append(picture);
  const help = el('small', '', 'Mit Finger oder Pfeiltasten verschieben.');
  help.hidden = true;
  const bar = el('div', 'zoom-bar');
  const zoom = btn('Details vergrößern', 'text-button', () => {
    const active = viewport.classList.toggle('magnified');
    zoom.textContent = active ? 'Ganzes Bild' : 'Details vergrößern';
    help.hidden = !active;
    if (active) {
      viewport.tabIndex = 0;
      viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
      viewport.scrollTop = (viewport.scrollHeight - viewport.clientHeight) / 2;
      viewport.focus({ preventScroll: true });
    } else {
      viewport.removeAttribute('tabindex');
      viewport.scrollTo(0, 0);
    }
  });
  bar.append(zoom, help);
  modal('Szenenbild', caption, bar, viewport);
}
function rain() {
  const layer = el('div', 'rain');
  layer.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 17; i++) {
    const drop = el('i');
    drop.style.setProperty('--pos', ((i * 29 + 4) % 100) + '%');
    drop.style.setProperty('--wait', -i * 0.43 + 's');
    drop.style.setProperty('--speed', 2.4 + (i % 4) * 0.38 + 's');
    layer.append(drop);
  }
  return layer;
}
function renderCover() {
  const hero = el('section', 'hero');
  const visual = photo(
    'hero',
    'Ein Bach führt zu strohgedeckten Häusern. Im offenen Eingang leuchtet ein Feuer.',
    'hero-img',
  );
  visual.fetchPriority = 'high';
  hero.append(visual, el('div', 'hero-shade'), rain());
  const copy = el('div', 'hero-copy');
  const eyebrow = el('p', 'eyebrow hero-label');
  eyebrow.append(el('span', 'gold-rule'), document.createTextNode('Mitteleuropa · um 5300 v. Chr.'));
  const title = el('h1', 'hero-title', 'Feuer ');
  title.append(el('em', '', 'und Feld'));
  copy.append(
    eyebrow,
    title,
    el(
      'p',
      'hero-intro',
      state
        ? resumeText()
        : 'Dein kleiner Bruder hat Hunger. In seiner Hand liegen die Körner für die nächste Saat.',
    ),
  );
  const actions = el('div', 'hero-actions');
  actions.append(
    btn(
      state ? 'Weiterspielen' : 'Abenteuer beginnen',
      'primary hero-action',
      () => go(state ? 'play' : 'setup'),
      'arrow',
    ),
  );
  if (state) actions.append(btn('Neu beginnen', 'hero-secondary', startAgain));
  copy.append(actions);
  const meta = el('div', 'hero-meta');
  const tag = el('span');
  tag.append(
    icon(state ? 'marker' : 'sun'),
    document.createTextNode(
      state ? state.name + ' · Tag ' + sceneFor(state.id, state).day : 'Vier Spieltage',
    ),
  );
  const tag2 = el('span');
  tag2.append(
    icon('path'),
    document.createTextNode(
      state?.route ? (state.route === 'ina' ? 'Mit Ina' : 'Mit Nio und Ela') : 'Zwei Spielwege',
    ),
  );
  meta.append(tag, tag2);
  copy.append(meta);
  const caption = btn(
    'Die Siedlung am Bach',
    'hero-caption',
    () => lightbox('hero', 'Die Siedlung am Bach'),
    'expand',
  );
  hero.append(copy, caption);
  const section = el('section', 'objects');
  const heading = el('div', 'section-heading');
  const marker = el('p', 'eyebrow green-label');
  marker.append(el('span', 'gold-rule'), document.createTextNode('Aus dem Fundbuch'));
  heading.append(marker, el('h2', '', 'Dinge aus deinem Dorf'));
  const cards = el('div', 'object-grid');
  for (const o of objects) {
    const card = btn('', 'object-card', () => showObject(o));
    const text = el('span', 'object-copy');
    text.append(el('span', 'eyebrow', o.type), el('span', 'object-title', o.title));
    card.append(photo('objekt-' + o.id, '', 'object-thumb'), text, icon('out'));
    cards.append(card);
  }
  section.append(heading, cards);
  game.append(hero, section);
}
function resumeText() {
  const scene = sceneFor(state.id, state);
  const { speicher, dorf, gefaesse } = state.exercise;
  if (scene.ending) return 'Zurück am Mahlstein · ' + scene.title;
  if (scene.exercise === 'speicher')
    return 'Im Vorratshaus · ' + (speicher?.seen?.length || 0) + ' von 3 Stellen untersucht';
  if (scene.exercise === 'gefaesse') {
    const { food = 0, store = 0, seed = 0 } = gefaesse || {};
    return scene.place + ' · ' + (food + store + seed) + ' von 6 Handvoll verteilt';
  }
  if (scene.discovery)
    return state.route === 'ina'
      ? 'Bei Mera · ' +
          (dorf?.pot === 'pech' ? 'Der geflickte Topf ist gefunden' : 'Suche den geflickten Topf')
      : 'Unter den Haseln · ' + (dorf?.picked?.length || 0) + ' von 2 Funden im Tuch';
  return scene.place + ' · ' + scene.title;
}
function renderSetup() {
  const wrap = el('article', 'setup spread');
  const frame = el('figure', 'scene-figure setup-image');
  frame.append(
    photo('mahlstein', 'Nio sitzt neben dem Mahlstein und dem Topf mit zwei Linien.'),
    el('figcaption', '', 'Am Mahlstein · Vor dem Frühstück'),
  );
  const form = el('form', 'setup-form');
  const label = el('label', 'field', 'Wie heißt du im Dorf?');
  label.htmlFor = 'player-name';
  const input = el('input');
  input.type = 'text';
  input.id = 'player-name';
  input.name = 'name';
  input.maxLength = 28;
  input.required = true;
  input.autocomplete = 'off';
  input.placeholder = 'Dein Name';
  const saved = read(draftKey) || {};
  input.value = typeof saved.name === 'string' ? saved.name : '';
  const group = el('fieldset');
  group.append(el('legend', 'field', 'Wer kennt dich besonders gut?'));
  for (const [id, title, detail] of [
    ['ina', 'Ina, die Nachbarin', 'Ihr flickt und tragt zusammen Töpfe.'],
    ['ela', 'Ela, deine große Schwester', 'Ihr kennt die Haselsträucher am Waldrand.'],
  ]) {
    const radio = el('input');
    radio.type = 'radio';
    radio.value = id;
    radio.name = 'bond';
    radio.required = true;
    radio.checked = saved.bond === id;
    const option = el('label', 'bond');
    const portrait = photo(id === 'ina' ? 'ina' : 'hasel', '', 'bond-place');
    const words = el('span');
    words.append(el('strong', '', title), el('small', '', detail));
    option.append(radio, portrait, words);
    group.append(option);
  }
  form.addEventListener('input', () => {
    input.setCustomValidity('');
    write(draftKey, { name: input.value, bond: form.elements.bond.value });
  });
  const send = btn('Ins Dorf gehen', 'primary', null, 'arrow');
  send.type = 'submit';
  form.append(
    el('p', 'eyebrow green-label', 'Vor dem ersten Tag'),
    el('h1', '', 'Deine Figur'),
    label,
    input,
    group,
    send,
    btn('Zum Titelbild', 'text-button', () => go('cover')),
  );
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = input.value.trim();
    if (!name) {
      input.setCustomValidity('Gib deiner Figur einen Namen.');
      input.reportValidity();
      return;
    }
    const bond = form.elements.bond.value;
    state = {
      version: 1,
      id: 'fruehstueck',
      name,
      bond,
      exercise: {},
      cards: [
        {
          day: 1,
          title: bond === 'ina' ? 'Inas Hände' : 'Mit Ela am Waldrand',
          text:
            bond === 'ina'
              ? 'Ina reicht dir den ersten Topf. „Den kannst du im Dunkeln erkennen, ' + name + '.“'
              : '„Wenn die Nüsse fallen, hörst du sie zuerst, ' + name + '“, sagt Ela.',
        },
      ],
    };
    write(saveKey, state);
    write(draftKey, null);
    go('play');
  });
  wrap.append(frame, form);
  game.append(wrap);
}
function sceneNav(sc) {
  const bar = el('div', 'scene-nav');
  bar.append(btn('Titelbild', 'back-btn', () => go('cover'), 'back'));
  const days = el('ol', 'day-strip');
  days.setAttribute('aria-label', 'Deine vier Spieltage');
  for (let i = 1; i <= 4; i++) {
    const item = el('li', i <= sc.day ? 'reached' : '', 'Tag ' + i);
    if (i === sc.day) {
      item.setAttribute('aria-current', 'step');
      item.title = dayNames[i - 1];
    }
    days.append(item);
  }
  bar.append(days);
  return bar;
}
function cardPatch(choice, sc) {
  Object.assign(state, choice.patch || {});
  if (choice.card) state.cards.push({ ...choice.card, day: sc.day });
  if (sc.discovery) {
    const pots = state.route === 'ina';
    state.cards.push({
      day: sc.day,
      title: pots ? 'Die schwarze Spur' : 'Unter dem Laub',
      text: pots
        ? '„Du hast ihn erkannt, ' +
          state.name +
          '!“ Mera hat den Topf mit dem geflickten Riss vom Brett genommen. Jetzt ist Platz für euer Korn.'
        : state.name +
          ' und Nio haben die leeren Schalen liegen lassen. Im grünen Tuch trägt Ela die ganzen Nüsse nach Hause.',
    });
  }
  state.id = choice.next;
  write(saveKey, state);
  go('play');
}
function sourceStrip(keys) {
  const bar = el('div', 'source-strip');
  const b = btn('Funde zu dieser Szene', 'source-button', () => {
    modal(
      'Fundbuch · Diese Szene',
      'Woher wissen wir das?',
      ...keys.filter((k) => archaeology[k]).map((k) => cite(k, true)),
    );
  });
  b.prepend(icon('book'));
  bar.append(b);
  return bar;
}
function endingObjects() {
  const data = state.exercise.gefaesse;
  if (!data) return;
  const block = el('div', 'last-bowls');
  block.append(el('h3', '', 'So stehen deine Gefäße am Mahlstein'));
  const row = el('div', 'bowl-row');
  for (const [key, label] of [
    ['food', 'Essen'],
    ['store', 'Vorrat'],
    ['seed', 'Saat'],
  ]) {
    const count = data[key];
    const part = el('div', 'bowl-part');
    const bowl = filledJar(key, count);
    part.append(bowl, el('strong', '', label), el('small', '', count + ' Handvoll'));
    row.append(part);
  }
  block.append(row);
  return block;
}
function renderScene() {
  const sc = sceneFor(state.id, state);
  game.dataset.scene = state.id;
  const shell = el('article', 'scene-shell');
  shell.append(sceneNav(sc));
  const body = el('div', sc.exercise ? 'workbench' : 'spread scene-spread');
  const text = el('div', 'scene-text');
  text.append(
    el('p', 'eyebrow green-label', 'Tag ' + sc.day + ' · ' + sc.time + ' · ' + sc.place),
    el('h1', '', sc.title),
  );
  for (const line of sc.paragraphs) text.append(el('p', 'narration', line));
  if (sc.exercise) {
    body.append(text);
    const task = el('div', 'exercise-host');
    body.append(task);
    mountExercise(
      task,
      sc.exercise,
      state,
      (draft) => {
        state.exercise[sc.exercise] = draft;
        write(saveKey, state);
      },
      (result) => {
        state.exercise[sc.exercise] = result;
        if (sc.exercise === 'karte')
          state.cards.push({
            title: result.path === 'hang' ? 'Der Hangweg' : 'Der Uferweg',
            text: state.name + ' hat den ' + (result.path === 'hang' ? 'Hangweg' : 'Uferweg') + ' gewählt.',
            day: sc.day,
          });
        if (sc.exercise === 'speicher') {
          const traces = {
            boden: 'die Wasserlinie im Lehm',
            korb: 'den feuchten Korb',
            brett: 'das trockene Brett',
          };
          state.cards.push({
            title: 'Die Spur im Speicher',
            text: state.name + ' hat Nio ' + traces[result.active] + ' gezeigt.',
            day: sc.day,
          });
        }
        if (sc.exercise === 'gefaesse') {
          state.cards.push({
            title: 'Sechs Handvoll',
            text:
              state.name +
              ' hat das Korn verteilt. In der Essschale liegen ' +
              result.food +
              ' Handvoll, im Vorratstopf ' +
              result.store +
              ' und im Saattopf ' +
              result.seed +
              '.',
            day: sc.day,
          });
        }
        state.id = sc.next;
        write(saveKey, state);
        go('play');
      },
    );
  } else {
    const id = sc.image;
    const figure = el('figure', 'scene-figure');
    const img = photo(id, sc.caption);
    const frame = btn('', 'picture-detail', () => lightbox(id, sc.caption));
    frame.setAttribute('aria-label', 'Szenenbild vergrößern');
    frame.append(img, icon('expand'));
    figure.append(frame, el('figcaption', '', sc.caption));
    if (sc.ending) figure.append(endingObjects());
    body.append(figure, text);
    if (sc.choices?.length) {
      const choices = el('div', 'choices');
      for (const choice of sc.choices)
        choices.append(btn(choice.label, 'choice', () => cardPatch(choice, sc), 'arrow'));
      if (sc.discovery) {
        text.append(
          discovery(state, choices.firstElementChild, artPath, (draft) => {
            state.exercise.dorf = draft;
            write(saveKey, state);
          }),
        );
      }
      text.append(choices);
    }
    if (sc.ending) {
      const actions = el('div', 'ending-actions');
      actions.append(
        btn('Meinen Weg nachlesen', 'primary', notebook, 'book'),
        btn('Was belegen die Funde?', 'text-button', checkFinds),
        btn('Anderen Weg spielen', 'text-button', startAgain),
      );
      text.append(actions);
    }
  }
  shell.append(body, sourceStrip(sc.sources));
  game.append(shell);
}
go('cover', false);
