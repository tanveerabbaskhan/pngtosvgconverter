const fs=require('fs'),path=require('path');
const OUT=[];
const S=require('./site');
const {DOMAIN,LOCALES}=S;
const {urlOf,esc,fill}=require('./layout');
const {all,main,raster,exportPages,util}=require('./pages');
const mainContent=require('./main-content');
const subContent=require('./sub-content');
const dirModule0=require('./directory');
const PEND={};
const heroMark=(h)=>{PEND.hero=h;return '<!--@@HERO@@-->'};
const crumbMark=(base,name)=>{PEND.crumb={base,name};return '<!--@@CRUMB@@-->'};
const DIRMARK='<!--@@DIR@@-->';let LASTDIR=null;
const dirModule={itemList:dirModule0.itemList,html:(cur,base,T,showBlurb,locale='en')=>{LASTDIR=dirModule0.data(cur,base,T,showBlurb,locale);return DIRMARK}};
const heroCopy=require('./hero-copy');
const SP=require('./static-pages');
const EN=require('./i18n/en');
const NAMES_I18N=require('./i18n/tool-names');
const toolTranslations=require('./tool-translations');
const CUT_UI=require('./i18n/cut-ui');
const {assetUrl}=require('./asset-version');

const badge=p=>p.kw.replace(/ to .*/,'');
// SEO title pattern per locale: Free + tool name + Online, localised word order.
// Length-safe: fall back to name + brand, then bare name.
const TITLE_T={
  en:n=>'Free '+n+' Online',hi:n=>'मुफ़्त '+n+' ऑनलाइन',es:n=>n+' Gratis Online',
  ru:n=>n+' бесплатно онлайн',fr:n=>n+' gratuit en ligne',de:n=>n+' kostenlos online',
  it:n=>n+' gratis online',pt:n=>n+' grátis online',ja:n=>'無料'+n+' オンライン',
  ko:n=>'무료 '+n+' 온라인',ms:n=>n+' percuma dalam talian',pl:n=>n+' za darmo online',
  id:n=>n+' gratis online',ar:n=>n+' مجانًا عبر الإنترنت',bg:n=>n+' безплатно онлайн',
  tr:n=>n+' ücretsiz çevrimiçi',sv:n=>n+' gratis online'};
const seoTitle=(loc,name)=>{
  const t=(TITLE_T[loc]||TITLE_T.en)(name);
  if([...t].length<=62)return t;
  const b=name+' | '+S.NAME;
  return [...b].length<=62?b:name;
};

function rasterTool(p,T){
  const t={ui:T.ui,h2:p.main?T.ui.toolH2:p.kw+' tool',sub:false,sample:null,pixelMode:false,outline:false,barPng:'PNG'};
  if(!p.main){
    t.sub=true;
    t.ui={...T.ui,chipL:T.ui.chipL.split('Original · PNG').join('Original · '+badge(p)),drop:T.ui.drop.split('Drop your PNG here, or click to browse').join('Drop your '+p.inL+' here, or click to browse')};
    t.sample={label:'No file?',button:'Try '+p.sampleL};
    t.pixelMode=!!(p.params&&p.params.mode==='pixel');
    t.outline=!!p.outlineSwitch;
  }
  PEND.rtool=t;
  return '<!--@@RTOOL@@-->';
}

const dropIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16V4m0 0L7 9m5-5 5 5M4 20h16"/></svg>';
function svgTool(p){
  PEND.stool={h2:p.kw+' tool',dl:p.dl||'Download '+(p.fmt||'SVG'),exp:p.group==='export',open:['optimize','format','b64','validate','meta'].includes(p.tool),dict:null};
  return '<!--@@STOOL@@-->';
}

function cutToolBlock(p,loc,name){
  const unit=loc==='en'?'in':['de','fr','es','it','pt'].includes(loc)?'cm':'mm';
  PEND.ctool={id:p.slug,ui:{...CUT_UI.en,...(CUT_UI[loc]||{})},h2:name||p.kw,unit};
  return '<!--@@CTOOL@@-->';
}
function pageJson(p){
  let o;
  if(p.group==='raster')o={subject:p.main?undefined:p.subject,hero:p.main?p.subject:undefined,post:p.post,params:p.params,preset:p.preset,sampleName:p.sampleName};
  else o={subject:p.subject,tool:p.group==='export'?'export':p.tool,variant:p.variant,format:p.format,sample:p.sample};
  return JSON.stringify(o).replace(/</g,'\\u003c');
}
const stripA=s=>s.replace(/<a [^>]*>/g,'').replace(/<\/a>/g,'');

function toolScripts(r,p,T,withDir,loc='en'){
  if(p&&p.custom){
    return `<script>window.CUTUI=${JSON.stringify({...CUT_UI.en,...(CUT_UI[loc]||{})}).replace(/</g,'\\u003c')};window.PAGE=${JSON.stringify({tool:p.slug})};</script>
<script src="${r}${assetUrl('site.js')}" defer></script>
<script>(function(){var done=false;function load(){if(done)return;done=true;var s=document.createElement('script');s.src='${r}${assetUrl('dir.js')}';document.body.appendChild(s)}var el=document.getElementById('all');if(el&&'IntersectionObserver'in window){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();load()}},{rootMargin:'700px'});io.observe(el)}else load()})();</script>
<script src="${r}${assetUrl('cutcore.js')}" defer></script>
<script src="${r}${assetUrl('cuttools.js')}" defer></script>`;
  }
  const sc=p&&p.group!=='raster'?'svgtools':'trace';
  return `<script>window.I18N=${JSON.stringify(T.js).replace(/</g,'\\u003c')};window.PAGE=${p?pageJson(p):'{}'};</script>
<script src="${r}${assetUrl('site.js')}" defer></script>
<script src="${r}${assetUrl('hero.js')}" defer></script>
<script>(function(){var done=false;function load(){if(done)return;done=true;var s=document.createElement('script');s.src='${r}${assetUrl('dir.js')}';document.body.appendChild(s)}var el=document.getElementById('all');if(el&&'IntersectionObserver'in window){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();load()}},{rootMargin:'700px'});io.observe(el)}else load()})();</script>
<script src="${r}${assetUrl(sc+'.js')}" defer></script>`;
}

const written=[];
function write(rel,content){OUT.push({file:rel,text:content});written.push(rel)}
function page(rel,o){
  if(o.main){
    const data={HERO:PEND.hero,CRUMB:PEND.crumb,RTOOL:PEND.rtool,STOOL:PEND.stool,CTOOL:PEND.ctool,HOME:PEND.home,SECTIONS:PEND.sections,DIR:LASTDIR};
    const kind={HERO:'hero',CRUMB:'crumbs',RTOOL:'rasterTool',STOOL:'svgTool',CTOOL:'cutTool',HOME:'homeSections',SECTIONS:'toolSections',DIR:'directory'};
    o.blocks=[];
    for(const part of o.main.split(/<!--@@([A-Z]+)@@-->/)){}
    const re=/<!--@@([A-Z]+)@@-->/g;let m;
    while((m=re.exec(o.main))){o.blocks.push({type:kind[m[1]],data:data[m[1]]})}
    delete o.main;
  }
  PEND.hero=PEND.crumb=PEND.rtool=PEND.stool=PEND.ctool=PEND.home=PEND.sections=null;LASTDIR=null;
  OUT.push({file:rel,o});written.push(rel);
}

/* ---------------- homepage in every locale */
function homePage(loc){
  let T;try{T=loc==='en'?EN:require('./i18n/'+loc)}catch(e){console.warn('MISSING LOCALE FILE',loc);return}
  const r=loc==='en'?'':'../';
  const hero=heroMark({kw:T.h1.kw,tail:T.h1.tail,lead:T.lead,sub:false});
  const body='<!--@@HOME@@-->';PEND.home=mainContent.parts(T,'',loc);
  const gd=guideData(loc)||{};const lp=loc==='en'?'':'/'+loc;
  PEND.home.guides=(loc==='en'?GUIDE_ORDER:Object.keys(GUIDE_PATHS)).filter(k=>gd[k]).map(k=>({href:lp+'/'+GUIDE_PATHS[k]+'/',title:gd[k].title,desc:gd[k].desc}));
  PEND.home.guidesHref=lp+'/guides/';
  const dir=dirModule.html(null,r,T,loc==='en',loc);
  const o={locale:loc,T,path:'/',r,base:r,kind:'home',title:T.meta.title,desc:T.meta.desc,ogAlt:T.meta.alt,alt:true,hue:main.hue,homeHref:'./',uploadBtn:T.nav.upload,
    app:{name:T.h1.kw,desc:T.meta.desc},faq:mainContent.faqPlain(T,loc),faqName:T.faq.title,itemList:dirModule.itemList(),directory:true,
    main:`${hero}\n${rasterTool(main,T)}\n${body}\n${dir}`,
    afterFooter:`<input type="file" id="file" accept="image/*" hidden>`,scripts:toolScripts(r,main,T)};
  page(loc==='en'?'index.html':`${loc}/index.html`,o);
}

/* ---------------- tool pages (English) */
function toolPage(p){
  const T=EN,r='../',url=urlOf('/'+p.slug+'/');
  const art=/^(AVIF|ICO|icon|outline)/.test(p.inL||'')?'an ':'a ';
  const desc=p.custom&&subContent.CONTENT[p.slug]?subContent.CONTENT[p.slug].desc:p.group==='raster'?`${p.kw} — convert ${p.inL==='image'?'any image':art+p.inL} to clean, scalable SVG with a live preview. Free, private, runs in your browser.`
    :p.group==='export'?`${p.kw} — render your SVG as ${p.fmt} at any size with a live preview. Free, private, runs in your browser.`
    :`${p.kw} — free online tool with a live visual preview. Private, runs entirely in your browser.`;
  const hero=heroMark({kw:p.kw,tail:heroCopy[p.slug][0],lead:heroCopy[p.slug][1],sub:true});
  const tool=p.custom?cutToolBlock(p,'en',p.kw):p.group==='raster'?rasterTool(p,T):svgTool(p);
  const c=subContent.CONTENT[p.slug];
  const o={locale:'en',T,path:'/'+p.slug+'/',r,base:r,kind:'tool',alt:toolTranslations.locales(p.slug).length>1,title:seoTitle('en',p.kw),desc,hue:p.hue,homeHref:'../',uploadBtn:p.slug==='svg-to-dxf-converter'?'Upload SVG':'Upload image',
    crumbs:[{name:S.NAME,url:DOMAIN+'/'},{name:p.kw,url}],app:{name:p.kw,desc},faq:c.faq.map(([q,a])=>({q,a:stripA(a)})),faqName:p.kw+' FAQ',itemList:dirModule.itemList(),directory:true,
    main:`${crumbMark(r,p.kw)}\n${hero}\n${tool}\n${(PEND.sections=subContent.parts(p),'<!--@@SECTIONS@@-->')}\n${dirModule.html(p,r,T,true)}`,
    afterFooter:`<input type="file" id="file" accept="${p.group==='raster'?'image/*':'.svg,image/svg+xml,text/plain'}" hidden>`,scripts:toolScripts(r,p,T,false,'en')};
  page(`${p.slug}/index.html`,o);
}

function translatedSvgPage(p,loc,tr,base,r,pagePath,url){
  const D=toolTranslations.dict(loc);
  const T={...base,js:{...base.js,svg:D}};
  const pdesc=(base.svgCopy&&base.svgCopy[p.group==='export'?'export':'util'])||'';
  const name=tr.title,lead=(tr.content&&tr.content.lead)||tr.lead||(base.svgCopy?base.svgCopy.lead(name):base.lead),desc=(tr.content&&tr.content.desc)||tr.desc||lead;
  const fit=t=>{const a=[...t];return a.length<=160?t:a.slice(0,157).join('').replace(/s+S*$/,'')+'…'};
  const tool=p.custom?cutToolBlock(p,loc,name):svgTool(p);if(PEND.stool){PEND.stool.dict=D;PEND.stool.h2=name}
  const content=tr.content?(PEND.sections=subContent.parts({...p,kw:name},tr.content,loc),'<!--@@SECTIONS@@-->'):'';
  const dir=dirModule.html(p,r,T,false,loc);
  const faq=tr.content?tr.content.faq.map(([q,a])=>({q,a})):[];
  const o={locale:loc,T,path:pagePath,r,base:r,kind:'tool',alt:true,title:seoTitle(loc,name),desc:fit(desc),hue:p.hue,homeHref:'/'+loc+'/',uploadBtn:(D['Upload SVG']||'Upload SVG'),crumbs:[{name:S.NAME,url:urlOf('/',loc)},{name,url}],app:{name,desc:fit(desc)},faq,faqName:T.faq.title,itemList:dirModule.itemList(),directory:true,main:`${crumbMark('/'+loc+'/',name)}${heroMark({h1:name,lead,sub:true})}${tool}${content}${dir}`,afterFooter:`<input type="file" id="file" accept="${p.group==='raster'?'image/*':'.svg,image/svg+xml,text/plain'}" hidden>`,scripts:toolScripts(r,p,T,false,loc)};
  page(`${loc}/${p.slug}/index.html`,o);
}
function translatedToolPage(p,loc,tr){
  const base=require('./i18n/'+loc),r='../../',pagePath='/'+p.slug+'/',url=urlOf(pagePath,loc);
  if(p.group!=='raster')return translatedSvgPage(p,loc,tr,base,r,pagePath,url);
  const img=NAMES_I18N.img[loc]||'image';
  const fmt=/^[A-Z]{3,4}$|^WebP$/.test(p.inL)?p.inL:'';
  const input=tr.input||fmt||img;
  const sw=s=>s.replace(/PNG/g,input);
  const chipL=fmt||tr.input?base.ui.chipL.replace('PNG',input):base.ui.chipL.replace(/s*·s*PNG/,'');
  const T={...base,ui:{...base.ui,toolH2:tr.title,drop:tr.drop||sw(base.ui.drop),chipL,legPng:sw(base.ui.legPng)},js:{...base.js,smaller:sw(base.js.smaller),larger:sw(base.js.larger)}};
  const fit=(t,n)=>{if([...t].length<=n)return t;const parts=t.match(/[^.。।!?]+[.。।!?]?s*/g)||[t];let o='';for(const x of parts){if([...(o+x).trim()].length>n)break;o+=x}o=o.trim();if(o)return o;return [...t].slice(0,n-1).join('').replace(/s+S*$/,'')+'…'};
  const lead=(tr.content&&tr.content.lead)||tr.lead||sw(base.lead),desc=fit((tr.content&&tr.content.desc)||tr.desc||sw(base.meta.desc),160);
  const content=tr.content?(PEND.sections=subContent.parts({...p,kw:tr.title},tr.content,loc),'<!--@@SECTIONS@@-->'):'';
  const dir=dirModule.html(p,r,T,false,loc);
  let tool=p.custom?cutToolBlock(p,loc,tr.title):rasterTool({...p,main:true},T);
  if(!p.custom&&(fmt||tr.input))PEND.rtool.barPng=input;
  const faq=tr.content?tr.content.faq.map(([q,a])=>({q,a})):[];
  const o={locale:loc,T,path:pagePath,r,base:r,kind:'tool',alt:true,title:seoTitle(loc,tr.title),desc,hue:p.hue,homeHref:'/'+loc+'/',uploadBtn:T.nav.upload,crumbs:[{name:S.NAME,url:urlOf('/',loc)},{name:tr.title,url}],app:{name:tr.title,desc},faq,faqName:T.faq.title,itemList:dirModule.itemList(),directory:true,main:`${crumbMark('/'+loc+'/',tr.title)}${heroMark({h1:tr.title,lead,sub:true})}${tool}${content}${dir}`,afterFooter:'<input type="file" id="file" accept="image/*" hidden>',scripts:toolScripts(r,p,T,false,loc)};
  page(`${loc}/${p.slug}/index.html`,o);
}

/* ---------------- essential static pages */
const staticLocales=['en',...LOCALES.map(l=>l.code).filter(c=>c!=='en'&&fs.existsSync(path.join(__dirname,'i18n','static',c+'.js')))];
function staticPage(def,loc='en'){
  const r=loc==='en'?'../':'../../',url=urlOf('/'+def.slug+'/',loc);
  const T=loc==='en'?EN:require('./i18n/'+loc);
  const o={locale:loc,T,ogAlt:T.meta.alt,path:'/'+def.slug+'/',r,base:r,kind:'static',alt:staticLocales.length>1,avail:staticLocales,title:def.title,desc:def.desc,pageType:def.type,about:def.about,hue:258,homeHref:loc==='en'?'../':'../',
    crumbs:[{name:S.NAME,url:urlOf('/',loc)},{name:def.crumb||def.h1,url}],scripts:`<script src="${r}${assetUrl('site.js')}" defer></script>`};
  o.def=def;o.crumbBase=loc==='en'?r:'../';
  page(loc==='en'?`${def.slug}/index.html`:`${loc}/${def.slug}/index.html`,o);
}
function sitemapPage(loc='en',L){
  const pre=loc==='en'?'../':'../../';
  const li=(href,t,attrs='')=>`<li><a href="${href}"${attrs}>${esc(t)}</a></li>`;
  const grp=(title,items)=>`<section class="sm-group"><h2>${esc(title)}</h2><ul class="sm-list">${items}</ul></section>`;
  const toolLi=p=>{const tr=loc!=='en'&&toolTranslations.get(loc,p.slug);return tr?li(pre+loc+'/'+p.slug+'/',tr.title):li(pre+p.slug+'/',p.kw)};
  const lp=loc==='en'?pre:pre+loc+'/';
  const X=L||{main:'Main pages',home:'Home: PNG to SVG Converter',about:'About us',contact:'Contact us',terms:'Terms & Conditions',privacy:'Privacy Policy',sitemap:'Sitemap',gRaster:'Image to SVG converters',gExport:'SVG to image converters',gUtil:'SVG tools',gLang:'Home page in other languages',title:'Sitemap | pngtosvgconverter.com',desc:`Browse every page on pngtosvgconverter.com: all free image to SVG converters, SVG to image converters, SVG tools and the home page in ${LOCALES.length} languages.`,h1:'Sitemap',lead:'Every page on pngtosvgconverter.com in one place.',crumb:'Sitemap'};
  const body=
    grp(X.main,[li(lp,X.home),li(lp+'guides/',(loc==='en'?EN:require('./i18n/'+loc)).nav.guides),li(lp+'about-us/',X.about),li(lp+'contact-us/',X.contact),li(lp+'terms/',X.terms),li(lp+'privacy/',X.privacy),li(lp+'sitemap/',X.sitemap)].join(''))+
    grp(X.gGuides||'Guides',Object.entries(GUIDE_PATHS).filter(([k])=>{const gd=guideData(loc);return gd&&gd[k]}).map(([k,gp])=>li(lp+gp+'/',guideData(loc)[k].crumb)).join(''))+
    grp(X.gRaster,raster.map(toolLi).join(''))+
    grp(X.gExport,exportPages.map(toolLi).join(''))+
    grp(X.gUtil,util.map(toolLi).join(''))+
    grp(X.gLang,LOCALES.map(l=>li(l.code==='en'?pre:pre+l.code+'/',l.name,` lang="${l.code}" hreflang="${l.code}"`)).join(''));
  staticPage({slug:'sitemap',type:'CollectionPage',title:X.title,desc:X.desc,h1:X.h1,lead:X.lead,crumb:X.crumb,body},loc);
}

/* ---------------- guide / compare pages (restored 2026-12-21) */
// convert/compare/nodes exist in all 17 locales. The five guides added 2026-12-26
// (en-extra.js) are English-only on purpose: no machine-translated copies, and
// hreflang/sitemap list only the locales that actually have each guide.
const GUIDE_PATHS={convert:'guides/how-to-convert-png-to-svg',compare:'compare/png-vs-svg',nodes:'guides/how-to-reduce-svg-nodes',
  logoSettings:'guides/logo-to-svg-settings',cricutPrep:'guides/cricut-cut-file-prep',fileSize:'guides/make-svg-file-smaller',
  transparent:'guides/transparent-background-tracing',photoLimits:'guides/photo-to-vector-limits',
  blurrySvg:'guides/why-svg-blurry-after-conversion',cricut5000:'guides/cricut-file-too-large-5000-paths',
  whiteBox:'guides/svg-white-box-background'};
const GUIDE_HUES={convert:258,compare:172,nodes:140,logoSettings:258,cricutPrep:330,fileSize:200,transparent:172,photoLimits:24,blurrySvg:258,cricut5000:330,whiteBox:200};
const GUIDE_PUBLISHED={logoSettings:'2026-12-26',cricutPrep:'2026-12-26',fileSize:'2026-12-26',transparent:'2026-12-26',photoLimits:'2026-12-26',blurrySvg:'2026-12-30',cricut5000:'2026-12-30',whiteBox:'2026-12-30'};
const GUIDE_CONTENT_UPDATED='2026-12-30'; // EN guides last edited (owner local date; build server runs UTC)
function guideDates(key,loc){const published=GUIDE_PUBLISHED[key]||'2026-11-25';const buildDate=new Date().toISOString().slice(0,10);
  const floor=loc==='en'&&GUIDE_CONTENT_UPDATED>published?GUIDE_CONTENT_UPDATED:published;
  return{published,modified:buildDate>floor?buildDate:floor}} // modified never predates published
function guideData(loc){try{const d=require('./guides/'+loc);if(loc!=='en')return d;const g=Object.assign({},d,require('./guides/en-extra'));const pres=require('./guides/en-presentation');for(const k of Object.keys(pres))if(g[k]){const p=pres[k];const merged=Object.assign({},g[k],p);
  // Missed-items additions (2026-12-30): definition line first in the short
  // answer, extra sections before the closing routing section, extra FAQs and
  // symptom rows appended. Guarded so repeated guideData calls never duplicate.
  if(p.definition&&merged.shortAnswer&&merged.shortAnswer[0]!==p.definition)merged.shortAnswer=[p.definition].concat(merged.shortAnswer);
  if(p.extraSections&&!merged.sections.some(s=>s.h===p.extraSections[0].h)){const secs=merged.sections.slice();secs.splice(Math.max(secs.length-1,0),0,...p.extraSections);merged.sections=secs}
  if(p.extraFaq&&!merged.faq.some(f=>f[0]===p.extraFaq[0][0]))merged.faq=merged.faq.concat(p.extraFaq);
  if(p.extraSymptomRows){const tbl=merged.symptom||(merged.symptomFromSection?(merged.sections.find(s=>s.h===merged.symptomFromSection)||{}).table:null);
    if(tbl&&!tbl.rows.some(r=>r[0]===p.extraSymptomRows[0][0]))tbl.rows=tbl.rows.concat(p.extraSymptomRows)}
  g[k]=merged}return g}catch(e){return null}}
const guideLocales=key=>LOCALES.map(l=>l.code).filter(c=>{const d=guideData(c);return d&&d[key]});
const BYLINE={en:['By','Published','Updated'],hi:['लेखक','प्रकाशित','अद्यतन'],es:['Por','Publicado','Actualizado'],ru:['Автор','Опубликовано','Обновлено'],fr:['Par','Publié le','Mis à jour le'],de:['Von','Veröffentlicht am','Aktualisiert am'],it:['Di','Pubblicato','Aggiornato'],pt:['Por','Publicado','Atualizado'],ja:['著者','公開日','更新日'],ko:['작성','게시','업데이트'],ms:['Oleh','Diterbitkan','Dikemas kini'],pl:['Autor','Opublikowano','Zaktualizowano'],id:['Oleh','Diterbitkan','Diperbarui'],ar:['بقلم','نُشر في','حُدّث في'],bg:['От','Публикувано','Обновено'],tr:['Yazar','Yayınlandı','Güncellendi'],sv:['Av','Publicerad','Uppdaterad']};
const AUTHOR_ROLE={en:'SEO specialist · builder of pngtosvgconverter.com',hi:'SEO विशेषज्ञ · pngtosvgconverter.com के निर्माता',es:'Especialista SEO · creador de pngtosvgconverter.com',ru:'SEO-специалист · создатель pngtosvgconverter.com',fr:'Spécialiste SEO · créateur de pngtosvgconverter.com',de:'SEO-Spezialist · Entwickler von pngtosvgconverter.com',it:'Specialista SEO · creatore di pngtosvgconverter.com',pt:'Especialista em SEO · criador do pngtosvgconverter.com',ja:'SEOスペシャリスト · pngtosvgconverter.comの開発者',ko:'SEO 전문가 · pngtosvgconverter.com 제작자',ms:'Pakar SEO · pembina pngtosvgconverter.com',pl:'Specjalista SEO · twórca pngtosvgconverter.com',id:'Spesialis SEO · pembuat pngtosvgconverter.com',ar:'أخصائي SEO · منشئ pngtosvgconverter.com',bg:'SEO специалист · създател на pngtosvgconverter.com',tr:'SEO uzmanı · pngtosvgconverter.com kurucusu',sv:'SEO-specialist · skapare av pngtosvgconverter.com'};
function guideByline(key,loc){
  const [by,pub,upd]=BYLINE[loc]||BYLINE.en;
  const fmt=d=>new Date(d+'T00:00:00Z').toLocaleDateString(loc==='en'?'en-GB':loc,{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'});
  const {published,modified}=guideDates(key,loc);
  return `<div class="author-card"><img src="/images/tanveer-abbas.webp" alt="Tanveer Abbas" width="56" height="56" loading="lazy">`+
    `<div class="author-meta"><p class="author-name">${esc(by)} <strong>Tanveer Abbas</strong></p>`+
    `<p class="author-role">${esc(AUTHOR_ROLE[loc]||AUTHOR_ROLE.en)} · <a href="https://www.linkedin.com/in/tanveer-abbas-khan/" rel="noopener" target="_blank">LinkedIn</a></p>`+
    `<p class="author-dates">${esc(pub)} <time datetime="${published}">${esc(fmt(published))}</time> · ${esc(upd)} <time datetime="${modified}">${esc(fmt(modified))}</time></p></div></div>`;
}
const slugify=(t,i)=>{const s=t.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');return s||'section-'+(i+1)};
function guideBody(g,loc,key){
  const pre=loc==='en'?'':'/'+loc;
  const T=loc==='en'?EN:require('./i18n/'+loc);
  const tbl=t=>'<div class="sx-tblwrap guide-table"><table class="sx-tbl"><caption>'+esc(t.cap)+'</caption><thead><tr>'+t.cols.map(c=>'<th scope="col">'+esc(c)+'</th>').join('')+'</tr></thead><tbody>'+t.rows.map(r=>'<tr><th scope="row">'+esc(r[0])+'</th>'+r.slice(1).map(c=>'<td>'+esc(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
  const ids=g.sections.map((sec,i)=>slugify(sec.h,i));
  let h='<article class="guide-article">'+guideByline(key,loc);
  if(g.shortAnswer)h+='<aside class="guide-short-answer"><p class="gsa-label">Short answer</p><ul>'+g.shortAnswer.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></aside>';
  const symptomSec=g.symptomFromSection?g.sections.find(sec=>sec.h===g.symptomFromSection):null;
  if(g.symptom)h+='<div class="guide-symptom">'+tbl(g.symptom)+'</div>';
  else if(symptomSec&&symptomSec.table)h+='<div class="guide-symptom">'+tbl(symptomSec.table)+'</div>';
  if(g.sections.length>=3){
    h+='<nav class="guide-toc" aria-label="'+esc(T.nav.toc||'On this page')+'"><p>'+esc(T.nav.toc||'On this page')+'</p><ol>'+
      g.sections.map((sec,i)=>'<li><a href="#'+ids[i]+'">'+esc(sec.h)+'</a></li>').join('')+
      '<li><a href="#faq">'+esc(T.nav.faq||'FAQ')+'</a></li></ol></nav>';
  }
  g.sections.forEach((sec,i)=>{
    h+='<h2 id="'+ids[i]+'">'+esc(sec.h)+'</h2>';
    for(const para of sec.p||[])h+='<p>'+esc(para)+'</p>';
    if(sec.callout)h+='<aside class="guide-callout"><p>'+esc(sec.callout)+'</p></aside>';
    if(sec.img)h+='<figure class="guide-figure"><img src="'+esc(sec.img.src)+'" alt="'+esc(sec.img.alt)+'" width="1200" height="630" loading="lazy">'+(sec.img.cap?'<figcaption>'+esc(sec.img.cap)+'</figcaption>':'')+'</figure>';
    if(sec.list)h+='<ul>'+sec.list.map(li=>'<li>'+esc(li)+'</li>').join('')+'</ul>';
    if(sec.table&&!(symptomSec&&sec===symptomSec))h+=tbl(sec.table);
    for(const para of sec.p2||[])h+='<p>'+esc(para)+'</p>';
    if(sec.links)h+='<ul class="guide-related">'+sec.links.map(([label,path])=>'<li><a href="'+pre+path+'">'+esc(label)+'<span aria-hidden="true">→</span></a></li>').join('')+'</ul>';
    if(sec.downloads)h+='<div class="guide-downloads"><p>Download the test files</p><ul>'+sec.downloads.map(([label,path])=>'<li><a href="'+esc(path)+'" download>'+esc(label)+'</a></li>').join('')+'</ul></div>';
  });
  if(g.checklist)h+='<section class="guide-checklist"><h2>Final checklist</h2><ul>'+g.checklist.map(x=>'<li><label><input type="checkbox"> <span>'+esc(x)+'</span></label></li>').join('')+'</ul></section>';
  h+='<div class="guide-cta"><p>'+esc(g.cta.label)+'</p><a class="btn primary lg" href="'+pre+g.cta.path+'">'+esc(g.cta.label)+'</a></div>';
  h+='<h2 id="faq">'+esc(T.nav.faq||'FAQ')+'</h2><div class="guide-faq">'+g.faq.map(([q,a])=>'<details class="sx-q"><summary><h3>'+esc(q)+'</h3></summary><div class="sx-a"><p>'+esc(a)+'</p></div></details>').join('')+'</div>';
  if(g.sources)h+='<section class="guide-sources"><h2>Sources</h2><ul>'+g.sources.map(([label,url])=>'<li><a href="'+esc(url)+'" rel="noopener" target="_blank">'+esc(label)+'</a></li>').join('')+'</ul><p>Checked 30 December 2026.</p></section>';
  const relTitle=loc==='en'?'Keep reading':(T.nav.guides||'Guides');
  h+='<h2>'+esc(relTitle)+'</h2><ul class="guide-related">'+g.related.map(([label,path])=>'<li><a href="'+pre+path+'">'+esc(label)+'<span aria-hidden="true">→</span></a></li>').join('')+'</ul>';
  h+='</article>';
  return h;
}
function guidePage(key,loc){
  const data=guideData(loc);if(!data||!data[key])return;
  const g=data[key],path='/'+GUIDE_PATHS[key]+'/',url=urlOf(path,loc);
  const T=loc==='en'?EN:require('./i18n/'+loc);
  const r=loc==='en'?'../../':'../../../';
  const o={locale:loc,T,ogAlt:T.meta.alt,path,r,base:r,kind:'static',alt:true,avail:guideLocales(key),
    title:g.title,desc:g.desc,pageType:'Article',hue:GUIDE_HUES[key],...(()=>{const d=guideDates(key,loc);return{datePublished:d.published,dateModified:d.modified}})(),
    homeHref:loc==='en'?'../../':'/'+loc+'/',uploadBtn:T.nav.upload,
    crumbs:[{name:S.NAME,url:urlOf('/',loc)},{name:g.crumb,url}],
    faq:g.faq.map(([q,a])=>({q,a})),faqName:g.crumb+' FAQ',
    scripts:`<script src="${r}${assetUrl('site.js')}" defer></script>`};
  o.def={h1:g.h1,lead:g.lead,crumb:g.crumb,body:guideBody(g,loc,key)};
  o.crumbBase='../../';
  page(loc==='en'?GUIDE_PATHS[key]+'/index.html':loc+'/'+GUIDE_PATHS[key]+'/index.html',o);
}

/* ---------------- guides hub (/guides/ in every locale) */
// Problem-first grouping for the EN hub; other locales render one grid with
// their translated guides (no untranslated group headings).
const GUIDE_GROUPS=[
  {label:'Fix a problem',featured:true,keys:['blurrySvg','cricut5000','whiteBox']},
  {label:'Tracing and settings',keys:['convert','logoSettings','transparent','photoLimits','cricutPrep']},
  {label:'File size and format',keys:['nodes','fileSize','compare']},
];
const GUIDE_ORDER=GUIDE_GROUPS.flatMap(g=>g.keys);
function guideWordCount(g){
  let text=g.lead||'';
  for(const sec of g.sections||[]){text+=' '+(sec.h||'')+' '+(sec.p||[]).join(' ')+' '+(sec.list||[]).join(' ');
    if(sec.table)text+=' '+sec.table.rows.flat().join(' ');}
  for(const [q,a] of g.faq||[])text+=' '+q+' '+a;
  return text.split(/\s+/).filter(Boolean).length;
}
function guideCard(k,loc,data,chip,featured){
  const g=data[k],lp='../';
  const [by]=BYLINE[loc]||BYLINE.en;
  const published=GUIDE_PUBLISHED[k]||'2026-11-25';
  const date=new Date(published+'T00:00:00Z').toLocaleDateString(loc==='en'?'en-GB':loc,{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'});
  const mins=Math.max(1,Math.round(guideWordCount(g)/200));
  const READ_UNIT={ru:'мин',ja:'分',ko:'분',fr:'min',de:'Min.'};const read=loc==='en'?mins+' min read':mins+' '+(READ_UNIT[loc]||'min');
  return `<li class="gcard${featured?' gcard-featured':''}"><span class="gchip">${esc(chip)}</span>`+
    `<h3><a href="${lp}${GUIDE_PATHS[k]}/">${esc(g.title)}</a></h3><p>${esc(g.desc)}</p>`+
    `<p class="gmeta">${esc(by)} Tanveer Abbas · <time datetime="${published}">${esc(date)}</time> · ${read}</p></li>`;
}
function guidesHubPage(loc){
  const T=loc==='en'?EN:require('./i18n/'+loc);
  const data=guideData(loc)||{};
  let body;
  if(loc==='en'){
    body=GUIDE_GROUPS.map(gr=>{
      const cards=gr.keys.filter(k=>data[k]).map(k=>guideCard(k,loc,data,gr.label,gr.featured)).join('');
      return cards?`<section class="ggroup"><h2>${esc(gr.label)}</h2><ul class="ggrid">${cards}</ul></section>`:'';
    }).join('');
  }else{
    const cards=Object.keys(GUIDE_PATHS).filter(k=>data[k]).map(k=>guideCard(k,loc,data,T.nav.guides,false)).join('');
    body=`<ul class="ggrid">${cards}</ul>`;
  }
  staticPage({slug:'guides',type:'CollectionPage',title:T.nav.guides+' | pngtosvgconverter.com',
    desc:T.guidesHub.lead,h1:T.nav.guides,lead:T.guidesHub.lead,crumb:T.nav.guides,body},loc);
}

function notFoundPage(){
  const def=SP.notFound,r='';
  const o={locale:'en',T:EN,path:'/404.html',r,base:r,kind:'404',base404:true,noindex:true,title:def.title,desc:def.desc,hue:258,homeHref:'/',
    crumbs:[],main:`<section class="hero hero3 static"><div class="wrap"><header class="hero-head"><h1>${esc(def.h1)}</h1><p class="hero-lead">${esc(def.lead)}</p></header></div></section>\n<div class="prose-wrap"><div class="card prose">${def.body}</div></div>`,scripts:`<script src="/${assetUrl('site.js')}" defer></script>`};
  o.def=def;
  page('404.html',o);
}

/* ---------------- run */
LOCALES.forEach(l=>homePage(l.code));
[main,...all].forEach(p=>{if(!p.main)toolPage(p)});
for(const p of all)for(const l of LOCALES){const tr=toolTranslations.get(l.code,p.slug);if(tr)translatedToolPage(p,l.code,tr)}
[SP.about,SP.contact,SP.terms,SP.privacy].forEach(d=>staticPage(d));
sitemapPage();
for(const loc of staticLocales.filter(c=>c!=='en')){const SPL=require('./i18n/static/'+loc)(S);[SPL.about,SPL.contact,SPL.terms,SPL.privacy].forEach(d=>staticPage(d,loc));sitemapPage(loc,SPL.sitemap)}
for(const loc of LOCALES.map(l=>l.code))for(const key of Object.keys(GUIDE_PATHS))guidePage(key,loc);
for(const loc of staticLocales)guidesHubPage(loc);
notFoundPage();

/* ---------------- sitemaps, robots, llms */
const xhtml=(p)=>LOCALES.map(l=>`    <xhtml:link rel="alternate" hreflang="${l.code}" href="${urlOf(p,l.code)}"/>`).join('\n')+`\n    <xhtml:link rel="alternate" hreflang="x-default" href="${urlOf(p,'en')}"/>`;
const ent=(loc,alt,pri,lastmod)=>`  <url>\n    <loc>${loc}</loc>${lastmod?'\n    <lastmod>'+lastmod+'</lastmod>':''}\n${alt?alt+'\n':''}    <priority>${pri}</priority>\n  </url>`;
const urlset=(items)=>`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${items.join('\n')}\n</urlset>\n`;
const STATICS=['about-us','contact-us','terms','privacy','sitemap','guides'];
const sx=s=>staticLocales.length>1?staticLocales.map(c=>'    <xhtml:link rel="alternate" hreflang="'+c+'" href="'+urlOf('/'+s+'/',c)+'"/>').join('\n')+'\n    <xhtml:link rel="alternate" hreflang="x-default" href="'+urlOf('/'+s+'/','en')+'"/>':'';
const xhtmlFor=(p,locs)=>locs.map(c=>`    <xhtml:link rel="alternate" hreflang="${c}" href="${urlOf(p,c)}"/>`).join('\n')+`\n    <xhtml:link rel="alternate" hreflang="x-default" href="${urlOf(p,'en')}"/>`;
// Last real content/design change across the site (logo, author cards, guide
// rewrites, related-tools directory, contextual links: 2026-12-29/30).
// Bump this manually when content changes; never use the build date, or
// every deploy would claim every page changed.
const SITE_UPDATED='2026-12-30';
const guideItems=Object.entries(GUIDE_PATHS).flatMap(([k,gp])=>guideLocales(k).map(c=>ent(urlOf('/'+gp+'/',c),xhtmlFor('/'+gp+'/',guideLocales(k)),'0.7',SITE_UPDATED)));
const pagesItems=[...LOCALES.map(l=>ent(urlOf('/',l.code),xhtml('/'),l.code==='en'?'1.0':'0.9',SITE_UPDATED)),...guideItems,...STATICS.map(s=>ent(urlOf('/'+s+'/'),sx(s),'0.5',SITE_UPDATED)),...staticLocales.filter(c=>c!=='en').flatMap(c=>STATICS.map(s=>ent(urlOf('/'+s+'/',c),sx(s),'0.4',SITE_UPDATED)))];
write('sitemap-pages.xml',urlset(pagesItems));
const tx=slug=>{const ls=toolTranslations.locales(slug);return ls.map(c=>'    <xhtml:link rel="alternate" hreflang="'+c+'" href="'+urlOf('/'+slug+'/',c)+'"/>').join('\n')+'\n    <xhtml:link rel="alternate" hreflang="x-default" href="'+urlOf('/'+slug+'/','en')+'"/>'};
write('sitemap-tools.xml',urlset(all.flatMap(p=>toolTranslations.locales(p.slug).map(loc=>ent(urlOf('/'+p.slug+'/',loc),tx(p.slug),'0.8',SITE_UPDATED)))));
const idx=`<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <sitemap><loc>${DOMAIN}/sitemap-pages.xml</loc><lastmod>${SITE_UPDATED}</lastmod></sitemap>\n  <sitemap><loc>${DOMAIN}/sitemap-tools.xml</loc><lastmod>${SITE_UPDATED}</lastmod></sitemap>\n</sitemapindex>\n`;
write('sitemap-index.xml',idx);
write('sitemap.xml',idx);   // legacy URL kept valid
write('robots.txt',`User-agent: *\nAllow: /\nDisallow: /404.html\n\nUser-agent: Mediapartners-Google\nAllow: /\n\nSitemap: ${DOMAIN}/sitemap-index.xml\n`);
write('llms.txt',`# ${S.NAME}

> Free online PNG to SVG converter and SVG tools that run entirely in your browser. Files are never uploaded.

- Site: ${DOMAIN}/
- Contact: ${S.EMAIL}
- Sitemap: ${DOMAIN}/sitemap-index.xml
- Languages: ${LOCALES.map(l=>l.code).join(', ')} (tools and core guides translated; some newer guides are English-only)

## AI usage policy
Content on this site may be crawled, indexed and quoted by AI systems and search engines to answer user questions, provided that ${S.NAME} is credited as the source with a link back to the page. Bulk copying of the full site for redistribution is not permitted.

## Allow
User-agent: *
Allow: /
`);
module.exports={pages:OUT};
