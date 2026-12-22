/* CutCore: browser-only tracing, SVG parsing, DXF writing and ZIP packing
   for the layered / Cricut / DXF tools. No uploads, no dependencies.
   Also loadable in Node (module.exports) for tests. */
(function (root) {
'use strict';
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const toHex=c=>'#'+c.map(v=>clamp(Math.round(v),0,255).toString(16).padStart(2,'0')).join('');
function hexToRgb(h){h=String(h).trim();const m=h.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);if(!m)return null;let s=m[1];if(s.length===3)s=s.split('').map(x=>x+x).join('');const n=parseInt(s,16);return [n>>16&255,n>>8&255,n&255]}
const NAMED={black:[0,0,0],white:[255,255,255],red:[255,0,0],green:[0,128,0],blue:[0,0,255],yellow:[255,255,0],cyan:[0,255,255],magenta:[255,0,255],gray:[128,128,128],grey:[128,128,128],orange:[255,165,0],purple:[128,0,128],pink:[255,192,203],brown:[165,42,42],lime:[0,255,0],navy:[0,0,128],teal:[0,128,128],silver:[192,192,192],maroon:[128,0,0],olive:[128,128,0],aqua:[0,255,255],fuchsia:[255,0,255]};
function parseColor(s){
  if(!s)return null;s=String(s).trim().toLowerCase();
  if(s==='none'||s==='transparent'||s==='currentcolor')return null;
  const hx=hexToRgb(s);if(hx)return hx;
  const m=s.match(/^rgba?\(([^)]+)\)$/);if(m){const p=m[1].split(/[,\s/]+/).filter(Boolean).map(v=>v.endsWith('%')?parseFloat(v)*2.55:parseFloat(v));if(p.length>=3)return p.slice(0,3)}
  if(NAMED[s])return NAMED[s].slice();
  return null;
}

/* ---------------- colour quantisation (median cut + k-means refine) ---------------- */
function medianCut(R,G,B,k){
  const m=R.length,ord=new Uint32Array(m);for(let i=0;i<m;i++)ord[i]=i;
  const stat=(s,e)=>{let r0=255,r1=0,g0=255,g1=0,b0=255,b1=0;
    for(let i=s;i<e;i++){const j=ord[i];
      if(R[j]<r0)r0=R[j];if(R[j]>r1)r1=R[j];if(G[j]<g0)g0=G[j];if(G[j]>g1)g1=G[j];if(B[j]<b0)b0=B[j];if(B[j]>b1)b1=B[j]}
    const rr=r1-r0,gr=g1-g0,br=b1-b0,ch=rr>=gr&&rr>=br?0:gr>=br?1:2,range=Math.max(rr,gr,br);
    return {s,e,ch,range,pri:range*Math.sqrt(e-s)}};
  const boxes=[stat(0,m)];
  while(boxes.length<k){let bi=-1,bp=0;
    boxes.forEach((b,i)=>{if(b.range>0&&b.e-b.s>1&&b.pri>bp){bp=b.pri;bi=i}});
    if(bi<0)break;const b=boxes[bi],arr=b.ch===0?R:b.ch===1?G:B;
    const sub=ord.subarray(b.s,b.e);sub.sort((a,c)=>arr[a]-arr[c]);
    const mid=b.s+((b.e-b.s)>>1);boxes.splice(bi,1,stat(b.s,mid),stat(mid,b.e));}
  return boxes.map(b=>{let r=0,g=0,bl=0;const c=b.e-b.s;for(let i=b.s;i<b.e;i++){const j=ord[i];r+=R[j];g+=G[j];bl+=B[j]}return [r/c,g/c,bl/c]});
}
function refine(R,G,B,pal){
  const k=pal.length;let cnt=[];
  for(let it=0;it<3;it++){const sum=pal.map(()=>[0,0,0,0]);
    for(let i=0;i<R.length;i++){let best=1e18,l=0;
      for(let j=0;j<k;j++){const q=pal[j],dr=q[0]-R[i],dg=q[1]-G[i],db=q[2]-B[i],dd=dr*dr+dg*dg+db*db;if(dd<best){best=dd;l=j}}
      const s=sum[l];s[0]+=R[i];s[1]+=G[i];s[2]+=B[i];s[3]++}
    for(let j=0;j<k;j++)if(sum[j][3])pal[j]=[sum[j][0]/sum[j][3],sum[j][1]/sum[j][3],sum[j][2]/sum[j][3]];
    cnt=sum.map(x=>x[3]);}
  return cnt;
}
function dedupe(pal,cnt,th){const t2=th*th;
  for(;;){let bi=-1,bj=-1,bd=t2;
    for(let i=0;i<pal.length;i++)for(let j=i+1;j<pal.length;j++){
      const a=pal[i],b=pal[j],d=(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2;
      if(d<bd){bd=d;bi=i;bj=j}}
    if(bi<0)return;const ci=cnt[bi]||1,cj=cnt[bj]||1,t=ci+cj;
    pal[bi]=[0,1,2].map(k=>(pal[bi][k]*ci+pal[bj][k]*cj)/t);cnt[bi]=t;
    pal.splice(bj,1);cnt.splice(bj,1);}}
function mergeSmall(L,w,h,minA){
  const n=w*h,seen=new Uint8Array(n),stack=new Int32Array(n),list=new Int32Array(n);
  for(let s=0;s<n;s++){if(seen[s])continue;const l=L[s];let sp=0,cnt=0;stack[sp++]=s;seen[s]=1;
    while(sp){const i=stack[--sp];list[cnt++]=i;const x=i%w,y=(i/w)|0;
      if(x>0&&!seen[i-1]&&L[i-1]===l){seen[i-1]=1;stack[sp++]=i-1}
      if(x<w-1&&!seen[i+1]&&L[i+1]===l){seen[i+1]=1;stack[sp++]=i+1}
      if(y>0&&!seen[i-w]&&L[i-w]===l){seen[i-w]=1;stack[sp++]=i-w}
      if(y<h-1&&!seen[i+w]&&L[i+w]===l){seen[i+w]=1;stack[sp++]=i+w}}
    if(cnt>=minA)continue;
    const tally={};let best=null,bc=0;
    const chk=j=>{const nl=L[j];if(nl!==l){const c=(tally[nl]=(tally[nl]||0)+1);if(c>bc){bc=c;best=nl}}};
    for(let k=0;k<cnt;k++){const i=list[k],x=i%w,y=(i/w)|0;
      if(x>0)chk(i-1);if(x<w-1)chk(i+1);if(y>0)chk(i-w);if(y<h-1)chk(i+w)}
    if(best!==null)for(let k=0;k<cnt;k++)L[list[k]]=best;}
}

/* ---------------- marching-squares contours of a boolean mask ---------------- */
function maskLoops(mask,w,h){
  // padded field with light blur for sub-pixel edges
  const o=3,Fw=w+6,Fh=h+6;
  let f=new Float32Array(Fw*Fh),g=new Float32Array(Fw*Fh);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)f[(y+o)*Fw+x+o]=mask[y*w+x]?1:0;
  for(let pass=0;pass<2;pass++){
    for(let y=1;y<Fh-1;y++){const b=y*Fw;for(let x=1;x<Fw-1;x++)g[b+x]=(f[b+x-1]+2*f[b+x]+f[b+x+1])*.25}
    for(let y=1;y<Fh-1;y++){const b=y*Fw;for(let x=1;x<Fw-1;x++)f[b+x]=(g[b-Fw+x]+2*g[b+x]+g[b+Fw+x])*.25}}
  const N=Fw*Fh*2,px=new Float32Array(N),py=new Float32Array(N);
  const l1=new Int32Array(N).fill(-1),l2=new Int32Array(N).fill(-1),vis=new Uint8Array(N);
  const touched=[];
  const place=e=>{const t=e&1,idx=e>>1,y=(idx/Fw)|0,x=idx-y*Fw,v0=f[idx],v1=t?f[idx+Fw]:f[idx+1],tt=(.5-v0)/((v1-v0)||1e-9);
    if(t){px[e]=x;py[e]=y+tt}else{px[e]=x+tt;py[e]=y}};
  const add=(a,b)=>{if(l1[a]<0){place(a);touched.push(a);l1[a]=b}else l2[a]=b;
    if(l1[b]<0){place(b);touched.push(b);l1[b]=a}else l2[b]=a};
  for(let cy=0;cy<Fh-1;cy++){const rb=cy*Fw;
    for(let cx=0;cx<Fw-1;cx++){const i=rb+cx,a=f[i],b=f[i+1],c=f[i+Fw+1],d=f[i+Fw];
      const k=(a>=.5?8:0)|(b>=.5?4:0)|(c>=.5?2:0)|(d>=.5?1:0);
      if(k===0||k===15)continue;
      const T=i*2,R=(i+1)*2+1,B=(i+Fw)*2,L=i*2+1;
      switch(k){
        case 1:case 14:add(L,B);break;case 2:case 13:add(B,R);break;
        case 3:case 12:add(L,R);break;case 4:case 11:add(T,R);break;
        case 6:case 9:add(T,B);break;case 7:case 8:add(T,L);break;
        case 5:if((a+b+c+d)*.25>=.5){add(T,L);add(B,R)}else{add(T,R);add(L,B)}break;
        case 10:if((a+b+c+d)*.25>=.5){add(T,R);add(L,B)}else{add(T,L);add(B,R)}break;
      }}}
  const loops=[];
  for(const s of touched){if(vis[s])continue;
    const pts=[];let prev=-1,cur=s;
    for(;;){vis[cur]=1;pts.push([px[cur]-o+.5,py[cur]-o+.5]);
      let nx=l1[cur];if(nx===prev||nx<0)nx=l2[cur];
      if(nx<0||nx===s||vis[nx])break;prev=cur;cur=nx}
    if(pts.length<4)continue;
    let area=0;for(let k=0,c=pts.length;k<c;k++){const k2=(k+1)%c;area+=pts[k][0]*pts[k2][1]-pts[k2][0]*pts[k][1]}
    loops.push({pts,area:area/2});}
  return loops;
}
function rdp(pts,eps){
  const n=pts.length;if(n<4)return pts;
  const keep=new Uint8Array(n);keep[0]=keep[n-1]=1;
  const st=[0,n-1];
  while(st.length){const j=st.pop(),i=st.pop();if(j-i<2)continue;
    const x1=pts[i][0],y1=pts[i][1],dx=pts[j][0]-x1,dy=pts[j][1]-y1,L=Math.hypot(dx,dy);
    let dm=0,id=-1;
    for(let k=i+1;k<j;k++){const dist=L===0?Math.hypot(pts[k][0]-x1,pts[k][1]-y1):Math.abs(dy*(pts[k][0]-x1)-dx*(pts[k][1]-y1))/L;
      if(dist>dm){dm=dist;id=k}}
    if(dm>eps){keep[id]=1;st.push(i,id,id,j)}}
  return pts.filter((_,i)=>keep[i]);
}
function chaikin(pts,ratio){
  if(pts.length<4)return pts;const out=[];
  for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];
    out.push([a[0]+(b[0]-a[0])*ratio,a[1]+(b[1]-a[1])*ratio]);
    out.push([a[0]+(b[0]-a[0])*(1-ratio),a[1]+(b[1]-a[1])*(1-ratio)]);}
  return out;
}
function simplifyLoop(loop,eps,smooth){
  let pts=loop.pts;
  if(smooth>0.05&&pts.length>8)pts=chaikin(pts,0.12*smooth);
  pts=rdp(pts.concat([pts[0]]),eps);
  if(pts.length>1&&pts[0][0]===pts[pts.length-1][0]&&pts[0][1]===pts[pts.length-1][1])pts.pop();
  return pts;
}
const loopArea=pts=>{let a=0;for(let k=0,c=pts.length;k<c;k++){const k2=(k+1)%c;a+=pts[k][0]*pts[k2][1]-pts[k2][0]*pts[k][1]}return a/2};
const loopPerim=pts=>{let p=0;for(let k=0,c=pts.length;k<c;k++){const k2=(k+1)%c;p+=Math.hypot(pts[k2][0]-pts[k][0],pts[k2][1]-pts[k][1])}return p};

/* ---------------- image tracing ----------------
   data: RGBA Uint8ClampedArray at w x h (already downscaled by caller).
   opts: {colors, mode:'color'|'mono', thresh, ink, rmbg, speckle(px area), eps, smooth(0..1), stacked:bool}
   Returns layers in trace-pixel coordinates: [{hex,rgb,loops:[{pts,area}],nodes,share}] */
function traceImage(data,w,h,opts){
  const o=Object.assign({colors:6,mode:'color',thresh:150,ink:'#111111',rmbg:false,speckle:12,eps:1.0,smooth:.5,stacked:true},opts||{});
  const n=w*h,bg=new Uint8Array(n);
  for(let i=0;i<n;i++)if(data[i*4+3]<128)bg[i]=1;
  if(o.rmbg){
    const like=i=>data[i*4+3]<128||(data[i*4]>236&&data[i*4+1]>236&&data[i*4+2]>236);
    const st=new Int32Array(n);let sp=0;
    for(let i=0;i<n;i++)if(bg[i])st[sp++]=i;
    const seed=i=>{if(!bg[i]&&like(i)){bg[i]=1;st[sp++]=i}};
    for(let x=0;x<w;x++){seed(x);seed((h-1)*w+x)}
    for(let y=0;y<h;y++){seed(y*w);seed(y*w+w-1)}
    while(sp){const i=st[--sp],x=i%w,y=(i/w)|0;
      if(x>0)seed(i-1);if(x<w-1)seed(i+1);if(y>0)seed(i-w);if(y<h-1)seed(i+w)}
  }
  const labels=new Int16Array(n).fill(-1);
  const luma=i=>data[i*4]*.299+data[i*4+1]*.587+data[i*4+2]*.114;
  let pal;
  if(o.mode==='mono'){
    pal=[hexToRgb(o.ink)||[17,17,17]];
    for(let i=0;i<n;i++)if(!bg[i]&&luma(i)<o.thresh)labels[i]=0;
  }else{
    const R=[],G=[],B=[];let cnt=0;
    for(let i=0;i<n;i++)if(!bg[i])cnt++;
    const step=Math.max(1,Math.floor(cnt/20000));let k=0;
    for(let i=0;i<n;i++){if(bg[i])continue;if(k++%step)continue;R.push(data[i*4]);G.push(data[i*4+1]);B.push(data[i*4+2])}
    if(!R.length)return {layers:[],w,h,transparent:n};
    pal=medianCut(R,G,B,clamp(o.colors,1,24));
    const pc=refine(R,G,B,pal);dedupe(pal,pc,15);
    const cache=new Int16Array(262144).fill(-1);
    for(let i=0;i<n;i++){if(bg[i])continue;
      const r=data[i*4],g=data[i*4+1],b=data[i*4+2];
      const key=(r>>2)<<12|(g>>2)<<6|(b>>2);let l=cache[key];
      if(l<0){let best=1e18;l=0;
        for(let j=0;j<pal.length;j++){const q=pal[j],dr=q[0]-r,dg=q[1]-g,db=q[2]-b,dd=dr*dr+dg*dg+db*db;if(dd<best){best=dd;l=j}}
        cache[key]=l}
      labels[i]=l;}
  }
  if(o.speckle>=1.5)mergeSmall(labels,w,h,o.speckle);
  const counts=new Array(pal.length).fill(0);let transparent=0;
  for(let i=0;i<n;i++){if(labels[i]>=0)counts[labels[i]]++;else transparent++}
  const order=pal.map((_,i)=>i).filter(i=>counts[i]>0).sort((a,b)=>counts[b]-counts[a]);
  const rank=new Int16Array(pal.length).fill(-1);order.forEach((l,r)=>rank[l]=r);
  const layers=[];
  order.forEach((l,r)=>{
    const mask=new Uint8Array(n);
    if(o.stacked&&o.mode!=='mono'){for(let i=0;i<n;i++)mask[i]=(labels[i]>=0&&rank[labels[i]]>=r)?1:0}
    else{for(let i=0;i<n;i++)mask[i]=labels[i]===l?1:0}
    const raw=maskLoops(mask,w,h);
    const loops=[];let nodes=0;
    for(const lp of raw){
      if(Math.abs(lp.area)<Math.max(1,o.speckle*.6))continue;
      const pts=simplifyLoop(lp,o.eps,o.smooth);
      if(pts.length<3)continue;
      loops.push({pts,area:loopArea(pts)});nodes+=pts.length;
    }
    if(loops.length)layers.push({hex:toHex(pal[l]),rgb:pal[l].map(v=>Math.round(v)),loops,nodes,share:counts[l]/n,visible:true});
  });
  return {layers,w,h,transparent};
}

/* ---------------- SVG building from layers ---------------- */
const fmtN=v=>{const s=(Math.round(v*100)/100).toString();return s==='-0'?'0':s};
function loopsToPath(loops,scale,ox,oy){
  scale=scale||1;ox=ox||0;oy=oy||0;let d='';
  for(const lp of loops){const pts=lp.pts;if(pts.length<2)continue;
    d+='M'+fmtN(pts[0][0]*scale+ox)+' '+fmtN(pts[0][1]*scale+oy);
    for(let i=1;i<pts.length;i++)d+='L'+fmtN(pts[i][0]*scale+ox)+' '+fmtN(pts[i][1]*scale+oy);
    d+='Z';}
  return d;
}
function registrationMarks(w,h,inset){
  const s=Math.min(w,h)*0.04+2,m=inset||s;
  const pts=[[m,m],[w-m,m],[m,h-m],[w-m,h-m]];
  return pts.map(([x,y])=>({pts:[[x-s/2,y-s/2],[x+s/2,y-s/2],[x+s/2,y+s/2],[x-s/2,y+s/2]],area:s*s}));
}
function layeredSvg(layers,srcW,srcH,opts){
  const o=Object.assign({widthMm:null,regMarks:false,only:null},opts||{});
  const scale=o.widthMm?o.widthMm/srcW:1;
  const W=o.widthMm||srcW,H=srcH*scale;
  const unit=o.widthMm?'mm':'';
  let body='';
  const list=o.only!=null?[layers[o.only]]:layers;
  list.forEach((l,i)=>{
    if(!l||l.visible===false)return;
    const idx=o.only!=null?o.only:i;
    const solid=l.loops.filter(lp=>!lp.fillNone),hollow=l.loops.filter(lp=>lp.fillNone);
    body+='<g id="layer-'+(idx+1)+'" data-color="'+l.hex+'">'
      +(solid.length?'<path fill="'+l.hex+'" fill-rule="evenodd" d="'+loopsToPath(solid,scale)+'"/>':'')
      +(hollow.length?'<path fill="none" stroke="'+l.hex+'" stroke-width="'+Math.max(0.4,W/300)+'" d="'+loopsToPath(hollow,scale)+'"/>':'')
      +'</g>\n';
  });
  if(o.regMarks){
    body+='<g id="registration-marks"><path fill="#000000" fill-rule="evenodd" d="'+loopsToPath(registrationMarks(W,H),1)+'"/></g>\n';
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+fmtN(W)+' '+fmtN(H)+'" width="'+fmtN(W)+unit+'" height="'+fmtN(H)+unit+'">\n'+body+'</svg>\n';
}

/* ---------------- SVG parsing (for svg->dxf and layered split) ---------------- */
function parseTransform(s){
  let m=[1,0,0,1,0,0];
  if(!s)return m;
  const re=/(\w+)\(([^)]*)\)/g;let t;
  const mul=(A,B)=>[A[0]*B[0]+A[2]*B[1],A[1]*B[0]+A[3]*B[1],A[0]*B[2]+A[2]*B[3],A[1]*B[2]+A[3]*B[3],A[0]*B[4]+A[2]*B[5]+A[4],A[1]*B[4]+A[3]*B[5]+A[5]];
  while((t=re.exec(s))){
    const a=t[2].split(/[\s,]+/).filter(Boolean).map(Number);let n=null;
    if(t[1]==='matrix'&&a.length===6)n=a;
    else if(t[1]==='translate')n=[1,0,0,1,a[0]||0,a[1]||0];
    else if(t[1]==='scale')n=[a[0]||1,0,0,a.length>1?a[1]:a[0]||1,0,0];
    else if(t[1]==='rotate'){const r=(a[0]||0)*Math.PI/180,c=Math.cos(r),sn=Math.sin(r);
      n=[c,sn,-sn,c,0,0];
      if(a.length>=3)n=mul(mul([1,0,0,1,a[1],a[2]],n),[1,0,0,1,-a[1],-a[2]]);}
    else if(t[1]==='skewX')n=[1,0,Math.tan((a[0]||0)*Math.PI/180),1,0,0];
    else if(t[1]==='skewY')n=[1,Math.tan((a[0]||0)*Math.PI/180),0,1,0,0];
    if(n)m=mul(m,n);
  }
  return m;
}
const xform=(m,p)=>[m[0]*p[0]+m[2]*p[1]+m[4],m[1]*p[0]+m[3]*p[1]+m[5]];
const mulM=(A,B)=>[A[0]*B[0]+A[2]*B[1],A[1]*B[0]+A[3]*B[1],A[0]*B[2]+A[2]*B[3],A[1]*B[2]+A[3]*B[3],A[0]*B[4]+A[2]*B[5]+A[4],A[1]*B[4]+A[3]*B[5]+A[5]];

function flattenPath(d,tol){
  tol=tol||0.25;
  const toks=String(d).match(/[MmLlHhVvCcSsQqTtAaZz]|[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g)||[];
  let i=0,cmd='',x=0,y=0,sx=0,sy=0,pc=null,pq=null;
  const subs=[];let cur=null;
  const num=()=>parseFloat(toks[i++]);
  const isCmd=t=>/^[A-Za-z]$/.test(t);
  const start=(nx,ny)=>{if(cur&&cur.pts.length)subs.push(cur);cur={pts:[[nx,ny]],closed:false};x=sx=nx;y=sy=ny;pc=pq=null};
  const line=(nx,ny)=>{if(!cur)start(x,y);cur.pts.push([nx,ny]);x=nx;y=ny;pc=pq=null};
  const cubic=(x1,y1,x2,y2,nx,ny)=>{
    const dist=Math.hypot(nx-x,ny-y)+Math.hypot(x1-x,y1-y)+Math.hypot(x2-nx,y2-ny);
    const steps=clamp(Math.ceil(dist/Math.max(tol*4,1)),4,64);
    for(let s=1;s<=steps;s++){const t=s/steps,u=1-t;
      cur.pts.push([u*u*u*x+3*u*u*t*x1+3*u*t*t*x2+t*t*t*nx,u*u*u*y+3*u*u*t*y1+3*u*t*t*y2+t*t*t*ny]);}
    pc=[2*nx-x2,2*ny-y2];pq=null;x=nx;y=ny;};
  const quad=(x1,y1,nx,ny)=>{
    const dist=Math.hypot(nx-x,ny-y)+Math.hypot(x1-x,y1-y);
    const steps=clamp(Math.ceil(dist/Math.max(tol*4,1)),4,64);
    for(let s=1;s<=steps;s++){const t=s/steps,u=1-t;
      cur.pts.push([u*u*x+2*u*t*x1+t*t*nx,u*u*y+2*u*t*y1+t*t*ny]);}
    pq=[2*nx-x1,2*ny-y1];pc=null;x=nx;y=ny;};
  const arc=(rx,ry,rot,laf,sf,nx,ny)=>{
    if(rx===0||ry===0){line(nx,ny);return}
    rx=Math.abs(rx);ry=Math.abs(ry);
    const phi=rot*Math.PI/180,cos=Math.cos(phi),sin=Math.sin(phi);
    const dx=(x-nx)/2,dy=(y-ny)/2;
    const x1=cos*dx+sin*dy,y1=-sin*dx+cos*dy;
    let lam=(x1*x1)/(rx*rx)+(y1*y1)/(ry*ry);
    if(lam>1){const s=Math.sqrt(lam);rx*=s;ry*=s}
    const numr=rx*rx*ry*ry-rx*rx*y1*y1-ry*ry*x1*x1,den=rx*rx*y1*y1+ry*ry*x1*x1;
    let co=den===0?0:Math.sqrt(Math.max(0,numr/den));
    if(laf===sf)co=-co;
    const cx1=co*rx*y1/ry,cy1=-co*ry*x1/rx;
    const cx=cos*cx1-sin*cy1+(x+nx)/2,cy=sin*cx1+cos*cy1+(y+ny)/2;
    const ang=(ux,uy,vx,vy)=>{let a=Math.acos(clamp((ux*vx+uy*vy)/(Math.hypot(ux,uy)*Math.hypot(vx,vy)||1),-1,1));
      if(ux*vy-uy*vx<0)a=-a;return a};
    const th1=ang(1,0,(x1-cx1)/rx,(y1-cy1)/ry);
    let dth=ang((x1-cx1)/rx,(y1-cy1)/ry,(-x1-cx1)/rx,(-y1-cy1)/ry);
    if(!sf&&dth>0)dth-=2*Math.PI;if(sf&&dth<0)dth+=2*Math.PI;
    const steps=clamp(Math.ceil(Math.abs(dth)*Math.max(rx,ry)/Math.max(tol*4,1)),4,96);
    for(let s=1;s<=steps;s++){const t=th1+dth*s/steps;
      const ex=rx*Math.cos(t),ey=ry*Math.sin(t);
      cur.pts.push([cos*ex-sin*ey+cx,sin*ex+cos*ey+cy]);}
    pc=pq=null;x=nx;y=ny;};
  while(i<toks.length){
    if(isCmd(toks[i]))cmd=toks[i++];
    if(!cmd)break;
    const rel=cmd===cmd.toLowerCase(),C=cmd.toUpperCase();
    if(C==='Z'){if(cur){cur.closed=true;subs.push(cur);cur=null}x=sx;y=sy;cmd='';continue}
    if(C==='M'){let nx=num(),ny=num();if(rel){nx+=x;ny+=y}start(nx,ny);cmd=rel?'l':'L';continue}
    if(!cur)start(x,y);
    if(C==='L'){let nx=num(),ny=num();if(rel){nx+=x;ny+=y}line(nx,ny)}
    else if(C==='H'){let nx=num();if(rel)nx+=x;line(nx,y)}
    else if(C==='V'){let ny=num();if(rel)ny+=y;line(x,ny)}
    else if(C==='C'){let a=[num(),num(),num(),num(),num(),num()];if(rel)a=a.map((v,j)=>v+(j%2?y:x));cubic(...a)}
    else if(C==='S'){let a=[num(),num(),num(),num()];if(rel)a=a.map((v,j)=>v+(j%2?y:x));
      const c1=pc||[x,y];cubic(c1[0],c1[1],a[0],a[1],a[2],a[3])}
    else if(C==='Q'){let a=[num(),num(),num(),num()];if(rel)a=a.map((v,j)=>v+(j%2?y:x));quad(...a)}
    else if(C==='T'){let nx=num(),ny=num();if(rel){nx+=x;ny+=y}const q=pq||[x,y];quad(q[0],q[1],nx,ny)}
    else if(C==='A'){const rx=num(),ry=num(),rot=num(),laf=num(),sf=num();let nx=num(),ny=num();if(rel){nx+=x;ny+=y}arc(rx,ry,rot,laf,sf,nx,ny)}
    else break;
  }
  if(cur&&cur.pts.length)subs.push(cur);
  return subs;
}

function parseLength(s){
  if(!s)return null;const m=String(s).trim().match(/^([-+]?[\d.]+)\s*(mm|cm|in|pt|pc|px|%)?$/i);
  if(!m)return null;return {v:parseFloat(m[1]),unit:(m[2]||'px').toLowerCase()};
}
function lengthToMm(len,dpi){
  if(!len)return null;
  switch(len.unit){case 'mm':return len.v;case 'cm':return len.v*10;case 'in':return len.v*25.4;
    case 'pt':return len.v*25.4/72;case 'pc':return len.v*25.4/6;
    default:return len.v*25.4/(dpi||96)}
}

/* Parse an SVG string into flattened shapes. Works in browser (DOMParser)
   and Node (regex fallback for tests). */
function parseSvg(text,opts){
  const o=Object.assign({tol:0.25},opts||{});
  const shapes=[];const warnings={text:0,use:0,clip:0,image:0,unsupported:0};
  let viewBox=null,width=null,height=null;
  const rootM=String(text).match(/<svg\b([^>]*)>/i);
  const attr=(s,n)=>{const m=s.match(new RegExp(n+'\\s*=\\s*"([^"]*)"','i'))||s.match(new RegExp(n+"\\s*=\\s*'([^']*)'",'i'));return m?m[1]:null};
  if(rootM){const a=rootM[1];
    const vb=attr(a,'viewBox');if(vb)viewBox=vb.split(/[\s,]+/).filter(Boolean).map(Number);
    width=parseLength(attr(a,'width'));height=parseLength(attr(a,'height'));}
  const byId={};
  // collect defs for <use>: id -> raw element string (regex path) / element (DOM path)
  const styleOf=(el,get)=>{
    const st={};
    const style=get('style');
    if(style)style.split(';').forEach(p=>{const [k,v]=p.split(':');if(k&&v)st[k.trim()]=v.trim()});
    ['fill','stroke','display','visibility','opacity'].forEach(k=>{const v=get(k);if(v!=null&&st[k]==null)st[k]=v});
    return st;
  };
  function shapeFrom(tag,get,mat,ctx){
    const st=styleOf(null,get);
    if(st.display==='none'||st.visibility==='hidden')return;
    const fill=st.fill!==undefined?st.fill:ctx.fill;
    const stroke=st.stroke!==undefined?st.stroke:ctx.stroke;
    const color=parseColor(fill)||parseColor(stroke)||[0,0,0];
    const fillNone=!parseColor(fill)&&!!parseColor(stroke);
    const layer=ctx.layer||('color-'+toHex(color).slice(1));
    const num=n=>parseFloat(get(n))||0;
    let subs=null;
    if(tag==='path')subs=flattenPath(get('d')||'',o.tol);
    else if(tag==='rect'){const x=num('x'),y=num('y'),w=num('width'),h=num('height');
      if(w>0&&h>0)subs=[{pts:[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],closed:true}];}
    else if(tag==='circle'||tag==='ellipse'){
      const cx=num('cx'),cy=num('cy'),rx=tag==='circle'?num('r'):num('rx'),ry=tag==='circle'?num('r'):num('ry');
      if(rx>0&&ry>0){const pts=[];const steps=clamp(Math.ceil(Math.PI*(rx+ry)/2),16,96);
        for(let s=0;s<steps;s++){const t=s/steps*2*Math.PI;pts.push([cx+rx*Math.cos(t),cy+ry*Math.sin(t)])}
        subs=[{pts,closed:true}];}}
    else if(tag==='line')subs=[{pts:[[num('x1'),num('y1')],[num('x2'),num('y2')]],closed:false}];
    else if(tag==='polyline'||tag==='polygon'){
      const nums=(get('points')||'').split(/[\s,]+/).filter(Boolean).map(Number);
      const pts=[];for(let i=0;i+1<nums.length;i+=2)pts.push([nums[i],nums[i+1]]);
      if(pts.length>1)subs=[{pts,closed:tag==='polygon'}];}
    if(!subs)return;
    for(const s of subs){
      const pts=s.pts.map(p=>xform(mat,p));
      if(pts.length>=2)shapes.push({pts,closed:!!s.closed,color,hex:toHex(color),layer,fillNone});
    }
  }
  const SHAPES=['path','rect','circle','ellipse','line','polyline','polygon'];
  if(typeof DOMParser!=='undefined'){
    const doc=new DOMParser().parseFromString(text,'image/svg+xml');
    const walk=(el,mat,ctx)=>{
      const tag=(el.tagName||'').toLowerCase();
      const get=n=>el.getAttribute?el.getAttribute(n):null;
      const m=mulM(mat,parseTransform(get('transform')));
      const st=styleOf(el,get);
      const nctx={fill:st.fill!==undefined?st.fill:ctx.fill,stroke:st.stroke!==undefined?st.stroke:ctx.stroke,
        layer:(tag==='g'&&(get('id')||get('data-name')))||ctx.layer};
      if(['defs','symbol','clippath','mask','pattern','marker','lineargradient','radialgradient','filter','style','title','desc','metadata'].includes(tag))return;
      if(get('clip-path')||get('mask'))warnings.clip++;
      if(tag==='text'||tag==='tspan'){if(tag==='text')warnings.text++;return}
      if(tag==='image'){warnings.image++;return}
      if(tag==='use'){
        warnings.use++;
        const href=get('href')||get('xlink:href')||'';
        const target=href.startsWith('#')?doc.getElementById(href.slice(1)):null;
        if(target){const um=mulM(m,[1,0,0,1,parseFloat(get('x'))||0,parseFloat(get('y'))||0]);walk(target,um,nctx)}
        return;
      }
      if(SHAPES.includes(tag)){shapeFrom(tag,get,m,nctx);return}
      for(const ch of el.children||[])walk(ch,m,nctx);
    };
    if(doc.documentElement)walk(doc.documentElement,[1,0,0,1,0,0],{});
  }else{
    // Node fallback: flat regex scan (no nesting of transforms beyond element/group attrs is approximated)
    const clean=String(text).replace(/<!--[\s\S]*?-->/g,'');
    const idRe=/<(\w+)\b[^>]*\bid="([^"]+)"[^>]*?(?:\/>|>[\s\S]*?<\/\1>)/g;let im;
    while((im=idRe.exec(clean)))byId[im[2]]=im[0];
    const scan=(str,mat,ctx,depth)=>{
      const re=/<(\/?)([a-zA-Z][\w:-]*)((?:\s+[\w:-]+(?:\s*=\s*(?:"[^"]*"|'[^']*'))?)*)\s*(\/?)>/g;
      let m;const stack=[];
      while((m=re.exec(str))){
        const closing=m[1]==='/',tag=m[2].toLowerCase(),attrs=m[3]||'',selfClose=m[4]==='/';
        const get=n=>attr(attrs,n);
        if(closing){if(stack.length&&stack[stack.length-1].tag===tag)stack.pop();continue}
        const parent=stack.length?stack[stack.length-1]:{mat,ctx};
        const mm=mulM(parent.mat,parseTransform(get('transform')));
        const st=styleOf(null,get);
        const nctx={fill:st.fill!==undefined?st.fill:parent.ctx.fill,stroke:st.stroke!==undefined?st.stroke:parent.ctx.stroke,
          layer:(tag==='g'&&(get('id')||get('data-name')))||parent.ctx.layer};
        if(parent.skip||['defs','symbol','clippath','mask','pattern','marker','lineargradient','radialgradient','filter','style','title','desc','metadata'].includes(tag)){
          if(!selfClose)stack.push({tag,mat:mm,ctx:nctx,skip:true});continue}
        if(get('clip-path')||get('mask'))warnings.clip++;
        if(tag==='text'){warnings.text++}
        else if(tag==='image'){warnings.image++}
        else if(tag==='use'){warnings.use++;
          const href=get('href')||get('xlink:href')||'';
          if(href.startsWith('#')&&byId[href.slice(1)]&&depth<4){
            scan(byId[href.slice(1)],mulM(mm,[1,0,0,1,parseFloat(get('x'))||0,parseFloat(get('y'))||0]),nctx,depth+1);}}
        else if(SHAPES.includes(tag))shapeFrom(tag,get,mm,nctx);
        if(!selfClose&&!SHAPES.includes(tag)&&tag!=='use')stack.push({tag,mat:mm,ctx:nctx});
      }
    };
    scan(clean,[1,0,0,1,0,0],{},0);
  }
  let ext=null;
  for(const s of shapes)for(const p of s.pts){
    if(!ext)ext={minX:p[0],minY:p[1],maxX:p[0],maxY:p[1]};
    else{ext.minX=Math.min(ext.minX,p[0]);ext.minY=Math.min(ext.minY,p[1]);ext.maxX=Math.max(ext.maxX,p[0]);ext.maxY=Math.max(ext.maxY,p[1])}}
  return {shapes,viewBox,width,height,extents:ext,warnings};
}

/* Group parsed shapes into layers (by group name, else colour). */
function shapesToLayers(shapes){
  const map=new Map();
  for(const s of shapes){
    const key=s.layer;
    if(!map.has(key))map.set(key,{name:key,hex:s.hex,rgb:s.color,loops:[],open:0,nodes:0,visible:true});
    const l=map.get(key);
    l.loops.push({pts:s.pts,area:loopArea(s.pts),closed:s.closed,fillNone:s.fillNone});
    if(!s.closed)l.open++;
    l.nodes+=s.pts.length;
  }
  return [...map.values()];
}

/* ---------------- preflight ---------------- */
function preflight(layers,mmPerUnit){
  let paths=0,nodes=0,open=0,tiny=0,smallest=Infinity;
  const seen=new Map();let duplicates=0;
  for(const l of layers){if(l.visible===false)continue;
    for(const lp of l.loops){
      paths++;nodes+=lp.pts.length;
      if(lp.closed===false)open++;
      let minX=1e18,minY=1e18,maxX=-1e18,maxY=-1e18;
      for(const p of lp.pts){minX=Math.min(minX,p[0]);maxX=Math.max(maxX,p[0]);minY=Math.min(minY,p[1]);maxY=Math.max(maxY,p[1])}
      const feat=Math.min(maxX-minX,maxY-minY)*mmPerUnit;
      if(feat>0)smallest=Math.min(smallest,feat);
      if(feat>0&&feat<1)tiny++;
      const key=lp.pts.length+':'+lp.pts.slice(0,3).map(p=>p.map(v=>Math.round(v*10)).join(',')).join(';')+':'+Math.round((maxX-minX)*10)+'x'+Math.round((maxY-minY)*10);
      if(seen.has(key))duplicates++;else seen.set(key,1);
    }}
  return {paths,nodes,open,duplicates,tiny,smallestMm:smallest===Infinity?null:smallest};
}

/* ---------------- DXF writer (R12-style POLYLINE, units declared) ---------------- */
const ACI=[[0,0,0,7],[255,0,0,1],[255,255,0,2],[0,255,0,3],[0,255,255,4],[0,0,255,5],[255,0,255,6],[255,255,255,7],[128,128,128,8],[192,192,192,9],[255,128,0,30],[128,0,255,200],[0,128,255,150],[255,0,128,210]];
function aciColor(rgb){
  if(!rgb)return 7;let best=7,bd=1e18;
  for(const [r,g,b,c] of ACI){const d=(r-rgb[0])**2+(g-rgb[1])**2+(b-rgb[2])**2;if(d<bd){bd=d;best=c}}
  return best;
}
const dxfName=s=>String(s||'layer').replace(/[^\w\- ]+/g,'-').slice(0,60)||'layer';
/* layers: [{name,rgb,loops:[{pts (in output units),closed}]}]; opts {unit:'mm'|'in'} */
function dxfWrite(layers,opts){
  const o=Object.assign({unit:'mm'},opts||{});
  const insunits=o.unit==='in'?1:4;
  const out=[];
  const pair=(c,v)=>{out.push(String(c));out.push(typeof v==='number'?(Math.round(v*10000)/10000).toString():String(v))};
  let minX=1e18,minY=1e18,maxX=-1e18,maxY=-1e18;
  const vis=layers.filter(l=>l.visible!==false&&l.loops.length);
  for(const l of vis)for(const lp of l.loops)for(const p of lp.pts){
    minX=Math.min(minX,p[0]);maxX=Math.max(maxX,p[0]);minY=Math.min(minY,-p[1]);maxY=Math.max(maxY,-p[1]);}
  if(minX>maxX){minX=minY=0;maxX=maxY=0}
  pair(0,'SECTION');pair(2,'HEADER');
  pair(9,'$ACADVER');pair(1,'AC1009');
  pair(9,'$INSUNITS');pair(70,insunits);
  pair(9,'$EXTMIN');pair(10,minX);pair(20,minY);pair(30,0);
  pair(9,'$EXTMAX');pair(10,maxX);pair(20,maxY);pair(30,0);
  pair(0,'ENDSEC');
  pair(0,'SECTION');pair(2,'TABLES');
  pair(0,'TABLE');pair(2,'LAYER');pair(70,vis.length);
  for(const l of vis){pair(0,'LAYER');pair(2,dxfName(l.name));pair(70,0);pair(62,aciColor(l.rgb));pair(6,'CONTINUOUS')}
  pair(0,'ENDTAB');pair(0,'ENDSEC');
  pair(0,'SECTION');pair(2,'ENTITIES');
  for(const l of vis){
    for(const lp of l.loops){
      if(lp.pts.length<2)continue;
      pair(0,'POLYLINE');pair(8,dxfName(l.name));pair(66,1);pair(70,lp.closed===false?0:1);
      for(const p of lp.pts){pair(0,'VERTEX');pair(8,dxfName(l.name));pair(10,p[0]);pair(20,-p[1]);pair(30,0)}
      pair(0,'SEQEND');pair(8,dxfName(l.name));
    }
  }
  pair(0,'ENDSEC');pair(0,'EOF');
  return out.join('\n')+'\n';
}
/* Scale traced/parsed layers (unit coords) to millimetres for a target width. */
function scaleLayers(layers,srcWidth,srcHeight,widthMm,regMarks){
  const s=widthMm/srcWidth;
  const out=layers.filter(l=>l.visible!==false).map((l,i)=>({
    name:(l.name||('layer-'+(i+1)))+(l.role&&!(l.name||'').endsWith('-'+l.role)?'-'+l.role:'')+(!l.name&&l.hex?'-'+l.hex.slice(1):''),
    rgb:l.rgb,hex:l.hex,role:l.role,
    loops:l.loops.map(lp=>({pts:lp.pts.map(p=>[p[0]*s,p[1]*s]),closed:lp.closed!==false,area:(lp.area||0)*s*s}))
  }));
  if(regMarks)out.push({name:'registration-marks',rgb:[0,0,0],hex:'#000000',
    loops:registrationMarks(widthMm,srcHeight*s).map(lp=>({pts:lp.pts,closed:true}))});
  return out;
}

/* ---------------- ZIP (store method) ---------------- */
const CRC_TABLE=(()=>{const t=new Int32Array(256);
  for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c}return t})();
function crc32(bytes){let c=0xFFFFFFFF;
  for(let i=0;i<bytes.length;i++)c=CRC_TABLE[(c^bytes[i])&255]^(c>>>8);
  return (c^0xFFFFFFFF)>>>0}
function zipStore(files){
  const enc=new TextEncoder();
  const chunks=[];const central=[];let offset=0;
  const u16=v=>[v&255,(v>>8)&255],u32=v=>[v&255,(v>>8)&255,(v>>16)&255,(v>>24)&255];
  for(const f of files){
    const name=enc.encode(f.name);
    const data=typeof f.data==='string'?enc.encode(f.data):f.data;
    const crc=crc32(data);
    const local=new Uint8Array([0x50,0x4B,3,4,...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0x21),
      ...u32(crc),...u32(data.length),...u32(data.length),...u16(name.length),...u16(0)]);
    chunks.push(local,name,data);
    const cen=new Uint8Array([0x50,0x4B,1,2,...u16(20),...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0x21),
      ...u32(crc),...u32(data.length),...u32(data.length),...u16(name.length),...u16(0),...u16(0),...u16(0),...u16(0),
      ...u32(0),...u32(offset)]);
    central.push(cen,name);
    offset+=local.length+name.length+data.length;
  }
  const cenSize=central.reduce((a,c)=>a+c.length,0);
  const end=new Uint8Array([0x50,0x4B,5,6,...u16(0),...u16(0),...u16(files.length),...u16(files.length),
    ...u32(cenSize),...u32(offset),...u16(0)]);
  const total=offset+cenSize+end.length;
  const out=new Uint8Array(total);let p=0;
  for(const c of [...chunks,...central,end]){out.set(c,p);p+=c.length}
  return out;
}

/* ---------------- bulk batch helpers ---------------- */
/* Weedability stats at finished size: tiny pieces (<1.6mm) and thin lines
   (<0.8mm estimated thickness) across visible layers. */
function weedStats(layers,mmPerUnit){
  let tiny=0,thin=0;
  for(const l of layers){if(l.visible===false)continue;
    for(const lp of l.loops){
      let minX=1e18,minY=1e18,maxX=-1e18,maxY=-1e18,per=0;
      lp.pts.forEach((p,i)=>{minX=Math.min(minX,p[0]);maxX=Math.max(maxX,p[0]);
        minY=Math.min(minY,p[1]);maxY=Math.max(maxY,p[1]);
        const q=lp.pts[(i+1)%lp.pts.length];per+=Math.hypot(q[0]-p[0],q[1]-p[1])});
      const feat=Math.min(maxX-minX,maxY-minY)*mmPerUnit;
      if(feat>0&&feat<1.6)tiny++;
      const thick=per>0?2*Math.abs(lp.area||0)/per*mmPerUnit:0;
      if(thick>0&&thick<0.8&&feat>=1.6)thin++;
    }}
  return {tiny,thin};
}
/* Unique folder base names for a batch: first keeps the name, later
   collisions get -2, -3... (case-insensitive, like common filesystems). */
function uniqueBaseNames(names){
  const seen=new Map();
  return names.map(n=>{
    const base=String(n||'design').replace(/[\\/:*?"<>|]+/g,'-').trim()||'design';
    const key=base.toLowerCase();
    const count=(seen.get(key)||0)+1;seen.set(key,count);
    return count===1?base:base+'-'+count;
  });
}
/* Assemble batch ZIP entries: one folder per ready design with flat SVG,
   layered SVG, DXF and per-layer SVG/DXF, plus a _report.txt rename map +
   per-file preflight summary. items: [{name,base,layers,srcW,srcH,status,
   reason,pf,warnings}] where base is already collision-unique. */
function bulkFiles(items,opts){
  const o=Object.assign({widthMm:200,regMarks:false},opts||{});
  const files=[];const lines=['Bulk PNG to SVG — batch report',''];
  for(const it of items){
    if(it.status!=='ready'||!it.layers||!it.layers.length){
      lines.push(it.name+' — '+(it.status||'skipped')+(it.reason?': '+it.reason:''));
      continue;
    }
    const b=it.base;
    if(b!==it.name.replace(/\.[^.]+$/,''))lines.push(it.name+' -> folder "'+b+'" (renamed, name was already used)');
    else lines.push(it.name+' -> folder "'+b+'"');
    if(it.pf)lines.push('  layers '+it.layers.length+', paths '+it.pf.paths+', nodes '+it.pf.nodes+
      (it.pf.smallestMm!=null?', smallest feature '+(Math.round(it.pf.smallestMm*100)/100)+' mm':''));
    for(const w of it.warnings||[])lines.push('  warning: '+w);
    files.push({name:b+'/'+b+'.svg',data:layeredSvg(it.layers,it.srcW,it.srcH,{widthMm:o.widthMm})});
    files.push({name:b+'/'+b+'-layered.svg',data:layeredSvg(it.layers,it.srcW,it.srcH,{widthMm:o.widthMm,regMarks:o.regMarks})});
    files.push({name:b+'/'+b+'.dxf',data:dxfWrite(scaleLayers(it.layers,it.srcW,it.srcH,o.widthMm,o.regMarks),{unit:'mm'})});
    it.layers.forEach((l,i)=>{if(l.visible===false)return;
      files.push({name:b+'/'+b+'-layer-'+(i+1)+'.svg',
        data:layeredSvg(it.layers,it.srcW,it.srcH,{widthMm:o.widthMm,only:i,regMarks:o.regMarks})});
      files.push({name:b+'/'+b+'-layer-'+(i+1)+'.dxf',
        data:dxfWrite(scaleLayers([l],it.srcW,it.srcH,o.widthMm,o.regMarks),{unit:'mm'})});
    });
  }
  files.push({name:'_report.txt',data:lines.join('\n')+'\n'});
  return files;
}


/* ---------------- stencil + text helpers ---------------- */
function labelComps(mask,w,h,val){
  const lab=new Int32Array(w*h).fill(-1),comps=[];
  for(let s=0;s<w*h;s++){if(mask[s]!==val||lab[s]>=0)continue;
    const id=comps.length,stack=[s];lab[s]=id;let cnt=0,touch=false;
    while(stack.length){const i=stack.pop();cnt++;const x=i%w,y=(i/w)|0;
      if(x===0||y===0||x===w-1||y===h-1)touch=true;
      const nb=[x>0?i-1:-1,x<w-1?i+1:-1,y>0?i-w:-1,y<h-1?i+w:-1];
      for(const j of nb)if(j>=0&&mask[j]===val&&lab[j]<0){lab[j]=id;stack.push(j)}}
    comps.push({id,cnt,touch});}
  return {lab,comps};
}
function stencilMask(data,w,h,opts){
  const o=Object.assign({thresh:150,contrast:0,invert:false,despeckle:0},opts||{});
  const mask=new Uint8Array(w*h),f=1+o.contrast/100;
  for(let i=0;i<w*h;i++){
    const a=data[i*4+3]/255;
    let lum=(data[i*4]*.299+data[i*4+1]*.587+data[i*4+2]*.114)*a+255*(1-a);
    lum=clamp((lum-128)*f+128,0,255);
    mask[i]=(lum<o.thresh)?1:0;
    if(o.invert)mask[i]^=1;
  }
  if(o.despeckle>0){
    const {lab,comps}=labelComps(mask,w,h,1);
    for(let i=0;i<w*h;i++)if(mask[i]&&comps[lab[i]].cnt<o.despeckle)mask[i]=0;
  }
  return mask;
}
function countIslands(mask,w,h){
  return labelComps(mask,w,h,0).comps.filter(c=>!c.touch).length;
}
/* Carve bridges: for each enclosed sheet island, find shortest path through
   cut pixels to outer sheet/border and clear a strip bridgePx wide, so the
   island stays attached to the sheet. Returns counts before/after. */
function bridgeIslands(maskIn,w,h,bridgePx){
  const mask=new Uint8Array(maskIn);
  const before=countIslands(mask,w,h);let bridges=0;
  const r=Math.max(0,Math.floor((bridgePx||3)/2));
  for(let guard=0;guard<before+2;guard++){
    const {lab,comps}=labelComps(mask,w,h,0);
    const island=comps.find(c=>!c.touch);
    if(!island)break;
    const outer=new Set(comps.filter(c=>c.touch).map(c=>c.id));
    const prev=new Int32Array(w*h).fill(-2),q=[];
    for(let i=0;i<w*h;i++)if(mask[i]===1){
      const x=i%w,y=(i/w)|0;
      const nb=[x>0?i-1:-1,x<w-1?i+1:-1,y>0?i-w:-1,y<h-1?i+w:-1];
      if(nb.some(j=>j>=0&&mask[j]===0&&lab[j]===island.id)){prev[i]=-1;q.push(i)}}
    let target=-1;
    for(let qi=0;qi<q.length&&target<0;qi++){
      const i=q[qi],x=i%w,y=(i/w)|0;
      if(x===0||y===0||x===w-1||y===h-1){target=i;break}
      const nb=[x>0?i-1:-1,x<w-1?i+1:-1,y>0?i-w:-1,y<h-1?i+w:-1];
      for(const j of nb){if(j<0)continue;
        if(mask[j]===0&&outer.has(lab[j])){target=i;break}
        if(mask[j]===1&&prev[j]===-2){prev[j]=i;q.push(j)}}}
    if(target<0)break;
    let cur=target;
    while(cur>=0){const x=cur%w,y=(cur/w)|0;
      for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){
        const nx=x+dx,ny=y+dy;
        if(nx>=0&&ny>=0&&nx<w&&ny<h)mask[ny*w+nx]=0;}
      cur=prev[cur];}
    bridges++;
  }
  return {mask,islandsBefore:before,islandsAfter:countIslands(mask,w,h),bridges};
}
function countCounters(layers){
  // A counter (hole, e.g. inside O) is a loop contained inside another loop.
  const loops=[];for(const l of layers)for(const lp of l.loops)loops.push(lp);
  const inside=(pt,poly)=>{let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){
    const xi=poly[i][0],yi=poly[i][1],xj=poly[j][0],yj=poly[j][1];
    if((yi>pt[1])!==(yj>pt[1])&&pt[0]<(xj-xi)*(pt[1]-yi)/(yj-yi)+xi)c=!c}return c};
  let n=0;
  for(const lp of loops){if(!lp.pts.length)continue;
    let depth=0;for(const o of loops)if(o!==lp&&inside(lp.pts[0],o.pts))depth++;
    if(depth%2===1)n++;}
  return n;
}
const PAPERS={a4:[210,297],letter:[215.9,279.4]};
function tilePlan(widthMm,heightMm,paper,overlapMm){
  const [pw,ph]=PAPERS[paper]||PAPERS.a4,margin=10,ov=overlapMm==null?10:overlapMm;
  const printW=pw-margin*2,printH=ph-margin*2;
  const stepX=Math.max(10,printW-ov),stepY=Math.max(10,printH-ov);
  const cols=widthMm<=printW?1:1+Math.ceil((widthMm-printW)/stepX);
  const rows=heightMm<=printH?1:1+Math.ceil((heightMm-printH)/stepY);
  const tiles=[];
  for(let row=0;row<rows;row++)for(let col=0;col<cols;col++)
    tiles.push({col,row,xMm:col*stepX,yMm:row*stepY,
      wMm:Math.min(printW,widthMm-col*stepX),hMm:Math.min(printH,heightMm-row*stepY)});
  return {paper:pw,pageW:pw,pageH:ph,margin,overlap:ov,printW,printH,cols,rows,tiles};
}
/* Tiled print PDF: JPEG of the stencil placed at exact mm size across pages,
   with overlap, registration crosses, page labels and a 50 mm check bar. */
function pdfTiled(jpeg,imgW,imgH,widthMm,heightMm,paper){
  const plan=tilePlan(widthMm,heightMm,paper,10);
  const pt=mm=>mm*72/25.4;
  const enc=new TextEncoder();const objs=[];let next=1;
  const addObj=body=>{const id=next++;objs.push({id,...body});return id};
  const imgId=addObj({stream:jpeg,dict:'/Type /XObject /Subtype /Image /Width '+imgW+' /Height '+imgH+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode'});
  const fontId=addObj({text:'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>'});
  const pageIds=[];
  for(const t of plan.tiles){
    const pw=pt(plan.pageW),ph=pt(plan.pageH),m=pt(plan.margin);
    const iw=pt(widthMm),ih=pt(heightMm);
    const ox=m-pt(t.xMm),oyTop=ph-m+pt(t.yMm);
    let c='q '+m.toFixed(2)+' '+m.toFixed(2)+' '+pt(plan.printW).toFixed(2)+' '+pt(plan.printH).toFixed(2)+' re W n\n';
    c+='q '+iw.toFixed(2)+' 0 0 '+ih.toFixed(2)+' '+ox.toFixed(2)+' '+(oyTop-ih).toFixed(2)+' cm /Im0 Do Q\nQ\n';
    const cross=(x,y)=>{const s=pt(4);return (x-s).toFixed(2)+' '+y.toFixed(2)+' m '+(x+s).toFixed(2)+' '+y.toFixed(2)+' l '+x.toFixed(2)+' '+(y-s).toFixed(2)+' m '+x.toFixed(2)+' '+(y+s).toFixed(2)+' l S\n'};
    c+='0.6 w 0 0 0 RG\n'+cross(m,ph-m)+cross(m+pt(plan.printW),ph-m)+cross(m,m)+cross(m+pt(plan.printW),m);
    c+='BT /F0 9 Tf '+m.toFixed(2)+' '+(ph-m+pt(4)).toFixed(2)+' Td (Stencil tile '+(t.col+1)+','+(t.row+1)+' of '+plan.cols+'x'+plan.rows+' - print at 100% / actual size) Tj ET\n';
    if(t.col===0&&t.row===0){
      const bx=m,by=m-pt(6);
      c+='2 w '+bx.toFixed(2)+' '+by.toFixed(2)+' m '+(bx+pt(50)).toFixed(2)+' '+by.toFixed(2)+' l S\n';
      c+='BT /F0 8 Tf '+bx.toFixed(2)+' '+(by-pt(4)).toFixed(2)+' Td (50 mm check bar) Tj ET\n';
    }
    const cid=addObj({stream:enc.encode(c),dict:''});
    pageIds.push(addObj({text:'<< /Type /Page /Parent PAGES /MediaBox [0 0 '+pw.toFixed(2)+' '+ph.toFixed(2)+'] /Contents '+cid+' 0 R /Resources << /XObject << /Im0 '+imgId+' 0 R >> /Font << /F0 '+fontId+' 0 R >> >> >>'}));
  }
  const pagesId=addObj({text:'<< /Type /Pages /Kids ['+pageIds.map(i=>i+' 0 R').join(' ')+'] /Count '+pageIds.length+' >>'});
  const catId=addObj({text:'<< /Type /Catalog /Pages '+pagesId+' 0 R >>'});
  const chunks=[enc.encode('%PDF-1.4\n')];let len=chunks[0].length;const offsets={};
  for(const o of objs){
    offsets[o.id]=len;
    let head=o.id+' 0 obj\n';
    if(o.stream){head+='<< '+o.dict+' /Length '+o.stream.length+' >>\nstream\n';
      const hb=enc.encode(head),tail=enc.encode('\nendstream\nendobj\n');
      chunks.push(hb,o.stream,tail);len+=hb.length+o.stream.length+tail.length;}
    else{const b=enc.encode(head+o.text.replace('PAGES',pagesId+' 0 R')+'\nendobj\n');
      chunks.push(b);len+=b.length;}
  }
  let xref='xref\n0 '+(next)+'\n0000000000 65535 f \n';
  for(let i=1;i<next;i++)xref+=String(offsets[i]).padStart(10,'0')+' 00000 n \n';
  xref+='trailer\n<< /Size '+next+' /Root '+catId+' 0 R >>\nstartxref\n'+len+'\n%%EOF\n';
  chunks.push(enc.encode(xref));
  const total=chunks.reduce((a,c)=>a+c.length,0),out=new Uint8Array(total);let p=0;
  for(const c of chunks){out.set(c,p);p+=c.length}
  return {pdf:out,plan};
}

const api={traceImage,layeredSvg,loopsToPath,registrationMarks,parseSvg,shapesToLayers,preflight,
  dxfWrite,scaleLayers,zipStore,crc32,parseColor,toHex,hexToRgb,lengthToMm,flattenPath,loopArea,
  weedStats,uniqueBaseNames,bulkFiles,stencilMask,bridgeIslands,countIslands,countCounters,tilePlan,pdfTiled,labelComps};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.CutCore=api;
})(typeof window!=='undefined'?window:globalThis);
