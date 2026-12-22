// Functional tests for the cut/DXF engine (public/assets/cutcore.js).
// Run: node scripts/test-cutcore.mjs
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
require('../public/assets/cutcore.js');
const C = globalThis.CutCore;
let fail = 0;
const ok = (name, cond, extra = '') => { console.log((cond ? 'PASS' : 'FAIL') + ' ' + name + (extra ? ' — ' + extra : '')); if (!cond) fail++; };

// synthetic image: white bg, red disc, blue rect, tiny black dot
const w = 200, h = 150, d = new Uint8ClampedArray(w * h * 4);
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
  const i = (y * w + x) * 4; let c = [255, 255, 255];
  if (Math.hypot(x - 70, y - 75) < 45) c = [220, 30, 40];
  if (x > 120 && x < 180 && y > 40 && y < 110) c = [30, 80, 220];
  if (Math.hypot(x - 160, y - 125) < 3) c = [0, 0, 0];
  d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255;
}
const knock = C.traceImage(d, w, h, { colors: 4, rmbg: true, speckle: 8, eps: 1, smooth: .5, stacked: false });
ok('knockout trace finds 3 colour layers', knock.layers.length === 3, knock.layers.map(l => l.hex).join(' '));
ok('knockout layers have closed loops', knock.layers.every(l => l.loops.length >= 1 && l.nodes >= 4));
const stacked = C.traceImage(d, w, h, { colors: 4, rmbg: true, speckle: 8, eps: 1, smooth: .5, stacked: true });
ok('stacked base layer covers silhouette', stacked.layers[0].loops.length >= 2, 'loops=' + stacked.layers[0].loops.length);
const mono = C.traceImage(d, w, h, { mode: 'mono', thresh: 150, rmbg: false, speckle: 4, eps: 1, smooth: .5 });
ok('mono trace 1 layer', mono.layers.length === 1);
const svg = C.layeredSvg(knock.layers, w, h, { widthMm: 100, regMarks: true });
ok('layered SVG width 100mm + reg marks', svg.includes('width="100mm"') && svg.includes('registration-marks') && (svg.match(/<g id="layer-/g) || []).length === 3);
const one = C.layeredSvg(knock.layers, w, h, { widthMm: 100, only: 1 });
ok('per-layer SVG single group', (one.match(/<g id="layer-/g) || []).length === 1);

// SVG parse: 100x50mm plate, use holes, open + duplicate paths, text
const src = `<svg xmlns="http://www.w3.org/2000/svg" width="100mm" height="50mm" viewBox="0 0 100 50">
<defs><circle id="hole" cx="0" cy="0" r="5" fill="#ff0000"/></defs>
<g id="cut"><rect x="0" y="0" width="100" height="50" fill="#0000ff"/>
<use href="#hole" x="20" y="25"/><use href="#hole" x="80" y="25"/>
<path d="M10 40 L90 40" stroke="#00ff00" fill="none"/>
<path d="M10 45 L90 45" stroke="#00ff00" fill="none"/>
<path d="M10 45 L90 45" stroke="#00ff00" fill="none"/></g>
<text x="5" y="5">Hi</text></svg>`;
const p = C.parseSvg(src);
ok('parse shapes (rect+2 use+3 lines)', p.shapes.length === 6, 'shapes=' + p.shapes.length);
ok('defs not emitted as shape, extents exact', p.extents.minX === 0 && p.extents.maxX === 100 && p.extents.maxY === 50);
ok('warnings text/use', p.warnings.text === 1 && p.warnings.use === 2);
const layers = C.shapesToLayers(p.shapes);
const pf = C.preflight(layers, 1);
ok('preflight open=3 duplicates=1', pf.open === 3 && pf.duplicates === 1, JSON.stringify(pf));
const dxf = C.dxfWrite(C.scaleLayers(layers, 100, 50, 100), { unit: 'mm' });
ok('DXF $INSUNITS mm', /\$INSUNITS\n70\n4/.test(dxf));
ok('DXF entities = shapes', (dxf.match(/\nPOLYLINE\n/g) || []).length === 6);
ok('DXF extents 100x50', dxf.includes('$EXTMAX\n10\n100') && dxf.includes('20\n0'));
// exact-size scaling: 960px at 96dpi = 254mm
ok('960px@96dpi = 254mm', Math.abs(C.lengthToMm({ v: 960, unit: 'px' }, 96) - 254) < 1e-9);
ok('960px@72dpi = 338.67mm', Math.abs(C.lengthToMm({ v: 960, unit: 'px' }, 72) - 338.6667) < 0.01);
// curve flattening + transforms + arc
const p2 = C.parseSvg('<svg viewBox="0 0 10 10"><g transform="translate(5 5) scale(2)"><path d="M0 0 C1 2 3 2 4 0 A2 2 0 0 1 8 0 Z" fill="#123456"/></g></svg>');
ok('transform+curve+arc flattened', p2.shapes.length === 1 && p2.shapes[0].closed && p2.shapes[0].pts.length > 10,
  'pts=' + (p2.shapes[0] || {}).pts?.length + ' maxX=' + p2.extents.maxX);
// ZIP store + CRC
const zip = C.zipStore([{ name: 'a.svg', data: svg }, { name: 'b/c.dxf', data: dxf }]);
ok('ZIP signatures', zip[0] === 0x50 && zip[1] === 0x4B && zip.length > dxf.length);
ok('CRC32 known value', C.crc32(new TextEncoder().encode('123456789')) === 0xCBF43926);
// PNG->DXF roles in layer names
const roleLayers = knock.layers.map((l, i) => ({ ...l, name: 'layer-' + (i + 1), role: ['cut', 'engrave', 'score'][i] }));
const rdxf = C.dxfWrite(C.scaleLayers(roleLayers, w, h, 200), { unit: 'mm' });
ok('DXF role layer names', rdxf.includes('layer-1-cut') && rdxf.includes('layer-2-engrave') && rdxf.includes('layer-3-score'));
// bulk helpers: collision names, weed stats, batch ZIP assembly + report
ok('uniqueBaseNames collisions', JSON.stringify(C.uniqueBaseNames(['logo','Logo','logo','a/b',''])) ===
  JSON.stringify(['logo','Logo-2','logo-3','a-b','design']));
const weed = C.weedStats(knock.layers, 50 / w);
ok('weedStats counts tiny dot', weed.tiny >= 1, JSON.stringify(weed));
const pfB = C.preflight(knock.layers, 100 / w);
const bulkItems = [
  { name: 'logo.png', base: 'logo', layers: knock.layers, srcW: w, srcH: h, status: 'ready', pf: pfB, warnings: ['tiny pieces'] },
  { name: 'logo.jpg', base: 'logo-2', layers: knock.layers, srcW: w, srcH: h, status: 'ready', pf: pfB, warnings: [] },
  { name: 'old.svg', base: 'old', status: 'skipped', reason: 'SVG input skipped' },
  { name: 'broken.png', base: 'broken', status: 'failed', reason: 'decode failed' },
];
const bf = C.bulkFiles(bulkItems, { widthMm: 100, regMarks: true });
const names = bf.map(f => f.name);
ok('bulk folder per design', names.includes('logo/logo.svg') && names.includes('logo/logo-layered.svg') &&
  names.includes('logo/logo.dxf') && names.includes('logo-2/logo-2-layer-1.svg') &&
  names.includes('logo-2/logo-2-layer-1.dxf'));
ok('bulk skips failed/skipped folders', !names.some(n => n.startsWith('old/') || n.startsWith('broken/')));
const report = bf.find(f => f.name === '_report.txt').data;
ok('bulk report rename map + reasons', report.includes('logo.jpg -> folder "logo-2" (renamed') &&
  report.includes('old.svg — skipped: SVG input skipped') && report.includes('broken.png — failed: decode failed') &&
  report.includes('warning: tiny pieces'));
const bzip = C.zipStore(bf);
ok('bulk ZIP signatures', bzip[0] === 0x50 && bzip[1] === 0x4B && bzip.length > 1000);

// stencil: ring (letter O) mask -> 1 island, bridge removes it
const sw=120,sh=120,sd=new Uint8ClampedArray(sw*sh*4);
for(let y=0;y<sh;y++)for(let x=0;x<sw;x++){const i=(y*sw+x)*4;const r=Math.hypot(x-60,y-60);
  const c=(r<45&&r>25)?0:255;sd[i]=sd[i+1]=sd[i+2]=c;sd[i+3]=255;}
const smask=C.stencilMask(sd,sw,sh,{thresh:150});
ok('stencil mask ring islands=1',C.countIslands(smask,sw,sh)===1);
const bridged=C.bridgeIslands(smask,sw,sh,5);
ok('bridge connects island',bridged.islandsBefore===1&&bridged.islandsAfter===0&&bridged.bridges===1);
const inv=C.stencilMask(sd,sw,sh,{thresh:150,invert:true});
ok('stencil invert flips',inv[0]===1&&smask[0]===0);
// counters: O traced mono has 1 counter
const oTrace=C.traceImage(sd,sw,sh,{mode:'mono',thresh:150,ink:'#111111',speckle:4,eps:1,smooth:.5});
ok('countCounters O=1',C.countCounters(oTrace.layers)===1,'layers '+oTrace.layers.length);
// tiling: 400x300mm on A4 overlaps into multiple tiles, exact plan
const plan=C.tilePlan(400,300,'a4',10);
ok('tilePlan A4 multi',plan.cols===3&&plan.rows===2&&plan.tiles.length===6,plan.cols+'x'+plan.rows);
const plan1=C.tilePlan(150,100,'letter',10);
ok('tilePlan letter single',plan1.tiles.length===1);
// pdf: header, pages, check bar text
const fakeJpeg=new Uint8Array([0xFF,0xD8,0xFF,0xD9]);
const {pdf}=C.pdfTiled(fakeJpeg,10,10,400,300,'a4');
const pdfText=new TextDecoder('latin1').decode(pdf);
ok('pdfTiled header+pages+bar',pdfText.startsWith('%PDF-1.4')&&pdfText.includes('/Count 6')&&pdfText.includes('50 mm check bar')&&pdfText.includes('%%EOF'));

console.log(fail ? `\n${fail} FAILURES` : '\nALL PASS');
process.exit(fail ? 1 : 0);
