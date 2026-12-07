// Bundles Astra Drive into dist/ (drive.html + drive.js + maplibre-gl.css) and, with --install,
// copies it into Astra's assets (android/astra-launcher/src/main/assets/astra3d/drive/).
import { build } from 'esbuild';
import { copyFileSync, mkdirSync, cpSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const POLYFILLS = `(function(){
function at(n){n=Math.trunc(n)||0;if(n<0)n+=this.length;return n<0||n>=this.length?undefined:this[n];}
[Array,String,Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array].forEach(function(C){if(!C.prototype.at)Object.defineProperty(C.prototype,'at',{value:at,writable:true,configurable:true});});
if(!Object.hasOwn)Object.hasOwn=function(o,k){return Object.prototype.hasOwnProperty.call(o,k);};
if(!String.prototype.replaceAll)String.prototype.replaceAll=function(a,b){return typeof a==='string'?this.split(a).join(b):this.replace(a,b);};
if(!Promise.allSettled)Promise.allSettled=function(ps){return Promise.all(Array.from(ps,function(p){return Promise.resolve(p).then(function(v){return{status:'fulfilled',value:v};},function(e){return{status:'rejected',reason:e};});}));};
if(typeof globalThis.FinalizationRegistry!=='function')globalThis.FinalizationRegistry=function(){this.register=function(){};this.unregister=function(){return false;};};
if(typeof globalThis.WeakRef!=='function')globalThis.WeakRef=function(t){this.deref=function(){return t;};};
[typeof CanvasRenderingContext2D!=='undefined'&&CanvasRenderingContext2D,typeof OffscreenCanvasRenderingContext2D!=='undefined'&&OffscreenCanvasRenderingContext2D,typeof Path2D!=='undefined'&&Path2D].forEach(function(C){if(C&&!C.prototype.roundRect)C.prototype.roundRect=function(x,y,w,h,r){r=Array.isArray(r)?(r[0]||0):(r||0);r=Math.max(0,Math.min(r,Math.abs(w)/2,Math.abs(h)/2));this.moveTo(x+r,y);this.lineTo(x+w-r,y);this.quadraticCurveTo(x+w,y,x+w,y+r);this.lineTo(x+w,y+h-r);this.quadraticCurveTo(x+w,y+h,x+w-r,y+h);this.lineTo(x+r,y+h);this.quadraticCurveTo(x,y+h,x,y+h-r);this.lineTo(x,y+r);this.quadraticCurveTo(x,y,x+r,y);this.closePath();};});
if(typeof Element!=='undefined'&&!Element.prototype.replaceChildren)Element.prototype.replaceChildren=function(){while(this.firstChild)this.removeChild(this.firstChild);this.append.apply(this,arguments);};
if(typeof globalThis.structuredClone!=='function')globalThis.structuredClone=function(v){return JSON.parse(JSON.stringify(v));};
})();`;
const here = dirname(fileURLToPath(import.meta.url));
const dev = process.argv.includes('--dev');
mkdirSync(join(here, 'dist'), { recursive: true });
// the tile smoothing's worker, as text in drive.js (a worker made from it works from any address)
const worker = await build({
  entryPoints: [join(here, 'src/smoothWorker.ts')],
  bundle: true, minify: !dev, format: 'iife', target: 'chrome74', write: false,
  nodePaths: [join(here, 'node_modules')], logLevel: 'warning',
});
const workerJs = POLYFILLS + worker.outputFiles[0].text;
await build({
  define: { __SMOOTH_WORKER__: JSON.stringify(workerJs) },
  entryPoints: [join(here, 'src/drive.ts')],
  bundle: true,
  minify: !dev,
  sourcemap: dev ? 'inline' : false,
  format: 'iife',
  target: 'chrome74',
  outfile: join(here, 'dist/drive.js'),
  // the car comes from the 3D Nav repo next door, which has no node_modules of its own
  nodePaths: [join(here, 'node_modules')],
  logLevel: 'info',
  // older WebViews (the emulator's Android 10 image ships Chrome 74; the unit updates its own):
  // the syntax is lowered by the target above, these few newer methods are filled in here
  // kept as text too: drive.ts hands the same lines to MapLibre's worker
  banner: { js: `self.__ASTRA_POLY=${JSON.stringify(POLYFILLS)};(0,eval)(self.__ASTRA_POLY);` },
});
copyFileSync(join(here, 'drive.html'), join(here, 'dist/drive.html'));
// the map style as it was when built: the first start without any connection still has a map style
copyFileSync(join(here, 'style-dark.json'), join(here, 'dist/style-dark.json'));
copyFileSync(join(here, 'node_modules/maplibre-gl/dist/maplibre-gl.css'), join(here, 'dist/maplibre-gl.css'));
// the scenes' stage (door, belt, PDC, showcase: 3d/astra-3d-stage/src/stage.ts) with the same
// target and polyfills, straight into Astra's assets next to stage.html
if (process.argv.includes('--install')) {
  await build({
    entryPoints: [resolve(here, '../astra-3d-stage/src/stage.ts')],
    bundle: true,
    minify: !dev,
    format: 'iife',
    target: 'chrome74',
    outfile: resolve(here, '../../android/astra-launcher/src/main/assets/astra3d/stage.js'),
    nodePaths: [join(here, 'node_modules')],
    logLevel: 'info',
    banner: { js: `self.__ASTRA_POLY=${JSON.stringify(POLYFILLS)};(0,eval)(self.__ASTRA_POLY);` },
  });
}
if (process.argv.includes('--install')) {
  const dst = resolve(here, '../../android/astra-launcher/src/main/assets/astra3d/drive');
  mkdirSync(dst, { recursive: true });
  cpSync(join(here, 'dist'), dst, { recursive: true });
  console.log('installed into', dst);
}
