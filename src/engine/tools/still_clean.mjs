// foto (engine v3.7): one clean still (no captions, no overlay) - e.g. a photo print a story shows later.
// usage: node still_clean.mjs <bundleDir> <out.jpg> <frame> [scale]
import {renderStill, selectComposition} from '@remotion/renderer';
const [serveUrl, out, frame, sc] = process.argv.slice(2);
const inputProps = {caps: false, overlay: false};
const opts = {chromiumOptions: {gl: 'swangle'}, timeoutInMilliseconds: 600000};
const composition = await selectComposition({serveUrl, id: 'Video', inputProps, ...opts});
await renderStill({composition, serveUrl, output: out, frame: +frame, imageFormat: 'jpeg', jpegQuality: 90, scale: +(sc || 0.6), inputProps, ...opts});
console.log('still', out);
