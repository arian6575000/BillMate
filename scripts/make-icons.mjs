// BillMate icon set: a receipt with a check mark. Run: node scripts/make-icons.mjs  (needs `sharp`: npm i --no-save sharp)
import fs from 'node:fs';
import sharp from 'sharp';

fs.mkdirSync('assets', { recursive: true });
const S = 1024;
const defs = '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7A6CFF"/><stop offset="0.55" stop-color="#5546E8"/><stop offset="1" stop-color="#2B1F94"/></linearGradient></defs>';
const mark = (paper, ink, badge, scale = 1) => `<g transform="translate(512 512) scale(${scale}) translate(-512 -512)">
  <path d="M 322 262 q 0 -42 42 -42 h 296 q 42 0 42 42 v 540 l -63 -42 -63 42 -64 -42 -63 42 -64 -42 -63 42 Z" fill="${paper}"/>
  <g stroke="${ink}" stroke-width="34" stroke-linecap="round"><path d="M 404 344 H 620"/><path d="M 404 444 H 620"/><path d="M 404 544 H 500"/></g>
  <circle cx="662" cy="660" r="118" fill="${badge}"/>
  <path d="M 610 662 l 38 38 70 -76" fill="none" stroke="${ink}" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>
</g>`;
const svg = (body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}">${defs}${body}</svg>`);
const out = (name, body, size = S) => sharp(svg(body)).resize(size, size).png().toFile(`assets/${name}`);
const color = mark('#fff', '#3F31C6', '#FFB020', 1.05);
const jobs = {
  'icon.png': `<rect width="${S}" height="${S}" fill="url(#g)"/>${color}`,
  'splash-icon.png': `<rect x="112" y="112" width="800" height="800" rx="200" fill="url(#g)"/>${mark('#fff', '#3F31C6', '#FFB020', 0.82)}`,
  'android-icon-foreground.png': mark('#fff', '#3F31C6', '#FFB020', 0.85),
  'android-icon-background.png': `<rect width="${S}" height="${S}" fill="url(#g)"/>`,
  'android-icon-monochrome.png': `<mask id="m"><rect width="${S}" height="${S}" fill="#000"/>${mark('#fff', '#000', '#fff', 0.85)}</mask><rect width="${S}" height="${S}" fill="#000" mask="url(#m)"/>`,
};
for (const [n, b] of Object.entries(jobs)) await out(n, b);
await out('favicon.png', jobs['icon.png'], 48);
console.log('icons ready');
