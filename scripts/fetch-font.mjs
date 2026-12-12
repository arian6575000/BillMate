// Downloads the Alvi Nastaleeq font (kept in the DarziHub repo) into assets/fonts when it is missing.
// Runs after `npm install`. It never fails the install: without the font the build fails later with a clear message.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const DEST = new URL('../assets/fonts/AlviNastaleeq.ttf', import.meta.url);
const SRC = 'https://raw.githubusercontent.com/arian6575000/DarziHub/main/Alvi%20Nastaleeq%20Regular.ttf';

if (existsSync(DEST)) process.exit(0);
try {
  const res = await fetch(SRC);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 50_000) throw new Error('downloaded file is too small to be a font');
  mkdirSync(dirname(DEST.pathname), { recursive: true });
  writeFileSync(DEST, buf);
  console.log(`Alvi Nastaleeq font saved (${buf.length} bytes).`);
} catch (e) {
  console.warn(`Could not download the Alvi Nastaleeq font (${e.message}). Copy "Alvi Nastaleeq Regular.ttf" to assets/fonts/AlviNastaleeq.ttf by hand.`);
}
