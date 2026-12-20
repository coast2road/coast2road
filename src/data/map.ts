import { logbookEntries } from './logbook';
import { watchVideos } from './watchVideos';

export type MapEntry = {
  kind: 'story' | 'video';
  lead?: boolean;
  focus?: string;
  id: string;
  title: string;
  summary: string;
  category: string;
  image: string;
  imageAlt: string;
  href: string;
};

type VideoLink = { slug: string; lead?: boolean; focus?: string; title?: string };
type PlaceDefinition = { id: string; name: string; videos?: VideoLink[] };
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
    id: 'philadelphia',
    name: 'Philadelphia',
    region: 'Pennsylvania, USA',
    pin: pinAt(39.95, -75.16),
    places: [
      {
        id: 'delaware-river', name: 'Ships on the Delaware',
        videos: [
          { slug: 'lone-star-state-delivery', lead: true, focus: '44%' },
          { slug: 'plane-spotting-from-water', title: 'Aboard Lone Star State for sea trials' },
          { slug: 'maersk-monte-azul', focus: '44%' },
          { slug: 'american-787-wagenborg', focus: '42%' },
        ],
      },
      {
        id: 'phl', name: 'Plane Spotting at PHL',
        videos: [
          { slug: 'qatar-a350-philadelphia', focus: '30%' },
          { slug: 'ups-747-freighter', focus: '5%' },
          { slug: 'united-a320-from-houston' },
          { slug: 'american-a321-piedmont' },
          { slug: 'american-787-athens-philadelphia', focus: '30%' },
          { slug: 'british-airways-a350-philadelphia', focus: '34%' },
        ],
      },
    ],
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
  kind: 'story',
  id: `story-${entry.href.split('/').filter(Boolean).at(-1)}`,
  title: entry.title,
  summary: entry.summary,
  category: entry.category,
  image: entry.image,
  imageAlt: entry.imageAlt,
  href: entry.href,
  placeId: entry.placeId,
}));

function videoEntry({ slug, focus, title, lead }: VideoLink): MapEntry {
  const clip = watchVideos.find((video) => video.slug === slug);
  if (!clip) throw new Error('Unknown Watch video on map: ' + slug);
  return {
    id: 'video-' + slug,
    kind: 'video',
    lead,
    title: title ?? clip.title,
    category: lead && clip.location ? clip.label + ' · ' + clip.location : clip.label,
    summary: clip.description,
    image: clip.poster,
    imageAlt: clip.posterAlt,
    focus,
    href: '/watch/#' + slug,
  };
}

function countLabel(entries: MapEntry[]) {
  const videos = entries.filter((entry) => entry.kind === 'video').length;
  const stories = entries.length - videos;
  return [
    stories || !videos ? stories + (stories === 1 ? ' story' : ' stories') : '',
    videos ? videos + (videos === 1 ? ' video' : ' videos') : '',
  ].filter(Boolean).join(' · ');
}

export const mapRegions = regions.map((region) => {
  const places = region.places.map((place) => {
    const entries = [
      ...stories.filter((entry) => entry.placeId === place.id),
      ...(place.videos ?? []).map(videoEntry),
    ];
    return { ...place, entries, entryLabel: countLabel(entries) };
  });
  const entries = places.flatMap((place) => place.entries);
  return { ...region, places, entryCount: entries.length, entryLabel: countLabel(entries) };
});

export const mapEntryCount = stories.length;
export const mapEntryLabel = countLabel(mapRegions.flatMap((region) =>
  region.places.flatMap((place) => place.entries)
));
