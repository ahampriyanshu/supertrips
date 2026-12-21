import { CITIES, TRIPS } from '../src/data.js';
import { CITY_COVERAGE_NOTES } from '../src/publicTrips.js';

export function legKm(a, b) {
  const toRad = degrees => (degrees * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2
    + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

export function getTripLegs(trip) {
  return trip.cities.slice(1).map((city, index) => {
    const from = trip.cities[index];
    return { from, to: city, km: Math.round(legKm(from, city)) };
  });
}

const MOUNTAIN_STATES = new Set(['jammu_kashmir', 'ladakh', 'himachal_pradesh', 'sikkim', 'arunachal_pradesh']);

export function isMountainLeg(from, to) {
  return [from, to].some(city => MOUNTAIN_STATES.has(city.state) || (city.category || []).includes('hill_station'));
}

export function legFlags(leg) {
  const flags = [];
  if (leg.km === 0) flags.push('Stops share recorded coordinates — verify actual stay locations for this leg');
  if (leg.km > 300) flags.push('Long transfer — identify for itinerary validation (likely a full travel day or rail leg)');
  else if (leg.km > 200) flags.push('Long road/rail day');
  if (isMountainLeg(leg.from, leg.to)) flags.push('Mountain leg — road time runs well above plains pace; verify seasonal closure');
  return flags;
}

const ROLE_PRIORITY = ['overnight base', 'extension', 'day trip', 'en-route stop', 'gateway', 'standalone city page'];
const NOTE_ROLE_LABELS = {
  gateway: 'gateway',
  'en-route': 'en-route stop',
  'day-trip': 'day trip',
  extension: 'extension',
  standalone: 'standalone city page',
};

// Primary coverage role for every recorded city (plan step 5). Trip-derived
// roles win over audit notes; a city overnight on any route is an overnight
// base even if it is also an extra on another.
export function getCityCoverage() {
  const coverage = new Map(Object.keys(CITIES).map(code => [code, { code, roles: [], trips: new Set(), note: '' }]));

  for (const trip of TRIPS) {
    for (const city of trip.cities) {
      const entry = coverage.get(city.code);
      entry.roles.push(city.nights > 0 ? 'overnight base' : 'gateway');
      entry.trips.add(trip.id);
    }
    for (const extra of trip.enRoute) {
      coverage.get(extra.code).roles.push('en-route stop');
      coverage.get(extra.code).trips.add(trip.id);
    }
    for (const extra of trip.dayTrips) {
      coverage.get(extra.code).roles.push('day trip');
      coverage.get(extra.code).trips.add(trip.id);
    }
    for (const extra of trip.extensions) {
      coverage.get(extra.code).roles.push('extension');
      coverage.get(extra.code).trips.add(trip.id);
    }
  }

  for (const [code, note] of Object.entries(CITY_COVERAGE_NOTES)) {
    const entry = coverage.get(code);
    if (!entry) continue;
    entry.note = note.note;
    if (note.trip) entry.trips.add(note.trip);
    if (!entry.roles.length) entry.roles.push(NOTE_ROLE_LABELS[note.role]);
  }

  for (const entry of coverage.values()) {
    entry.primaryRole = ROLE_PRIORITY.find(role => entry.roles.includes(role)) || null;
    entry.trips = [...entry.trips];
  }
  return coverage;
}
