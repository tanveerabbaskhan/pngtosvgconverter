// Visual + semantic directory ("Every free converter and SVG tool")
const {all,main,raster,exportPages,util}=require('./pages');
const translations=require('./tool-translations');
const NMN=require('./i18n/tool-names');const nameCache={};const names=new Proxy({},{get:(_,loc)=>nameCache[loc]||(nameCache[loc]=NMN.names(loc))});
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const DOMAIN='https://pngtosvgconverter.com';
const uniq=(svg,k)=>svg.replace(/\bid="([^"]+)"/g,`id="${k}$1"`).replace(/url\(#([^)]+)\)/g,`url(#${k}$1)`);

const BLURB={
 '':'Trace any PNG into clean, scalable SVG with a live preview.',
 'jpg-to-svg-converter':'Re-draw JPEG art as vectors after cleaning compression noise.',
 'webp-to-svg-converter':'Convert WebP graphics and stickers with transparency kept.',
 'gif-to-svg-converter':'Turn a GIF frame into flat-color vector layers.',
 'bmp-to-svg-converter':'Shrink huge bitmaps into sharp, tiny vector shapes.',
 'avif-to-svg-converter':'Vectorize modern AVIF images right in your browser.',
 'ico-to-svg-converter':'Rescue favicons and icons as scalable vectors.',
 'image-to-svg-converter':'Any raster format in, clean SVG out.',
 'logo-to-svg-converter':'Rebuild a logo with sharp corners and true curves.',
 'sketch-to-svg-converter':'Pencil sketches to clean, transparent line work.',
 'drawing-to-svg-converter':'Inked drawings to editable outline and fill layers.',
 'icon-to-svg-converter':'One scalable SVG instead of a set of PNG sizes.',
 'signature-to-svg-converter':'Signatures as a smooth, transparent vector stroke.',
 'scanned-image-to-svg-converter':'Clean scanner noise and trace the page as shapes.',
 'clipart-to-svg-converter':'Layered vector clipart with clean outlines.',
 'black-and-white-image-to-svg-converter':'Two-tone vectors for stamps, stencils and cutters.',
 'color-image-to-svg-converter':'Up to 64 stacked color layers from any picture.',
 'line-art-to-svg-converter':'Hairline strokes kept intact as single-color vector.',
 'pixel-art-to-svg-converter':'Perfect square pixels as tiny, crisp rectangles.',
 'transparent-image-to-svg-converter':'Respects alpha, so there is no background box.',
 'outline-image-to-svg-converter':'Stroke-only outlines for laser and vinyl cutting.',
 'monochrome-image-to-svg-converter':'One ink color on a transparent background.',
 'hand-drawing-to-svg-converter':'Smooth pen wobble into clean, flowing curves.',
 'photo-to-vector-converter':'Stylised, posterized vector art from photographs.',
 'raster-to-vector-converter':'Rebuild blurry pixels as sharp, scalable shapes.',
 'bulk-png-to-svg':'Many images to SVG in one batch, with a per-file report and ZIP folders.',
 'layered-svg-maker':'Colour layers for vinyl and paper, stacked or knockout, with batch ZIP.',
 'png-to-svg-for-cricut':'Layered cut files sized for Cricut, with a weedability check.',
 'png-to-dxf-converter':'Closed DXF outlines at exact size for Silhouette, laser and CNC.',
 'svg-to-dxf-converter':'SVG to DXF with exact size, layers and units declared.',
 'text-to-svg-converter':'Type words, weld letters, download SVG paths, DXF and PNG at exact size.',
 'image-to-stencil-generator':'Photo to bridged stencil with SVG, DXF and tiled print PDF.',
 'svg-to-png-converter':'Render SVG to a lossless PNG at any scale.',
 'svg-to-jpg-converter':'Export SVG as a compact JPG with adjustable quality.',
 'svg-to-webp-converter':'Compact WebP export with optional transparency.',
 'svg-to-pdf-converter':'Place SVG artwork on an A4, Letter or fit-size PDF.',
 'svg-to-ico-converter':'Pack several icon sizes into one favicon.ico.',
 'svg-compressor':'Shrink SVG files aggressively and see the gzip size.',
 'svg-optimizer':'Safe cleanup that keeps the artwork identical.',
 'svg-resizer':'Change SVG width and height without any quality loss.',
 'svg-cropper':'Crop the visible area with a draggable box.',
 'svg-color-changer':'Recolor fills, strokes and gradients, or shift the hue.',
 'svg-background-remover':'Detect and delete full-canvas background shapes.',
 'svg-viewer':'Zoom, pan and inspect what is inside any SVG.',
 'svg-to-base64-converter':'Encode SVG as Base64 for CSS, HTML or JSON.',
 'svg-code-formatter':'Pretty-print minified SVG with your indentation.',
 'svg-minifier':'Lossless whitespace and comment removal.',
 'svg-metadata-remover':'Strip hidden author, editor and file-path data.',
 'svg-validator':'Check an SVG for errors, warnings and a score.',
 'svg-to-data-uri-converter':'Compact URL-encoded data: URIs for CSS and HTML.'
};
const hueOf=p=>p.hue;
const ICONS=['<path d="M3 17l5-6 4 4 3-3 6 5"/><circle cx="8" cy="7" r="2"/><rect x="3" y="3" width="18" height="18" rx="3"/>','<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 12h8m-3-3 3 3-3 3"/>','<path d="m14.7 6.3 3 3-9.4 9.4H5.3v-3z"/><path d="m13 8 3 3"/>'];
const GROUP_META=[{key:'raster',id:'dx-raster',list:()=>[main,...raster]},{key:'export',id:'dx-export',list:()=>exportPages},{key:'util',id:'dx-util',list:()=>util}];
const fill=(s,o)=>String(s).replace(/\{(\w+)\}/g,(m,k)=>o[k]!==undefined?o[k]:m);
let n=0;
const GUIDE_HEADING={en:'Guides',hi:'गाइड',es:'Guías',ru:'Руководства',fr:'Guides',de:'Anleitungen',it:'Guide',pt:'Guias',ja:'ガイド',ko:'가이드',ms:'Panduan',pl:'Poradniki',id:'Panduan',ar:'أدلة',bg:'Ръководства',tr:'Rehberler',sv:'Guider'};
const RELATED_HEADING={en:'Related tools',hi:'संबंधित टूल',es:'Herramientas relacionadas',ru:'Похожие инструменты',fr:'Outils associés',de:'Ähnliche Tools',it:'Strumenti correlati',pt:'Ferramentas relacionadas',ja:'関連ツール',ko:'관련 도구',ms:'Alat berkaitan',pl:'Podobne narzędzia',id:'Alat terkait',ar:'أدوات ذات صلة',bg:'Подобни инструменти',tr:'İlgili araçlar',sv:'Relaterade verktyg'};
const SEE_ALL={en:'See all {n} tools',hi:'सभी {n} टूल देखें',es:'Ver las {n} herramientas',ru:'Все инструменты: {n}',fr:'Voir les {n} outils',de:'Alle {n} Tools ansehen',it:'Vedi tutti gli {n} strumenti',pt:'Ver todas as {n} ferramentas',ja:'全{n}ツールを見る',ko:'전체 {n}개 도구 보기',ms:'Lihat semua {n} alat',pl:'Zobacz wszystkie narzędzia ({n})',id:'Lihat semua {n} alat',ar:'عرض كل الأدوات ({n})',bg:'Вижте всички {n} инструмента',tr:'{n} aracın tümünü gör',sv:'Se alla {n} verktyg'};
// AIRF T3: contextual guide picks per tool. Each tool links the guides that
// solve its user's next problem instead of one generic 3-guide block.
// Only convert/compare/nodes exist outside English; other locales fall back
// to those three, in the order that fits the tool best.
const GUIDE_META={
 convert:['guides/how-to-convert-png-to-svg',258],compare:['compare/png-vs-svg',172],
 nodes:['guides/how-to-reduce-svg-nodes',140],logoSettings:['guides/logo-to-svg-settings',250],
 cricutPrep:['guides/cricut-cut-file-prep',150],fileSize:['guides/make-svg-file-smaller',190],
 transparent:['guides/transparent-background-tracing',194],photoLimits:['guides/photo-to-vector-limits',352],
 blurrySvg:['guides/why-svg-blurry-after-conversion',30],cricut5000:['guides/cricut-file-too-large-5000-paths',12],
 whiteBox:['guides/svg-white-box-background',200]};
const GUIDE_PICKS={
 'logo-to-svg-converter':['logoSettings','blurrySvg','convert'],
 'icon-to-svg-converter':['logoSettings','fileSize','convert'],
 'ico-to-svg-converter':['logoSettings','fileSize','convert'],
 'signature-to-svg-converter':['transparent','convert','blurrySvg'],
 'scanned-image-to-svg-converter':['transparent','convert','blurrySvg'],
 'transparent-image-to-svg-converter':['whiteBox','transparent','convert'],
 'photo-to-vector-converter':['photoLimits','convert','fileSize'],
 'color-image-to-svg-converter':['convert','photoLimits','compare'],
 'outline-image-to-svg-converter':['cricutPrep','nodes','convert'],
 'black-and-white-image-to-svg-converter':['cricutPrep','transparent','convert'],
 'monochrome-image-to-svg-converter':['cricutPrep','transparent','convert'],
 'sketch-to-svg-converter':['convert','transparent','nodes'],
 'drawing-to-svg-converter':['convert','nodes','transparent'],
 'hand-drawing-to-svg-converter':['convert','transparent','nodes'],
 'line-art-to-svg-converter':['convert','cricutPrep','nodes'],
 'pixel-art-to-svg-converter':['compare','convert','fileSize'],
 'layered-svg-maker':['cricut5000','cricutPrep','nodes'],
 'png-to-svg-for-cricut':['cricut5000','cricutPrep','nodes'],
 'png-to-dxf-converter':['cricutPrep','cricut5000','nodes'],
 'svg-to-dxf-converter':['cricutPrep','cricut5000','nodes'],
 'bulk-png-to-svg':['nodes','cricut5000','fileSize'],
 'text-to-svg-converter':['cricutPrep','logoSettings','nodes'],
 'image-to-stencil-generator':['cricutPrep','transparent','nodes'],
 'svg-to-png-converter':['compare','fileSize','blurrySvg'],
 'svg-to-jpg-converter':['compare','fileSize','blurrySvg'],
 'svg-to-webp-converter':['compare','fileSize','blurrySvg'],
 'svg-to-pdf-converter':['compare','logoSettings','fileSize'],
 'svg-to-ico-converter':['logoSettings','fileSize','compare'],
 'svg-compressor':['fileSize','nodes','convert'],
 'svg-optimizer':['fileSize','nodes','convert'],
 'svg-minifier':['fileSize','nodes','convert'],
 'svg-resizer':['blurrySvg','compare','fileSize'],
 'svg-cropper':['whiteBox','blurrySvg','compare'],
 'svg-color-changer':['logoSettings','transparent','convert'],
 'svg-background-remover':['whiteBox','transparent','convert'],
 'svg-viewer':['blurrySvg','whiteBox','nodes'],
 'svg-to-base64-converter':['fileSize','compare','convert'],
 'svg-to-data-uri-converter':['fileSize','compare','convert'],
 'svg-code-formatter':['nodes','fileSize','convert'],
 'svg-metadata-remover':['fileSize','logoSettings','convert'],
 'svg-validator':['blurrySvg','whiteBox','fileSize']};
const GUIDE_DEFAULT={raster:['convert','blurrySvg','compare'],export:['compare','fileSize','convert'],util:['fileSize','nodes','convert']};
function guideCards(locale,cur){
  let data;
  if(locale==='en')data=Object.assign({},require('./guides/en'),require('./guides/en-extra'));
  else{try{data=require('./guides/'+locale)}catch(e){data=require('./guides/en')}}
  const pre=locale==='en'?'':'/'+locale;
  const wanted=(cur&&GUIDE_PICKS[cur.slug])||(cur&&GUIDE_DEFAULT[cur.group])||['convert','compare','nodes'];
  const keys=[];
  for(const k of [...wanted,'convert','compare','nodes'])if(data[k]&&!keys.includes(k)&&keys.length<3)keys.push(k);
  return keys.map(k=>({title:locale==='en'?data[k].title:data[k].crumb,blurb:data[k].lead,href:pre+'/'+GUIDE_META[k][0]+'/',hue:GUIDE_META[k][1]}));
}
function data(cur,base,T,showBlurb,locale='en'){
  const total=1+raster.length+exportPages.length+util.length;
  const item=(gm,g,p)=>{
    const isCur=!!(cur&&p===cur),title=names[locale]?.[p.slug||'']||p.kw,blurb=showBlurb?(BLURB[p.slug||'']||''):'';
    const translated=!p.main&&translations.get(locale,p.slug);
    const href=p.main?(locale==='en'?'/':'/'+locale+'/'):translated?'/'+locale+'/'+p.slug+'/':base+p.slug+'/';
    return {key:gm.key,kind:g[0],title,blurb,hue:p.hue,href,hreflang:(translated||p.main)?locale:'en',cur:isCur,search:(title+' '+p.kw+' '+blurb).toLowerCase()};
  };
  // AIRF T3: tool pages show related tools from their own group (12, rotated
  // from the current tool so every tool is linked from its neighbours)
  // instead of repeating the full 50-tool directory on all 833 tool pages.
  // The homepage keeps the full searchable directory, and every tool stays
  // linked from the homepage directory, the HTML sitemap and the XML sitemap.
  if(cur){
    const gi=GROUP_META.findIndex(gm=>gm.key===cur.group),gm=GROUP_META[gi],g=T.dir.groups[gi];
    const list=gm.list(),at=list.indexOf(cur);
    const related=list.filter(p=>p!==cur);
    const start=at<0?0:at%related.length;
    const picked=[...related.slice(start),...related.slice(0,start)].slice(0,12);
    const groups=[{key:gm.key,id:gm.id,title:g[0],desc:g[1],count:picked.length,icon:ICONS[gi],items:picked.map(p=>item(gm,g,p))}];
    return {total,related:true,heading:RELATED_HEADING[locale]||RELATED_HEADING.en,eyebrow:g[0],
      allHref:(locale==='en'?'/':'/'+locale+'/')+'#all',allLabel:fill(SEE_ALL[locale]||SEE_ALL.en,{n:total}),
      groups,d:T.dir,lead:g[1],guides:guideCards(locale,cur),guidesHeading:GUIDE_HEADING[locale]||'Guides'};
  }
  const groups=GROUP_META.map((gm,gi)=>{
    const list=gm.list(),g=T.dir.groups[gi];
    return {key:gm.key,id:gm.id,title:g[0],desc:g[1],count:list.length,icon:ICONS[gi],items:list.map(p=>item(gm,g,p))};
  });
  return {total,groups,d:T.dir,lead:fill(T.dir.lead,{n:total}),guides:guideCards(locale),guidesHeading:GUIDE_HEADING[locale]||'Guides'};
}
function itemList(){
  const items=[main,...raster,...exportPages,...util];
  return {"@type":"ItemList","@id":DOMAIN+"/#directory",name:"Every free converter and SVG tool",numberOfItems:items.length,itemListElement:items.map((p,i)=>({"@type":"ListItem",position:i+1,name:p.kw,url:DOMAIN+'/'+(p.slug?p.slug+'/':'')}))};
}
module.exports={data,itemList};
