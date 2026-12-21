// UI strings for the four cut/DXF tools. en is the source; other locales are
// adapted per language (units and machine vocabulary differ, e.g. DE Plotter).
const en={
  step1:'Add your file',step2:'Set up the layers',step3:'Check and download',
  dropImage:'Drop an image here, or click to browse',dropImageSvg:'Drop an image or SVG here, or click to browse',
  dropSvg:'Drop SVG files here, or click to browse',paste:'or paste with Ctrl+V — nothing is uploaded',
  choose:'Choose file',sample:'No file?',trySample:'Try the sample',
  colors:'Colours / layers',threshold:'Threshold',smoothing:'Smoothing',despeckle:'Remove specks',
  removeBg:'Remove background',removeBgSub:'Clear a white backdrop before tracing',
  layerMode:'Layer style',stacked:'Stacked',knockout:'Knockout',sliced:'Sliced',
  colorMode:'Colour layers',monoMode:'Mono (threshold)',
  width:'Finished width',height:'Height',unit:'Unit',regMarks:'Registration marks',regMarksSub:'Alignment squares on every layer',
  machine:'Machine',machineJoy:'Cricut Joy',machineExplore:'Cricut Explore',machineMaker:'Cricut Maker',machineCustom:'Other / custom',
  dpi:'Source DPI',dpiNote:'Only used when the SVG size has no unit',
  pasteCode:'Or paste SVG code',pastePlaceholder:'<svg …>…</svg>',loadCode:'Load pasted SVG',
  downloadSvg:'Download layered SVG',downloadDxf:'Download DXF',downloadZip:'Download ZIP (all layers)',
  downloadBatch:'Download batch ZIP',layers:'Layers',layer:'Layer',paths:'Paths',nodes:'Nodes',
  preflight:'Cut-readiness check',openPaths:'Open paths',duplicates:'Duplicate paths',tinyShapes:'Tiny shapes (<1 mm)',
  smallest:'Smallest feature',ready:'Ready to cut',checkWarn:'Check the warnings below',
  role:'Role',cut:'Cut',engrave:'Engrave',score:'Score',
  weedOk:'Weed check passed at this size',weedTiny:'{n} tiny piece(s) under 1.6 mm — they may lift while weeding. Fix: enlarge the design, raise Remove specks, or delete those pieces in Design Space.',
  weedThin:'{n} thin line(s) under 0.8 mm at this size — they can tear. Fix: enlarge, thicken the artwork, or use a bolder font.',
  pathWarn:'{n} paths — Design Space can refuse very complex files (around 5,000 paths). Fix: fewer colours, more smoothing, more speck removal.',
  matWarn:'Wider than this machine cuts in one pass ({max}). Fix: shrink the width or split the design.',
  textWarn:'{n} text element(s) skipped — convert text to outlines/paths in your editor first.',
  clipWarn:'Clipping/masks are not applied — clipped shapes export whole.',
  imageWarn:'{n} embedded image(s) skipped — trace them first with the PNG to DXF tool.',
  batchNote:'Drop several files to convert them all into one ZIP.',
  filesReady:'{n} files ready',processing:'Working…',noFile:'Add a file or try the sample',
  perLayerSvg:'SVG',perLayerDxf:'DXF',showLayer:'Show or hide layer',
  sizeNote:'Exact size is written into the file',preview:'Preview',
  openWarn:'{n} open path(s) — cutters may not close these shapes.',
  dupWarn:'{n} duplicate path(s) — the machine would cut the same line twice.',
  tinyWarn:'{n} shape(s) under 1 mm at this size — they may be lost in weeding or engraving.',
};
const out={en};
try{const fs=require('fs'),path=require('path');
for(const f of fs.readdirSync(__dirname).filter(f=>/^cut-ui-\w\w\.js$/.test(f)))out[f.slice(7,9)]=require(path.join(__dirname,f));
}catch(e){}
module.exports=out;
