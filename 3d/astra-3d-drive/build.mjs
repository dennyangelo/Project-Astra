// Bundles Astra Drive into dist/ (drive.html + drive.js + maplibre-gl.css) and, with --install,
// copies it into Astra's assets (android/astra-launcher/src/main/assets/astra3d/drive/).
import { build } from 'esbuild';
import { copyFileSync, mkdirSync, cpSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const dev = process.argv.includes('--dev');
mkdirSync(join(here, 'dist'), { recursive: true });
await build({
  entryPoints: [join(here, 'src/drive.ts')],
  bundle: true,
  minify: !dev,
  sourcemap: dev ? 'inline' : false,
  format: 'iife',
  target: 'chrome80',
  outfile: join(here, 'dist/drive.js'),
  // the car comes from the 3D Nav repo next door, which has no node_modules of its own
  nodePaths: [join(here, 'node_modules')],
  logLevel: 'info',
});
copyFileSync(join(here, 'drive.html'), join(here, 'dist/drive.html'));
copyFileSync(join(here, 'node_modules/maplibre-gl/dist/maplibre-gl.css'), join(here, 'dist/maplibre-gl.css'));
if (process.argv.includes('--install')) {
  const dst = resolve(here, '../../android/astra-launcher/src/main/assets/astra3d/drive');
  mkdirSync(dst, { recursive: true });
  cpSync(join(here, 'dist'), dst, { recursive: true });
  console.log('installed into', dst);
}
