/* UI for layered / Cricut / DXF tools. Engine: cutcore.js (window.CutCore). */
(function(){
'use strict';
const C=window.CutCore,UI=window.CUTUI||{},PG=window.PAGE||{};
const tool=PG.tool;
const isBulk=tool==='bulk-png-to-svg';
const isText=tool==='text-to-svg-converter';
const isStencil=tool==='image-to-stencil-generator';
const $=s=>document.querySelector(s);
const fill=(s,o)=>String(s||'').replace(/\{(\w+)\}/g,(m,k)=>o&&o[k]!==undefined?o[k]:m);
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
let state={kind:null,name:'sample',srcW:0,srcH:0,layers:[],warnings:null,batch:[],img:null,svgText:null,bulkItems:[],bulkSel:-1,extraWarns:[],extraRows:[],maskCanvas:null,stencilStats:null,customFont:null};
const unitMm={mm:1,cm:10,in:25.4};
function widthMm(){const v=parseFloat($('#cutWidth').value)||0;return v*(unitMm[$('#cutUnit').value]||1)}
function setWidthMm(mm){const u=$('#cutUnit').value;$('#cutWidth').value=Math.round(mm/(unitMm[u]||1)*100)/100}
function download(name,data,type){
  const blob=data instanceof Blob?data:new Blob([data],{type:type||'application/octet-stream'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;
  document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},400);
}
const baseName=()=>state.name.replace(/\.[^.]+$/,'')||'design';

/* ---------- samples ---------- */
function sampleImage(){
  const c=document.createElement('canvas');c.width=800;c.height=600;const x=c.getContext('2d');
  x.fillStyle='#ffffff';x.fillRect(0,0,800,600);
  // layered balloon: 4 flat colours + outline + tiny star (weed-check demo)
  x.fillStyle='#e63946';x.beginPath();x.ellipse(400,270,190,220,0,0,7);x.fill();
  x.fillStyle='#f4a261';x.beginPath();x.ellipse(400,270,120,220,0,0,7);x.fill();
  x.fillStyle='#2a9d8f';x.beginPath();x.ellipse(400,270,55,220,0,0,7);x.fill();
  x.fillStyle='#264653';x.fillRect(350,505,100,55);
  x.strokeStyle='#264653';x.lineWidth=7;
  x.beginPath();x.moveTo(300,460);x.lineTo(355,505);x.moveTo(500,460);x.lineTo(445,505);x.stroke();
  x.fillStyle='#ffffff';
  const star=(cx,cy,r)=>{x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;
    x[i?'lineTo':'moveTo'](cx+rr*Math.cos(a),cy+rr*Math.sin(a))}x.closePath();x.fill()};
  star(400,240,58);star(255,150,16);
  return c;
}
const SAMPLE_SVG='<svg xmlns="http://www.w3.org/2000/svg" width="100mm" height="60mm" viewBox="0 0 100 60">'
 +'<g id="cut"><rect x="2" y="2" width="96" height="56" rx="6" fill="none" stroke="#ff0000"/>'
 +'<circle cx="25" cy="30" r="9" fill="#0000ff"/><circle cx="75" cy="30" r="9" fill="#0000ff"/></g>'
 +'<g id="engrave"><path d="M40 22 L60 22 L50 40 Z" fill="#00aa00"/></g></svg>';

/* ---------- tracing / parsing ---------- */
function traceCurrent(){
  if(isText)return renderTextTool();
  if(isStencil)return renderStencilTool();
  if(state.kind==='image'&&state.img){
    const img=state.img,maxDim=720;
    const scale=Math.min(1,maxDim/Math.max(img.width,img.height));
    const w=Math.max(8,Math.round(img.width*scale)),h=Math.max(8,Math.round(img.height*scale));
    const c=document.createElement('canvas');c.width=w;c.height=h;
    const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0,w,h);
    const data=x.getImageData(0,0,w,h).data;
    const modeEl=$('#cutMode .on');
    const smooth=(parseFloat($('#cutSmooth').value)||0)/100;
    const r=C.traceImage(data,w,h,{
      colors:parseInt($('#cutColors').value,10)||6,
      mode:modeEl?modeEl.dataset.m:'color',
      thresh:parseInt(($('#cutThresh')||{}).value,10)||150,
      rmbg:$('#cutRmbg')?$('#cutRmbg').checked:true,
      speckle:(parseFloat($('#cutSpeck').value)||0)*scale*scale*.6+2,
      eps:0.35+smooth*1.8,smooth,
      stacked:!$('#cutStack')||$('#cutStack .on').dataset.s==='stacked',
    });
    state.srcW=w;state.srcH=h;state.layers=r.layers;state.warnings=null;
    state.layers.forEach((l,i)=>{l.name='layer-'+(i+1);l.role=l.role||'cut'});
  }else if(state.kind==='svg'&&state.svgText){
    const p=C.parseSvg(state.svgText,{tol:0.2});
    state.warnings=p.warnings;
    const vb=p.viewBox;
    if(vb&&vb.length===4){state.srcW=vb[2];state.srcH=vb[3];
      // shift shapes so viewBox origin is 0,0
      if(vb[0]||vb[1])for(const s of p.shapes)s.pts=s.pts.map(q=>[q[0]-vb[0],q[1]-vb[1]]);
    }else if(p.extents){state.srcW=p.extents.maxX-p.extents.minX;state.srcH=p.extents.maxY-p.extents.minY;
      for(const s of p.shapes)s.pts=s.pts.map(q=>[q[0]-p.extents.minX,q[1]-p.extents.minY]);
    }
    state.layers=C.shapesToLayers(p.shapes);
    // merge near-identical colours down to the slider count (SVG repair route)
    const maxLayers=parseInt(($('#cutColors')||{}).value,10)||0;
    if(tool==='layered-svg-maker'&&maxLayers&&state.layers.length>maxLayers){
      const dist=(a,b)=>{const A=C.hexToRgb(a.hex)||[0,0,0],B=C.hexToRgb(b.hex)||[0,0,0];
        return (A[0]-B[0])**2+(A[1]-B[1])**2+(A[2]-B[2])**2};
      while(state.layers.length>maxLayers){
        let bi=-1,bj=-1,bd=1e18;
        for(let i=0;i<state.layers.length;i++)for(let j=i+1;j<state.layers.length;j++){
          const d=dist(state.layers[i],state.layers[j]);if(d<bd){bd=d;bi=i;bj=j}}
        state.layers[bi].loops.push(...state.layers[bj].loops);
        state.layers[bi].nodes+=state.layers[bj].nodes;
        state.layers.splice(bj,1);
      }
    }
    state.layers.forEach(l=>{l.role=l.role||'cut'});
    // exact width: from SVG physical size if present, else viewBox units at DPI
    const dpi=parseInt(($('#cutDpi')||{}).value,10)||96;
    let mm=C.lengthToMm(p.width,dpi);
    if(!mm&&state.srcW)mm=state.srcW*25.4/dpi;
    if(mm&&!state.widthTouched)setWidthMm(mm);
  }
  render();
}
function scaledLayers(reg){
  return C.scaleLayers(state.layers,state.srcW,state.srcH,widthMm(),reg);
}
function render(){
  const layers=state.layers;
  $('#cutFname').textContent=state.name;
  $('#cutFmeta').textContent=state.batch.length>1?fill(UI.filesReady,{n:state.batch.length}):'';
  const hMm=state.srcW?widthMm()*state.srcH/state.srcW:0;
  const u=$('#cutUnit').value;
  $('#cutHeight').textContent=hMm?(Math.round(hMm/(unitMm[u]||1)*100)/100)+' '+u:'–';
  // preview
  const stage=$('#cutStage');
  if(layers.length){
    const reg=$('#cutReg')&&$('#cutReg').checked;
    stage.innerHTML=C.layeredSvg(layers,state.srcW,state.srcH,{widthMm:widthMm(),regMarks:reg});
    const svg=stage.querySelector('svg');if(svg){svg.removeAttribute('width');svg.removeAttribute('height');svg.style.width='min(100%,560px)';svg.style.height='auto';svg.style.maxHeight='460px';svg.style.maxWidth='100%';svg.style.display='block'}
  }else stage.innerHTML='';
  // metrics + preflight
  const mmPerUnit=state.srcW?widthMm()/state.srcW:1;
  const pf=C.preflight(layers,mmPerUnit);
  $('#cutMLayers').textContent=isText?(layers.length?C.countCounters(layers):'–')
    :isStencil&&state.stencilStats?(state.stencilStats.islandsBefore+' → '+state.stencilStats.islandsAfter)
    :(layers.filter(l=>l.visible!==false).length||'–');
  $('#cutMPaths').textContent=pf.paths||'–';
  $('#cutMNodes').textContent=isStencil&&state.stencilStats?state.stencilStats.bridges:(pf.nodes?pf.nodes.toLocaleString():'–');
  const warns=[...(state.extraWarns||[])];
  if(state.warnings){
    if(state.warnings.text)warns.push(fill(UI.textWarn,{n:state.warnings.text}));
    if(state.warnings.clip)warns.push(UI.clipWarn);
    if(state.warnings.image)warns.push(fill(UI.imageWarn,{n:state.warnings.image}));
  }
  if(pf.open)warns.push(fill(UI.openWarn,{n:pf.open}));
  if(pf.duplicates)warns.push(fill(UI.dupWarn,{n:pf.duplicates}));
  if(tool==='png-to-svg-for-cricut'){
    // weedability: tiny pieces + thin lines at final size
    let tiny=0,thin=0;
    for(const l of layers){if(l.visible===false)continue;
      for(const lp of l.loops){
        let minX=1e18,minY=1e18,maxX=-1e18,maxY=-1e18,per=0;
        lp.pts.forEach((p,i)=>{minX=Math.min(minX,p[0]);maxX=Math.max(maxX,p[0]);minY=Math.min(minY,p[1]);maxY=Math.max(maxY,p[1]);
          const q=lp.pts[(i+1)%lp.pts.length];per+=Math.hypot(q[0]-p[0],q[1]-p[1])});
        const feat=Math.min(maxX-minX,maxY-minY)*mmPerUnit;
        if(feat>0&&feat<1.6)tiny++;
        const thick=per>0?2*Math.abs(lp.area||0)/per*mmPerUnit:0;
        if(thick>0&&thick<0.8&&feat>=1.6)thin++;
      }}
    if(tiny)warns.push(fill(UI.weedTiny,{n:tiny}));
    if(thin)warns.push(fill(UI.weedThin,{n:thin}));
    if(pf.paths>5000)warns.push(fill(UI.pathWarn,{n:pf.paths.toLocaleString()}));
    const mach=($('#cutMachine')||{}).value;
    const maxMm={joy:108,explore:292,maker:292}[mach];
    if(maxMm&&widthMm()>maxMm)warns.push(fill(UI.matWarn,{max:(maxMm/25.4).toFixed(2)+' in / '+maxMm+' mm'}));
    if(!warns.length&&layers.length)warns.push('✓ '+UI.weedOk);
  }else if(pf.tiny)warns.push(fill(UI.tinyWarn,{n:pf.tiny}));
  const rows=[...(state.extraRows||[]),
    [UI.paths,pf.paths],[UI.nodes,pf.nodes.toLocaleString()],[UI.openPaths,pf.open],
    [UI.duplicates,pf.duplicates],[UI.tinyShapes,pf.tiny],
    [UI.smallest,pf.smallestMm!=null?(Math.round(pf.smallestMm*100)/100)+' mm':'–'],
  ];
  $('#cutCheck').innerHTML='<dl class="cut-dl">'+rows.map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join('')+'</dl>'
    +(warns.length?'<ul class="cut-warns">'+warns.map(w=>'<li>'+esc(w)+'</li>').join('')+'</ul>'
      :layers.length?'<p class="cut-ok">✓ '+esc(UI.ready)+'</p>':'');
  // layer list
  const host=$('#cutLayers');
  host.innerHTML=layers.map((l,i)=>{
    const roleSel=tool==='png-to-dxf-converter'
      ?'<label class="sr-only" for="cutRole'+i+'">'+esc(UI.role)+'</label><select id="cutRole'+i+'" data-role="'+i+'">'
        +['cut','engrave','score'].map(r=>'<option value="'+r+'"'+(l.role===r?' selected':'')+'>'+esc(UI[r])+'</option>').join('')+'</select>':'';
    const dlBtns=(tool==='layered-svg-maker'||tool==='png-to-svg-for-cricut')
      ?'<button type="button" class="btn sm" data-dl-svg="'+i+'">'+esc(UI.perLayerSvg)+'</button>':'';
    return '<div class="cut-layer'+(l.visible===false?' off':'')+'">'
      +'<button type="button" class="cut-eye" data-eye="'+i+'" aria-label="'+esc(UI.showLayer)+'"><span class="sw" style="background:'+esc(l.hex||'#888')+'"></span></button>'
      +'<span class="cut-lname">'+esc(l.name||(UI.layer+' '+(i+1)))+'</span>'
      +'<span class="cut-lmeta">'+l.loops.length+' '+esc((l.loops.length===1?(UI.pathOne||UI.paths):UI.paths).toLowerCase())+'</span>'
      +roleSel+dlBtns
      +'<button type="button" class="btn sm" data-dl-dxf="'+i+'">'+esc(UI.perLayerDxf)+'</button></div>';
  }).join('');
  host.querySelectorAll('[data-eye]').forEach(b=>b.addEventListener('click',()=>{
    const l=state.layers[+b.dataset.eye];l.visible=l.visible===false?true:false;render();}));
  host.querySelectorAll('[data-role]').forEach(s=>s.addEventListener('change',()=>{
    state.layers[+s.dataset.role].role=s.value;}));
  host.querySelectorAll('[data-dl-svg]').forEach(b=>b.addEventListener('click',()=>{
    const i=+b.dataset.dlSvg;
    download(baseName()+'-layer-'+(i+1)+'.svg',
      C.layeredSvg(state.layers,state.srcW,state.srcH,{widthMm:widthMm(),only:i,regMarks:$('#cutReg')&&$('#cutReg').checked}),
      'image/svg+xml');}));
  host.querySelectorAll('[data-dl-dxf]').forEach(b=>b.addEventListener('click',()=>{
    const i=+b.dataset.dlDxf;
    const one=[state.layers[i]];
    download(baseName()+'-layer-'+(i+1)+'.dxf',
      C.dxfWrite(C.scaleLayers(one,state.srcW,state.srcH,widthMm(),$('#cutReg')&&$('#cutReg').checked),{unit:'mm'}),
      'application/dxf');}));
  const batchBtn=$('#cutDlBatch');
  if(batchBtn&&!isBulk)batchBtn.hidden=state.batch.length<2;
}


/* ---------- text to SVG ---------- */
const FONT_STACKS={
 sans:'800 {s}px system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif',
 serif:'700 {s}px Georgia,"Times New Roman",serif',
 script:'700 {s}px "Segoe Script","Brush Script MT","Apple Chancery",cursive',
 mono:'700 {s}px ui-monospace,Menlo,Consolas,monospace',
 rounded:'800 {s}px "Arial Rounded MT Bold","Helvetica Rounded",system-ui,sans-serif'};
function renderTextTool(){
  const ta=$('#cutText');if(!ta)return;
  const text=ta.value.replace(/\s+$/,'');
  state.name='text';state.extraWarns=[];state.extraRows=[];
  if(!text.trim()){state.layers=[];state.srcW=0;state.srcH=0;render();return}
  const size=170*(parseFloat($('#cutTextSize').value)||100)/100;
  const ls=(parseFloat($('#cutLetterSp').value)||0)/100*size
    -($('#cutWeld').checked?size*0.09:0);
  const lh=size*(parseFloat($('#cutLineH').value)||115)/100;
  const curve=parseFloat($('#cutCurve').value)||0;
  const align=($('#cutAlign .on')||{}).dataset?.a||'center';
  const fontKey=$('#cutFont').value;
  const font=(fontKey==='custom'&&state.customFont)
    ?'700 {s}px "'+state.customFont+'"':FONT_STACKS[fontKey]||FONT_STACKS.sans;
  const lines=text.split('\n');
  const meas=document.createElement('canvas').getContext('2d');
  meas.font=font.replace('{s}',size);
  try{meas.letterSpacing=ls+'px'}catch(e){}
  const widths=lines.map(l=>Math.max(1,meas.measureText(l||' ').width));
  const W=Math.ceil(Math.max(...widths)+size*0.8);
  const arch=Math.abs(curve)/100*size*1.6;
  const H=Math.ceil(lh*lines.length+size*0.9+arch);
  const c=document.createElement('canvas');c.width=Math.min(2200,W);c.height=H;
  const x=c.getContext('2d',{willReadFrequently:true});
  x.fillStyle='#ffffff';x.fillRect(0,0,c.width,c.height);
  x.font=font.replace('{s}',size);x.textBaseline='middle';
  try{x.letterSpacing=ls+'px'}catch(e){}
  const fill=$('#cutFill').value||'#111111';
  const joined=/[\u0590-\u08FF\u0900-\u097F]/.test(text);
  if(curve&&joined)state.extraWarns.push(UI.curveJoinedWarn);
  lines.forEach((line,li)=>{
    const y0=size*0.75+li*lh+arch/2;
    const draw=(txt,px,py,rot)=>{
      x.save();x.translate(px,py);if(rot)x.rotate(rot);
      if($('#cutOutline').checked){x.strokeStyle='#111111';x.lineWidth=Math.max(2,size*0.045);x.strokeText(txt,0,0)}
      else{x.fillStyle='#111111';x.fillText(txt,0,0)}
      x.restore();};
    if(curve&&!joined){
      const chars=[...line];const total=widths[li];
      const R=Math.max(total*1.2,total/(Math.abs(curve)/100*1.4+0.01));
      let cx=(c.width-total)/2;
      x.textAlign='center';
      for(const ch of chars){
        const cw=meas.measureText(ch).width+ls;
        const mid=cx+cw/2,ang=(mid-c.width/2)/R*(curve>0?1:-1);
        const yy=y0+(curve>0?-1:1)*(R-Math.cos(ang)*R)*0.9+arch/2*(curve>0?-0.4:0.4);
        draw(ch,mid,yy,ang*(curve>0?1:-1)*0+ang);
        cx+=cw;}
    }else{
      x.textAlign=align;
      const px=align==='left'?size*0.4:align==='right'?c.width-size*0.4:c.width/2;
      draw(line,px,y0,0);
    }
  });
  // crop to ink bbox
  const data=x.getImageData(0,0,c.width,c.height).data;
  let minX=c.width,minY=c.height,maxX=0,maxY=0;
  for(let yy=0;yy<c.height;yy++)for(let xx=0;xx<c.width;xx++){
    if(data[(yy*c.width+xx)*4]<200){if(xx<minX)minX=xx;if(xx>maxX)maxX=xx;if(yy<minY)minY=yy;if(yy>maxY)maxY=yy}}
  if(maxX<=minX){state.layers=[];render();return}
  const pad=12,cw=maxX-minX+1+pad*2,ch=maxY-minY+1+pad*2;
  const c2=document.createElement('canvas');c2.width=cw;c2.height=ch;
  const x2=c2.getContext('2d',{willReadFrequently:true});
  x2.fillStyle='#ffffff';x2.fillRect(0,0,cw,ch);
  x2.drawImage(c,minX-pad,minY-pad,cw,ch,0,0,cw,ch);
  const r=C.traceImage(x2.getImageData(0,0,cw,ch).data,cw,ch,
    {mode:'mono',thresh:170,ink:fill,speckle:3,eps:0.8,smooth:.45,rmbg:false});
  state.srcW=cw;state.srcH=ch;state.layers=r.layers;state.warnings=null;
  state.layers.forEach(l=>{l.name='text';l.role='cut';l.hex=fill;
    const rgb=C.hexToRgb(fill);if(rgb)l.rgb=rgb;});
  state.maskCanvas=c2;
  const mmPerUnit=widthMm()/cw,weed=C.weedStats(state.layers,mmPerUnit);
  if(weed.tiny)state.extraWarns.push(fill2(UI.weedTiny,{n:weed.tiny}));
  if(weed.thin)state.extraWarns.push(fill2(UI.weedThin,{n:weed.thin}));
  state.extraRows=[[UI.counters,C.countCounters(state.layers)]];
  render();
}
const fill2=(s,o)=>String(s||'').replace(/\{(\w+)\}/g,(m,k)=>o&&o[k]!==undefined?o[k]:m);

/* ---------- image to stencil ---------- */
function sampleStencil(){
  const c=document.createElement('canvas');c.width=800;c.height=600;
  const x=c.getContext('2d');x.fillStyle='#ffffff';x.fillRect(0,0,800,600);
  x.fillStyle='#111111';x.font='900 300px system-ui,Arial,sans-serif';
  x.textAlign='center';x.textBaseline='middle';x.fillText('OAR',400,270);
  x.beginPath();x.arc(400,500,55,0,7);x.fill();
  x.fillStyle='#ffffff';x.beginPath();x.arc(400,500,24,0,7);x.fill();
  return c;
}
function renderStencilTool(){
  if(!state.img){state.img=sampleStencil();state.name='sample-stencil.png';state.kind='image'}
  const img=state.img,maxDim=720;
  const scale=Math.min(1,maxDim/Math.max(img.width,img.height));
  const w=Math.max(8,Math.round(img.width*scale)),h=Math.max(8,Math.round(img.height*scale));
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const x=c.getContext('2d',{willReadFrequently:true});
  x.fillStyle='#ffffff';x.fillRect(0,0,w,h);x.drawImage(img,0,0,w,h);
  const data=x.getImageData(0,0,w,h).data;
  let mask=C.stencilMask(data,w,h,{
    thresh:parseInt($('#cutThresh').value,10)||150,
    contrast:parseFloat($('#cutContrast').value)||0,
    invert:$('#cutInvert').checked,
    despeckle:(parseFloat($('#cutSpeck').value)||0)*scale*scale});
  const bridgeMm=parseFloat($('#cutBridgeW').value)||2.5;
  const bridgePx=Math.max(1,bridgeMm/Math.max(widthMm(),1)*w);
  let stats={islandsBefore:C.countIslands(mask,w,h),islandsAfter:C.countIslands(mask,w,h),bridges:0};
  if($('#cutBridges').checked){
    const b=C.bridgeIslands(mask,w,h,bridgePx);mask=b.mask;stats=b;
  }
  state.stencilStats=stats;state.extraWarns=[];state.extraRows=[
    [UI.islands,stats.islandsBefore+' → '+stats.islandsAfter],
    [UI.bridgesAdded,stats.bridges]];
  if(bridgeMm<2)state.extraWarns.push(fill2(UI.thinBridgeWarn,{n:bridgeMm}));
  const mc=document.createElement('canvas');mc.width=w;mc.height=h;
  const mx=mc.getContext('2d',{willReadFrequently:true});
  const idata=mx.createImageData(w,h);
  for(let i=0;i<w*h;i++){const v=mask[i]?17:255;
    idata.data[i*4]=idata.data[i*4+1]=idata.data[i*4+2]=v;idata.data[i*4+3]=255}
  mx.putImageData(idata,0,0);
  state.maskCanvas=mc;
  const smooth=(parseFloat($('#cutSmooth').value)||0)/100;
  const r=C.traceImage(idata.data,w,h,{mode:'mono',thresh:150,ink:'#111111',
    speckle:2,eps:0.35+smooth*1.8,smooth,rmbg:false});
  state.srcW=w;state.srcH=h;state.layers=r.layers;state.warnings=null;
  state.layers.forEach(l=>{l.name='stencil';l.role='cut'});
  render();
}
function downloadPngFromSvg(){
  if(!state.layers.length)return;
  const svg=C.layeredSvg(state.layers,state.srcW,state.srcH,{widthMm:widthMm()});
  const img=new Image();
  img.onload=()=>{
    const scale=3,c=document.createElement('canvas');
    c.width=Math.round(widthMm()/25.4*200);c.height=Math.round(c.width*state.srcH/state.srcW);
    const x=c.getContext('2d');x.drawImage(img,0,0,c.width,c.height);
    c.toBlob(b=>download(baseName()+'.png',b,'image/png'),'image/png');};
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
}
async function downloadStencilPdf(){
  if(!state.maskCanvas)return;
  const mc=state.maskCanvas;
  const blob=await new Promise(r=>mc.toBlob(r,'image/jpeg',0.92));
  const bytes=new Uint8Array(await blob.arrayBuffer());
  const hMm=widthMm()*state.srcH/state.srcW;
  const {pdf}=C.pdfTiled(bytes,mc.width,mc.height,widthMm(),hMm,$('#cutPaper').value);
  download(baseName()+'-stencil-print.pdf',new Blob([pdf],{type:'application/pdf'}),'application/pdf');
}

/* ---------- file loading ---------- */
function loadImageFile(file){
  return new Promise((res,rej)=>{
    const url=URL.createObjectURL(file);const img=new Image();
    img.onload=()=>{URL.revokeObjectURL(url);res(img)};
    img.onerror=rej;img.src=url;});
}
async function handleFiles(files){
  if(!files.length)return;
  if(isBulk)return handleBulkFiles(files);
  if(isStencil){state.batch=[];state.name=files[0].name;loadImageFile(files[0]).then(img=>{state.img=img;state.kind='image';renderStencilTool()});return}
  state.batch=files;state.widthTouched=state.widthTouched||false;
  const f=files[0];state.name=f.name;
  if(/\.svg$/i.test(f.name)||f.type==='image/svg+xml'){
    state.kind='svg';state.svgText=await f.text();state.widthTouched=false;
  }else{
    state.kind='image';state.img=await loadImageFile(f);
  }
  traceCurrent();
}
async function batchZip(){
  const out=[];
  for(const f of state.batch){
    const name=f.name.replace(/\.[^.]+$/,'')||'design';
    if(/\.svg$/i.test(f.name)||f.type==='image/svg+xml'){
      const text=await f.text();const p=C.parseSvg(text,{tol:0.2});
      const vb=p.viewBox;let sw=vb?vb[2]:p.extents.maxX-p.extents.minX,sh=vb?vb[3]:p.extents.maxY-p.extents.minY;
      if(vb&&(vb[0]||vb[1]))for(const s of p.shapes)s.pts=s.pts.map(q=>[q[0]-vb[0],q[1]-vb[1]]);
      const layers=C.shapesToLayers(p.shapes);
      const dpi=parseInt(($('#cutDpi')||{}).value,10)||96;
      const mm=C.lengthToMm(p.width,dpi)||sw*25.4/dpi;
      out.push({name:name+'.dxf',data:C.dxfWrite(C.scaleLayers(layers,sw,sh,mm),{unit:'mm'})});
    }else{
      const img=await loadImageFile(f);
      const maxDim=720,scale=Math.min(1,maxDim/Math.max(img.width,img.height));
      const w=Math.max(8,Math.round(img.width*scale)),h=Math.max(8,Math.round(img.height*scale));
      const c=document.createElement('canvas');c.width=w;c.height=h;
      const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0,w,h);
      const modeEl=$('#cutMode .on'),smooth=(parseFloat($('#cutSmooth').value)||0)/100;
      const r=C.traceImage(x.getImageData(0,0,w,h).data,w,h,{
        colors:parseInt($('#cutColors').value,10)||6,mode:modeEl?modeEl.dataset.m:'color',
        thresh:parseInt(($('#cutThresh')||{}).value,10)||150,
        rmbg:$('#cutRmbg')?$('#cutRmbg').checked:true,
        speckle:(parseFloat($('#cutSpeck').value)||0)*scale*scale*.6+2,
        eps:0.35+smooth*1.8,smooth,
        stacked:!$('#cutStack')||$('#cutStack .on').dataset.s==='stacked'});
      r.layers.forEach((l,i)=>{l.name='layer-'+(i+1);l.role='cut'});
      if(tool==='layered-svg-maker'){
        const reg=$('#cutReg')&&$('#cutReg').checked;
        out.push({name:name+'/'+name+'-layered.svg',data:C.layeredSvg(r.layers,w,h,{widthMm:widthMm(),regMarks:reg})});
        r.layers.forEach((l,i)=>{
          out.push({name:name+'/'+name+'-layer-'+(i+1)+'.svg',
            data:C.layeredSvg(r.layers,w,h,{widthMm:widthMm(),only:i,regMarks:reg})});
          out.push({name:name+'/'+name+'-layer-'+(i+1)+'.dxf',
            data:C.dxfWrite(C.scaleLayers([l],w,h,widthMm(),reg),{unit:'mm'})});});
      }else{
        out.push({name:name+'.dxf',data:C.dxfWrite(C.scaleLayers(r.layers,w,h,widthMm()),{unit:'mm'})});
      }
    }
  }
  download('batch-'+tool+'.zip',new Blob([C.zipStore(out)],{type:'application/zip'}));
}

/* ---------- bulk batch (bulk-png-to-svg) ---------- */
function sampleBatch(){
  const badge=document.createElement('canvas');badge.width=640;badge.height=640;
  const b=badge.getContext('2d');b.fillStyle='#ffffff';b.fillRect(0,0,640,640);
  b.fillStyle='#264653';b.beginPath();b.arc(320,320,250,0,7);b.fill();
  b.fillStyle='#ffd166';b.beginPath();
  for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?85:200;
    b[i?'lineTo':'moveTo'](320+r*Math.cos(a),320+r*Math.sin(a))}
  b.closePath();b.fill();
  const leaf=document.createElement('canvas');leaf.width=640;leaf.height=800;
  const l=leaf.getContext('2d');l.fillStyle='#ffffff';l.fillRect(0,0,640,800);
  l.fillStyle='#2a9d8f';l.beginPath();l.ellipse(320,360,190,300,.5,0,7);l.fill();
  l.strokeStyle='#14532d';l.lineWidth=16;l.beginPath();l.moveTo(170,640);l.quadraticCurveTo(320,400,480,110);l.stroke();
  l.fillStyle='#e63946';l.beginPath();l.arc(430,560,58,0,7);l.fill();
  return [{name:'sample-balloon.png',canvas:sampleImage()},
    {name:'sample-star-badge.png',canvas:badge},
    {name:'sample-leaf.png',canvas:leaf}];
}
function bulkSettings(){
  const smooth=(parseFloat($('#cutSmooth').value)||0)/100;
  return {colors:parseInt($('#cutColors').value,10)||6,mode:'color',
    rmbg:$('#cutRmbg')?$('#cutRmbg').checked:true,
    speckleBase:parseFloat($('#cutSpeck').value)||0,
    eps:0.35+smooth*1.8,smooth,
    stacked:!$('#cutStack')||$('#cutStack .on').dataset.s==='stacked'};
}
function bulkWarnings(it){
  const warns=[...(state.extraWarns||[])];const pf=it.pf,weed=it.weed;
  if(weed.tiny)warns.push(fill(UI.weedTiny,{n:weed.tiny}));
  if(weed.thin)warns.push(fill(UI.weedThin,{n:weed.thin}));
  if(pf.paths>5000)warns.push(fill(UI.pathWarn,{n:pf.paths.toLocaleString()}));
  if(pf.open)warns.push(fill(UI.openWarn,{n:pf.open}));
  if(pf.duplicates)warns.push(fill(UI.dupWarn,{n:pf.duplicates}));
  return warns;
}
function bulkMeasure(it){
  const mmPerUnit=it.srcW?widthMm()/it.srcW:1;
  it.pf=C.preflight(it.layers,mmPerUnit);
  it.weed=C.weedStats(it.layers,mmPerUnit);
  it.warnings=bulkWarnings(it);
}
async function processBulk(){
  const items=state.bulkItems;if(!items.length)return;
  const bases=C.uniqueBaseNames(items.map(it=>it.name.replace(/\.[^.]+$/,'')));
  items.forEach((it,i)=>{it.base=bases[i]});
  const st=bulkSettings();
  for(let i=0;i<items.length;i++){
    const it=items[i];
    const meta=$('#cutFmeta');if(meta)meta.textContent=fill(UI.processingFile,{n:i+1,total:items.length});
    await new Promise(r=>setTimeout(r,0));
    if(it.status==='skipped')continue;
    try{
      if(!it.img){
        if(it.canvas)it.img=it.canvas;
        else it.img=await loadImageFile(it.file);
      }
      const img=it.img,maxDim=720;
      const scale=Math.min(1,maxDim/Math.max(img.width,img.height));
      const w=Math.max(8,Math.round(img.width*scale)),h=Math.max(8,Math.round(img.height*scale));
      const c=document.createElement('canvas');c.width=w;c.height=h;
      const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0,w,h);
      const r=C.traceImage(x.getImageData(0,0,w,h).data,w,h,
        {...st,speckle:st.speckleBase*scale*scale*.6+2});
      it.srcW=w;it.srcH=h;it.layers=r.layers;
      it.layers.forEach((l,j)=>{l.name='layer-'+(j+1);l.role='cut'});
      if(!it.layers.length){it.status='failed';it.reason=UI.reasonEmpty;continue}
      it.status='ready';it.reason='';bulkMeasure(it);
    }catch(e){it.status='failed';it.reason=UI.reasonDecode}
  }
  if(state.bulkSel<0||!items[state.bulkSel]||items[state.bulkSel].status!=='ready')
    state.bulkSel=items.findIndex(it=>it.status==='ready');
  renderBulk();
}
function selectBulk(i){
  const it=state.bulkItems[i];if(!it||it.status!=='ready')return;
  state.bulkSel=i;state.kind='image';state.name=it.name;
  state.srcW=it.srcW;state.srcH=it.srcH;state.layers=it.layers;state.warnings=null;
  render();bulkTiles();renderBulkTable();
}
function renderBulkTable(){
  const host=$('#bulkReport');if(!host)return;
  const items=state.bulkItems;
  const statusLabel=s=>s==='ready'?UI.statusReady:s==='skipped'?UI.statusSkipped:UI.statusFailed;
  host.innerHTML='<table class="bulk-table"><thead><tr><th>'+esc(UI.colFile)+'</th><th>'+esc(UI.colStatus)
    +'</th><th>'+esc(UI.layers)+'</th><th>'+esc(UI.paths)+'</th><th>'+esc(UI.nodes)+'</th><th>'
    +esc(UI.smallest)+'</th><th>'+esc(UI.colWarnings)+'</th></tr></thead><tbody>'
    +items.map((it,i)=>{
      const warn=it.status==='ready'?(it.warnings.length?it.warnings.join(' '):'✓ '+UI.ready):(it.reason||'');
      return '<tr data-bulk-row="'+i+'" class="'+(i===state.bulkSel?'sel':'')+(it.status!=='ready'?' bad':'')+'">'
        +'<td>'+esc(it.name)+(it.base&&it.base!==it.name.replace(/\.[^.]+$/,'')?' → '+esc(it.base):'')+'</td>'
        +'<td>'+esc(statusLabel(it.status))+'</td>'
        +'<td>'+(it.layers?it.layers.length:'–')+'</td>'
        +'<td>'+(it.pf?it.pf.paths:'–')+'</td>'
        +'<td>'+(it.pf?it.pf.nodes.toLocaleString():'–')+'</td>'
        +'<td>'+(it.pf&&it.pf.smallestMm!=null?(Math.round(it.pf.smallestMm*100)/100)+' mm':'–')+'</td>'
        +'<td class="bulk-warn">'+esc(warn)+'</td></tr>'}).join('')
    +'</tbody></table><p class="bulk-hint">'+esc(UI.bulkHint)+'</p>';
  host.querySelectorAll('[data-bulk-row]').forEach(row=>
    row.addEventListener('click',()=>selectBulk(+row.dataset.bulkRow)));
}
function bulkTiles(){
  const items=state.bulkItems;
  const ready=items.filter(it=>it.status==='ready');
  $('#cutMLayers').textContent=ready.length+' / '+items.length;
  $('#cutMPaths').textContent=ready.reduce((a,it)=>a+(it.pf?it.pf.paths:0),0).toLocaleString();
  $('#cutMNodes').textContent=items.filter(it=>it.status!=='ready'||it.warnings.length).length;
}
function renderBulk(){
  const items=state.bulkItems;
  const ready=items.filter(it=>it.status==='ready');
  const btn=$('#cutDlBatch');if(btn){btn.hidden=false;btn.disabled=!ready.length}
  if(state.bulkSel>=0)selectBulk(state.bulkSel);else renderBulkTable();
  const meta=$('#cutFmeta');
  if(meta)meta.textContent=fill(UI.filesReady,{n:ready.length});
}
function bulkZip(){
  const ready=state.bulkItems.filter(it=>it.status==='ready');
  if(!ready.length)return;
  const files=C.bulkFiles(state.bulkItems,
    {widthMm:widthMm(),regMarks:$('#cutReg')&&$('#cutReg').checked});
  download('bulk-png-to-svg.zip',new Blob([C.zipStore(files)],{type:'application/zip'}));
}
function handleBulkFiles(files){
  state.bulkItems=files.map(f=>{
    if(f.canvas)return {name:f.name,canvas:f.canvas,status:'pending'};
    if(/\.svg$/i.test(f.name)||f.type==='image/svg+xml')
      return {name:f.name,file:f,status:'skipped',reason:UI.reasonSvg};
    if(f.type&&!f.type.startsWith('image/'))
      return {name:f.name,file:f,status:'skipped',reason:UI.reasonType};
    return {name:f.name,file:f,status:'pending'};
  });
  state.bulkSel=-1;state.batch=files;
  processBulk();
}

/* ---------- wiring ---------- */
function init(){
  const drop=$('#cutDrop');if(!drop&&!isText)return;
  const input=document.createElement('input');input.type='file';input.hidden=true;
  input.accept=tool==='svg-to-dxf-converter'?'.svg,image/svg+xml'
    :tool==='layered-svg-maker'?'image/*,.svg,image/svg+xml':'image/*';
  if(tool!=='png-to-svg-for-cricut'&&!isStencil)input.multiple=true;
  document.body.appendChild(input);
  const open=()=>input.click();
  if(drop){drop.addEventListener('click',open);
  drop.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});
  $('#cutChoose').addEventListener('click',e=>{e.stopPropagation();open()});}
  input.addEventListener('change',()=>handleFiles([...input.files]));
  if(drop)['dragover','dragleave','drop'].forEach(ev=>drop.addEventListener(ev,e=>{
    e.preventDefault();drop.classList.toggle('drag',ev==='dragover');
    if(ev==='drop')handleFiles([...e.dataTransfer.files]);}));
  addEventListener('paste',e=>{
    const items=[...(e.clipboardData||{}).items||[]];
    const f=items.find(i=>i.type.startsWith('image/'));
    if(f&&!isText)handleFiles([f.getAsFile()]);});
  const sampleBtn=$('#cutSample');
  if(sampleBtn)sampleBtn.addEventListener('click',e=>{
    e.stopPropagation();state.batch=[];state.widthTouched=false;
    if(isBulk)return handleBulkFiles(sampleBatch());
    if(isStencil){state.kind='image';state.img=sampleStencil();state.name='sample-stencil.png'}
    else if(tool==='svg-to-dxf-converter'){state.kind='svg';state.svgText=SAMPLE_SVG;state.name='sample-plate.svg'}
    else{state.kind='image';state.img=sampleImage();state.name='sample-balloon.png'}
    traceCurrent();});
  const loadCode=$('#cutLoadCode');
  if(loadCode)loadCode.addEventListener('click',()=>{
    const t=$('#cutPaste').value.trim();if(!t)return;
    state.batch=[];state.kind='svg';state.svgText=t;state.name='pasted.svg';state.widthTouched=false;traceCurrent();});
  const syncOut=()=>{const map=[['#cutColors','#cutColorsOut'],['#cutSmooth','#cutSmoothOut'],['#cutSpeck','#cutSpeckOut'],['#cutThresh','#cutThreshOut'],['#cutContrast','#cutContrastOut'],['#cutBridgeW','#cutBridgeWOut'],['#cutTextSize','#cutTextSizeOut'],['#cutLetterSp','#cutLetterSpOut'],['#cutLineH','#cutLineHOut'],['#cutCurve','#cutCurveOut']];
    for(const [a,b] of map){const el=$(a),o=$(b);if(el&&o)o.textContent=el.value}};
  let timer=null;const schedule=()=>{syncOut();clearTimeout(timer);timer=setTimeout(isBulk?processBulk:traceCurrent,60)};
  ['#cutColors','#cutSmooth','#cutSpeck','#cutThresh','#cutContrast','#cutBridgeW','#cutTextSize','#cutLetterSp','#cutLineH','#cutCurve'].forEach(s=>{const el=$(s);if(el)el.addEventListener('input',schedule)});
  ['#cutRmbg','#cutReg','#cutMachine','#cutDpi','#cutBridges','#cutInvert','#cutPaper','#cutFont','#cutWeld','#cutOutline','#cutFill'].forEach(s=>{const el=$(s);if(el)el.addEventListener('change',isBulk?processBulk:traceCurrent)});
  document.querySelectorAll('#cutStack button').forEach(b=>b.addEventListener('click',()=>{
    document.querySelectorAll('#cutStack button').forEach(x=>x.classList.toggle('on',x===b));(isBulk?processBulk:traceCurrent)();}));
  document.querySelectorAll('#cutMode button').forEach(b=>b.addEventListener('click',()=>{
    document.querySelectorAll('#cutMode button').forEach(x=>x.classList.toggle('on',x===b));
    const mono=b.dataset.m==='mono';
    if($('#cutColorsRow'))$('#cutColorsRow').classList.toggle('off',mono);
    if($('#cutThreshRow'))$('#cutThreshRow').classList.toggle('off',!mono);
    traceCurrent();}));
  document.querySelectorAll('#cutAlign button').forEach(b=>b.addEventListener('click',()=>{
    document.querySelectorAll('#cutAlign button').forEach(x=>x.classList.toggle('on',x===b));traceCurrent();}));
  document.querySelectorAll('#cutStencilMode button').forEach(b=>b.addEventListener('click',()=>{
    document.querySelectorAll('#cutStencilMode button').forEach(x=>x.classList.toggle('on',x===b));
    const presets={tattoo:{thresh:170,contrast:20,speck:6,bridge:1.5,smooth:35},
      spray:{thresh:150,contrast:0,speck:14,bridge:2.5,smooth:50},
      craft:{thresh:140,contrast:-10,speck:20,bridge:3,smooth:60}};
    const pr=presets[b.dataset.m];if(pr){
      $('#cutThresh').value=pr.thresh;$('#cutContrast').value=pr.contrast;
      $('#cutSpeck').value=pr.speck;$('#cutBridgeW').value=pr.bridge;$('#cutSmooth').value=pr.smooth;}
    syncOut();traceCurrent();}));
  const ta=$('#cutText');if(ta)ta.addEventListener('input',schedule);
  const ff=$('#cutFontFile');
  if(ff)ff.addEventListener('change',async()=>{
    const f=ff.files[0];if(!f)return;
    try{const buf=await f.arrayBuffer();
      const name='CustomFont'+Date.now();
      const face=new FontFace(name,buf);await face.load();document.fonts.add(face);
      state.customFont=name;
      const opt=$('#cutFontCustomOpt');opt.hidden=false;opt.textContent=f.name;
      $('#cutFont').value='custom';traceCurrent();
    }catch(e){state.extraWarns=[String(e&&e.message||e)];render()}});
  const onSize=()=>{state.widthTouched=true;
    if(isBulk){state.bulkItems.forEach(it=>{if(it.status==='ready')bulkMeasure(it)});renderBulk()}
    else if(isStencil)renderStencilTool();
    else if(isText)renderTextTool();
    else render()};
  $('#cutWidth').addEventListener('input',onSize);
  $('#cutUnit').addEventListener('change',onSize);
  const dlSvg=$('#cutDlSvg');
  if(dlSvg)dlSvg.addEventListener('click',()=>{
    if(!state.layers.length)return;
    download(baseName()+((isText||isStencil)?'.svg':'-layered.svg'),
      C.layeredSvg(state.layers,state.srcW,state.srcH,{widthMm:widthMm(),regMarks:$('#cutReg')&&$('#cutReg').checked}),
      'image/svg+xml');});
  $('#cutDlDxf').addEventListener('click',()=>{
    if(!state.layers.length)return;
    download(baseName()+'.dxf',
      C.dxfWrite(scaledLayers($('#cutReg')&&$('#cutReg').checked),{unit:'mm'}),'application/dxf');});
  const dlPng=$('#cutDlPng');if(dlPng)dlPng.addEventListener('click',downloadPngFromSvg);
  const dlPdf=$('#cutDlPdf');if(dlPdf)dlPdf.addEventListener('click',downloadStencilPdf);
  const dlZip=$('#cutDlZip');if(dlZip)dlZip.addEventListener('click',()=>{
    if(!state.layers.length)return;
    const files=[];const reg=$('#cutReg')&&$('#cutReg').checked;
    if(tool==='layered-svg-maker'||tool==='png-to-svg-for-cricut'){
      files.push({name:baseName()+'-layered.svg',data:C.layeredSvg(state.layers,state.srcW,state.srcH,{widthMm:widthMm(),regMarks:reg})});
      state.layers.forEach((l,i)=>{if(l.visible===false)return;
        files.push({name:baseName()+'-layer-'+(i+1)+'.svg',data:C.layeredSvg(state.layers,state.srcW,state.srcH,{widthMm:widthMm(),only:i,regMarks:reg})});
        files.push({name:baseName()+'-layer-'+(i+1)+'.dxf',data:C.dxfWrite(C.scaleLayers([l],state.srcW,state.srcH,widthMm(),reg),{unit:'mm'})});});
    }else{
      files.push({name:baseName()+'.dxf',data:C.dxfWrite(scaledLayers(false),{unit:'mm'})});
      state.layers.forEach((l,i)=>{if(l.visible===false)return;
        files.push({name:baseName()+'-'+(l.name||'layer-'+(i+1))+(l.role?'-'+l.role:'')+'.dxf',
          data:C.dxfWrite(C.scaleLayers([l],state.srcW,state.srcH,widthMm()),{unit:'mm'})});});
    }
    download(baseName()+'-layers.zip',new Blob([C.zipStore(files)],{type:'application/zip'}));});
  const batchBtn=$('#cutDlBatch');
  if(batchBtn)batchBtn.addEventListener('click',isBulk?bulkZip:batchZip);
  syncOut();
  // load sample so the tool is alive on arrival (idle, like other tools)
  const load=()=>{if(isText)renderTextTool();else if(sampleBtn)sampleBtn.click()};
  if('requestIdleCallback'in window)requestIdleCallback(load,{timeout:1200});else setTimeout(load,300);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
