import { sceneFor } from '../erzaehlung.js';
import { archaeology } from '../funde.js';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';

const pairs = new Set(),
  ends = new Map(),
  sceneIds = new Set(),
  amounts = [];
for (let food = 0; food <= 6; food++)
  for (let store = 0; store <= 6 - food; store++) amounts.push({ food, store, seed: 6 - food - store });
const challenges = {
  speicher: [
    { seen: ['boden', 'korb', 'brett'], active: 'boden' },
    { seen: ['brett', 'korb', 'boden'], active: 'brett' },
    { seen: ['boden', 'brett', 'korb'], active: 'korb' },
  ],
  karte: [{ path: 'hang' }, { path: 'ufer' }],
  gefaesse: amounts,
};
function visit(id, s, prev = []) {
  const scene = sceneFor(id, s);
  assert(!prev.includes(id), 'Zyklus ' + id);
  sceneIds.add(id);
  assert(scene && [1, 2, 3, 4].includes(scene.day), id + ' Tag');
  assert(scene.paragraphs.length && scene.title && scene.place, id);
  assert(!/\bundefined\b|\bNaN\b|\[object Object\]/.test(JSON.stringify(scene)), id + ' ungültiger Text');
  for (const key of scene.sources) assert(archaeology[key], id + ' fehlende Quelle ' + key);
  if (!Object.hasOwn(challenges, scene.image))
    assert(
      existsSync(new URL('../bilder/neu/' + scene.image + '.webp', import.meta.url)),
      id + ': ' + scene.image,
    );
  if (scene.ending) {
    ends.set(scene.ending, 1 + (ends.get(scene.ending) || 0));
    return;
  }
  if (scene.exercise) {
    assert(challenges[scene.exercise], scene.exercise);
    for (const result of challenges[scene.exercise])
      visit(scene.next, { ...s, exercise: { ...s.exercise, [scene.exercise]: result } }, [...prev, id]);
  } else {
    assert(scene.choices.length);
    for (const c of scene.choices) {
      pairs.add(id + ' => ' + c.label);
      visit(c.next, { ...s, ...c.patch }, [...prev, id]);
    }
  }
}
for (const bond of ['ina', 'ela'])
  visit('fruehstueck', { name: 'Mo', bond, route: null, exercise: {}, cards: [] });
assert.equal(ends.size, 4);
assert.equal(
  [...ends.values()].reduce((a, b) => a + b, 0),
  5376,
);
console.log(
  JSON.stringify(
    {
      scenes: [...sceneIds],
      choices: [...pairs],
      endings: Object.fromEntries(ends),
      total: [...ends.values()].reduce((a, b) => a + b, 0),
    },
    null,
    2,
  ),
);
