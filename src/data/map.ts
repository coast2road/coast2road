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
  label: { x: number; y: number };
  compactLabel: { x: number; y: number };
  places: PlaceDefinition[];
};

// Percent coordinates on the world artwork. Offset the interactive labels so
// adjacent destinations stay selectable even on the smaller homepage map.
const regions: RegionDefinition[] = [
  {
    id: 'texas-gulf-coast',
    name: 'Texas Gulf Coast',
    region: 'United States',
    pin: { x: 24, y: 31.2 },
    label: { x: 34, y: 15 },
    compactLabel: { x: 35.4, y: 26.2 },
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
    label: { x: 14, y: 15 },
    compactLabel: { x: 26.8, y: 9.3 },
    places: [{ id: 'dripping-springs', name: 'Dripping Springs' }],
  },
  {
    id: 'mexico',
    name: 'Mexico',
    region: 'North America',
    pin: { x: 25.7, y: 36.3 },
    label: { x: 16, y: 40 },
    compactLabel: { x: 19.5, y: 52 },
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
    label: { x: 17, y: 55 },
    compactLabel: { x: 25.1, y: 68 },
    places: [{ id: 'harvest-caye', name: 'Harvest Caye' }],
  },
  {
    id: 'honduras',
    name: 'Honduras',
    region: 'Central America',
    pin: { x: 26.3, y: 39.6 },
    label: { x: 34, y: 54 },
    compactLabel: { x: 39.1, y: 55 },
    places: [{ id: 'roatan', name: 'Roatán' }],
  },
  {
    id: 'portugal',
    name: 'Portugal',
    region: 'Europe',
    pin: { x: 47.8, y: 22 },
    label: { x: 55, y: 30 },
    compactLabel: { x: 53, y: 43 },
    places: [
      { id: 'lisbon', name: 'Lisbon' },
      { id: 'cascais', name: 'Cascais' },
    ],
  },
  {
    id: 'france',
    name: 'France',
    region: 'Europe',
    pin: { x: 50.4, y: 17.5 },
    label: { x: 57, y: 13 },
    compactLabel: { x: 53, y: 9.3 },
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
