import { Resvg } from '@resvg/resvg-js';
import { BadRequest, escapeXml, number } from './params.js';

const CACHE = 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400';

export function handle(render) {
  return async (request, response) => {
    try {
      const svg = await render(request.query);
      if (request.query.format === 'png') {
        const scale = number(request.query.scale, 2, 1, 3);
        const png = new Resvg(svg, { fitTo: { mode: 'zoom', value: scale } }).render().asPng();
        response.setHeader('Content-Type', 'image/png');
        response.setHeader('Cache-Control', CACHE);
        response.end(png);
        return;
      }
      response.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
      response.setHeader('Cache-Control', CACHE);
      response.end(svg);
    } catch (exception) {
      if (!(exception instanceof BadRequest)) {
        console.error(exception);
      }
      const message = exception instanceof BadRequest ? exception.message : 'could not render this image';
      response.statusCode = exception instanceof BadRequest ? 400 : 500;
      response.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
      response.setHeader('Cache-Control', 'no-store');
      response.end(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="48"><rect width="640" height="48" rx="8" fill="#2a1215"/>`
        + `<text x="16" y="29" fill="#ff8a8a" font-family="monospace" font-size="14">${escapeXml(message)}</text></svg>`);
    }
  };
}
