import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { watch } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../site/', import.meta.url));
const clients = new Set();
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const files = new Set(['/index.html', '/styles.css', '/app.js']);
const server = http.createServer(async (request, response) => {
  const pathname = new URL(request.url, 'http://localhost').pathname;
  if (request.method !== 'GET' && request.method !== 'HEAD') { response.writeHead(405, {Allow:'GET, HEAD'}); response.end(); return; }
  if (pathname === '/__reload') {
    response.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' }); response.write(': connected\n\n'); clients.add(response);
    request.on('close', () => clients.delete(response)); return;
  }
  const requested = pathname === '/' ? '/index.html' : pathname;
  const allowed = files.has(requested) || /^\/assets\/[a-zA-Z0-9._-]+$/.test(requested);
  if(!allowed) { response.writeHead(404, {'Content-Type':'text/plain; charset=utf-8'}); response.end('Página não encontrada.'); return; }
  try {
    const target = path.join(root, requested);
    if(!(await stat(target)).isFile()) throw new Error('Not a file');
    const body = await readFile(target);
    response.writeHead(200, { 'Content-Type': types[path.extname(target)] || 'application/octet-stream', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    response.end(request.method === 'HEAD' ? undefined : body);
  } catch { response.writeHead(404, {'Content-Type':'text/plain; charset=utf-8'}); response.end('Arquivo não encontrado.'); }
});
let reloadTimer;
const watcher = watch(root, {recursive:true}, (_event, filename) => {
  if(!filename || !/\.(html|css|js|png|svg|webp)$/.test(filename)) return;
  clearTimeout(reloadTimer); reloadTimer = setTimeout(() => { for(const client of clients) client.write('data: reload\n\n'); }, 100);
});
let port = Number(process.env.PORT || 4173);
server.on('error', error => { if(error.code === 'EADDRINUSE' && port < 4183) { port += 1; server.listen(port, '127.0.0.1'); } else { console.error(error); process.exitCode = 1; watcher.close(); } });
server.on('listening', () => console.log('OtterSynca local: http://localhost:' + port + '\nAtualização automática ativada. Ctrl+C para encerrar.'));
server.listen(port, '127.0.0.1');
function stop() { watcher.close(); for(const client of clients) client.end(); server.close(() => process.exit(0)); }
process.on('SIGINT', stop); process.on('SIGTERM', stop);
