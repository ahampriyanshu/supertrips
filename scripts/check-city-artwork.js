import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { CITIES, STATES, TRIPS } from '../src/data.js';
import { CITY_ILLUSTRATIONS } from '../src/themes/cityIllustrations.js';
import { CITY_LOCAL_NAMES } from '../src/themes/cityIdentity.js';

for (const code of Object.keys(CITIES)) {
  const html = await readFile(new URL(`../dist/cities/${code}/index.html`, import.meta.url), 'utf8');
  const { kind } = CITY_ILLUSTRATIONS[code];
  const figure = html.match(/<figure class="place-postcard[\s\S]*?<\/figure>/)?.[0];
  assert.ok(figure, `${code}: illustration is present in the static page`);
  assert.match(figure, /role="img" aria-label="[^"]+"/, `${code}: illustration has a text alternative`);
  assert.doesNotMatch(figure, /<figcaption|<text[\s>]/, `${code}: artwork has no visible caption or labels`);
  assert.doesNotMatch(html, /Pause motion|Pause animations|Resume animations|Still moments/, `${code}: removed motion control stays absent`);
  if (!['delhi', 'jaipur'].includes(kind)) {
    assert.ok(figure.includes(`data-subject="${kind}"`), `${code}: its subject actually rendered, not just a background`);
  }
  assert.doesNotMatch(figure, /NaN|undefined/, `${code}: valid illustration geometry`);
  assert.doesNotMatch(html, /class="place-emblem"/, `${code}: old emblem is removed from the heading`);
  assert.doesNotMatch(html, /class="journey-food"/, `${code}: food covers are confined to the homepage journeys`);
  assert.equal((html.match(/place-postcard--alive/g) || []).length, 1, `${code}: city detail thumbnail opts into motion`);
  assert.match(figure, /class="scenery-weather scenery-weather--[a-z]+" aria-hidden="true" pointer-events="none"/, `${code}: ambient motion is decorative and does not intercept clicks`);
  assert.ok(html.includes(CITY_LOCAL_NAMES[code].text), `${code}: local name appears in the page`);
  const tags = html.match(/<ul class="place-tags"[\s\S]*?<\/ul>/)?.[0];
  assert.ok(tags, `${code}: icon tags render`);
  const tagCount = (tags.match(/<li>/g) || []).length;
  assert.ok(tagCount >= 1 && tagCount <= 6, `${code}: rendered tag count stays in bounds`);
  assert.equal((tags.match(/<a class="place-tag" href=/g) || []).length, tagCount, `${code}: every rendered tag is a link`);
  assert.ok(html.indexOf('class="place-native-name"') < html.indexOf('class="place-postcard') && html.indexOf('class="place-tags"') < html.indexOf('class="place-postcard'), `${code}: native name and tags appear above the illustration`);
}
for (const [code, landmarks] of Object.entries({
  delhi: ['Qutub Minar', 'Lal Qila', 'Parliament', 'India Gate'],
  jaipur: ['Hawa Mahal', 'Amer Fort', 'Jaigarh’s hilltop walls'],
})) {
  const html = await readFile(new URL(`../dist/cities/${code}/index.html`, import.meta.url), 'utf8');
  for (const landmark of landmarks) assert.ok(html.includes(`data-landmark="${landmark}"`), `${code}: ${landmark} rendered`);
}
const home = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
assert.doesNotMatch(home, /place-postcard--alive|class="scenery-weather/, 'Homepage thumbnails do not opt into detail-page motion');
const directory = await readFile(new URL('../dist/find/index.html', import.meta.url), 'utf8');
assert.doesNotMatch(directory, /place-postcard--alive|class="scenery-weather/, 'City directory thumbnails do not opt into detail-page motion');
const tripPaths = [...home.matchAll(/<a\b[^>]*href="(\/supertrips\/[^"#?]+)"/g)].map(match => match[1]);
for (const tripPath of tripPaths) {
  const html = await readFile(new URL(`../dist${tripPath}/index.html`, import.meta.url), 'utf8');
  assert.equal((html.match(/place-postcard--alive/g) || []).length, 1, `${tripPath}: only the active city thumbnail opts into motion`);
  assert.match(html, /class="scenery-weather scenery-weather--[a-z]+" aria-hidden="true" pointer-events="none"/, `${tripPath}: ambient motion is decorative and does not intercept clicks`);
}
// Routes-only homepage: no all-India map, no city postcards, no monument
// lists, no field notes — each of those lives on its own page.
assert.doesNotMatch(home, /class="app-atlas"/, 'Homepage hero has no all-India map; maps live on Find and trip pages');
assert.equal((home.match(/class="app-city-postcard"/g) || []).length, 0, 'Homepage carries no city postcards; the collection lives on Find');
assert.doesNotMatch(home, /id="places"|id="field-notes"|id="monographs"|id="home-group-by"/, 'Homepage carries no city collection, archives or field-notes sections');
for (const href of ['"/archives"', '"/field-notes"', '"/find"', '"/eat"', '"/activities"']) {
  assert.ok(home.includes(`href=${href}`), `Homepage masthead links to ${href}`);
}
const archives = await readFile(new URL('../dist/archives/index.html', import.meta.url), 'utf8');
assert.match(archives, /<h1>Archives<\/h1>/, 'Archives index page exists');
assert.match(archives, /id="monographs"/, 'Archive volumes render on the archives page, keeping the old anchor');
const fieldNotes = await readFile(new URL('../dist/field-notes/index.html', import.meta.url), 'utf8');
assert.match(fieldNotes, /Backpacking 101/, 'Field notes page carries the backpacking notes');
// The city collection artwork checks now run against Find, its only home.
assert.equal((directory.match(/class="app-city-postcard"/g) || []).length, Object.keys(CITIES).length, 'Every city has artwork in the Find collection');
for (const [card] of directory.matchAll(/<li class="app-city-postcard"[\s\S]*?<\/li>/g)) {
  const code = card.match(/href="\/cities\/([^"]+)"/)?.[1];
  assert.ok(CITIES[code], 'Each Find postcard links to its city');
  const localName = CITY_LOCAL_NAMES[code];
  assert.ok(card.includes(`lang="${localName.lang}" dir="${localName.dir}">${localName.text}</span>`), `${code}: Find uses its local name, language and direction`);
  assert.doesNotMatch(card, /class="place-tags"/, `${code}: Find thumbnails have no icon tags`);
  assert.ok(card.indexOf('class="place-native-name"') < card.indexOf('<figure'), `${code}: local lettering above the image`);
  assert.doesNotMatch(card, /<a\b[^>]*>(?:(?!<\/a>)[\s\S])*<a\b/, `${code}: city and category links are independent`);
}
for (const state of Object.values(STATES)) {
  const group = directory.split(`aria-labelledby="find-state-${state.slug}"`)[1]?.split('</section>')[0];
  assert.ok(group, `${state.label}: Find has a state group`);
  for (const code of state.cities) assert.ok(group.includes(`href="/cities/${code}"`), `${code}: linked under its state`);
}
assert.equal((home.match(/class="app-route-art"/g) || []).length, TRIPS.length, 'Every public trip has an illustrated cover');
assert.doesNotMatch(home, /class="journey-food"/, 'Personal-journey food covers are no longer public trip covers');
const routeCards = home.split('class="app-card"').slice(1);
assert.equal(routeCards.length, TRIPS.length, 'Every public trip renders one homepage card');
for (const [index, trip] of TRIPS.entries()) {
  assert.ok(trip.cities.some(city => city.code === trip.cover), `${trip.name}: its cover is a stop on the route`);
  const { kind } = CITY_ILLUSTRATIONS[trip.cover];
  if (!['delhi', 'jaipur'].includes(kind)) {
    assert.ok(routeCards[index].includes(`data-subject="${kind}"`), `${trip.name}: the cover city scene renders on its card`);
  } else {
    assert.ok(routeCards[index].includes('place-postcard'), `${trip.name}: the cover landmark scene renders on its card`);
  }
  assert.doesNotMatch(routeCards[index], /NaN|undefined/, `${trip.name}: card has no invalid geometry`);
}
for (const figure of home.matchAll(/<figure class="place-postcard[\s\S]*?<\/figure>/g)) {
  assert.doesNotMatch(figure[0], /<figcaption|<text[\s>]/, 'Homepage artwork has no visible captions or labels');
}
assert.doesNotMatch(home, /Pause motion|Pause animations|Resume animations/, 'Homepage has no motion control');
console.log(`Artwork: all ${Object.keys(CITIES).length} cities and the homepage render their scenes; captions and motion controls are absent.`);
