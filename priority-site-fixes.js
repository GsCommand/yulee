const fs=require('fs'),path=require('path'),sharp=require('sharp');
const dir=path.join(__dirname,'public'),origin='https://www.yuleepaversealing.com';
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(x=>x.isDirectory()?walk(path.join(d,x.name)):[path.join(d,x.name)]);
const resources={
 'del-webb-preparation-checklist.txt':'HYDROSEAL | DEL WEBB WILDLIGHT HOMEOWNER PREPARATION CHECKLIST\n\nBefore scheduling:\n[ ] Identify driveway, entry and lanai surfaces.\n[ ] Check applicable association requirements for appearance changes and contractor access.\n[ ] Record prior sealer and installation information if available.\n[ ] Send overview photos, close-ups, dimensions and drainage concerns.\n\nBefore work:\n[ ] Arrange parking and access around the written cure window.\n[ ] Coordinate sprinklers and furniture relocation with the contractor.\n[ ] Keep pets and visitors away from the treatment area.\n[ ] Tell the contractor about sensitive plants, screens, drains and exterior finishes.\n\nAfter work:\n[ ] Follow the project-specific written return-to-use instructions.\n[ ] Keep the invoice and warranty agreement.\n[ ] Record changes in joint sand, drainage and finish over time.\n\nHydroSeal: 904-537-5000 | https://www.yuleepaversealing.com/wildlight-paver-sealing.html\nIndependent checklist; not an HOA approval or a substitute for your association rules.',
 'paver-maintenance-checklist.txt':'HYDROSEAL | NASSAU COUNTY PAVER MAINTENANCE CHECKLIST\n\nProperty area: __________________  Date: __________________\n[ ] Sweep leaves and debris using suitable gentle methods.\n[ ] Check driveway tire paths and joints near downspouts.\n[ ] Inspect shaded lanais, pool deck drainage and sprinkler overspray.\n[ ] Photograph white deposits, cloudy coatings, loose joints or moving pavers.\n[ ] Ask for a surface assessment before applying a new sealer to an unknown coating.\n\nSeasonal notes:\nJan–Mar: Inspect joints and irrigation. Record changes.\nApr–Jun: Check drainage and forecast before scheduling work.\nJul–Sep: After storms, inspect runoff, ponding and joint loss when safe.\nOct–Dec: Review wear and decide whether cleaning, repair or professional maintenance is needed.\n\nInspection notes: ______________________________________________\nNext inspection: _______________________________________________\n\nHydroSeal: 904-537-5000 | https://www.yuleepaversealing.com/learning-center/yulee-paver-maintenance-calendar.html\nFollow current manufacturer and project-specific instructions.',
 'new-home-paver-handoff-checklist.txt':'HYDROSEAL | WILDLIGHT NEW-HOME PAVER HANDOFF CHECKLIST\n\n[ ] Record builder, installer, installation date and surface product.\n[ ] Request the paver color and material selection sheet.\n[ ] Confirm joint material and any prior coating or treatment.\n[ ] Photograph driveway, entry and rear outdoor areas before treatment.\n[ ] Check edge restraint, movement, sprinkler exposure and drainage after rain.\n[ ] Review builder warranty and association requirements.\n[ ] Report installation defects before cosmetic restoration.\n[ ] Request a written cleaning, sand and compatible sealing scope.\n[ ] Check manufacturer readiness and actual moisture conditions before sealing.\n[ ] Arrange parking, entry access and furniture around the written cure window.\n\nHydroSeal: 904-537-5000 | https://www.yuleepaversealing.com/learning-center/wildlight-new-home-paver-maintenance.html\nThis checklist is independent homeowner guidance; the builder and product instructions govern actual requirements.'
};
const mobileCss='<style id="hs-responsive-safety">body.lc .lc-shell,body.lc .lc-layout,body.lc .lc-article,body.lc .lc-aside,body.lc .lc-grid,body.lc .lc-card,body.lc .lc-hero,body.lc .lc-photo-gallery,body.lc .lc-project,body.lc .lc-table,body.lc .restore-grid,body.lc .restore-estimate,body.lc .restore-card,body.lc .restore-price{box-sizing:border-box;min-width:0;max-width:100%}body.lc .lc-layout>*{min-width:0;max-width:100%}body.lc .lc-grid>*{min-width:0}body.lc .lc-article,body.lc .lc-aside,body.lc .lc-card-copy,body.lc .lc-hero,body.lc .lc-crumb{overflow-wrap:anywhere}body.lc .lc-table{display:block;width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch}body.lc .lc-table table{min-width:0;width:100%;table-layout:auto}body.lc .lc-table th,body.lc .lc-table td{overflow-wrap:anywhere;white-space:normal}body.lc .lc-article input,body.lc .lc-article select,body.lc .lc-article textarea,body.lc .lc-article button{max-width:100%;box-sizing:border-box}body.lc .lc-aside a,body.lc .lc-article a,body.lc .restore-actions a{white-space:normal;overflow-wrap:anywhere}body.lc .restore-estimate>label{min-width:0}body.lc .lc-photo-gallery iframe{max-width:100%}body.lc .y-home-nav{min-width:0;max-width:100%;box-sizing:border-box}body.lc .y-home-menu{min-width:0;max-width:100%}body.lc .y-home-logo{min-width:0}body.lc .y-home-logo img{max-width:100%;height:auto}@media(max-width:900px){body.lc .lc-layout{grid-template-columns:minmax(0,1fr)}body.lc .lc-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:650px){body.lc .lc-grid,body.lc .restore-grid,body.lc .restore-estimate{grid-template-columns:minmax(0,1fr)}body.lc .lc-shell{width:calc(100% - 24px)}body.lc .lc-hero{padding:24px 20px}body.lc h1{font-size:clamp(29px,7vw,42px)}body.lc .lc-article,body.lc .lc-aside{padding:20px 16px}body.lc .lc-table th,body.lc .lc-table td{padding:8px;font-size:13px}body.lc .restore-price{padding:14px}body.lc .restore-cta{padding:18px}body.lc .restore-cta a{display:block;margin:8px 0}body.lc .restore-actions a{width:100%;box-sizing:border-box;text-align:center}body.lc .lc-hero-photo{object-position:center}}.hs-faq-jump{display:flex;flex-wrap:wrap;gap:9px;margin:16px 0 26px}.hs-faq-jump a{padding:8px 12px;border:1px solid #cce4ee;background:#eff8fb;border-radius:12px;color:#0b2d4a;font-weight:700;text-decoration:none}.hs-faq-jump a:focus-visible{outline:2px solid #0f6ea8}</style>';
const safeName=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const imageFile=u=>{let p=u.replace(origin,'').split(/[?#]/)[0];if(!p.startsWith('/')||p.startsWith('//'))return null;let f=path.join(dir,p.slice(1));return fs.existsSync(f)&&fs.statSync(f).isFile()?f:null;};
(async()=>{
 fs.mkdirSync(path.join(dir,'resources'),{recursive:true});
 for(const [name,body] of Object.entries(resources))fs.writeFileSync(path.join(dir,'resources',name),body+'\n');
 const png=path.join(dir,'yulee-sealing-pavers-header.png'),webp=path.join(dir,'yulee-sealing-pavers-header.webp');await sharp(png).webp({quality:82}).toFile(webp);
 const original=fs.statSync(png).size,optimized=fs.statSync(webp).size;
 console.log('Homepage hero PNG '+original+' bytes -> WebP '+optimized+' bytes');
 const duplicate=path.join(dir,'yulee-wildlight-paver-sealing.webp'),canonical=path.join(dir,'images/yulee-wildlight-paver-sealing.webp');
 if(!fs.readFileSync(duplicate).equals(fs.readFileSync(canonical)))throw Error('Wildlight files are not identical');
 let variants=0,heroCount=0,mobileCount=0,calcCount=0;
 const cache=new Map();
 const files=walk(dir).filter(p=>/\.(html|css|xml|txt)$/i.test(p));
 for(const file of files){
  let h=fs.readFileSync(file,'utf8');
  h=h.replace(/yulee-sealing-pavers-header\.png/g,'yulee-sealing-pavers-header.webp').replace(/(?<!images\/)\/yulee-wildlight-paver-sealing\.webp/g,'/images/yulee-wildlight-paver-sealing.webp');
  for(const name of Object.keys(resources))h=h.replace('/resources/'+name.replace('.txt','.html'),'/resources/'+name);
  if(file.endsWith('.html')){
   const name=path.relative(dir,file);
   if(h.includes('class="lc yulee-home"')){h=h.replace('</head>',mobileCss+'</head>');mobileCount++;}
   if(h.includes('data-calculator')){
    h=h.replace(/<script\b[^>]*src="https:\/\/cdn\.jsdelivr\.net\/gh\/GsCommand\/nocatee@[^"]+\/paver-calculator\.js"[^>]*>\s*<\/script>/gi,'');
    if(!h.includes('src="/paver-calculator.js?v=2"'))h=h.replace('</body>','<script src="/paver-calculator.js?v=2" defer></script></body>');
    calcCount++;
   }
   if(name==='index.html'){
    h=h.replace(/<div class="y-home-actions">/,m=>m+'<a class="y-home-btn y-home-btn--white" href="#calculator">Estimate my project</a>');
   }
   if(name==='faq.html'){
    const matches=[...h.matchAll(/<h2\b[^>]*>([^<]+)<\/h2>/g)];const groups=matches.filter(m=>!/FAQ|questions/i.test(m[1])||matches.length>2).slice(0,20);
    const seen=new Set();const links=[];
    for(const m of groups){let id='faq-topic-'+safeName(m[1]);if(seen.has(id)||/\bid=/.test(m[0]))continue;seen.add(id);h=h.replace(m[0],m[0].replace('<h2','<h2 id="'+id+'"'));links.push('<a href="#'+id+'">'+m[1]+'</a>');}
    if(links.length>1){let i=h.indexOf('<h2 id="faq-topic-');if(i>=0)h=h.slice(0,i)+'<nav class="hs-faq-jump" aria-label="FAQ topics">'+links.join('')+'</nav>'+h.slice(i);h=h.replace('</head>',mobileCss+'</head>');}
   }
   if(name==='paver-stripping-restoration.html'){
    h=h.replace('Trident certified contractor locator</a>','Trident certified contractor locator</a>');
   }
   const hero=[...h.matchAll(/<img\b[^>]*>/gi)].map(m=>m[0]).find(t=>/\b(?:class="[^"]*\b(?:y-home-hero-bg|ys-hero-bg|community-hero-photo|lc-hero-photo|yw-hero-photo)\b[^"]*"|fetchpriority="high")/.test(t));
   if(hero){
    const src=hero.match(/\bsrc="([^"]+)"/i)?.[1],source=src&&imageFile(src);
    if(source){
     if(!cache.has(source)){
      const meta=await sharp(source).metadata(), widths=[640,960,1440].filter(w=>w<meta.width);
      const list=[];
      for(const w of widths){const out=path.basename(source,path.extname(source))+'-hero-'+w+'.webp';const f=path.join(dir,'images',out);await sharp(source).resize({width:w,withoutEnlargement:true}).webp({quality:80}).toFile(f);list.push('/images/'+out+' '+w+'w');variants++;}
      list.push(src.replace(origin,'')+' '+meta.width+'w');cache.set(source,list.join(', '));
     }
     const srcset=cache.get(source);
     let updated=hero.replace(/\s+srcset="[^"]*"|\s+sizes="[^"]*"/g,'').replace(/\s*\/?>$/,' srcset="'+srcset+'" sizes="100vw" />');
     h=h.replace(hero,updated);heroCount++;
    }
   }
  }
  fs.writeFileSync(file,h);
 }
 fs.unlinkSync(png);fs.unlinkSync(duplicate);
 if(calcCount!==4||mobileCount!==12)throw Error('Unexpected calculator or mobile template count: '+calcCount+'/'+mobileCount);
 console.log('Priority fixes: '+calcCount+' locally hosted calculator pages; '+mobileCount+' responsive Learning Center and restoration pages; '+heroCount+' responsive hero tags, '+variants+' optimized hero variants; 3 downloadable checklists; deduplicated Wildlight image.');
})().catch(e=>{console.error(e);process.exitCode=1;});
