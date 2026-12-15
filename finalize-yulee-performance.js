const fs=require('fs'),path=require('path'),crypto=require('crypto');
const dir=path.join(__dirname,'public'),origin='https://www.yuleepaversealing.com',businessId='https://hydrosealpavers.com/#business';
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(x=>x.isDirectory()?walk(path.join(d,x.name)):[path.join(d,x.name)]);
const files=walk(dir).filter(f=>f.endsWith('.html'));
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const business={'@type':'LocalBusiness','@id':businessId,name:'HydroSeal',url:'https://hydrosealpavers.com/',telephone:'+1-904-537-5000',email:'info@hydrosealpavers.com',logo:'https://hydrosealpavers.com/assets/hero/Hydrosealpaversealing.png',image:'https://hydrosealpavers.com/assets/hero/paver-sealing-jacksonville-driveway.webp',areaServed:['Duval County','St. Johns County','Clay County','Nassau County'].map(n=>({'@type':'AdministrativeArea',name:n+', Florida'}))};
const normalize=(obj)=>{if(!obj||typeof obj!=='object')return;if(Array.isArray(obj)){obj.forEach(normalize);return;}if(obj['@id']===businessId&&['LocalBusiness','Organization'].includes(obj['@type'])){delete obj.alternateName;Object.assign(obj,business);}if(obj['@type']==='Service'&&obj.provider?.['@id']===businessId) obj.provider={'@id':businessId};for(const v of Object.values(obj))normalize(v);};
const allow=new Set(['yulee-home-hydroseal-v2','lc-regular-nav-layout','yulee-standard-footer-style','lc-regular-footer-layout','local-conversion-improvements','hs-responsive-safety','homeowner-content-improvements','yulee-local-image-fallback','site-floating-quote-style','yulee-customer-proof-style','lc-inline-resources','lc-area-resources-style']);
const block=/<style\b([^>]*)>([\s\S]*?)<\/style>/gi;
const contents=new Map(files.map(f=>[f,fs.readFileSync(f,'utf8')]));
const counts=new Map();
function eligible(m){const id=m[1].match(/\bid="([^"]+)"/)?.[1];return allow.has(id)&&!/\bmedia=|\bnonce=/.test(m[1])&&![...m[2].matchAll(/url\(\s*['"]?([^'")\s]+)/gi)].some(x=>!/^\/|^https?:|^data:|^#/.test(x[1]));}
for(const h of contents.values()){const head=h.split('</head>')[0];for(const m of head.matchAll(block)){if(!eligible(m))continue;counts.set(m[0],(counts.get(m[0])||0)+1);}}
const bundles=new Map();let widgets=0,dupes=0,styleCount=0,saved=0,schemas=0,imageFix=0,tracked=0;
for(const [file,initial] of contents){
 let h=initial.replace(/\/images\/images\/yulee-wildlight-paver-sealing\.webp/g,()=>{imageFix++;return '/images/yulee-wildlight-paver-sealing.webp';});
 const name=path.relative(dir,file);
 // Preserve schema ownership, service-specific areaServed and the original FAQ answers.
 let hasBusiness=false,hasProvider=false;
 h=h.replace(/(<script\b[^>]*type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/gi,(m,a,raw,z)=>{
  const obj=JSON.parse(raw);normalize(obj);const graph=obj['@graph']||[obj];
  if(graph.some(n=>n['@id']===businessId&&n['@type']==='LocalBusiness'))hasBusiness=true;
  if(graph.some(n=>n['@type']==='Service'&&n.provider?.['@id']===businessId))hasProvider=true;
  if(graph.some(n=>n['@type']==='Article')){
   for(const node of graph.filter(n=>n['@type']==='Article')){node.author={'@id':businessId};node.publisher={'@id':businessId};if(typeof node.image==='string')node.image={'@type':'ImageObject',url:node.image,contentUrl:node.image};}
  }
  schemas++;return a+JSON.stringify(obj).replace(/</g,'\\u003c')+z;
 });
 if(!hasBusiness){h=h.replace('</head>','<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org',...business})+'</script></head>');}
 if(name==='about.html'){
  const chat=/<div class="elfsight-app-8d93a5a4-3fe5-4e4e-a7d5-1856bb997b36" data-elfsight-app-lazy><\/div>/g;const all=[...h.matchAll(chat)];
  if(all.length>1){const last=all[all.length-1];h=h.slice(0,last.index)+h.slice(last.index+last[0].length);dupes++;}
 }
 // Use Elfsight's supported deferred service-core loader and keep lazy widgets.
 const old=/<script\b[^>]*src="https:\/\/elfsightcdn\.com\/platform\.js"[^>]*>\s*<\/script>/gi;
 const widget=/<div\b[^>]*class="[^"]*\belfsight-app-[a-f0-9-]{36}\b[^"]*"[^>]*>/gi;
 if(widget.test(h)){
  widget.lastIndex=0;h=h.replace(widget,m=>m.includes('data-elfsight-app-lazy')?m:m.slice(0,-1)+' data-elfsight-app-lazy>');
  h=h.replace(old,'').replace('</body>','<script src="https://static.elfsight.com/platform/platform.js" data-use-service-core defer></script></body>');widgets++;
 }
 // Only consolidate exact repeated CSS, preserving the original order and not moving calculator CSS.
 const split=h.indexOf('</head>');let hd=h.slice(0,split),rest=h.slice(split);
 const candidates=[...hd.matchAll(block)].filter(m=>eligible(m)&&(counts.get(m[0])||0)>=2);
 const runs=[];
 for(const m of candidates){const prev=runs[runs.length-1];if(prev&&/^\s*$/.test(hd.slice(prev.end,m.index))){prev.end=m.index+m[0].length;prev.items.push(m);}else runs.push({start:m.index,end:m.index+m[0].length,items:[m]});}
 for(const run of runs.reverse()){
  const css=run.items.map(m=>m[2]).join('\n')+'\n';
  const key=crypto.createHash('sha256').update(css).digest('hex').slice(0,16),url='/shared-style-'+key+'.css';
  if(!bundles.has(url)){bundles.set(url,css);fs.writeFileSync(path.join(dir,url.slice(1)),css);}
  const link='<link rel="stylesheet" href="'+url+'">';
  saved+=run.end-run.start-link.length;styleCount+=run.items.length;
  hd=hd.slice(0,run.start)+link+hd.slice(run.end);
 }
 h=hd+rest;
 if(!h.includes('/yulee-analytics.js')){h=h.replace('</head>','<script src="/yulee-analytics.js" defer></script></head>');tracked++;}
 if(name==='about.html'){h=h.replace('</main>','<p style="text-align:center;font-size:14px;margin:20px auto;padding:0 20px;">Website measurement and privacy: see the <a href="https://hydrosealpavers.com/privacy-policy">HydroSeal privacy policy</a>.</p></main>');}
 for(const m of h.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi))JSON.parse(m[1]);
 fs.writeFileSync(file,h);
}
for(const file of walk(dir).filter(f=>/\.(?:css|xml|txt)$/i.test(f))){const s=fs.readFileSync(file,'utf8');const out=s.replace(/\/images\/images\/yulee-wildlight-paver-sealing\.webp/g,()=>{imageFix++;return '/images/yulee-wildlight-paver-sealing.webp';});if(out!==s)fs.writeFileSync(file,out);}
fs.copyFileSync(path.join(__dirname,'yulee-analytics.js'),path.join(dir,'yulee-analytics.js'));
console.log('Yulee final optimization: '+files.length+' pages, '+schemas+' valid normalized JSON-LD blocks, '+imageFix+' duplicate-path image references corrected; '+styleCount+' repeated inline styles moved into '+bundles.size+' cacheable CSS bundles, '+saved+' HTML bytes removed; '+widgets+' deferred lazy Elfsight pages, '+dupes+' duplicate widget removed; '+tracked+' GA4 tag pages. Calculator scripts and styles unchanged.');
if(tracked!==files.length||!bundles.size)throw Error('Final optimization verification incomplete');
