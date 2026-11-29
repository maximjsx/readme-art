import { BadRequest, number, text } from '../lib/params.js';
import { VoxelGrid } from '../lib/voxels.js';

const MAX_FACETS = 4000;

export default function stl(request, response) {
  try {
    const query = request.query;
    const grid = query.layers
      ? VoxelGrid.fromLayers(text(query.layers, 6000))
      : VoxelGrid.fromText(text(query.text, 20) || 'README', number(query.depth, 2, 1, 8));
    const model = grid.toStl(text(query.name, 40, 'model').replace(/\W+/g, '_'));
    const facets = (model.match(/^facet/gm) ?? []).length;
    if (facets > MAX_FACETS) {
      throw new BadRequest(`model has ${facets} facets, the limit is ${MAX_FACETS}`);
    }
    response.setHeader('Content-Type', 'text/plain; charset=utf-8');
    response.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=604800');
    response.end(query.format === 'markdown' ? '```stl\n' + model + '```\n' : model);
  } catch (exception) {
    if (!(exception instanceof BadRequest)) {
      throw exception;
    }
    response.statusCode = 400;
    response.setHeader('Content-Type', 'text/plain; charset=utf-8');
    response.end(exception.message);
  }
}
