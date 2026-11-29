import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';

const TYPES = { '.html': 'text/html', '.txt': 'text/plain; charset=utf-8', '.css': 'text/css', '.svg': 'image/svg+xml' };
const port = Number(process.env.PORT ?? 3000);

createServer(async (request, response) => {
  const url = new URL(request.url, `http://localhost:${port}`);
  const route = url.pathname === '/llms.txt' ? [url.pathname, 'llms'] : url.pathname.match(/^\/api\/(\w+)$/);
  if (route) {
    request.query = Object.fromEntries(url.searchParams);
    const { default: handler } = await import(`./api/${route[1]}.js`);
    await handler(request, response);
    return;
  }
  const file = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
  try {
    const content = await readFile(join('public', file));
    response.setHeader('Content-Type', TYPES[extname(file)] ?? 'application/octet-stream');
    response.end(content);
  } catch {
    response.statusCode = 404;
    response.end('not found');
  }
}).listen(port, () => console.log(`http://localhost:${port}`));
