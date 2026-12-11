// The diagrams are drawn in the same coordinate system as their interactive marks.
const NS = 'http://www.w3.org/2000/svg';
const labels = {
  boden: [
    'Lehmboden',
    'Du drückst den Daumen in den Lehm. Der Abdruck glänzt. Ein dunkler Strich an der Wand zeigt, wie hoch das Wasser stand.',
  ],
  korb: [
    'Korb am Boden',
    'Du hebst den Rand des Korbs an. Er fühlt sich nass an. Die Körner ganz unten kleben an deinen Fingern.',
  ],
  brett: [
    'Brett am Pfosten',
    'Auf dem Brett steht der Topf mit den zwei Linien. Du streichst innen über den Boden. Nur ein paar trockene Spelzen rascheln.',
  ],
};
const jars = [
  {
    key: 'food',
    title: 'Essen',
    use: 'zum Frühstück',
    shape: 'M12 65 Q20 103 62 108 Q102 104 112 65 Z',
    rim: [62, 65, 50, 8],
    bottom: 106,
    top: 65,
    color: '#b9734d',
  },
  {
    key: 'store',
    title: 'Vorrat',
    use: 'für später',
    shape: 'M42 35 L40 45 Q12 59 20 85 Q24 98 37 108 Q61 114 87 108 Q105 93 106 75 Q105 54 84 45 L83 35 Z',
    rim: [62, 35, 21, 5],
    bottom: 110,
    top: 43,
    color: '#bd8b59',
  },
  {
    key: 'seed',
    title: 'Saat',
    use: 'für das Feld',
    shape: 'M41 25 L42 39 Q22 48 26 70 L34 103 Q44 114 77 109 Q89 103 91 91 L98 59 Q99 46 81 39 L82 25 Z',
    rim: [62, 25, 21, 5],
    bottom: 110,
    top: 39,
    color: '#ac6849',
  },
];
function node(tag, name, content) {
  const item = document.createElement(tag);
  if (name) item.className = name;
  if (content !== undefined) item.textContent = content;
  return item;
}
function button(name, content, action) {
  const item = node('button', name, content);
  item.type = 'button';
  item.addEventListener('click', action);
  return item;
}
function svgGroup(svg) {
  const group = document.createElementNS(NS, 'g');
  group.innerHTML = svg;
  return group;
}
function drawing(width, height, alt, svg) {
  const art = document.createElementNS(NS, 'svg');
  art.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
  art.setAttribute('role', 'img');
  art.setAttribute('aria-label', alt);
  art.innerHTML = svg;
  return art;
}
function announce() {
  const line = node('p', 'ff-readout');
  line.setAttribute('role', 'status');
  line.setAttribute('aria-live', 'polite');
  line.setAttribute('aria-atomic', 'true');
  return line;
}
function instruction(text) {
  return node('p', 'ff-instruction', text);
}
function nextButton(label, act) {
  return button('ff-done', label + ' →', act);
}

function cutaway() {
  return drawing(
    800,
    394,
    'Aufgeschnittener Speicher. Links dringt Wasser in den Lehmboden. Ein Korb steht tief, der Zweistrich-Topf auf einem Brett.',
    `
    <defs>
      <pattern id="ff-reed" width="12" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(15)">
        <path d="M1 0v9m3-8v6m4-8v9" fill="none" stroke="#9e793e" stroke-width="1.7"/>
      </pattern>
      <pattern id="ff-osier" width="12" height="9" patternUnits="userSpaceOnUse">
        <path d="M-1 2q4 3 8 0t8 0m-16 5q4-3 8 0t8 0m-13-7 2 9m5-9 1 9" fill="none" stroke="#6b593a" stroke-width="1.6"/>
      </pattern>
      <pattern id="ff-earth" width="24" height="13" patternUnits="userSpaceOnUse">
        <path d="m3 4 5-1m8 7 3-1" fill="none" stroke="#695435" stroke-width="1.7"/>
      </pattern>
      <pattern id="ff-mud" width="17" height="17" patternUnits="userSpaceOnUse">
        <path d="m1 5 5 2m4 8 3-1" stroke="#b09a68" stroke-width="1.6"/>
      </pattern>
      <g id="ff-wheat"><path d="m0 0 7-10m-3 6q-6-3-4-7 5 1 4 7m2-3q1-6 6-7 1 5-6 7" fill="#c6a258" stroke="#796339" stroke-width="1"/></g>
    </defs>
    <rect width="800" height="394" fill="#e5debd"/>
    <path d="M0 199Q68 153 126 165T277 138Q371 100 492 144T693 120L800 101V291H0Z" fill="#bcc3a6"/>
    <path d="M0 227q103-57 167-27t165-26q128-50 237 0t231-14v137H0Z" fill="#9fae90"/>
    <path d="M0 272q135-41 243-24t233-21q158-24 324 0v167H0Z" fill="#c2bc91"/>
    <g fill="#75886f"><path d="M0 235v-59l12 28-2-26 14 29 1-30 19 39 7-23 13 34zM759 215l9-35 5 14 8-47 8 37 11-27v64z"/></g>
    <g fill="none" stroke="#8c9877" stroke-width="2.1"><path d="m35 262-4-8m3 4 6-8m18 17 2-7m689-27 4-9m4 7 3-9m-43 50 4-8m5 7 3-5"/></g>
    <path d="M55 315q181-45 371-37l282 22 58 13-65 19-514 15z" fill="#7e8d75" opacity=".53"/>
    <g stroke="#534e37" stroke-linejoin="round">
      <path d="M155 163 392 58 623 159 635 268 174 276Z" stroke-width="4" fill="#cdbc88"/>
      <path d="M155 163 392 58 623 159 635 268 174 276Z" stroke="none" fill="url(#ff-mud)"/>
      <path d="M157 175 392 78 620 172 614 178 390 91 162 188Z" fill="#96835b" stroke="none"/>
      <path d="M137 177 202 124 389 35 634 123 685 176 633 185 393 75 153 191Z" fill="#b79755" stroke-width="4"/>
      <path d="M202 124 389 35 634 123 650 137 410 62 192 155Z" fill="#d0b170" stroke="none"/>
      <path d="M137 177 202 124 389 35 634 123 685 176 633 185 393 75 153 191Z" fill="url(#ff-reed)" stroke="none"/>
      <path d="M132 190 389 62 647 177 640 185 392 81 142 201Z" fill="#775a39" stroke-width="3"/>
      <path d="m151 189 14-7 7 93-15 2zm229-104 14-7 4 185-15 1zM620 173l13 6 8 87-15 2z" fill="#96754c" stroke-width="3"/>
      <path d="m158 221 3 44m225-144 2 56m238 24 6 52" stroke="#d3ac69" stroke-width="2"/>
      <path d="m168 244 112-6 93 8 7 13-207 11z" fill="#83958b" stroke="none" class="ff-damp"/>
      <path d="m179 239 22-2m6 0 54-3m5 1 22-2" stroke="#657f7a" fill="none" stroke-width="3"/>
      <path d="m117 269 504-13 70 48-492 21-82-32z" fill="#ac9266" stroke-width="4"/>
      <path d="m117 285 83 28 492-17-1 19-493 21-81-32z" fill="#816946" stroke-width="3"/>
      <path d="m117 285 83 28 492-17-1 19-493 21-81-32z" fill="url(#ff-earth)" stroke="none"/>
      <path d="m128 274 198-9 67 19-92 10-89-6-40 7z" fill="#7f9c95" stroke="none"/>
      <path d="m153 275 40 4m34 6 50-2m25-10 37 4" stroke="#c6d1b3" fill="none" stroke-width="2"/>
      <path d="m437 206 130-4 30 9-141 9-20-8z" fill="#b39461" stroke-width="3"/>
      <path d="m455 219 9-1 2 46-9 1zm117-8 7-1 4 46-9 1z" fill="#816748" stroke-width="2"/>
      <path d="m452 225 26 24m79-4 21-24" stroke-width="4"/>
      <path d="m500 156 26-1-2 9q20 13 15 31l-6 10q-17 5-38-1-10-13-7-27 2-7 12-15z" fill="#a16b4b" stroke-width="3"/>
      <ellipse cx="513" cy="155" rx="14" ry="3" fill="#503e31" stroke-width="2"/>
      <path d="m490 178q22 7 48-1m-48 6q26 7 49-2" fill="none" stroke="#ead19c" stroke-width="2.5"/>
      <path d="m282 242q0 26 13 42 30 9 61-1 12-19 13-42z" fill="#c4a36a" stroke-width="3"/>
      <path d="m282 242q0 26 13 42 30 9 61-1 12-19 13-42z" fill="url(#ff-osier)" stroke="none"/>
      <path d="m290 270q40 8 72-2l-5 15q-31 13-62 1z" fill="#6d7565" stroke="none" opacity=".88"/>
      <ellipse cx="325" cy="242" rx="44" ry="10" fill="#817346" stroke-width="3"/>
      <g fill="#d9b677" stroke="none"><ellipse cx="301" cy="242" rx="5" ry="2"/><ellipse cx="325" cy="239" rx="4" ry="2"/><ellipse cx="342" cy="244" rx="5" ry="2"/><ellipse cx="316" cy="245" rx="4" ry="2"/></g>
      <path d="m441 287 38-4m-29 8 21-3m87 3 22-3m-308 20 38-5" fill="none" stroke="#887454" stroke-width="1.8"/>
    </g>
    <g stroke="#526e6b" stroke-width="2" opacity=".5" class="ff-rain"><path d="m40 145-5 12m37-33-4 10m19 61-5 12m633-83-4 10m45 17-5 12m-47 42-5 12"/></g>
    <g fill="none" stroke="#536957" stroke-linecap="round" stroke-width="2"><path d="m77 323-6-11m7 9 5-13m630 6 8-11m-9 10 1-13m22 13 5-8"/></g>
  `,
  );
}

function sample(id) {
  const specimens = {
    boden: `
      <path d="M2 57q30-18 59-15l29 19-30 20-58-4z" fill="#a38e65"/>
      <path d="M4 62q22-10 45-6t26 9q-13 12-36 11L4 69z" fill="#91aba2"/>
      <path d="M22 63q12-9 24-9t15 6q0 7-14 10t-24 0q-4-3-1-7Z" fill="#718e88"/>
      <path d="M26 65q13 6 29-3m-37 7 11 3m24-16 10 1" stroke="#cfdbbf" fill="none" stroke-width="2"/>
      <g class="ff-investigate"><path d="m93 12-22 8-11 13-13 9q-5 3-3 7 3 4 9 2l16-9 12-9 12-2Z" fill="#c9956e" stroke="#72573c" stroke-width="2"/><path d="m46 44 5 1-3 6m20-20 5 1" fill="none" stroke="#8e694a" stroke-width="1.5"/></g>`,
    korb: `
      <path d="M1 43q26 11 54 3t41-12v47H1Z" fill="#947a50"/>
      <g fill="none" stroke-linecap="round"><path d="M1 50q41 15 92-10M-2 57q45 14 95-9M-2 64q48 12 96-9M-2 71q53 10 96-8" stroke="#c1a06b" stroke-width="4"/><path d="m9 47 4 35m12-32 4 32m9-32 4 29m12-32 3 32m10-37 4 31m9-38 4 33" stroke="#645d46" stroke-width="3"/></g>
      <path d="m1 70q38 8 77-7l15 5-2 15H1z" fill="#718577" opacity=".8"/>
      <g fill="#b89859" stroke="#786749" stroke-width="1.4"><ellipse cx="46" cy="34" rx="8" ry="3.5" transform="rotate(-19 46 34)"/><ellipse cx="51" cy="39" rx="7" ry="3.2" transform="rotate(22 51 39)"/><ellipse cx="42" cy="40" rx="6" ry="3.4"/></g>
      <path class="ff-investigate" d="m90 12-11 1-17 5-14 7q-6 2-5 6 2 3 9 2l15-3 12-5 13-2z" fill="#c9956e" stroke="#72573c" stroke-width="2"/>`,
    brett: `
      <path d="M14 30q34-14 64-4l-3 44q-16 12-48 5z" fill="#a67351" stroke="#68503a" stroke-width="2"/>
      <path d="M21 53q23 10 54-1m-53 7q24 10 52-1" fill="none" stroke="#edc691" stroke-width="2.7"/>
      <ellipse cx="46" cy="29" rx="33" ry="12" fill="#b58a62" stroke="#675039" stroke-width="2"/>
      <ellipse cx="46" cy="29" rx="27" ry="7.5" fill="#755e46"/>
      <path d="m33 30 7-2 3 1-7 2zm19 1 4-2 4 1-6 2z" fill="#d2af76"/>
      <path class="ff-investigate" d="m92 3-10 1-16 8-14 7q-7 3-4 7 1 3 8 0l16-6 12-4 9-2z" fill="#c9956e" stroke="#72573c" stroke-width="2"/>`,
  };
  return drawing(
    94,
    84,
    labels[id][0] + ' aus der Nähe',
    '<rect width="94" height="84" rx="4" fill="#ded5b4"/>' + specimens[id],
  );
}

function mountStore(root, old, onChange, onDone) {
  const seen = new Set((Array.isArray(old.seen) ? old.seen : []).filter((k) => Object.hasOwn(labels, k)));
  let active = seen.has(old.active) ? old.active : null;
  const figure = node('div', 'ff-board ff-cut');
  figure.append(cutaway());
  const readout = announce();
  const closeup = node('div', 'ff-sample');
  closeup.append(readout);
  const status = node('span', 'ff-counter');
  const footer = node('div', 'ff-footer');
  const save = () => ({ seen: [...seen], active });
  const cue = node('p', 'ff-takeaway', 'Welche Spur möchtest du Nio zeigen? Wähle sie im Bild.');
  const done = nextButton('Nio diese Spur zeigen', () => onDone(save()));
  const pins = [];
  const positions = [
    [26.2, 70.5],
    [40.7, 62.2],
    [64.5, 47.1],
  ];
  Object.entries(labels).forEach(([id, [title]], i) => {
    const pin = button('ff-pin', String(i + 1), () => {
      seen.add(id);
      active = id;
      onChange(save());
      update();
    });
    pin.style.left = positions[i][0] + '%';
    pin.style.top = positions[i][1] + '%';
    pin.setAttribute('aria-label', i + 1 + '. ' + title + ' untersuchen');
    figure.append(pin);
    pins.push([id, pin]);
  });
  function update() {
    for (const [id, pin] of pins) {
      pin.setAttribute('aria-pressed', String(active === id));
      pin.classList.toggle('ff-visited', seen.has(id));
      pin.setAttribute(
        'aria-label',
        pin.textContent + '. ' + labels[id][0] + (seen.has(id) ? ' erneut untersuchen' : ' untersuchen'),
      );
    }
    closeup.querySelector('svg')?.remove();
    if (active) closeup.prepend(sample(active));
    closeup.classList.toggle('ff-has-sample', Boolean(active));
    status.textContent = seen.size + ' von 3 Stellen untersucht';
    done.disabled = seen.size < 3;
    cue.hidden = seen.size < 3;
    readout.textContent = active
      ? labels[active][0] + '. ' + labels[active][1]
      : 'Wo ist das Wasser hingekommen? Wähle eine der drei Stellen im Bild.';
  }
  footer.append(status, done);
  root.append(
    instruction(
      'Untersuche Boden, Korb und Brett. Berühre die Kreise im Bild oder wähle sie mit Tab und Enter.',
    ),
    figure,
    closeup,
    cue,
    footer,
  );
  update();
}

function terrain(route) {
  const withIna = route === 'ina';
  const end = withIna ? '665 110' : '550 192';
  const safePath = 'M133 243C164 209 168 144 218 126S332 96 395 103Q467 112 507 94C551 78 595 76 ' + end;
  const bankPath = 'M133 243C178 265 224 262 272 255S361 272 411 267Q488 260 516 223C538 207 564 223 ' + end;
  const trees = [
    [47, 113, 0.8],
    [82, 103, 0.72],
    [102, 87, 0.66],
    [44, 88, 0.6],
    [128, 71, 0.52],
    [29, 67, 0.62],
    [57, 66, 0.66],
    [75, 46, 0.52],
    [106, 43, 0.52],
    [152, 48, 0.46],
    [303, 52, 0.51],
    [332, 45, 0.62],
    [361, 34, 0.5],
    [735, 158, 0.68],
    [764, 158, 0.8],
    [777, 138, 0.68],
    [710, 36, 0.46],
    [752, 45, 0.55],
    [780, 61, 0.64],
    [694, 159, 0.5],
  ];
  const shrubs = [
    [560, 174, 0.87],
    [585, 159, 0.9],
    [615, 169, 0.98],
    [632, 155, 0.78],
    [644, 179, 0.8],
    [600, 187, 0.79],
  ];
  const grass = [
    [36, 270],
    [51, 236],
    [65, 261],
    [34, 157],
    [94, 169],
    [214, 205],
    [227, 211],
    [259, 165],
    [285, 188],
    [302, 159],
    [379, 216],
    [427, 184],
    [460, 163],
    [365, 133],
    [347, 156],
    [277, 110],
    [529, 144],
    [559, 119],
    [596, 257],
    [686, 215],
    [736, 208],
    [510, 326],
    [544, 300],
    [330, 339],
    [69, 337],
    [199, 326],
    [747, 280],
    [681, 309],
    [162, 37],
    [218, 67],
    [412, 56],
    [465, 63],
    [574, 30],
  ];
  return drawing(
    800,
    386,
    withIna
      ? 'Karte vom eigenen Haus zu Inas Haus. Der längere Weg steigt über den Hang. Der kurze Weg folgt dem nassen Ufer.'
      : 'Karte vom eigenen Haus zum Haselgebüsch. Ein langer Weg führt über den Hang. Der kurze Weg liegt dicht am Wasser.',
    `
    <defs>
      <g id="ff-tree">
        <path d="M-23 4q-9-9-5-23 3-9 12-10-2-12 8-18 17-11 24 6 14 2 17 20 3 12-7 18-21 7-49 7z" fill="#778866" stroke="#546753" stroke-width="2"/>
        <path d="M-21-19q3-10 11-11 0-8 7-13m8 10q8-1 13 9m-29 10q-8-4-10 1" stroke="#b1ae83" stroke-width="2.7" fill="none"/>
        <path d="m-2 10 3-31m-1 15-12-10m12 6 11-9" fill="none" stroke="#4e5942" stroke-width="2.8"/>
      </g>
      <g id="ff-hazel"><path d="M-25 2q-10-7-5-16 0-8 11-9 4-12 15-9 8-10 17-1 9-3 15 7 11 12-1 24-19 8-52 4z" fill="#758453" stroke="#526245" stroke-width="1.8"/>
        <path d="m-6 7 3-17m-3 15-10-14M1 7l12-18m-33-4 5-4m21-6 6 2" fill="none" stroke="#394e3d" stroke-width="2"/>
        <g fill="#c19a59"><circle cx="-16" cy="-13" r="2"/><circle cx="-12" cy="-14" r="2"/><circle cx="10" cy="-19" r="2"/><circle cx="13" cy="-16" r="2"/></g>
      </g>
      <g id="ff-house">
        <path d="m-32 0 42 17 33-15-8-19-42-17z" fill="#8f936c" opacity=".52"/>
        <path d="m-29-12 40 16 24-13v16L12 21l-41-16z" fill="#b9a170" stroke="#534f37" stroke-width="2"/>
        <path d="m-36-11 12-23 20-9 45 18-12 24-16 8z" fill="#bf9d60" stroke="#5b523a" stroke-width="2.8"/>
        <path d="m-22-33 42 17 20-9m-19 9L11 7m-39-21 8-15m1 19 7-15m-1 18 7-15m0 18 7-15m0 17 7-14" fill="none" stroke="#8b7348" stroke-width="1.6"/>
        <path d="m17 18V8l8-5v11z" fill="#584c36"/>
      </g>
      <g id="ff-grass" fill="none" stroke="#828a60" stroke-linecap="round" stroke-width="1.9"><path d="m0 0-4-4m4 3 1-7m1 5 5-4m4 8 3-3"/></g>
      <pattern id="ff-field" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-26)"><path d="M2 0v9m3 0V0" stroke="#a99058" stroke-width="1"/></pattern>
    </defs>
    <rect width="800" height="386" fill="#d4cda2"/>
    <path d="M0 141Q88 155 201 99T453 63Q612 79 800 6V0H0Z" fill="#b1b38c"/>
    <path d="M0 165Q65 128 117 137t154-47q62-33 174-13T631 51q98-35 169-27" fill="none" stroke="#99a27c" stroke-width="2"/>
    <path d="M0 180Q70 139 126 146t150-46q58-33 162-15T643 60q98-35 157-26M3 192q66-39 127-37t150-45q59-27 159-17t207-24q82-27 151-22" fill="none" stroke="#aab08b" stroke-width="1.4"/>
    <path d="M0 218q94-54 162-35 108 34 202-3 72-29 151-6 69 20 159-15 60-22 126-6v74q-93-2-175 35t-162 53q-104 34-208 5Q126 284 0 343Z" fill="#c2c39a"/>
    <path d="M0 297q94-34 180-26 67 5 117 21t107 12q74-3 123-42t107-49q76-15 166 4v24q-95-20-156 0-63 2-124 49t-114 42q-77 9-126-15-48-19-113-21-75-3-167 37Z" fill="#9aaa88"/>
    <path d="M-8 311Q86 271 170 280c79 2 132 34 197 38 66 8 115-9 168-49q64-47 128-47t145 12" fill="none" stroke="#728d7f" stroke-width="27"/>
    <path d="M-8 309Q86 269 170 278c79 2 132 34 197 38 66 8 115-9 168-49q64-47 128-47t145 12" fill="none" stroke="#91aaa0" stroke-width="18"/>
    <path d="M19 300q51-19 99-21m170 25q52 16 104 17m65-13q34-11 47-24m45-27q36-29 88-31m64-2 44 5" fill="none" stroke="#c6d6c1" stroke-linecap="round" stroke-width="2.5" class="ff-ripple"/>
    <g fill="#a69e79" stroke="#697967" stroke-width="1.4"><ellipse cx="273" cy="292" rx="8" ry="3" transform="rotate(-28 273 292)"/><ellipse cx="284" cy="285" rx="6" ry="3"/><ellipse cx="295" cy="278" rx="7" ry="3"/><ellipse cx="300" cy="272" rx="4" ry="2"/></g>
    <g fill="#c4af75" stroke="#a69b6b" stroke-width="1.4"><path d="m177 49 67-21 34 17-56 26zm285 80 43-16 37 15-42 20z"/><path d="m177 49 67-21 34 17-56 26zm285 80 43-16 37 15-42 20z" fill="url(#ff-field)"/></g>
    <g>${grass.map(([x, y]) => `<use href="#ff-grass" x="${x}" y="${y}"/>`).join('')}</g>
    <g>${trees.map(([x, y, s]) => `<use href="#ff-tree" transform="translate(${x} ${y}) scale(${s})"/>`).join('')}</g>
    <g>${shrubs.map(([x, y, s]) => `<use href="#ff-hazel" transform="translate(${x} ${y}) scale(${s})"/>`).join('')}</g>
    <use href="#ff-house" transform="translate(88 215) scale(.8)"/>
    <use href="#ff-house" transform="translate(128 230) scale(.94)"/>
    <use href="#ff-house" transform="translate(709 85) scale(.72)"/>
    <use href="#ff-house" transform="translate(670 99) scale(.95)"/>
    <g class="ff-map-roads" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="${safePath}" stroke="#f3e5b9" stroke-width="10"/>
      <path d="${bankPath}" stroke="#f3e5b9" stroke-width="10"/>
      <path class="ff-road" data-road="hang" d="${safePath}" stroke="#89734d" stroke-width="4" stroke-dasharray="2 7"/>
      <path class="ff-road" data-road="ufer" d="${bankPath}" stroke="#89734d" stroke-width="4" stroke-dasharray="10 8"/>
    </g>
    <g fill="#415142" stroke="#f4eacc" stroke-width="3">
      <circle cx="133" cy="243" r="6"/><circle cx="${withIna ? 665 : 550}" cy="${withIna ? 110 : 192}" r="6"/>
    </g>
    <g class="ff-map-label" font-size="16"><text x="50" y="249">Euer Haus</text><text x="640" y="61">Inas Haus</text><text x="570" y="203">Haseln</text></g>
    <g class="ff-map-label ff-water-name"><text x="360" y="348">Bach</text></g>
  `,
  );
}

function mountMap(root, old, s, onChange, onDone) {
  const withIna = s.route === 'ina';
  let path = ['hang', 'ufer'].includes(old.path) ? old.path : null;
  const figure = node('div', 'ff-board ff-map');
  figure.append(terrain(s.route));
  const readout = announce();
  const options = node('div', 'ff-map-options');
  const footer = node('div', 'ff-footer ff-end');
  const done = nextButton('Diesen Weg gehen', () => onDone({ path }));
  const items = [];
  const descriptions = {
    hang: withIna
      ? 'Du fährst den langen Bogen mit dem Finger nach. Über den Hang kommt ihr mit trockenen Füßen zu Inas Haus. Der Umweg kostet Zeit.'
      : 'Der Bogen über den Hang führt oberhalb des Bachs zu den Haseln. Dort ist der Boden fest. Nio muss weiter laufen.',
    ufer: withIna
      ? 'Am Bach ist es kürzer bis zu Inas Haus. Zwei Trittsteine ragen aus dem Schlamm. Beim Tragen kann dein Fuß tief einsinken.'
      : 'Der kurze Pfad führt dicht am Bach zum Haselgebüsch. Schlamm bedeckt die Trittstellen. Auf diesem Weg braucht Nio deine Hand.',
  };
  function choose(id) {
    path = id;
    onChange({ path });
    update();
  }
  for (const [i, id] of ['hang', 'ufer'].entries()) {
    const title = id === 'hang' ? 'Über den Hang' : 'Am Ufer entlang';
    const pin = button('ff-pin', String(i + 1), () => choose(id));
    pin.style.left = (i === 0 ? 39.5 : 47.8) + '%';
    pin.style.top = (i === 0 ? 26.4 : 69.3) + '%';
    pin.setAttribute('aria-label', i + 1 + '. ' + title + ' auf der Karte ansehen');
    const card = button('ff-map-choice', '', () => choose(id));
    const mark = node('span', 'ff-option-mark', String(i + 1));
    mark.setAttribute('aria-hidden', 'true');
    card.append(mark, node('span', '', title));
    figure.append(pin);
    options.append(card);
    items.push([id, pin, card]);
  }
  for (const road of figure.querySelectorAll('.ff-road')) {
    const target = road.cloneNode(false);
    target.removeAttribute('class');
    target.removeAttribute('stroke-dasharray');
    target.setAttribute('stroke', 'transparent');
    target.setAttribute('stroke-width', '22');
    target.style.cursor = 'pointer';
    target.addEventListener('click', () => choose(road.dataset.road));
    road.parentNode.append(target);
  }
  function update() {
    for (const [id, pin, card] of items) {
      pin.setAttribute('aria-pressed', String(path === id));
      card.setAttribute('aria-pressed', String(path === id));
    }
    for (const road of figure.querySelectorAll('.ff-road'))
      road.classList.toggle('ff-selected', road.dataset.road === path);
    readout.textContent = path
      ? descriptions[path]
      : 'Welcher Weg führt euch trocken ans Ziel? Sieh dir beide Wege an.';
    done.disabled = !path;
  }
  footer.append(done);
  root.append(
    instruction(
      withIna
        ? 'Du begleitest Ina zu ihrem Haus. Vergleiche beide Wege auf der Karte.'
        : 'Du willst mit deinen Geschwistern zu den Haseln. Vergleiche beide Wege auf der Karte.',
    ),
    figure,
    options,
    readout,
    footer,
  );
  update();
}

function jarArt(spec) {
  const [cx, cy, rx, ry] = spec.rim;
  const decorations =
    spec.key === 'seed'
      ? '<path d="M22 60q39 17 81-2M23 66q39 17 79-2" stroke="#f1ca92" stroke-width="2.8" fill="none"/>'
      : spec.key === 'store'
        ? '<path d="m22 63 9-5 8 9 10-5 10 9 9-6 10 4 9-8 9 1 11-10" stroke="#795b40" stroke-width="2" fill="none"/>'
        : '<path d="M14 72q48 17 97 0" fill="none" stroke="#e1ae79" stroke-width="3"/>';
  return drawing(
    124,
    120,
    spec.title + ', ' + spec.use,
    `
    <defs><clipPath id="ff-clip-${spec.key}"><path d="${spec.shape}"/></clipPath></defs>
    <ellipse cx="62" cy="111" rx="39" ry="4" fill="#bcb192" opacity=".54"/>
    <path d="${spec.shape}" fill="${spec.color}" stroke="#564738" stroke-width="2.5"/>
    <g clip-path="url(#ff-clip-${spec.key})">
      <path d="M16 20h18q-8 38 1 58 2 17 15 34H18Z" fill="#d2a877" opacity=".6"/>
      <path d="M85 22h25v94H62q20-10 21-26 8-20 2-68Z" fill="#825b43" opacity=".45"/>
      <g stroke="#704e37" stroke-width="1.1" opacity=".57"><path d="m28 68 4-2m-5 12 4-2m50 6 6-2m-9 12 6-3m-44 10 5 1m43-31 6-2m-18 29 5-2m-42-21 4 1"/></g>
      ${decorations}
      <g class="ff-fill"></g>
    </g>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#6c513a" stroke="#604733" stroke-width="2.1"/>
    <path d="M${cx - rx} ${cy}q${rx} ${ry * 2} ${rx * 2} 0" fill="none" stroke="#e0b581" stroke-width="2.4"/>
    <path d="${spec.shape}" fill="none" stroke="#5b4836" stroke-width="2.5"/>
  `,
  );
}
function fillJar(art, spec, count) {
  const layer = art.querySelector('.ff-fill');
  layer.replaceChildren();
  if (!count) return;
  const y = Math.round(spec.bottom - ((spec.bottom - spec.top) * count) / 6);
  const surface = `M7 ${y + 3} Q36 ${y + 2} 57 ${y - 3} Q70 ${y - 6} 89 ${y} L118 ${y + 4}v90H7Z`;
  let grains = '';
  for (let row = y + 3; row < 112; row += 7) {
    for (let x = 14 + (row % 3) * 3; x < 110; x += 12) {
      const tilt = ((row + x) % 70) - 35;
      grains += `<ellipse cx="${x}" cy="${row}" rx="3.5" ry="1.7" transform="rotate(${tilt} ${x} ${row})"/>`;
    }
  }
  layer.append(
    svgGroup(
      `<defs><clipPath id="ff-grain-${spec.key}"><path d="${surface}"/></clipPath></defs><path d="${surface}" fill="#d2aa57" stroke="#886e3d" stroke-width="1.6"/><g clip-path="url(#ff-grain-${spec.key})" fill="#edce81" stroke="#9e803f" stroke-width=".58">${grains}</g>`,
    ),
  );
}
function handArt() {
  return drawing(
    74,
    46,
    'Eine Hand lässt Körner fallen.',
    `
    <g class="ff-hand" stroke="#604d3b" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
      <path d="M1 6 16 4q10-2 17 0l17 5 10 9q3 4 0 6-2 1-5-1l-9-6-12-2 11 5q6 2 4 6-1 2-8 0l-11-3 6 4q4 3 2 5-2 2-6 0l-9-5-9-4-10 1z" fill="#c69468"/>
      <path d="m2 5 12-1 5 20-15 2z" fill="#7e8b6c"/><path d="m39 11 9 2 9 7m-22-9 8 2m-23 8 8 2" fill="none"/>
    </g>
    <g class="ff-fall" fill="#c9a14d" stroke="#88713e" stroke-width=".8"><ellipse cx="58" cy="28" rx="2.7" ry="1.5" transform="rotate(32 58 28)"/><ellipse cx="54" cy="35" rx="2.7" ry="1.4" transform="rotate(-52 54 35)"/><ellipse cx="63" cy="39" rx="2.6" ry="1.4" transform="rotate(41 63 39)"/></g>
  `,
  );
}
function mountJars(root, old, onChange, onDone) {
  const counts = { food: 0, store: 0, seed: 0 };
  if (
    jars.every(({ key }) => Number.isInteger(old[key]) && old[key] >= 0 && old[key] <= 6) &&
    jars.reduce((sum, { key }) => sum + old[key], 0) <= 6
  ) {
    Object.assign(counts, { food: old.food, store: old.store, seed: old.seed });
  }
  const rack = node('div', 'ff-jar-row');
  const scoop = node('div', 'ff-scoop');
  const supply = node('strong', 'ff-supply');
  const dots = node('span', 'ff-dots');
  dots.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 6; i++) dots.append(node('i'));
  const hand = handArt();
  hand.setAttribute('aria-hidden', 'true');
  scoop.append(hand, supply, dots);
  const status = announce();
  const footer = node('div', 'ff-footer ff-end');
  const done = nextButton('So teilen wir das Korn', () => onDone({ ...counts }));
  const items = [];
  function rest() {
    return 6 - counts.food - counts.store - counts.seed;
  }
  function change(key, delta) {
    if ((delta > 0 && rest() === 0) || (delta < 0 && counts[key] === 0)) return;
    counts[key] += delta;
    onChange({ ...counts });
    update();
    if (
      !document.body.classList.contains('still') &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      hand
        .querySelector('.ff-hand')
        .animate(
          [
            { transform: 'translate(0px,0px)' },
            { transform: 'translate(3px,3px) rotate(4deg)' },
            { transform: 'translate(0px,0px)' },
          ],
          { duration: 395 },
        );
      hand.querySelector('.ff-fall').animate(
        [
          { opacity: 0, transform: 'translateY(-7px)' },
          { opacity: 1, offset: 0.55 },
          { opacity: 0, transform: 'translateY(4px)' },
        ],
        { duration: 420 },
      );
    }
  }
  for (const spec of jars) {
    const card = node('section', 'ff-jar');
    card.setAttribute('aria-label', spec.title);
    const art = jarArt(spec);
    const title = node('strong', 'ff-jar-title', spec.title);
    const sub = node('span', 'ff-jar-use', spec.use);
    const ctl = node('div', 'ff-jar-control');
    const minus = button('ff-step', '−', () => change(spec.key, -1));
    minus.setAttribute('aria-label', spec.title + ' – eine Handvoll zurücknehmen');
    const count = node('span', 'ff-count');
    const plus = button('ff-step', '+', () => change(spec.key, 1));
    plus.setAttribute('aria-label', spec.title + ' – eine Handvoll dazugeben');
    ctl.append(minus, count, plus);
    card.append(title, sub, art, ctl);
    rack.append(card);
    items.push({ spec, art, count, minus, plus });
  }
  function update() {
    const left = rest();
    for (const { spec, art, count, minus, plus } of items) {
      count.textContent = String(counts[spec.key]);
      count.setAttribute('aria-label', counts[spec.key] + ' Handvoll');
      minus.setAttribute('aria-disabled', String(counts[spec.key] === 0));
      plus.setAttribute('aria-disabled', String(left === 0));
      fillJar(art, spec, counts[spec.key]);
    }
    [...dots.children].forEach((dot, i) => dot.classList.toggle('ff-filled', i < left));
    supply.textContent = left ? 'Noch ' + left + ' Handvoll' : 'Alles verteilt';
    let line = 'Du kannst Körner mit − zurücklegen und mit + in ein anderes Gefäß geben.';
    if (!left) {
      if (!counts.food)
        line = 'Die Essschale bleibt leer. Was können die Kinder am vierten Morgen stattdessen essen?';
      else if (!counts.seed)
        line = 'Die Saat bleibt leer. Für die Aussaat braucht ihr später Korn von jemand anderem.';
      else if (!counts.store)
        line = 'Essen und Saat sind da. Für die nächsten Tage bleibt kein Korn im Vorratstopf.';
      else line = 'In jeder Schale liegt Korn. Prüfe, wie viel zum Frühstück und für später bleibt.';
    }
    status.textContent =
      [
        'Essen ' + counts.food,
        'Vorrat ' + counts.store,
        'Saat ' + counts.seed,
        left + ' Handvoll übrig.',
      ].join(', ') +
      ' ' +
      line;
    done.disabled = left > 0;
  }
  footer.append(done);
  root.append(
    instruction(
      'Verteile sechs Handvoll Korn. Spiele mehrere Aufteilungen durch. Auch ein leeres Gefäß ist eine Entscheidung.',
    ),
    scoop,
    rack,
    status,
    footer,
  );
  update();
}

export function mountExercise(root, type, state, onChange, onDone) {
  root.replaceChildren();
  root.classList.add('ff-exercise');
  const old = state.exercise?.[type] ?? state.exercise ?? {};
  if (type === 'speicher') mountStore(root, old, onChange, onDone);
  else if (type === 'karte') mountMap(root, old, state, onChange, onDone);
  else if (type === 'gefaesse') mountJars(root, old, onChange, onDone);
  else throw new Error('Unbekannte Übung: ' + type);
}
