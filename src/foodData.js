// Food graph data. One entry per food item; pages and graphs are derived
// from these entries in foodGraph.js, never hand-listed elsewhere.
//
// Fields:
// - parent: for a variant, the dish it varies (masala-dosa -> dosa).
//   Siblings are derived: variants share a parent, dishes share a family.
// - pairsWith: foods normally served/eaten with this one.
// - related: cousins worth seeing next, often from another region.
// - match: lowercase words used to find this food in city `must_try` notes,
//   which is how food pages link back to real stops on the 16 routes.
// Blurbs are plain description only: what it is, what goes into it, how and
// where it is eaten. No praise words, no restaurant names, no claims about
// having eaten it. scripts/check-food-graph.js enforces the banned list.
import { FOOD_REGIONAL_NODES } from './foodRegional.js';

export const FOOD_REGIONS = [
  { id: 'north', label: 'North' },
  { id: 'west', label: 'West' },
  { id: 'central', label: 'Central' },
  { id: 'south', label: 'South' },
  { id: 'east', label: 'East' },
  { id: 'northeast', label: 'Northeast' },
];

export const FOOD_NODES = [
  // --- South: dosa cluster (handwritten anchor) ---
  {
    slug: 'dosa', name: 'Dosa', region: 'south', family: 'fermented-crepes', familyLabel: 'Dosas & crepes',
    kind: 'dish', parent: null,
    blurb: 'A thin, crisp crepe made from fermented rice and urad dal batter, spread on a hot tawa. Eaten for breakfast and tiffin across Tamil Nadu, Karnataka, Andhra Pradesh and Kerala.',
    base: 'Rice and urad dal batter', served: 'With sambar and coconut chutney', eaten: 'Breakfast and evening tiffin',
    aliases: ['dosai'], pairsWith: ['sambar', 'coconut-chutney', 'filter-coffee'], related: ['uttapam', 'pesarattu', 'appam'],
    illustration: 'dosa', match: ['dosa'],
  },
  {
    slug: 'masala-dosa', name: 'Masala Dosa', region: 'south', family: 'fermented-crepes', familyLabel: 'Dosas & crepes',
    kind: 'variant', parent: 'dosa',
    blurb: 'A dosa folded over a filling of potatoes cooked with mustard seeds, turmeric, onion and green chilli. The filling goes in the centre after the crepe turns crisp.',
    base: 'Dosa with spiced potato', served: 'With sambar and chutneys', eaten: 'Breakfast and tiffin',
    aliases: [], pairsWith: ['sambar', 'coconut-chutney'], related: ['paper-dosa', 'set-dosa'],
    illustration: 'dosa-masala', match: ['masala dosa'],
  },
  {
    slug: 'set-dosa', name: 'Set Dosa', region: 'south', family: 'fermented-crepes', familyLabel: 'Dosas & crepes',
    kind: 'variant', parent: 'dosa',
    blurb: 'Small, thick and soft dosas served in a stack, usually two or three to a set. Common in Bengaluru eateries, often with a mixed-vegetable sagu instead of potato.',
    base: 'Dosa batter, poured thick', served: 'With vegetable sagu or chutney', eaten: 'Breakfast in Karnataka',
    aliases: [], pairsWith: ['coconut-chutney'], related: ['uttapam'],
    illustration: 'dosa-set', match: ['set dosa'],
  },
  {
    slug: 'paper-dosa', name: 'Paper Dosa', region: 'south', family: 'fermented-crepes', familyLabel: 'Dosas & crepes',
    kind: 'variant', parent: 'dosa',
    blurb: 'The same batter spread much thinner and wider, till the dosa is crisp all through and too big for the plate. Usually served plain, without a filling.',
    base: 'Dosa batter, spread very thin', served: 'Plain, with sambar and chutney', eaten: 'Tiffin rooms and hotels',
    aliases: ['paper roast'], pairsWith: ['sambar', 'coconut-chutney'], related: ['rava-dosa'],
    illustration: 'dosa-paper', match: ['paper dosa'],
  },
  {
    slug: 'rava-dosa', name: 'Rava Dosa', region: 'south', family: 'fermented-crepes', familyLabel: 'Dosas & crepes',
    kind: 'variant', parent: 'dosa',
    blurb: 'Made from semolina (rava) mixed with a little rice flour and maida instead of the fermented batter. It cooks into a lacy, net-like crepe and needs no fermentation, so it is made to order.',
    base: 'Semolina batter, unfermented', served: 'With chutney, sometimes potato', eaten: 'Breakfast and tiffin',
    aliases: [], pairsWith: ['coconut-chutney'], related: ['neer-dosa'],
    illustration: 'dosa-rava', match: ['rava dosa'],
  },
  {
    slug: 'onion-dosa', name: 'Onion Dosa', region: 'south', family: 'fermented-crepes', familyLabel: 'Dosas & crepes',
    kind: 'variant', parent: 'dosa',
    blurb: 'A dosa with chopped onion (and often green chilli and coriander) pressed onto the batter while it cooks. Sits between a plain dosa and an uttapam in thickness.',
    base: 'Dosa with onion topping', served: 'With sambar and chutney', eaten: 'Breakfast and tiffin',
    aliases: [], pairsWith: ['sambar'], related: ['uttapam'],
    illustration: 'dosa-onion', match: ['onion dosa'],
  },
  {
    slug: 'egg-dosa', name: 'Egg Dosa', region: 'south', family: 'fermented-crepes', familyLabel: 'Dosas & crepes',
    kind: 'variant', parent: 'dosa',
    blurb: 'A beaten egg is spread over the dosa as it cooks, sometimes with pepper or onion. A street-stall variation, common in Tamil Nadu towns in the evening.',
    base: 'Dosa topped with beaten egg', served: 'With chutney, often no sambar', eaten: 'Evening street food',
    aliases: ['mutta dosai'], pairsWith: ['coconut-chutney'], related: ['pesarattu'],
    illustration: 'dosa-egg', match: ['egg dosa', 'kari dosa'],
  },
  {
    slug: 'neer-dosa', name: 'Neer Dosa', region: 'south', family: 'fermented-crepes', familyLabel: 'Dosas & crepes',
    kind: 'dish', parent: null,
    blurb: 'A soft, white, watery-batter crepe made only from soaked rice ground fine, with no dal and no fermentation. From the Tulu-speaking coast around Mangalore and Udupi, eaten with chicken or fish curry and also with coconut milk.',
    base: 'Rice-only thin batter', served: 'With curry or coconut milk', eaten: 'Coastal Karnataka meals',
    aliases: [], pairsWith: [], related: ['appam', 'rava-dosa'],
    illustration: 'dosa', match: ['neer dosa'],
  },
  {
    slug: 'pesarattu', name: 'Pesarattu', region: 'south', family: 'fermented-crepes', familyLabel: 'Dosas & crepes',
    kind: 'dish', parent: null,
    blurb: 'A green moong dal crepe from Andhra Pradesh, made from soaked whole moong ground with ginger and green chilli. Often served with upma folded inside, which hotels list as MLA pesarattu.',
    base: 'Whole green moong batter', served: 'With ginger chutney, often upma', eaten: 'Breakfast in Andhra Pradesh',
    aliases: [], pairsWith: [], related: ['dosa', 'uttapam'],
    illustration: 'dosa', match: ['pesarattu'],
  },
  {
    slug: 'uttapam', name: 'Uttapam', region: 'south', family: 'fermented-crepes', familyLabel: 'Dosas & crepes',
    kind: 'dish', parent: null,
    blurb: 'Dosa batter poured thick like a pancake, with onion, tomato and chilli cooked into the top instead of folded inside. Soft in the middle rather than crisp.',
    base: 'Dosa batter, poured thick', served: 'With sambar and chutney', eaten: 'Breakfast and tiffin',
    aliases: ['oothappam'], pairsWith: ['sambar', 'coconut-chutney'], related: ['set-dosa', 'onion-dosa'],
    illustration: 'dosa-onion', match: ['uttapam', 'uthappam'],
  },
  {
    slug: 'idli', name: 'Idli', region: 'south', family: 'steamed-batter', familyLabel: 'Idli & steamed batter',
    kind: 'dish', parent: null,
    blurb: 'Steamed cakes of the same fermented rice and urad dal batter used for dosa. Eaten soft and plain, dipped into sambar or chutney, at breakfast across the south.',
    base: 'Fermented rice-urad batter', served: 'With sambar and coconut chutney', eaten: 'Breakfast',
    aliases: [], pairsWith: ['sambar', 'coconut-chutney', 'medu-vada'], related: ['dosa'],
    illustration: 'idli-vada', match: ['idli'],
  },
  {
    slug: 'thatte-idli', name: 'Thatte Idli', region: 'south', family: 'steamed-batter', familyLabel: 'Idli & steamed batter',
    kind: 'variant', parent: 'idli',
    blurb: 'A plate-sized idli, steamed in a flat thatte (plate) mould instead of the small cups. Linked with Bidadi on the Bengaluru–Mysuru road, where hotels serve it with chutney and a vegetable palya.',
    base: 'Idli batter in a plate mould', served: 'With chutney and palya', eaten: 'Breakfast in Karnataka',
    aliases: [], pairsWith: ['coconut-chutney'], related: ['set-dosa'],
    illustration: 'idli-vada', match: ['thatte idli'],
  },
  {
    slug: 'rava-idli', name: 'Rava Idli', region: 'south', family: 'steamed-batter', familyLabel: 'Idli & steamed batter',
    kind: 'variant', parent: 'idli',
    blurb: 'Idli made from roasted semolina mixed with curd and a tempering, steamed without fermentation. Softer and more crumbly than rice idli, and made when batter is not ready.',
    base: 'Semolina and curd, steamed', served: 'With chutney or sagu', eaten: 'Breakfast',
    aliases: [], pairsWith: ['coconut-chutney'], related: ['rava-dosa'],
    illustration: 'idli-vada', match: ['rava idli'],
  },
  {
    slug: 'medu-vada', name: 'Medu Vada', region: 'south', family: 'steamed-batter', familyLabel: 'Idli & steamed batter',
    kind: 'dish', parent: null,
    blurb: 'A fried urad dal doughnut: crisp outside, soft inside, shaped with a hole in the middle. Served with idli at breakfast, or soaked in sambar as sambar vada.',
    base: 'Urad dal batter, deep-fried', served: 'With idli, sambar and chutney', eaten: 'Breakfast and tiffin',
    aliases: ['ulundu vadai'], pairsWith: ['idli', 'sambar'], related: ['dosa'],
    illustration: 'idli-vada', match: ['vada', 'vadai'],
  },
  {
    slug: 'sambar', name: 'Sambar', region: 'south', family: 'sides-and-broths', familyLabel: 'Sambar, rasam & chutneys',
    kind: 'dish', parent: null,
    blurb: 'A thin lentil stew of toor dal cooked with vegetables, tamarind and sambar powder, finished with a mustard and curry-leaf tempering. Poured over rice at meals and served in a small bowl with idli and dosa.',
    base: 'Toor dal, vegetables, tamarind', served: 'Over rice; with idli and dosa', eaten: 'Everyday meals',
    aliases: [], pairsWith: ['idli', 'dosa'], related: ['rasam'],
    illustration: 'curry-bowl', match: ['sambar'],
  },
  {
    slug: 'rasam', name: 'Rasam', region: 'south', family: 'sides-and-broths', familyLabel: 'Sambar, rasam & chutneys',
    kind: 'dish', parent: null,
    blurb: 'A watery, peppery tamarind (or tomato) broth, thinner than sambar and made with little or no dal. Mixed with rice after the sambar course, or drunk on its own from a tumbler.',
    base: 'Tamarind, black pepper, cumin', served: 'With rice, after sambar', eaten: 'Lunch in Tamil homes and hotels',
    aliases: [], pairsWith: [], related: ['sambar'],
    illustration: 'curry-bowl', match: ['rasam'],
  },
  {
    slug: 'coconut-chutney', name: 'Coconut Chutney', region: 'south', family: 'sides-and-broths', familyLabel: 'Sambar, rasam & chutneys',
    kind: 'dish', parent: null,
    blurb: 'Fresh coconut ground with roasted chana dal, green chilli and ginger, finished with a mustard tempering. The default side for idli, dosa and vada; hotels often keep a second, spicier red or onion chutney beside it.',
    base: 'Coconut and roasted chana dal', served: 'With idli, dosa and vada', eaten: 'Breakfast and tiffin',
    aliases: [], pairsWith: ['idli', 'dosa', 'medu-vada'], related: ['sambar'],
    illustration: 'curry-bowl', match: ['coconut chutney'],
  },
  ...FOOD_REGIONAL_NODES,
];
