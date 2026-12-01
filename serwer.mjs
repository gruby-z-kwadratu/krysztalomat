import http from 'node:http';
import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

const root = fileURLToPath(new URL('./app/', import.meta.url));
const port = Number(process.env.PORT ?? 4173);
const host = '127.0.0.1';
const preview = process.argv.includes('--live') ? (await import('./podglad.mjs')).livePreview(root) : null;
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.mp4': 'video/mp4',
  '.ttf': 'font/ttf',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8'
};

if (!Number.isInteger(port) || port < 0 || port > 65535) {
  console.error('PORT: liczba całkowita / integer 0–65535.');
  process.exit(1);
}

function byteRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header);
  if (!match || (!match[1] && !match[2])) return null;
  const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  return start <= end && start < size ? { start, end } : null;
}

const server = http.createServer(async (req, res) => {
  const end = (status, message) => {
    res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(message);
  };
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return end(405, 'Tylko odczyt / Read only.');
  }
  let path;
  try {
    path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    return end(400, 'Nieprawidłowy adres / Invalid URL.');
  }
  if (preview && path === '/__podglad' && req.method === 'GET') return preview.listen(res);
  const file = resolve(root, '.' + (path === '/' ? '/index.html' : path));
  if (!file.startsWith(resolve(root) + sep) || path.includes('\0') || path.includes('\\')) {
    return end(404, 'Brak pliku / File not found.');
  }
  try {
    const info = await stat(file);
    if (!info.isFile()) return end(404, 'Brak pliku / File not found.');
    const headers = {
      'Content-Type': types[extname(file)] || 'application/octet-stream',
      'Content-Length': info.size,
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
    };
    if (preview) headers['Cache-Control'] = 'no-store';
    if (preview && extname(file) === '.html') {
      const html = preview.html(await readFile(file, 'utf8'));
      headers['Content-Length'] = Buffer.byteLength(html);
      res.writeHead(200, headers);
      return res.end(req.method === 'HEAD' ? undefined : html);
    }
    let range;
    if (extname(file) === '.mp4') {
      headers['Accept-Ranges'] = 'bytes';
      if (req.headers.range) {
        range = byteRange(req.headers.range, info.size);
        if (!range) {
          res.writeHead(416, { 'Content-Range': 'bytes */' + info.size });
          return res.end();
        }
        headers['Content-Range'] = 'bytes ' + range.start + '-' + range.end + '/' + info.size;
        headers['Content-Length'] = range.end - range.start + 1;
      }
    }
    res.writeHead(range ? 206 : 200, headers);
    if (req.method === 'HEAD') return res.end();
    const stream = createReadStream(file, range);
    res.on('close', () => stream.destroy());
    stream.on('error', () => res.destroy()).pipe(res);
  } catch {
    end(404, 'Brak pliku / File not found.');
  }
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE' && port !== 0 && !process.env.PORT) {
    server.listen(0, host);
    return;
  }
  console.error('Błąd startu / Could not start Kryształomat.', error.code);
  process.exitCode = 1;
});
server.on('listening', () => {
  const address = 'http://' + host + ':' + server.address().port;
  console.log('\nKryształomat  →  ' + address + '\nZatrzymaj / Stop  ·  Ctrl+C\n');
  if (process.stdin.isTTY && process.env.BROWSER !== 'none') {
    const command = { darwin: 'open', win32: 'explorer.exe', linux: 'xdg-open' }[process.platform];
    if (command) {
      const browser = spawn(command, [address], { detached: true, stdio: 'ignore' });
      browser.on('error', () => {});
      browser.unref();
    }
  }
});
server.listen(port, host);
