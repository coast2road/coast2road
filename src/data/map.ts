import { logbookEntries } from './logbook';

export type MapEntry = {
  id: string;
  title: string;
  summary: string;
  category: string;
  image: string;
  imageAlt: string;
  href: string;
};

type PlaceDefinition = { id: string; name: string };
type RegionDefinition = {
  id: string;
  name: string;
  region: string;
  pin: { x: number; y: number };
  places: PlaceDefinition[];
};

// Percent positions in world-map.svg (900 × 390). Its equirectangular
// artwork has the equator at y=195 and uses 2.5 units per degree.
function pinAt(latitude: number, longitude: number) {
  return {
    x: Number(((450 + longitude * 2.5) / 9).toFixed(3)),
    y: Number(((195 - latitude * 2.5) / 3.9).toFixed(3)),
  };
}

const regions: RegionDefinition[] = [
  {
    id: 'texas-gulf-coast',
    name: 'Texas Gulf Coast',
    region: 'United States',
    pin: { x: 24, y: 31.2 },
    places: [
      { id: 'galveston', name: 'Galveston' },
      { id: 'sea-rim', name: 'Sea Rim State Park' },
      { id: 'houston-iah', name: 'Houston IAH' },
    ],
  },
  {
    id: 'texas-hill-country',
    name: 'Texas Hill Country',
    region: 'United States',
    pin: { x: 22.75, y: 30.5 },
    places: [{ id: 'dripping-springs', name: 'Dripping Springs' }],
  },
  {
    id: 'mexico',
    name: 'Mexico',
    region: 'North America',
    pin: { x: 25.7, y: 36.3 },
    places: [
      { id: 'cozumel', name: 'Cozumel' },
      { id: 'costa-maya', name: 'Costa Maya' },
    ],
  },
  {
    id: 'belize',
    name: 'Belize',
    region: 'Central America',
    pin: { x: 25.1, y: 38.6 },
    places: [{ id: 'harvest-caye', name: 'Harvest Caye' }],
  },
  {
    id: 'honduras',
    name: 'Honduras',
    region: 'Central America',
    pin: { x: 26.3, y: 39.6 },
    places: [{ id: 'roatan', name: 'Roatán' }],
  },
  {
    id: 'portugal',
    name: 'Portugal',
    region: 'Europe',
    pin: pinAt(38.71, -9.24), // Lisbon–Cascais coast
    places: [
      { id: 'lisbon', name: 'Lisbon' },
      { id: 'cascais', name: 'Cascais' },
    ],
  },
  {
    id: 'france',
    name: 'France',
    region: 'Europe',
    pin: pinAt(43.604, 1.444), // Toulouse
    places: [{ id: 'toulouse', name: 'Toulouse' }],
  },
];

const stories = logbookEntries.map((entry): MapEntry & { placeId: string } => ({
  id: `story-${entry.href.split('/').filter(Boolean).at(-1)}`,
  title: entry.title,
  summary: entry.summary,
  category: entry.category,
  image: entry.image,
  imageAlt: entry.imageAlt,
  href: entry.href,
  placeId: entry.placeId,
}));

export const mapRegions = regions.map((region) => {
  const places = region.places.map((place) => ({
    ...place,
    entries: stories.filter((entry) => entry.placeId === place.id),
  }));
  return {
    ...region,
    places,
    entryCount: places.reduce((total, place) => total + place.entries.length, 0),
  };
});

export const mapEntryCount = stories.length;
