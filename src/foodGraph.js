import { CITIES, TRIPS } from './data.js';
import { FOOD_NODES, FOOD_REGIONS } from './foodData.js';

export const FOOD_BY_SLUG = Object.fromEntries(FOOD_NODES.map(node => [node.slug, node]));

function slugify(value) {
  return value.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

export function getFood(slug) {
  return FOOD_BY_SLUG[slug] || null;
}

export function getChildren(slug) {
  return FOOD_NODES.filter(node => node.parent === slug);
}

export function getParent(node) {
  return node?.parent ? FOOD_BY_SLUG[node.parent] : null;
}

// Variants share a parent dish; dishes share a family.
export function getSiblings(node) {
  if (!node) return [];
  if (node.parent) return FOOD_NODES.filter(other => other.parent === node.parent && other.slug !== node.slug);
  return FOOD_NODES.filter(other => other.family === node.family && !other.parent && other.slug !== node.slug);
}

export function resolveSlugs(slugs = []) {
  return slugs.map(slug => FOOD_BY_SLUG[slug]).filter(Boolean);
}

export function getFamilies(regionId) {
  const families = [];
  for (const node of FOOD_NODES) {
    if (node.region !== regionId) continue;
    if (!families.some(family => family.id === node.family)) {
      families.push({ id: node.family, label: node.familyLabel, nodes: [] });
    }
    families.find(family => family.id === node.family).nodes.push(node);
  }
  return families;
}

export function getRegionDishes(regionId) {
  return FOOD_NODES.filter(node => node.region === regionId && node.kind === 'dish');
}

// All graph edges, deduplicated. type: variant | pairs | related.
export function buildFoodEdges() {
  const edges = [];
  const seen = new Set();
  const add = (from, to, type) => {
    if (!FOOD_BY_SLUG[from] || !FOOD_BY_SLUG[to] || from === to) return;
    const key = `${from}|${to}|${type}`;
    if (seen.has(key)) return;
    seen.add(key);
    edges.push({ from, to, type });
  };
  for (const node of FOOD_NODES) {
    if (node.parent) add(node.parent, node.slug, 'variant');
    for (const slug of node.pairsWith || []) add(node.slug, slug, 'pairs');
    for (const slug of node.related || []) add(node.slug, slug, 'related');
  }
  return edges;
}

// Real links back to the route catalogue: a food appears "on the routes"
// only where a recorded city note actually mentions it.
export function findOnRoutes(node, limit = 6) {
  if (!node) return [];
  const needles = (node.match || []).map(word => word.toLowerCase()).filter(Boolean);
  if (!needles.length) return [];
  const found = [];
  for (const [code, city] of Object.entries(CITIES)) {
    const note = (city.must_try || []).find(item => needles.some(needle => item.toLowerCase().includes(needle)));
    if (!note) continue;
    found.push({
      code,
      city: city.city,
      note,
      trips: TRIPS.filter(trip => trip.cities.some(stop => stop.code === code))
        .map(trip => ({ name: trip.name, href: `/supertrips/${slugify(trip.name)}` })),
    });
    if (found.length >= limit) break;
  }
  return found;
}

export { FOOD_NODES, FOOD_REGIONS };
