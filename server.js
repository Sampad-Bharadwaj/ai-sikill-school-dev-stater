// server.js — a tiny development server. No install needed.
// Run:  npm.cmd run dev            → http://localhost:5173
// Other port: npm.cmd run dev -- --port 5174
// Stop: Ctrl + C
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'public');
const flag = process.argv.indexOf('--port');
const PORT = Number(flag > -1 ? process.argv[flag + 1] : process.env.PORT || 5173);
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

export function createServer() {
  return http.createServer((req, res) => {
    let urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (urlPath.endsWith('/')) urlPath += 'index.html';
    const filePath = path.join(ROOT, urlPath);
    if (!filePath.startsWith(ROOT + path.sep)) {
      res.writeHead(403);
      return res.end('Forbidden');
    }
    fs.readFile(filePath, (err, data) => {
      if (err) {
        console.log(`404  ${urlPath}`);
        res.writeHead(404, { 'Content-Type': TYPES['.html'] });
        return res.end('<!doctype html><title>404 Not Found</title><h1>404 Not Found</h1>');
      }
      console.log(`200  ${urlPath}`);
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(filePath)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      res.end(data);
    });
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const server = createServer();
  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`\nPort ${PORT} is already in use.`);
      console.log('Another server is probably running in another terminal: stop it with Ctrl + C.');
      console.log(`Or use another port:  npm.cmd run dev -- --port ${PORT + 1}\n`);
      process.exit(1);
    }
    throw err;
  });
  server.listen(PORT, () => {
    console.log(`\nDev Starter running at http://localhost:${PORT}`);
    console.log('Press Ctrl + C to stop.\n');
  });
}
