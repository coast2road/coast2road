export function GET() {
  return new Response('User-agent: *\nAllow: /\nSitemap: https://coast2road.com/sitemap.xml\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
