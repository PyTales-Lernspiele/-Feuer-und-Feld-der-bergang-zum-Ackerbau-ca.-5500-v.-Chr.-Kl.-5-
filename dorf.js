// Kleine Funde auf den beiden Dorfwegen. Die Lösung bleibt beim Wiederöffnen der Szene sichtbar.
const pottery = {
  ritzen: {
    label: 'Eingeritztes Muster',
    feedback:
      'Du fährst über die Rillen. Sie laufen im Zickzack um den Bauch. Mera sucht einen geflickten Riss.',
  },
  fleck: {
    label: 'Dunkler Fleck',
    feedback:
      'Etwas Ruß bleibt an deinem Finger. Darunter ist der Ton glatt. Wo findest du eine schmale schwarze Spur?',
  },
  pech: {
    label: 'Schwarze Linie am Rand',
    feedback:
      '„Da ist er!“ Mera streicht über das schwarze Pech im Riss. „In dem Topf verwahre ich meine Schnüre.“ Auf dem Brett ist jetzt Platz für euer Korn.',
  },
};

function make(tag, className, text) {
  const item = document.createElement(tag);
  item.className = className;
  if (text) item.textContent = text;
  return item;
}

function tile(parent, action) {
  const button = make('button', 'discovery-tile');
  button.type = 'button';
  const picture = make('img', 'discovery-image');
  picture.alt = '';
  button.append(picture, make('span', 'tile-label'));
  button.addEventListener('click', action);
  parent.append(button);
  return button;
}

function mountPots(grid, feedback, state, update, artPath) {
  const old = state.exercise.dorf?.pot;
  const order =
    state.exercise.karte.path === 'hang' ? ['ritzen', 'fleck', 'pech'] : ['fleck', 'pech', 'ritzen'];
  const pots = new Map();
  function select(key) {
    for (const [id, button] of pots) button.setAttribute('aria-pressed', String(id === key));
    feedback.textContent = pottery[key].feedback;
    update({ pot: key }, key === 'pech');
  }
  for (const id of order) {
    const button = tile(grid, () => select(id));
    button.querySelector('img').src = artPath('topf-' + id);
    button.querySelector('.tile-label').textContent = pottery[id].label;
    button.setAttribute('aria-pressed', 'false');
    pots.set(id, button);
  }
  if (pots.has(old)) select(old);
}

function mountLeaves(grid, feedback, state, update, artPath) {
  const full = state.exercise.karte.path === 'hang' ? [0, 3, 5] : [1, 2, 4];
  const old = state.exercise.dorf || {};
  const revealed = new Set(old.revealed || []);
  const picked = new Set(old.picked || []);
  const fields = [];
  function inspect(i) {
    if (fields[i].getAttribute('aria-disabled') === 'true') return;
    if (!revealed.has(i)) {
      revealed.add(i);
    } else if (picked.has(i)) {
      picked.delete(i);
    } else if (full.includes(i) && picked.size < 2) {
      picked.add(i);
    }
    draw(i);
    update({ revealed: [...revealed], picked: [...picked] }, picked.size === 2);
  }
  function draw(last) {
    fields.forEach((field, i) => {
      const shown = revealed.has(i);
      const whole = full.includes(i);
      const taken = picked.has(i);
      let label = 'Laub heben';
      if (shown) label = whole ? 'Einpacken' : 'Leere Schalen';
      if (taken) label = 'Im Tuch';
      const image = !shown ? 'laub' : whole ? 'voll' : 'leer';
      field.querySelector('img').src = artPath('hasel-' + image);
      field.querySelector('.tile-label').textContent = label;
      field.setAttribute('aria-label', label + ' · Stelle ' + (i + 1) + (taken ? ' · zurücklegen' : ''));
      field.setAttribute('aria-pressed', String(taken));
      field.setAttribute('aria-disabled', String(shown && (!whole || (!taken && picked.size === 2))));
    });
    let hint = 'Hebe das Laub an. Wähle die ganzen Nüsse noch einmal, um sie einzupacken.';
    if (revealed.has(last)) {
      if (!full.includes(last)) hint = 'Nur Schalen. Hier war wohl jemand schneller!';
      else if (!picked.has(last)) hint = 'Ganze Nüsse! Wähle „Einpacken“, um sie ins Tuch zu legen.';
      else hint = 'Nio hält das Tuch auf. Findest du noch eine Stelle mit ganzen Nüssen?';
    }
    if (picked.size === 2) {
      hint =
        state.promise === 'nuesse'
          ? 'Ela füllt auch Tavis geflickten Beutel. „Trägst du ihn?“, fragt Nio.'
          : '„Hier kann Tavi morgen weitersuchen“, sagt Ela. Nio legt einen Zweig als Zeichen hin.';
    }
    feedback.textContent = picked.size + ' von 2 Funden im Tuch. ' + hint;
  }
  for (let i = 0; i < 6; i++) fields.push(tile(grid, () => inspect(i)));
  draw();
  update({ revealed: [...revealed], picked: [...picked] }, picked.size === 2);
}

export function discovery(state, next, artPath, save) {
  const atHome = state.route === 'ina';
  const section = make('section', 'discovery');
  const prompt = atHome
    ? '„Findest du meinen geflickten Topf?“, fragt Mera. „Ich habe den Riss mit schwarzem Pech verschlossen.“'
    : 'Suche unter dem Laub an zwei Stellen ganze Nüsse für Elas Tuch.';
  const grid = make('div', 'discovery-grid');
  const feedback = make('p', 'discovery-feedback', atHome ? 'Wähle einen Topf und prüfe seine Spur.' : '');
  feedback.setAttribute('role', 'status');
  section.append(make('p', 'discovery-prompt', prompt), grid, feedback);
  next.disabled = true;
  function update(data, solved) {
    next.disabled = !solved;
    save(data);
  }
  if (atHome) mountPots(grid, feedback, state, update, artPath);
  else mountLeaves(grid, feedback, state, update, artPath);
  return section;
}
