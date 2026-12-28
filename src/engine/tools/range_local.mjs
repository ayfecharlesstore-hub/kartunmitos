// contiguous frames in one page (much faster than stills): node range_local.mjs <bundle> <outDir> <a-b,c-d,...> [scale]
import {renderFrames, selectComposition, openBrowser} from '@remotion/renderer';
import path from 'path'; import fs from 'fs';
const [serveUrl, out, ranges, sc] = process.argv.slice(2);
fs.mkdirSync(out, {recursive: true});
const opts = {chromiumOptions: {gl: 'swangle'}, timeoutInMilliseconds: 600000};
const b = await openBrowser('chrome', {chromiumOptions: opts.chromiumOptions});
const composition = await selectComposition({serveUrl, id: process.env.ID || 'Video', puppeteerInstance: b, ...opts});
{ const r = ranges.split(',').map((x) => x.split('-').map(Number)).map(([a, z]) => [a, z ?? a]);
  const t = Date.now();
  await renderFrames({composition, serveUrl, outputDir: null, inputProps: {}, frameRange: r, imageFormat: 'jpeg', jpegQuality: 90, scale: +(sc || 0.4), concurrency: 1, puppeteerInstance: b, muted: true, onStart: () => {}, onFrameUpdate: () => {},
    onFrameBuffer: (buf, f) => fs.writeFileSync(path.join(out, `f${String(f).padStart(4, '0')}.jpg`), buf), ...opts});
  console.log('done', r.length, 'ranges', ((Date.now() - t) / 1000).toFixed(1) + 's');
}
await b.close({silent: true});
