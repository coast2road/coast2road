export type WatchVideo = {
  slug: string;
  title: string;
  description: string;
  label: string;
  location?: string;
  placeId?: string;
  video: string;
  poster: string;
  posterAlt: string;
  storyHref?: string;
};

export const featuredVideo: WatchVideo = {
  slug: 'dolphins-at-the-bow',
  title: 'Dolphins at the bow',
  description: 'Some days the ocean gives you a show.',
  label: 'Maritime',
  video: '/videos/dolphins-at-the-bow.mp4',
  poster: '/images/dolphins-featured-poster.jpg',
  posterAlt: 'A dolphin surfacing beside the ship',
};

export const watchVideos: WatchVideo[] = [
  featuredVideo,
  {
    slug: 'elcano-original',
    title: 'The ship that started coast2road',
    description: 'Our original Elcano clip, and the moment that helped start the logbook.',
    label: 'Maritime',
    location: 'Galveston, Texas',
    placeId: 'galveston',
    video: '/videos/elcano-original.mp4',
    poster: '/images/elcano-at-texas-am.jpg',
    posterAlt: 'The Elcano alongside at Texas A&M Maritime Academy',
    storyHref: '/logbook/the-ship-that-started-coast2road/',
  },
  {
    slug: 'norwegian-gem-roatan',
    title: 'Norwegian Gem letting go lines',
    description: 'The familiar work of departure, seen from the passenger side.',
    label: 'Maritime',
    location: 'Roatán, Honduras',
    placeId: 'roatan',
    video: '/videos/norwegian-gem-roatan.mp4',
    poster: '/images/norwegian-gem-roatan.jpg',
    posterAlt: 'Norwegian Gem alongside in Roatán',
  },
  {
    slug: 'sea-rim',
    title: 'A weekend at Sea Rim',
    description: 'From the campground to the beach along the upper Texas coast.',
    label: 'Travel',
    location: 'Sea Rim State Park, Texas',
    placeId: 'sea-rim',
    video: '/videos/sea-rim.mp4',
    poster: '/images/sea-rim-rv-roof.jpg',
    posterAlt: 'Coastal marsh and campground at Sea Rim State Park',
    storyHref: '/logbook/sea-rim-state-park/',
  },
  {
    slug: 'viva-tableside-guacamole',
    title: 'Guacamole at the table',
    description: 'A little tableside food moment aboard Norwegian Viva.',
    label: 'Food',
    location: 'Aboard Norwegian Viva',
    video: '/videos/viva-tableside-guacamole.mp4',
    poster: '/images/viva-guacamole-poster.jpg',
    posterAlt: 'Tableside guacamole being prepared aboard Norwegian Viva',
  },
  {
    slug: 'aviation-silk-way-west-747-iah',
    title: 'Silk Way West Boeing 747-8F',
    description: 'Flight 7L2785 arriving from Frankfurt–Hahn (HHN) at Houston (IAH).',
    label: 'Plane Spotting',
    location: 'Houston, Texas',
    placeId: 'houston-iah',
    video: '/videos/aviation-silk-way-west-747-iah.mp4',
    poster: '/images/aviation-silk-way-west-747-iah.jpg',
    posterAlt: 'Silk Way West Boeing 747-8F on approach',
  },
  {
    slug: 'aviation-emirates-a380-iah',
    title: 'Emirates Airbus A380',
    description: 'Flight EK211 arriving from Dubai (DXB) at Houston (IAH).',
    label: 'Plane Spotting',
    location: 'Houston, Texas',
    placeId: 'houston-iah',
    video: '/videos/aviation-emirates-a380-iah.mp4',
    poster: '/images/aviation-emirates-a380-iah.jpg',
    posterAlt: 'Emirates Airbus A380 on approach',
  },
  {
    slug: 'aviation-westjet-sea-rim',
    title: 'WestJet Boeing 737-800',
    description: 'Flight WS3031 from Cancún (CUN) to Vancouver (YVR), spotted overhead.',
    label: 'Plane Spotting',
    location: 'Sea Rim State Park, Texas',
    placeId: 'sea-rim',
    video: '/videos/aviation-westjet-sea-rim.mp4',
    poster: '/images/aviation-westjet-sea-rim.jpg',
    posterAlt: 'WestJet aircraft passing over Sea Rim State Park',
    storyHref: '/logbook/sea-rim-state-park/',
  },
  {
    slug: 'sea-rim-american-airlines',
    title: 'American Airlines overhead',
    description: 'A contrail above the campground during our Sea Rim weekend.',
    label: 'Plane Spotting',
    location: 'Sea Rim State Park, Texas',
    placeId: 'sea-rim',
    video: '/videos/sea-rim-american-airlines.mp4',
    poster: '/images/aviation-sea-rim-american-airlines.jpg',
    posterAlt: 'American Airlines aircraft overhead at Sea Rim State Park',
    storyHref: '/logbook/sea-rim-state-park/',
  },
];
