import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';
import { FOOD_NODES, FOOD_REGIONS } from '../src/foodData.js';
import { FOOD_BY_SLUG, buildFoodEdges, findOnRoutes, getChildren, getSiblings } from '../src/foodGraph.js';

const BANNED = /\b(delightful|mouthwatering|mouth-watering|tapestry|culinary journey|burst of|beloved|iconic|must-try|hidden gem|soul-satisfying|exotic|delicacy|delectable|scrumptious|yummy|foodie|gastronomic|unmatchable|heavenly)\b/i;
const REQUIRED = ['slug', 'name', 'region', 'family', 'familyLabel', 'kind', 'parent', 'blurb', 'base', 'served', 'eaten', 'aliases', 'pairsWith', 'related', 'illustration', 'match'];
const wordCount = text => text.trim().split(/\s+/).length;

assert.ok(FOOD_NODES.length >= 140, `Food graph is substantial (${FOOD_NODES.length} items, was a generic list before)`);
assert.equal(new Set(FOOD_NODES.map(node => node.slug)).size, FOOD_NODES.length, 'Food slugs are unique');

const vite = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true, hmr: false } });
try {
  const { FoodIllustration } = await vite.ssrLoadModule('/src/components/JourneyFood.jsx');
  const journeyFoodSource = await readFile(new URL('../src/components/JourneyFood.jsx', import.meta.url), 'utf8');
  const registryText = journeyFoodSource.slice(journeyFoodSource.indexOf('const dishes = {'), journeyFoodSource.indexOf('};', journeyFoodSource.indexOf('const dishes = {')));
  const illustrationSet = new Set([...registryText.matchAll(/(?:'([^']+)'|([a-z][\w-]*)):/g)].map(match => match[1] || match[2]));

  for (const node of FOOD_NODES) {
    for (const field of REQUIRED) assert.ok(Object.hasOwn(node, field), `${node.slug}: has ${field}`);
    assert.match(node.slug, /^[a-z0-9-]+$/, `${node.slug}: slug is URL-safe`);
    assert.ok(FOOD_REGIONS.some(region => region.id === node.region), `${node.slug}: known region`);
    assert.ok(['dish', 'variant'].includes(node.kind), `${node.slug}: known kind`);
    if (node.kind === 'variant') {
      assert.ok(FOOD_BY_SLUG[node.parent], `${node.slug}: parent resolves`);
      assert.equal(FOOD_BY_SLUG[node.parent].kind, 'dish', `${node.slug}: variant of a dish, not of another variant`);
    } else {
      assert.equal(node.parent, null, `${node.slug}: dishes sit at family level`);
    }
    for (const ref of [...node.pairsWith, ...node.related]) {
      assert.ok(FOOD_BY_SLUG[ref], `${node.slug}: link ${ref} resolves`);
      assert.notEqual(ref, node.slug, `${node.slug}: no self-links`);
    }
    assert.ok(wordCount(node.blurb) <= 45, `${node.slug}: blurb stays plain and short (${wordCount(node.blurb)} words)`);
    const sentences = node.blurb.match(/[^.!?]+[.!?]/g) || [];
    assert.ok(sentences.length >= 2 && sentences.length <= 3, `${node.slug}: blurb is 2-3 sentences`);
    assert.doesNotMatch(node.blurb, BANNED, `${node.slug}: blurb has no marketing/AI praise words`);
    for (const field of ['base', 'served', 'eaten']) {
      assert.ok(node[field].trim() && wordCount(node[field]) <= 10, `${node.slug}: ${field} is a short plain phrase`);
    }
    assert.ok(illustrationSet.has(node.illustration), `${node.slug}: illustration ${node.illustration} exists`);
    assert.ok(node.match.length >= 1, `${node.slug}: can be found in city notes`);
    // Every item is connected: parent/child, a sibling, a pairing, or a cousin.
    const degree = (node.parent ? 1 : 0) + getChildren(node.slug).length + getSiblings(node).length + node.pairsWith.length + node.related.length;
    assert.ok(degree > 0, `${node.slug}: connected to the graph, not a loose list entry`);

    const html = renderToStaticMarkup(React.createElement(FoodIllustration, { illustration: node.illustration, label: node.name }));
    assert.ok(html.includes(`data-dish="${node.illustration}"`), `${node.slug}: thumbnail renders its illustration`);
    assert.doesNotMatch(html, /NaN|undefined/, `${node.slug}: illustration geometry is valid`);
  }

  for (const region of FOOD_REGIONS) {
    const nodes = FOOD_NODES.filter(node => node.region === region.id);
    assert.ok(nodes.length >= 10, `${region.id}: at least 10 items (${nodes.length})`);
    assert.ok(new Set(nodes.map(node => node.family)).size >= 3, `${region.id}: several families, not one flat list`);
  }

  // The worked example from the brief must stay intact.
  assert.deepEqual(getChildren('dosa').map(node => node.slug), ['masala-dosa', 'set-dosa', 'paper-dosa', 'rava-dosa', 'onion-dosa', 'egg-dosa']);
  assert.ok(getSiblings(FOOD_BY_SLUG.dosa).some(node => node.slug === 'uttapam'), 'Dosa and uttapam are siblings');
  assert.deepEqual(FOOD_BY_SLUG['pani-puri'].aliases, ['golgappa', 'phuchka'], 'One dish, three names, one page');
  assert.ok(buildFoodEdges().length >= 400, 'Graph is densely interconnected');
  assert.ok(findOnRoutes(FOOD_BY_SLUG.dosa).some(stop => stop.code === 'udupi'), 'Dosa links back to a recorded city note (Udupi)');
} finally {
  await vite.close();
}

const readBuilt = file => readFile(new URL(`../dist/${file}`, import.meta.url), 'utf8');
const home = await readBuilt('eat/index.html');
assert.match(home, /food-map-svg/, 'Food home renders the whole food map');
assert.match(home, /food-map-toolbar/, 'Food map carries its interactive controls');
assert.match(home, /Reset view/, 'Food map can be zoomed and reset');
assert.doesNotMatch(home, /food-region-tabs|food-panel/, 'The one-region explorer with side panel is gone');
assert.doesNotMatch(home, /What to eat and drink at every overnight stop/, 'The old generic food list is gone');
for (const node of FOOD_NODES) {
  if (node.kind === 'dish') assert.ok(home.includes(`href="/eat/${node.slug}"`), `/eat links dish ${node.slug}`);
  const html = await readBuilt(`eat/${node.slug}/index.html`);
  assert.ok(html.includes(`<h1>${node.name}</h1>`) || html.includes(node.name), `${node.slug}: own page exists`);
  assert.ok(html.includes(`data-dish="${node.illustration}"`), `${node.slug}: page renders its illustrated thumbnail, not a photo`);
  assert.doesNotMatch(html, /<img[^>]+(?:jpg|png|jpeg)/i, `${node.slug}: no photographic thumbnail`);
  assert.ok(html.includes('food-graph--ego'), `${node.slug}: page renders its neighbourhood graph`);
}
const dosaPage = await readBuilt('eat/dosa/index.html');
assert.ok(dosaPage.includes('href="/eat/masala-dosa"') && dosaPage.includes('On the routes'), 'Dosa page links variants and route stops');
const activities = await readBuilt('activities/index.html');
assert.match(activities, /Activities/, 'Activities index still exists beside the food graph');

console.log(`Food graph: ${FOOD_NODES.length} items, ${buildFoodEdges().length} edges, every page illustrated and interconnected.`);
