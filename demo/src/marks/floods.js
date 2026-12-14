// Why a city floods, and what follows: a small network of causes and effects for the marks page.
// A link goes from a cause to what it causes. The icons are drawn for this page: strokes on a
// grid of 24, in one ink, so the view can draw them in whichever ink reads on a node.

const ICONS = {
  rain: '<path d="M7 15a4 4 0 0 1 .4-8A5.5 5.5 0 0 1 18 8.5 3.3 3.3 0 0 1 17.5 15z"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3"/>',
  snow: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="M9.5 4.5 12 6l2.5-1.5M9.5 19.5 12 18l2.5 1.5"/>',
  surge: '<path d="M2 8c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M2 13c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M2 18c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',
  paving: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 12h18M9 5v7M15 12v7"/>',
  trees: '<path d="M12 3 5 14h14z"/><path d="M12 14v7"/><path d="M4 21h16"/>',
  soil: '<path d="M12 3c3 4.5 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-6.5 6-11z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
  runoff: '<path d="M7 3c1.7 2.5 3 4 3 5.5a3 3 0 0 1-6 0C4 7 5.3 5.5 7 3z"/><path d="M4 17h14"/><path d="M15 14l3 3-3 3"/>',
  drains: '<circle cx="12" cy="12" r="9"/><path d="M8 7.5v9M12 6v12M16 7.5v9"/>',
  sewer: '<path d="M3 6h11a4 4 0 0 1 4 4v3"/><path d="M3 11h9a2 2 0 0 1 2 2"/><path d="M16 17v1M16 21v.01"/>',
  river: '<path d="M12 3v9M8 7l4-4 4 4"/><path d="M2 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',
  streets: '<path d="M5 12l1.5-4.5A2 2 0 0 1 8.4 6h7.2a2 2 0 0 1 1.9 1.5L19 12"/><rect x="3" y="12" width="18" height="5" rx="1"/><path d="M2 21c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>',
  homes: '<path d="M3 11l9-7 9 7"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-5h4v5"/>',
  power: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  roads: '<path d="M12 3l6 17H6z"/><path d="M8.6 12h6.8M7.3 16h9.4"/><path d="M4 20h16"/>',
  water: '<path d="M6 3h12l-1.5 18h-9z"/><path d="M9.5 9.5l5 5M14.5 9.5l-5 5"/>',
  mold: '<circle cx="8" cy="9" r="3"/><circle cx="16" cy="7" r="2"/><circle cx="15" cy="16" r="4"/><circle cx="6" cy="17" r="1.5"/>',
  illness: '<path d="M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z"/><path d="M12 9v8"/>',
  schools: '<path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2z"/><path d="M4 20a2 2 0 0 0 2 2h13v-4"/>',
  costs: '<circle cx="12" cy="12" r="9"/><path d="M15 9h-4a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4H9M12 6v2M12 16v2"/>',
  crops: '<path d="M12 21v-9"/><path d="M12 12C12 8 9 6 5 6c0 4 3 6 7 6z"/><path d="M12 15c0-3 2.5-5 6-5 0 3-2.5 5-6 5z"/>'
};

const svgOf = paths => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="96" height="96" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;

/** What kind of thing each node is, and its color (0xRRGGBBAA) */
export const KINDS = {
  weather: {name: 'Weather', color: 0x7cb4ffff},
  land: {name: 'Land', color: 0xd9b86cff},
  water: {name: 'Water ways', color: 0x5fd0c0ff},
  harm: {name: 'Harm', color: 0xf3929fff}
};

const NODES = [
  ['rain', 'Heavy rain', 'weather'],
  ['snow', 'Snowmelt', 'weather'],
  ['surge', 'Storm surge', 'weather'],
  ['paving', 'Paved ground', 'land'],
  ['trees', 'Fewer trees', 'land'],
  ['soil', 'Soaked soil', 'land'],
  ['runoff', 'Runoff', 'water'],
  ['drains', 'Blocked drains', 'water'],
  ['sewer', 'Sewers overflow', 'water'],
  ['river', 'River rises', 'water'],
  ['streets', 'Streets flood', 'harm'],
  ['homes', 'Homes flood', 'harm'],
  ['power', 'Power cut', 'harm'],
  ['roads', 'Roads close', 'harm'],
  ['water', 'Unsafe water', 'harm'],
  ['mold', 'Mold', 'harm'],
  ['illness', 'Illness', 'harm'],
  ['schools', 'Schools close', 'harm'],
  ['costs', 'Repair costs', 'harm'],
  ['crops', 'Crops lost', 'harm']
];

const LINKS = [
  ['rain', 'runoff'], ['rain', 'soil'], ['rain', 'river'], ['snow', 'river'], ['snow', 'soil'],
  ['surge', 'river'], ['surge', 'homes'], ['paving', 'runoff'], ['trees', 'runoff'], ['trees', 'soil'],
  ['soil', 'river'], ['soil', 'crops'], ['runoff', 'drains'], ['runoff', 'sewer'], ['runoff', 'streets'],
  ['drains', 'streets'], ['sewer', 'streets'], ['sewer', 'water'], ['river', 'homes'], ['river', 'streets'],
  ['river', 'crops'], ['streets', 'roads'], ['streets', 'homes'], ['homes', 'power'], ['homes', 'mold'],
  ['homes', 'costs'], ['mold', 'illness'], ['water', 'illness'], ['power', 'schools'], ['roads', 'schools'],
  ['illness', 'costs'], ['crops', 'costs']
];

/** Adds the network to `graph`: nodes with {label, kind, icon} */
export function addFloods(graph) {
  for (let [id, label, kind] of NODES) graph.addNode(id, {label, kind, icon: svgOf(ICONS[id])});
  for (let [from, to] of LINKS) graph.addLink(from, to);
}
