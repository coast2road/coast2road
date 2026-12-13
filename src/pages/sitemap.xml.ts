import { logbookEntries } from '../data/logbook';

const site = 'https://coast2road.com';
const routes = ['/', '/logbook/', '/maritime/', '/travel/', '/aviation/', '/food/', '/watch/', '/about/', '/map/'];

export function GET() {
  const urls = [...routes, ...logbookEntries.map(({ href }) => href)];
  const entries = urls.map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`);
  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
  ].join('\n'), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
