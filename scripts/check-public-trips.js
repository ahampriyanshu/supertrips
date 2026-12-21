import assert from 'node:assert/strict';
import { CITIES, PERSONAL_TRIPS, RAW_TRIPS, TRIPS } from '../src/data.js';
import { CITY_COVERAGE_NOTES, PUBLIC_TRIP_DEFS } from '../src/publicTrips.js';
import { getCityCoverage, getTripLegs } from './tripCoverage.js';

// The 16 routes from plan.md, in plan order.
const PLAN_TRIP_IDS = [
  'delhi-jaipur', 'rajasthan-circuit', 'lucknow-patna', 'amritsar-manali',
  'srinagar-manali', 'kolkata-araku', 'siliguri-pelling', 'guwahati-kohima',
  'guwahati-tawang', 'mumbai-pune', 'surat-somnath', 'indore-khajuraho',
  'bengaluru-hyderabad', 'goa-kozhikode', 'kochi-trivandrum', 'tirupati-madurai',
];

assert.equal(TRIPS.length, 16, 'Exactly 16 public trips at launch');
assert.deepEqual(TRIPS.map(trip => trip.id), PLAN_TRIP_IDS, 'Public trips are the plan routes, in plan order');
assert.equal(RAW_TRIPS.length, 10, 'The ten personal journeys are preserved as source data');
assert.equal(PERSONAL_TRIPS.length, 10, 'Personal journeys remain available as archive expansions');
for (const personal of PERSONAL_TRIPS) {
  assert.ok(!TRIPS.some(trip => trip.name === personal.name), `${personal.name}: personal journeys are not public recommendations`);
}

const slugify = value => value.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
assert.equal(new Set(TRIPS.map(trip => slugify(trip.name))).size, 16, 'Every public trip has a distinct URL slug');

for (const [index, def] of PUBLIC_TRIP_DEFS.entries()) {
  const trip = TRIPS[index];
  // Geographic titles with the overnight chain always kept beside them.
  assert.ok(def.title?.trim(), `${def.id}: has a geographic title`);
  assert.equal(trip.name, def.title, `${def.id}: public name is its geographic title`);
  assert.equal(trip.routeLabel, trip.cities.map(city => city.city).join(' → '), `${def.id}: route label is the exact stop chain`);
  assert.equal(trip.start, trip.cities[0].city, `${def.id}: factual starting city`);
  assert.equal(trip.end, trip.cities[trip.cities.length - 1].city, `${def.id}: factual ending city`);
  assert.ok(def.days[0] < def.days[1], `${def.id}: day range is ordered`);

  const stopCodes = new Set();
  def.stops.forEach((stop, stopIndex) => {
    assert.ok(CITIES[stop.code], `${def.id}: stop ${stop.code} resolves to a city record`);
    assert.ok(Number.isInteger(stop.nights) && stop.nights >= 0, `${def.id}: ${stop.code} has a whole night count`);
    if (stop.nights === 0) assert.equal(stopIndex, 0, `${def.id}: only the starting gateway may have 0 nights`);
    stopCodes.add(stop.code);
  });
  for (const extra of [...(def.enRoute || []), ...(def.dayTrips || []), ...(def.extensions || [])]) {
    assert.ok(CITIES[extra.code], `${def.id}: extra stop ${extra.code} resolves to a city record`);
    assert.ok(!stopCodes.has(extra.code), `${def.id}: ${extra.code} is not forced onto the overnight chain`);
    const anchor = extra.after || extra.from;
    assert.ok(stopCodes.has(anchor), `${def.id}: ${extra.code} is anchored to overnight stop ${anchor}`);
  }
  assert.ok(stopCodes.has(def.cover), `${def.id}: cover city is an overnight stop on the route`);

  // Recommended nights fit inside the plan day range; remaining days are
  // travel days between stops (and, for Guwahati–Tawang, the return road).
  assert.ok(trip.totalNights <= def.days[1], `${def.id}: ${trip.totalNights} nights fits the ${trip.daysLabel} range`);
  assert.ok(trip.totalNights >= def.days[0] - 2, `${def.id}: ${trip.totalNights} nights is not implausibly short for ${trip.daysLabel}`);

  for (const leg of getTripLegs(trip)) {
    assert.ok(leg.km < 600, `${def.id}: ${leg.from.city} → ${leg.to.city} is ${leg.km} km straight-line, too long for one circuit leg`);
    assert.ok(leg.km >= 0, `${def.id}: ${leg.from.city} → ${leg.to.city} distance is computable`);
  }
}

// Dirang is the one new city record the plan allows.
assert.equal(Object.keys(CITIES).length, 129, '128 existing cities plus Dirang');
assert.ok(TRIPS.find(trip => trip.id === 'guwahati-tawang').cities.some(city => city.code === 'dirang'), 'Dirang breaks the Guwahati–Tawang journey');
assert.ok(!TRIPS.find(trip => trip.id === 'guwahati-tawang').cities.some(city => city.code === 'itanagar'), 'Itanagar is not forced into the Tawang route');

// Seasonal / safety flags from the plan stay attached to their routes.
assert.equal(TRIPS.find(trip => trip.id === 'srinagar-manali').bestSeasonLabel, 'Summer only');
for (const id of ['srinagar-manali', 'guwahati-tawang']) {
  assert.equal(TRIPS.find(trip => trip.id === id).checkBeforeTravel, true, `${id}: current road/weather/altitude/permit checks are flagged`);
}

// Coverage audit (plan step 5): every recorded city is classified, and every
// 4–5 rated destination is an overnight stop, en-route stop, day trip,
// extension, gateway, or a deliberate standalone city page.
const coverage = getCityCoverage();
for (const [code, city] of Object.entries(CITIES)) {
  const entry = coverage.get(code);
  assert.ok(entry.primaryRole, `${code}: classified in the coverage audit`);
  if (entry.primaryRole === 'standalone city page' || !entry.trips.length) {
    assert.ok(entry.note, `${code}: standalone classification is a recorded decision, not an omission`);
  }
  if (city.rating >= 4) {
    assert.notEqual(entry.primaryRole, null, `${code}: rated ${city.rating} destination is accounted for`);
  }
}
for (const code of Object.keys(CITY_COVERAGE_NOTES)) {
  assert.ok(CITIES[code], `${code}: coverage note resolves to a city record`);
  assert.ok(!TRIPS.some(trip => trip.cities.some(city => city.code === code)), `${code}: coverage notes cover only non-chain cities`);
}

console.log(`Public trips: 16 routes, every stop resolves, nights fit plan ranges, all ${Object.keys(CITIES).length} cities classified, personal journeys archived.`);
