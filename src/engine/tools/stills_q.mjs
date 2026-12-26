// usage: node stills.mjs <bundleDir> <outDir> <frames comma> [scale]
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path'; import fs from 'fs';
const [serveUrl, out, frames, sc] = process.argv.slice(2);
fs.mkdirSync(out, {recursive: true});
const opts = {browserExecutable: '/usr/bin/google-chrome', chromiumOptions: {gl: 'swangle'}, timeoutInMilliseconds: 600000};
const composition = await selectComposition({serveUrl, id: 'Video', ...opts});
for (const f of frames.split(',').map(Number)) {
  const t = Date.now();
  await renderStill({composition, serveUrl, output: path.join(out, `f${String(f).padStart(4, '0')}.jpg`), frame: f, imageFormat: 'jpeg', jpegQuality: 88, scale: +(sc || 0.5), ...opts});
  console.log('frame', f, ((Date.now() - t) / 1000).toFixed(1) + 's');
}
