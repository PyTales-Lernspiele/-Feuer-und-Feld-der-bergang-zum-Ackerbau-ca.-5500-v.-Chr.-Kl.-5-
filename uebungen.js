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
      <rect width="100" height="84" fill="#c6b38b"/>
      <path d="M0 0h100v20L0 30z" fill="#b9a880"/>
      <path d="m0 22 17-2 14 1 14-4 18 2 14-4 23 1v6L0 34Z" fill="#7e8c7c"/>
      <path d="m0 31 100-11v8L0 41z" fill="#9d987b"/>
      <path d="M0 44q26-12 46-12 30-8 54 1v42q-10 6-21 7L0 79z" fill="#b2a081"/>
      <path d="M8 52q12-9 27-9 7-11 20-12 15-2 24 6 13 9 10 20-4 8-20 11l-22 8c-13 3-32 0-40-7-6-5-5-13 1-17z" fill="#a2aaa0"/>
      <path d="M34 53c3-10 13-16 24-16 9 0 15 6 13 13-2 10-13 19-25 20-10 1-17-4-15-9z" fill="#6d8179" stroke="#718278" stroke-width="1.3"/>
      <path d="M36 55q6-13 19-14c8-1 12 3 12 8-1 10-11 17-21 18" fill="none" stroke="#91a69b" stroke-width="1.7" stroke-linecap="round"/>
      <g class="ff-investigate" fill="none" stroke="#d0d5b9" stroke-width="1.5" stroke-linecap="round"><path d="M15 61q5 7 15 8m28-3q10-2 16-9m4-8 5-2"/></g>
      <g fill="#898163"><ellipse cx="9" cy="40" rx="2.8" ry="1.3"/><ellipse cx="82" cy="72" rx="4" ry="1.5"/><ellipse cx="20" cy="77" rx="2.3" ry="1.1"/></g>
      <path d="m6 15 6-1m6-4 5 1m53-6 7-1m6 5 4-1" fill="none" stroke="#cdbb94" stroke-width="2"/>`,
    korb: `
      <rect width="100" height="84" fill="#b3a47d"/>
      <path d="M-5 32C24 10 67 6 107 20v56H0z" fill="#887b58" stroke="#746948" stroke-width="2"/>
      <path d="M-4 30c31-20 72-23 111-11" fill="none" stroke="#d3ba88" stroke-width="5"/>
      <path d="M-3 31c30-18 71-23 109-12" fill="none" stroke="#927c54" stroke-width="1.8" stroke-dasharray="4 6"/>
      <g class="ff-investigate" stroke-linejoin="round">
        <path d="M11 41q5-11 14-11 7-10 17-7 11-8 16-2 10-2 15 5 12 3 7 11-2 9-16 10l-39 7z" fill="#a19563"/>
        <g fill="#bea369" stroke="#766846" stroke-width="1.1">
          <ellipse cx="27" cy="37" rx="8" ry="4" transform="rotate(-27 27 37)"/><ellipse cx="39" cy="29" rx="8" ry="4" transform="rotate(-8 39 29)"/><ellipse cx="51" cy="25" rx="7" ry="3.8" transform="rotate(18 51 25)"/><ellipse cx="61" cy="31" rx="8" ry="4" transform="rotate(-26 61 31)"/><ellipse cx="71" cy="37" rx="6.4" ry="3.8"/>
          <ellipse cx="47" cy="34" rx="7.5" ry="4" transform="rotate(-34 47 34)"/><ellipse cx="35" cy="41" rx="7.5" ry="4"/><ellipse cx="56" cy="40" rx="8" ry="3.7" transform="rotate(13 56 40)"/>
        </g><path d="m23 38 6-3m7-4 7-1m4 5 5-4m6 2 6-3" fill="none" stroke="#ddc691" stroke-width="1.3" stroke-linecap="round"/>
      </g>
      <path d="M-2 44q44 14 104-10v52H-2z" fill="#988459" stroke="#6b6549" stroke-width="1.5"/>
      <g fill="none" stroke-linecap="round">
        <path d="M-4 52q45 14 106-10M-4 60q46 14 106-10M-4 68q48 14 106-10M-4 76q50 14 106-10" stroke="#c2aa77" stroke-width="4"/>
        <path d="m9 48 4 38m12-36 4 36m10-36 4 34m11-35 4 34m10-38 4 34m10-39 4 34" stroke="#746a4e" stroke-width="3"/>
        <path d="M-2 43q46 15 104-10" stroke="#d4b989" stroke-width="4.3"/>
      </g>
      <path d="M-2 69q15 7 27 5l11 3 19-3 8 1 18-6 6 1 15-7v23H-2z" fill="#758477" opacity=".8"/>`,
    brett: `
      <rect width="100" height="84" fill="#dad0ac"/>
      <path d="M-4 59 100 46v38H0z" fill="#ac956e"/>
      <path d="m4 70 15-2m-6 8 24-3m39-13 19-2m-17 13 12-1" fill="none" stroke="#8a7658" stroke-width="1.8" stroke-linecap="round"/>
      <ellipse cx="53" cy="71" rx="31" ry="6.3" fill="#918364"/>
      <path d="M12 30q34-14 70-3l-5 35q-2 11-23 12-22 3-30-5z" fill="#b27c55" stroke="#765c42" stroke-width="1.6"/>
      <path d="M66 31q9 20-3 41 13-3 15-12l5-32z" fill="#9a684c"/>
      <path d="M19 48q30 10 61-1m-60 7q28 10 59-1" fill="none" stroke="#eed39c" stroke-width="2.5"/>
      <ellipse cx="47" cy="30" rx="35" ry="14" fill="#ca9f73" stroke="#755d41" stroke-width="1.8"/>
      <ellipse cx="47" cy="30" rx="29" ry="9.5" fill="#715d47"/>
      <path d="M22 33q15-9 36-8 9 0 16 6-16 13-39 8z" fill="#876d50"/>
      <g class="ff-investigate" fill="#ddbf84" stroke="#a98c59" stroke-width=".7"><path d="M31 34q5-6 12-6-5 4-12 6zm17-2 7-6-2 4-5 2zm9 3q4-5 9-4-4 2-9 4z"/><path d="m42 28 4-2m8 2 3-4" stroke-linecap="round"/></g>`,
  };
  return drawing(100, 84, labels[id][0] + ' aus der Nähe', specimens[id]);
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
  // The marker points at the upper edge of each object. The area below it is also tappable.
  const positions = [
    [26.2, 68.5],
    [40.7, 59],
    [64.1, 38.5],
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
    pin.append(node('span', 'ff-tip'));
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
    <g class="ff-map-label" text-anchor="middle">
      <text x="84" y="172">Euer Haus</text><text x="681" y="44">Inas Haus</text>
      <text x="662" y="193">Haseln</text><text x="375" y="369" class="ff-water-name">Bach</text>
    </g>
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
export function filledJar(key, count) {
  const spec = jars.find((item) => item.key === key);
  const art = jarArt(spec);
  fillJar(art, spec, count);
  art.setAttribute('aria-hidden', 'true');
  return art;
}

// Both hands belong to the child in the ochre tunic. The pouring arm pivots at the shoulder.
function handArt() {
  return drawing(
    144,
    90,
    'Nio kippt Körner aus einer kleinen Schale. Mit der anderen Hand hält er die große Schale fest.',
    `
      <rect width="144" height="90" rx="6" fill="#dfd5b9"/>
      <path d="M0 57q30-11 63-7t81-9v49H0Z" fill="#d2c7a8"/>
      <g stroke="#554938" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="m33 30-1 12 10 7 10-2-2-10z" fill="#c3956e"/>
        <path d="M29 36q5 7 13 8l7-6 4 7q5 10 4 26l-1 12-39-1 2-26q0-12 10-20z" fill="#b19148"/>
        <path d="M27 37q5 10 15 12 6-4 10-10m-29 28-2 12m9-14-2 11" fill="none" stroke="#826c41" stroke-width="1.3"/>
        <path d="M27 19q1-12 16-12 15 0 16 13l-1 5 3 4q.6 1.5-2 2l-2 .4-1.6 5q-2 5-8 4-8-1-12-8-8 1-8-8z" fill="#d5aa80"/>
        <path d="M24 25q-2-8 1-15Q31-1 46 3q10 1 15 11l.5 4-6-2 2 3-7-2 1 3-8-2 1 3-7-1-1 6-3 3-1 5-4-3-1 2q-4-2-5-8z" fill="#524434"/>
        <path d="M29 16q2-9 10-10m-2 10q3-8 7-10m1 9q2-5 3-6" fill="none" stroke="#89734e" stroke-width="1.2"/>
        <path d="M37 24q-3-4-5-.8-1 3 3 5m16-6 4 .5m-4 2.4 2 1m1.4 7.7 2-.3" fill="none" stroke="#805d43" stroke-width="1.3"/>
        <path d="m49 78 17-2 12 2 8-3 7 2q3 1 1 3l-3 1-5 3-10-1-25 2z" fill="#d5aa80"/>
        <path d="M43 49q6-4 10 3l5 18 17 4-2 10-24-4q-5-1-7-8l-4-15z" fill="#ab8946"/>
        <path d="m69 74-1 8m-21-19 2 7" fill="none" stroke="#d7bb79"/>
      </g>
      <path d="M0 79q68 2 144-4v15H0z" fill="#b39870"/>
      <path d="m4 85 10 .2m3 1 16-1m95-2 11-1" stroke="#8f7755" stroke-width="1.4" stroke-linecap="round"/>
      <g stroke="#71543d" stroke-width="1.7">
        <path d="M84 73q4 13 22 14 17 1 23-14z" fill="#b57f57"/>
        <ellipse cx="106" cy="73" rx="22.5" ry="5.6" fill="#7c6147"/>
        <path d="M87 73q18 5 39-1" fill="none" stroke="#d4ad7e" stroke-width="1.6"/>
      </g>
      <g class="ff-hand" stroke="#574938" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
        <path d="M56 59q10-1 18-7l5-6q1-2 3-2l9 .1q3 0 3 2-1 2-4 3l-4 1-4 5q-3 3-7 4L59 69z" fill="#d5aa80"/>
        <path d="M37 43q6-2 10 5l8 13 13-6 5 9-17 9q-7 3-12-4L32 51q-2-5 5-8z" fill="#b8954f"/>
        <path d="m65 57 4 8m-28-15 6 10" fill="none" stroke="#ddc284" stroke-width="1.3"/>
        <path d="m78 35 25 7q-6 10-15 7-7-2-10-14z" fill="#bc875e"/>
        <ellipse cx="90" cy="39" rx="13.8" ry="3.2" fill="#826443" transform="rotate(16 90 39)"/>
        <path d="M81 36q9 .2 17 4.7" fill="none" stroke="#dfbd77" stroke-width="2"/>
        <path d="m78 47 2-4q1-2 4-2l4 .8q2 .7.9 2.5l-5 1.5-2 4" fill="#d5aa80"/>
      </g>
      <g class="ff-fall" fill="#d0aa60" stroke="#8c713e" stroke-width=".9">
        <ellipse cx="104" cy="48" rx="2.6" ry="1.4" transform="rotate(42 104 48)"/>
        <ellipse cx="106" cy="54" rx="2.7" ry="1.4" transform="rotate(-37 106 54)"/>
        <ellipse cx="108" cy="61" rx="2.6" ry="1.4" transform="rotate(44 108 61)"/>
      </g>`,
  );
}

function readPortions(value, requireFull = false) {
  if (!jars.every(({ key }) => Number.isInteger(value?.[key]) && value[key] >= 0)) return null;
  const { food, store, seed } = value;
  const total = food + store + seed;
  if (total > 6 || (requireFull && total !== 6)) return null;
  return { food, store, seed };
}

function mountJars(root, old, onChange, onDone) {
  const counts = readPortions(old) ?? { food: 0, store: 0, seed: 0 };
  let comparison = readPortions(old.comparison, true);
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
  const footer = node('div', 'ff-footer');
  const compare = node('div', 'ff-compare');
  const remember = button('ff-remember', 'Aufteilung merken', () => {
    comparison = { ...counts };
    save('Die Aufteilung ist gemerkt. Probiere eine andere aus.');
  });
  const restore = button('ff-restore', 'Zurückholen', () => {
    if (!comparison) return;
    Object.assign(counts, comparison);
    save('Du hast die gemerkte Aufteilung zurückgeholt.');
  });
  compare.append(remember, restore);
  const done = nextButton('So teilen wir das Korn', () => onDone({ ...counts }));
  const items = [];
  function rest() {
    return 6 - counts.food - counts.store - counts.seed;
  }
  function save(message) {
    const draft = { ...counts };
    if (comparison) draft.comparison = comparison;
    onChange(draft);
    update(message);
  }
  function change(key, delta) {
    if ((delta > 0 && rest() === 0) || (delta < 0 && counts[key] === 0)) return;
    counts[key] += delta;
    save();
    if (
      !document.body.classList.contains('still') &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      hand
        .querySelector('.ff-hand')
        .animate(
          [{ transform: 'rotate(0deg)' }, { transform: 'rotate(6deg)' }, { transform: 'rotate(0deg)' }],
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
    const saved = node('small', 'ff-saved');
    card.append(title, sub, art, ctl, saved);
    rack.append(card);
    items.push({ spec, art, count, minus, plus, saved });
  }
  function update(message) {
    const left = rest();
    for (const { spec, art, count, minus, plus, saved } of items) {
      count.textContent = String(counts[spec.key]);
      count.setAttribute('aria-label', counts[spec.key] + ' Handvoll');
      saved.hidden = !comparison;
      if (comparison) saved.textContent = 'Gemerkt ' + comparison[spec.key];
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
        line = counts.store
          ? 'Der Saattopf ist leer. Wollt ihr einen Teil des Vorrats zum Säen aufheben?'
          : 'Alles ist fürs Frühstück bestimmt. Woher bekommt ihr Korn für die Aussaat?';
      else if (!counts.store)
        line = 'Essen und Saat sind da. Für die nächsten Tage bleibt kein Korn im Vorratstopf.';
      else line = 'In jedem Gefäß liegt Korn. Prüfe, wie viel zum Frühstück und für später bleibt.';
    }
    status.textContent =
      [
        'Essen ' + counts.food,
        'Vorrat ' + counts.store,
        'Saat ' + counts.seed,
        left + ' Handvoll übrig.',
      ].join(', ') +
      ' ' +
      (message ?? line);
    remember.disabled = left > 0;
    remember.textContent = comparison ? 'Neu merken' : 'Aufteilung merken';
    restore.hidden = !comparison;
    done.disabled = left > 0;
  }
  footer.append(compare, done);
  root.append(
    instruction(
      'Verteile sechs Handvoll Korn. Du kannst dir eine Aufteilung merken und dann eine andere ausprobieren.',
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
