// The 16 public geographic trips (see plan.md).
//
// Each trip is a plain circuit of overnight stops in travel order. `title`
// is a plain geographic label (Golden Triangle, Kerala, …) chosen over
// chain-only naming after homepage review; data.js still derives the full
// stop chain as `routeLabel`, so the exact sequence is never hidden.
//
// `nights` is the recommended circuit pace. It starts from each city's
// recorded ideal_stay lower bound and is trimmed only where the plan's day
// range requires it; city pages keep the full ideal_stay. A 0-night stop is
// a gateway you pass through to start the circuit, not an overnight base.
//
// Stops that do not need a night on the main chain are kept off it:
// - enRoute:   passed on the way (`after` = preceding overnight stop)
// - dayTrips:  visited from an overnight base (`from`)
// - extensions: optional continuations from a stop (`from`)
export const PUBLIC_TRIP_DEFS = [
  {
    id: 'delhi-jaipur',
    title: 'Golden Triangle',
    days: [6, 7],
    cover: 'jaipur',
    stops: [
      { code: 'delhi', nights: 2 },
      { code: 'mathura', nights: 1 },
      { code: 'agra', nights: 1 },
      { code: 'jaipur', nights: 2 },
    ],
  },
  {
    id: 'rajasthan-circuit',
    title: 'Rajasthan',
    days: [10, 12],
    cover: 'jaisalmer',
    stops: [
      { code: 'jaipur', nights: 2 },
      { code: 'bikaner', nights: 1 },
      { code: 'jaisalmer', nights: 2 },
      { code: 'jodhpur', nights: 2 },
      { code: 'udaipur', nights: 3 },
    ],
    enRoute: [{ code: 'kumbhalgarh', after: 'jodhpur' }],
    dayTrips: [
      { code: 'ajmer-pushkar', from: 'jaipur' },
      { code: 'sam', from: 'jaisalmer' },
      { code: 'chittorgarh', from: 'udaipur' },
    ],
  },
  {
    id: 'lucknow-patna',
    title: 'Ganga Plain',
    days: [7, 8],
    cover: 'varanasi',
    stops: [
      { code: 'lucknow', nights: 2 },
      { code: 'ayodhya', nights: 1 },
      { code: 'prayagraj', nights: 1 },
      { code: 'varanasi', nights: 2 },
      { code: 'bodh-gaya', nights: 1 },
      { code: 'patna', nights: 1 },
    ],
  },
  {
    id: 'amritsar-manali',
    title: 'Punjab & Himachal',
    days: [9, 10],
    cover: 'dharamshala-mcleod-ganj',
    stops: [
      { code: 'amritsar', nights: 2 },
      { code: 'dalhousie', nights: 1 },
      { code: 'dharamshala-mcleod-ganj', nights: 2 },
      { code: 'bir', nights: 1 },
      { code: 'kullu', nights: 1 },
      { code: 'manali', nights: 2 },
    ],
  },
  {
    id: 'srinagar-manali',
    title: 'Kashmir & Ladakh',
    days: [10, 12],
    cover: 'leh',
    seasonNote: 'Summer only',
    checkBeforeTravel: true,
    stops: [
      { code: 'srinagar', nights: 2 },
      { code: 'sonmarg', nights: 1 },
      { code: 'kargil', nights: 1 },
      { code: 'leh', nights: 3 },
      { code: 'keylong', nights: 1 },
      { code: 'manali', nights: 2 },
    ],
    dayTrips: [{ code: 'gulmarg', from: 'srinagar', note: 'Day trip or extra overnight from Srinagar.' }],
  },
  {
    id: 'kolkata-araku',
    title: 'Bay of Bengal Coast',
    days: [7, 8],
    cover: 'puri-konark',
    notes: ['Use rail for the longer coastal legs.'],
    stops: [
      { code: 'kolkata', nights: 2 },
      { code: 'cuttack', nights: 1 },
      { code: 'puri-konark', nights: 2 },
      { code: 'visakhapatnam', nights: 1 },
      { code: 'araku', nights: 1 },
    ],
  },
  {
    id: 'siliguri-pelling',
    title: 'Darjeeling & Sikkim',
    days: [7, 8],
    cover: 'darjeeling',
    stops: [
      { code: 'siliguri', nights: 0 },
      { code: 'kurseong', nights: 1 },
      { code: 'mirik', nights: 1 },
      { code: 'darjeeling', nights: 2 },
      { code: 'kalimpong', nights: 1 },
      { code: 'gangtok', nights: 2 },
      { code: 'pelling', nights: 1 },
    ],
    enRoute: [{ code: 'ghoom', after: 'mirik', note: 'On the Darjeeling section.' }],
  },
  {
    id: 'guwahati-kohima',
    title: 'Assam to Nagaland',
    days: [9, 11],
    cover: 'dawki',
    stops: [
      { code: 'guwahati', nights: 1 },
      { code: 'shillong', nights: 2 },
      { code: 'dawki', nights: 2 },
      { code: 'silchar', nights: 1 },
      { code: 'dimapur', nights: 1 },
      { code: 'kohima', nights: 2 },
    ],
    extensions: [{ code: 'tinsukia', from: 'dimapur', note: 'Eastern extension by rail from Dimapur.' }],
  },
  {
    id: 'guwahati-tawang',
    title: 'Tawang Road',
    days: [7, 8],
    cover: 'tawang',
    checkBeforeTravel: true,
    notes: ['Dirang breaks the Guwahati–Tawang road journey in both directions; the day range includes the return road days.'],
    stops: [
      { code: 'guwahati', nights: 1 },
      { code: 'dirang', nights: 1 },
      { code: 'tawang', nights: 3 },
    ],
  },
  {
    id: 'mumbai-pune',
    title: 'Maharashtra',
    days: [6, 7],
    cover: 'mumbai',
    stops: [
      { code: 'mumbai', nights: 2 },
      { code: 'nashik', nights: 1 },
      { code: 'sambhajinagar', nights: 2 },
      { code: 'pune', nights: 2 },
    ],
    enRoute: [{ code: 'shirdi', after: 'nashik' }],
  },
  {
    id: 'surat-somnath',
    title: 'Gujarat',
    days: [9, 11],
    cover: 'kutchh',
    stops: [
      { code: 'surat', nights: 1 },
      { code: 'vadodara', nights: 1 },
      { code: 'ahmedabad-gandhinagar', nights: 2 },
      { code: 'bhuj', nights: 2 },
      { code: 'kutchh', nights: 1 },
      { code: 'dwarka', nights: 1 },
      { code: 'somnath', nights: 1 },
    ],
    enRoute: [{ code: 'rajkot', after: 'dwarka', note: 'Transit stop.' }],
    dayTrips: [{ code: 'kevadiya', from: 'vadodara' }],
  },
  {
    id: 'indore-khajuraho',
    title: 'Madhya Pradesh',
    days: [7, 8],
    cover: 'khajuraho',
    stops: [
      { code: 'indore', nights: 1 },
      { code: 'omkareshwar', nights: 1 },
      { code: 'bhopal', nights: 2 },
      { code: 'gwalior', nights: 1 },
      { code: 'orchha', nights: 1 },
      { code: 'khajuraho', nights: 2 },
    ],
    enRoute: [{ code: 'jhansi', after: 'gwalior', note: 'Rail gateway for Orchha.' }],
  },
  {
    id: 'bengaluru-hyderabad',
    title: 'Karnataka to Hyderabad',
    days: [8, 10],
    cover: 'hampi',
    stops: [
      { code: 'bengaluru', nights: 2 },
      { code: 'coorg', nights: 2 },
      { code: 'chikkamagaluru', nights: 2 },
      { code: 'hampi', nights: 2 },
      { code: 'hyderabad', nights: 2 },
    ],
    enRoute: [
      { code: 'mysore', after: 'bengaluru', note: 'Before Coorg.' },
      { code: 'shivamogga', after: 'chikkamagaluru', note: 'Between Chikkamagaluru and Hampi.' },
    ],
    extensions: [{ code: 'srisailam', from: 'hyderabad' }],
  },
  {
    id: 'goa-kozhikode',
    title: 'Konkan & Malabar Coast',
    days: [8, 9],
    cover: 'goa',
    stops: [
      { code: 'goa', nights: 3 },
      { code: 'gokarna', nights: 2 },
      { code: 'udupi', nights: 1 },
      { code: 'mangalore', nights: 1 },
      { code: 'kannur', nights: 1 },
      { code: 'kozhikode', nights: 1 },
    ],
    extensions: [{ code: 'wayanad', from: 'kozhikode', note: 'Inland extension from Kozhikode.' }],
  },
  {
    id: 'kochi-trivandrum',
    title: 'Kerala',
    days: [7, 8],
    cover: 'alleppey',
    stops: [
      { code: 'kochi', nights: 2 },
      { code: 'munnar', nights: 2 },
      { code: 'alleppey', nights: 2 },
      { code: 'varkala', nights: 1 },
      { code: 'trivandrum', nights: 1 },
    ],
  },
  {
    id: 'tirupati-madurai',
    title: 'Tamil Nadu',
    days: [8, 10],
    cover: 'madurai',
    stops: [
      { code: 'tirupati', nights: 1 },
      { code: 'kanchipuram', nights: 1 },
      { code: 'chennai', nights: 1 },
      { code: 'mahabalipuram', nights: 1 },
      { code: 'pondicherry', nights: 2 },
      { code: 'thanjavur', nights: 1 },
      { code: 'tiruchirappalli', nights: 1 },
      { code: 'madurai', nights: 2 },
    ],
    extensions: [
      { code: 'rameshwaram', from: 'madurai', note: 'Two-day southern extension from Madurai, with Kanyakumari.' },
      { code: 'kanyakumari', from: 'madurai', note: 'Two-day southern extension from Madurai, with Rameshwaram.' },
    ],
  },
];

// Coverage for cities that are not on any public trip chain (plan step 5).
// `role` is one of: gateway, en-route, day-trip, extension, standalone.
// Overnight bases, trip en-route stops, day trips and extensions are derived
// from PUBLIC_TRIP_DEFS by the check/report scripts, so they are not repeated
// here. Every other recorded city must appear below or the audit fails.
export const CITY_COVERAGE_NOTES = {
  gurugram: { role: 'gateway', trip: 'delhi-jaipur', note: 'NCR arrival and departure alongside the Delhi start.' },
  noida: { role: 'gateway', trip: 'delhi-jaipur', note: 'NCR arrival and departure alongside the Delhi start.' },
  ludhiana: { role: 'standalone', note: 'Punjab city page; not needed to reach the Amritsar start.' },
  jalandhar: { role: 'en-route', trip: 'amritsar-manali', note: 'On the road and rail approach to Amritsar.' },
  pathankot: { role: 'gateway', trip: 'amritsar-manali', note: 'Railhead for the Dalhousie and Dharamshala legs.' },
  katra: { role: 'standalone', note: 'Vaishno Devi base on the Jammu branch; deliberate standalone city page.' },
  jammu: { role: 'gateway', note: 'Gateway for Katra and the Kashmir road approach; standalone city page.' },
  'banihar-qazigund': { role: 'en-route', trip: 'srinagar-manali', note: 'Transit point on the Jammu–Srinagar corridor.' },
  'banihal-udhampur': { role: 'gateway', trip: 'srinagar-manali', note: 'Transit town on the Jammu–Srinagar corridor.' },
  baltal: { role: 'en-route', trip: 'srinagar-manali', note: 'Just beyond Sonmarg on the Zoji La approach; Amarnath base camp.' },
  chandigarh: { role: 'gateway', trip: 'amritsar-manali', note: 'Natural entry and exit for the Manali end of the circuit.' },
  vagamon: { role: 'standalone', note: 'Kerala high-range town; deliberate standalone city page.' },
  coimbatore: { role: 'gateway', note: 'Access city for the Nilgiris and the Palakkad Gap; standalone city page.' },
  ooty: { role: 'standalone', note: 'Nilgiris hill station; the region is not in the 16 routes, so a deliberate standalone city page.' },
  deoghar: { role: 'standalone', note: 'Jharkhand pilgrimage town; standalone city page.' },
  digha: { role: 'day-trip', trip: 'kolkata-araku', note: 'Beach day trip or short break from Kolkata.' },
  kharagpur: { role: 'gateway', trip: 'kolkata-araku', note: 'Rail junction on the Kolkata–Odisha coastal corridor.' },
  kodaikanal: { role: 'extension', trip: 'tirupati-madurai', note: 'Hill extension reached from Madurai.' },
  poombarai: { role: 'extension', trip: 'tirupati-madurai', note: 'Village beyond Kodaikanal, reached from Madurai.' },
  theni: { role: 'gateway', note: 'Transit town on the Madurai approach to the Western Ghats.' },
  thrissur: { role: 'en-route', trip: 'kochi-trivandrum', note: 'Between the Kozhikode and Kochi ends of the two west-coast circuits.' },
  palakkad: { role: 'gateway', note: 'Palakkad Gap transit between Tamil Nadu and Kerala; standalone city page.' },
  nagpur: { role: 'standalone', note: 'Vidarbha hub; the region is not in the 16 routes, so a standalone city page.' },
  mayapur: { role: 'day-trip', trip: 'kolkata-araku', note: 'Day trip from Kolkata.' },
  itanagar: { role: 'standalone', note: 'Different Arunachal branch from the Tawang road; not forced into that route (plan decision).' },
  'wayanad-vyithri': { role: 'extension', trip: 'goa-kozhikode', note: 'Alternate base inside the Wayanad extension area.' },
};
