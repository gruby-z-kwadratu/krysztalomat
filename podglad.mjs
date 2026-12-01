import { readdirSync, watch } from 'node:fs';
import { join } from 'node:path';

// Only npm run dev opens a change stream. The packaged app also runs with npm start.
export function livePreview(root) {
  const clients = new Set();
  let version = Date.now();
  let timer;
  const notify = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      version++;
      for (const client of clients) client.write('data: ' + version + '\n\n');
    }, 350);
  };
  try {
    watch(root, { recursive: true }, notify);
  } catch (error) {
    if (error.code !== 'ERR_FEATURE_UNAVAILABLE_ON_PLATFORM') throw error;
    function watchDirectory(dir) {
      watch(dir, notify);
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        if (entry.isDirectory()) watchDirectory(join(dir, entry.name));
      }
    }
    watchDirectory(root);
  }
  return {
    listen(res) {
      res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store' });
      res.write('data: ' + version + '\n\n');
      clients.add(res);
      res.on('close', () => clients.delete(res));
    },
    html(source) {
      const script = '<script>new EventSource("/__podglad").onmessage = (event) => {' +
        'if (event.data !== "' + version + '") location.reload();' +
        '};</script>';
      return source.replace('</body>', script + '</body>');
    }
  };
}
