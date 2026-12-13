import { logbookEntries } from './logbook';
import { watchVideos } from './watchVideos';

export type MapEntry = {
  id: string;
  kind: 'story' | 'video';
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

// One world-scale marker represents nearby places, keeping the Texas stories
// legible without pretending Galveston, Sea Rim and IAH are the same location.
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
    id: 'mexico',
    name: 'Mexico',
    region: 'North America',
    pin: { x: 25, y: 35.5 },
    places: [
      { id: 'cozumel', name: 'Cozumel' },
      { id: 'costa-maya', name: 'Costa Maya' },
    ],
  },
  {
    id: 'belize',
    name: 'Belize',
    region: 'Central America',
    pin: { x: 25.1, y: 40.1 },
    places: [{ id: 'harvest-caye', name: 'Harvest Caye' }],
  },
  {
    id: 'honduras',
    name: 'Honduras',
    region: 'Central America',
    pin: { x: 27.1, y: 43.4 },
    places: [{ id: 'roatan', name: 'Roatán' }],
  },
  {
    id: 'portugal',
    name: 'Portugal',
    region: 'Europe',
    pin: { x: 47.8, y: 22 },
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
    places: [{ id: 'toulouse', name: 'Toulouse' }],
  },
];

const stories = logbookEntries.map((entry): MapEntry & { placeId: string } => ({
  id: `story-${entry.href.split('/').filter(Boolean).at(-1)}`,
  kind: 'story',
  title: entry.title,
  summary: entry.summary,
  category: entry.category,
  image: entry.image,
  imageAlt: entry.imageAlt,
  href: entry.href,
  placeId: entry.placeId,
}));

const videos = watchVideos
  .filter((video) => video.placeId)
  .map((video): MapEntry & { placeId: string } => ({
    id: `video-${video.slug}`,
    kind: 'video',
    title: video.title,
    summary: video.description,
    category: video.label,
    image: video.poster,
    imageAlt: video.posterAlt,
    href: `/watch/#${video.slug}`,
    placeId: video.placeId!,
  }));

const locatedEntries = [...stories, ...videos];

export const mapRegions = regions
  .map((region) => ({
    ...region,
    places: region.places
      .map((place) => ({
        ...place,
        entries: locatedEntries.filter((entry) => entry.placeId === place.id),
      })),
  }));

export const mapEntryCount = locatedEntries.length;
