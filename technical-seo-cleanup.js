const fs=require('fs');
const path=require('path');
const sharp=require('sharp');
const dir=path.join(__dirname,'public');
const origin='https://www.yuleepaversealing.com';
const guides=require('./learning-center-content.json');
const dates=new Map(guides.map(g=>['learning-center/'+g.slug+'.html',g.dateModified]));
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(x=>x.isDirectory()?walk(path.join(d,x.name)):[path.join(d,x.name)]);
const files=walk(dir).filter(f=>f.endsWith('.html'));
const assetCache=new Map();
const gitImage=/https:\/\/raw\.githubusercontent\.com\/GsCommand\/yulee\/(?:main|[a-f0-9]{40})\/([^"'\s<>?]+\.(?:webp|png|jpe?g))/gi;
const sourceOf=tag=>tag.match(/\bsrc="([^"]+)"/i)?.[1]||'';
const localFile=u=>{const clean=u.replace(origin,'').split(/[?#]/)[0];if(!clean.startsWith('/')||clean.startsWith('//'))return null;const f=path.resolve(dir,'.'+clean);return f.startsWith(dir+path.sep)&&fs.existsSync(f)&&fs.statSync(f).isFile()?f:null;};
const urlFor=u=>u.startsWith('/')?origin+u:u;
const getHero=h=>[...h.matchAll(/<img\b[^>]*>/gi)].map(m=>m[0]).find(t=>/\b(?:class="[^"]*\b(?:y-home-hero-bg|ys-hero-bg|community-hero-photo|lc-hero-photo|yw-hero-photo)\b[^"]*"|fetchpriority="high")/.test(t));
function setMeta(h,key,value,kind='property'){
 const pattern=new RegExp('<meta\\b(?=[^>]*\\b'+kind+'="'+key.replace(/[.*+?^$(){}|[\]\\]/g,'\\$&')+'")[^>]*>','gi');
 const tag='<meta '+kind+'="'+key+'" content="'+esc(value)+'">';
 if(pattern.test(h)){pattern.lastIndex=0;let first=true;return h.replace(pattern,()=>{if(first){first=false;return tag;}return '';});}
 return h.replace('</head>',tag+'</head>');
}
async function dimensions(f){if(!assetCache.has(f))assetCache.set(f,sharp(f).metadata());return assetCache.get(f);}
(async()=>{
 let imgCount=0,loadersFixed=0,remoteFixed=0,duplicateProof=0;
 const sitemap=[];
 const internalIssues=[];
 for(const file of files){
  const name=path.relative(dir,file).split(path.sep).join('/');
  let html=fs.readFileSync(file,'utf8');
  html=html.replace(gitImage,(full,asset)=>{if(!localFile('/'+asset))throw Error(name+': missing local replacement '+asset);remoteFixed++;return origin+'/'+asset;});
  if(name==='yulee-travertine-sealing.html'){
   const legacy=/<section class="travertine-static-proof"[^>]*>[\s\S]*?<\/section>/;
   if(legacy.test(html)&&html.includes('class="yulee-customer-proof"')){html=html.replace(legacy,'');duplicateProof++;}
  }
  const loader=/<script\b[^>]*src=["']https:\/\/elfsightcdn\.com\/platform\.js["'][^>]*>\s*<\/script>/gi;
  const count=(html.match(loader)||[]).length;
  const needs=/class="[^"]*\belfsight-app-[a-f0-9-]{36}\b/.test(html);
  if(needs&&count!==1){html=html.replace(loader,'').replace('</body>','<script src="https://elfsightcdn.com/platform.js" async></script></body>');loadersFixed++;}
  if(!needs&&count){html=html.replace(loader,'');loadersFixed++;}
  const tags=[...html.matchAll(/<img\b[^>]*>/gi)].map(m=>m[0]);
  for(const tag of new Set(tags)){
   const src=sourceOf(tag),f=localFile(src);
   if(!f)continue;
   if(!/\bwidth\s*=/.test(tag)||!/\bheight\s*=/.test(tag)){
    const meta=await dimensions(f);
    if(!meta.width||!meta.height)continue;
    let updated=tag.replace(/\s+(?:width|height)\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,'');
    updated=updated.replace(/\s*\/?>$/,' width="'+meta.width+'" height="'+meta.height+'" />');
    html=html.split(tag).join(updated);imgCount++;
   }
  }
  const hero=getHero(html),src=hero?sourceOf(hero):'';
  const image=src&&localFile(src)?urlFor(src):origin+'/yulee-sealing-pavers-header.webp';
  html=setMeta(html,'og:image',image);
  html=setMeta(html,'twitter:image',image,'name');
  html=setMeta(html,'twitter:card','summary_large_image','name');
  const alt=hero?.match(/\balt="([^"]*)"/)?.[1]||'HydroSeal paver surface example';
  // The alt text may contain entities already; omit stale text rather than double-encode it.
  html=html.replace(/<meta\b[^>]*property="og:image:alt"[^>]*>/gi,'');
  if(src&&localFile(src)){
   html=html.replace(/<link\b(?=[^>]*\brel="preload")(?=[^>]*\bas="image")[^>]*>/gi,'');
   const ss=hero?.match(/\bsrcset="([^"]+)"/)?.[1],sizes=hero?.match(/\bsizes="([^"]+)"/)?.[1];html=html.replace('</head>','<link rel="preload" as="image" href="'+esc(src)+'"'+(ss?' imagesrcset="'+esc(ss)+'" imagesizes="'+esc(sizes||'100vw')+'"':'')+' fetchpriority="high"></head>');
  }
  html=html.replace(/(<script\b[^>]*type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/gi,(m,a,raw,z)=>{
   const obj=JSON.parse(raw),graph=obj['@graph']||[obj];
   for(const node of graph){
    if(node['@type']==='Article')node.image=image;
    if(name==='index.html'&&node['@type']==='WebPage')node.primaryImageOfPage=image;
   }
   return a+JSON.stringify(obj).replace(/</g,'\\u003c')+z;
  });
  const canonical=origin+(name==='index.html'?'/':'/'+name);
  if(!html.match(/<link\b[^>]*rel="canonical"[^>]*>/i)?.[0].includes('href="'+canonical+'"'))throw Error(name+': canonical mismatch');
  if((html.match(loader)||[]).length!==(needs?1:0))throw Error(name+': Elfsight loader parity failed');
  if(gitImage.test(html))throw Error(name+': residual GitHub image URL');gitImage.lastIndex=0;
  for(const m of html.matchAll(/<a\b[^>]*href="([^"]+)"/gi)){
   const href=m[1].replace(/&amp;/g,'&');if(!href.startsWith('/')&&!href.startsWith(origin+'/'))continue;
   const clean=href.replace(origin,'').split(/[?#]/)[0];
   if(clean&&clean!=='/'&&!localFile(clean))internalIssues.push(name+' -> '+href);
  }
  fs.writeFileSync(file,html);
  sitemap.push({name,canonical,image:src&&localFile(src)?image:null,date:dates.get(name)});
 }
 const xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n'+sitemap.map(x=>'  <url><loc>'+esc(x.canonical)+'</loc>'+(x.date?'<lastmod>'+esc(x.date)+'</lastmod>':'')+(x.image?'<image:image><image:loc>'+esc(x.image)+'</image:loc></image:image>':'')+'</url>').join('\n')+'\n</urlset>\n';
 fs.writeFileSync(path.join(dir,'sitemap.xml'),xml);
 console.log('Technical SEO cleanup verified '+files.length+' pages: '+imgCount+' image tags with dimensions added, '+remoteFixed+' local image URL replacements, '+loadersFixed+' Elfsight loader repairs, '+duplicateProof+' duplicate customer proof section removed; synchronized hero preloads, OG/Twitter images, Article.image and sitemap.');
 console.log('Sitemap uses explicitly maintained article modification dates only; no fabricated date for other pages.');
 console.log('Internal URL check: '+internalIssues.length+' unresolved href occurrences'+(internalIssues.length?': '+[...new Set(internalIssues)].join('; '):''));
 if(internalIssues.length)throw Error('Unresolved local internal links');
})().catch(e=>{console.error(e);process.exitCode=1;});
