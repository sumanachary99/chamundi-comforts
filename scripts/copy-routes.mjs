// GitHub Pages only serves files that exist. Give every page its own copy of
// index.html so a direct visit to /contact (or a refresh there) loads with a
// normal 200 instead of going through the 404 fallback.
import { cpSync, mkdirSync } from 'node:fs';

for (const route of ['rooms', 'explore', 'gallery', 'contact']) {
  mkdirSync(`dist/${route}`, { recursive: true });
  cpSync('dist/index.html', `dist/${route}/index.html`);
}
