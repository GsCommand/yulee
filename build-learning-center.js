const fs=require('fs');
const path=require('path');
const dir=path.join(__dirname,'public');
const base='https://www.yuleepaversealing.com';
const date='2026-12-15';
const guides=require('./learning-center-content.json');
const hub='/learning-center.html';
const url=g=>'/learning-center/'+g.slug+'.html';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const schema=o=>'<script type="application/ld+json">'+JSON.stringify(o).replace(/</g,'\\u003c')+'</script>';
const bySlug=new Map(guides.map(g=>[g.slug,g]));
const quote='https://hydrosealpavers.com/get-a-quote';
const logo='/images/yulee-hydroseal-logo.webp';
const business={'@id':'https://hydrosealpavers.com/#business','@type':'Organization',name:'HydroSeal',url:'https://hydrosealpavers.com/',telephone:'+1-904-537-5000',logo:base+logo};
const heroImages={
 'hub':'/yulee-sealing-pavers-header.png',
 'yulee-paver-sealing-cost-2027':'/driveway-lnk.png',
 'wildlight-new-home-paver-maintenance':'/images/yulee-wildlight-paver-sealing.webp',
 'new-paver-sealing-timing':'/yulee-sealing-pavers-header.png',
 'yulee-paver-sealing-projects':'/driveway-paver-resealed.webp',
 'del-webb-wildlight-paver-maintenance':'/yulee-wildlight-paver-sealing.webp',
 'amelia-island-coastal-paver-protection':'/yulee-paver-pool-deck-sealing.jpg',
 'nassau-county-paver-joint-sand-loss':'/yulee-paver-resealing.webp',
 'yulee-paver-maintenance-calendar':'/yulee-paver-pool-sealing.jpeg',
 'paver-sealing-warranty-comparison':'/yulee-sealing-pavers-header.png',
 'paver-sealer-failure-guide':'/yulee-natural-stone.jpg'
};
for(const [key,img] of Object.entries(heroImages)){
 if(!fs.existsSync(path.join(dir,img.slice(1))))throw Error(key+': missing hero image '+img);
}
for(const g of guides)if(!heroImages[g.slug])throw Error(g.slug+': missing hero assignment');
const heroPhoto=key=>'<img class="lc-hero-photo" src="'+heroImages[key]+'" alt="" aria-hidden="true" fetchpriority="high" decoding="async">';
const css=String.raw`
:root{--navy:#0b2d4a;--blue:#0f6ea8;--ink:#253b50;--muted:#51677b;--line:#dce6ed;--soft:#f4f8fb}*{box-sizing:border-box}body.lc{margin:0;background:var(--soft);font-family:Arial,sans-serif;color:var(--ink);line-height:1.7}body.lc a{color:var(--blue);text-underline-offset:3px}.lc-header{background:#fff;border-bottom:1px solid var(--line)}.lc-nav{max-width:1180px;margin:auto;display:flex;align-items:center;justify-content:space-between;gap:18px;padding:14px 20px}.lc-nav img{display:block;width:174px;height:auto}.lc-nav nav{display:flex;flex-wrap:wrap;align-items:center;gap:16px}.lc-nav nav a{font-weight:800;text-decoration:none;font-size:14px;color:var(--navy)}.lc-nav .lc-button,.lc-button{display:inline-block;background:var(--blue);color:white!important;padding:12px 18px;border-radius:12px;font-weight:800;text-decoration:none}.lc-shell{width:min(1180px,calc(100% - 40px));margin:auto}.lc-crumb{font-size:13px;margin:20px 0;color:var(--muted)}.lc-hero{padding:clamp(30px,5vw,64px);background:linear-gradient(135deg,#0b2d4a,#104d70);border-radius:28px;color:white}.lc-kicker{font-size:12px;letter-spacing:1.7px;font-weight:900;text-transform:uppercase;color:#1079ae}.lc-hero .lc-kicker{color:#95e0fa}.lc h1,.lc h2,.lc h3{font-family:Arial,sans-serif;font-weight:900;line-height:1.15;letter-spacing:-.025em}.lc h1{font-size:clamp(32px,5vw,56px);margin:12px 0 18px;color:inherit;max-width:920px}.lc-hero p{max-width:800px;font-size:18px;margin:0;color:#e6f3fa}.lc-meta{font-size:13px;color:var(--muted);margin:18px 0}.lc-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(230px,300px);gap:30px;align-items:start;margin:26px 0 54px}.lc-article,.lc-aside,.lc-card{background:#fff;border:1px solid var(--line);border-radius:24px;padding:clamp(20px,3.4vw,38px)}.lc-article h2{color:var(--navy);font-size:clamp(23px,3vw,31px);margin:34px 0 12px}.lc-article h3{color:var(--navy);font-size:21px}.lc-article p,.lc-article li{font-size:16px;line-height:1.75}.lc-article li{margin:5px 0}.lc-answer{background:#edf7fb;border-left:4px solid var(--blue);padding:18px 22px;border-radius:0 16px 16px 0;margin:0 0 24px}.lc-answer strong{color:var(--navy);display:block}.lc-answer p{margin:6px 0 0}.lc-aside h2{color:var(--navy);font-size:20px;margin:0 0 14px}.lc-aside a{display:block;margin:12px 0;font-weight:700}.lc-aside .lc-button{text-align:center}.lc-table{overflow-x:auto;margin:16px 0}.lc table{border-collapse:collapse;width:100%;font-size:14px;min-width:440px}.lc th,.lc td{padding:12px 14px;text-align:left;border:1px solid var(--line);vertical-align:top}.lc th{background:#eaf3f9;color:var(--navy)}.lc tbody tr:nth-child(even){background:#f8fafc}.lc-calc{display:grid;gap:10px;border:1px solid var(--line);background:var(--soft);border-radius:16px;padding:20px;margin:20px 0}.lc-calc label{font-weight:800}.lc-calc input,.lc-calc select{width:100%;padding:12px;background:white;border:1px solid #9badbd;border-radius:9px;font-size:16px}.lc-calc strong{font-size:24px;color:var(--navy)}.lc-check{list-style:none;padding-left:0}.lc-check li:before{content:"☐";margin-right:9px;color:var(--blue);font-size:20px}.lc-print{border:1px solid var(--blue);background:white;color:var(--blue);padding:11px 16px;font:inherit;font-weight:800;border-radius:10px;cursor:pointer}.lc-project{margin:20px 0}.lc-project img{width:100%;height:auto;max-height:480px;object-fit:contain;border-radius:18px;background:#eaf2f6}.lc-project figcaption{font-size:13px;color:var(--muted);margin-top:8px}.lc-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin:28px 0 52px}.lc-card{display:flex;flex-direction:column;padding:24px}.lc-card h2{font-size:23px;color:var(--navy);margin:12px 0}.lc-card h2 a{color:inherit;text-decoration:none}.lc-card p{font-size:15px;margin:0 0 18px}.lc-card>a{font-weight:800;margin-top:auto}.lc-footer{background:var(--navy);color:#d9e7f0;padding:30px 20px;text-align:center;font-size:14px}.lc-footer a{color:white;margin:0 7px}.lc-source-list{font-size:14px}.lc-source-list a{overflow-wrap:anywhere}.lc-related{border-top:1px solid var(--line);padding-top:14px;margin-top:30px}@media(max-width:900px){.lc-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.lc-layout{grid-template-columns:1fr}.lc-nav{flex-wrap:wrap}.lc-nav nav{gap:12px}}@media(max-width:600px){.lc-shell{width:calc(100% - 24px)}.lc-grid{grid-template-columns:1fr}.lc-nav img{width:140px}.lc-nav nav a{font-size:13px}.lc-hero{border-radius:20px}.lc-table{max-width:100%}}@media print{.lc-header,.lc-footer,.lc-crumb,.lc-aside,.lc-print,.lc-related,.lc-button{display:none!important}body.lc{background:white;color:black}.lc-shell,.lc-layout{width:100%;display:block}.lc-hero{background:white;color:black;padding:0}.lc-hero p,.lc-hero .lc-kicker{color:black}.lc-article{border:0;padding:0}.lc-table{overflow:visible}.lc table{min-width:0}.lc th,.lc td{padding:6px}}

.lc-hero{position:relative;isolation:isolate;overflow:hidden;min-height:330px;display:flex;flex-direction:column;justify-content:flex-end;background:#233849}
.lc-hero-photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;z-index:-2}
.lc-hero::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(5,24,38,.55),rgba(5,24,38,.35) 65%,rgba(5,24,38,.18));pointer-events:none}
.lc-hero h1,.lc-hero p,.lc-hero .lc-kicker{text-shadow:0 2px 10px rgba(0,0,0,.8)}
@media(max-width:600px){.lc-hero{min-height:300px}.lc-hero::before{background:rgba(5,24,38,.42)}}
@media print{.lc-hero-photo,.lc-hero::before{display:none!important}.lc-hero{min-height:0;background:#fff;color:#000}.lc-hero h1,.lc-hero p,.lc-hero .lc-kicker{text-shadow:none}.y-home-header,.yulee-standard-footer{display:none!important}}

.lc-grid .lc-card{padding:0;overflow:hidden}
.lc-card-photo-link{display:block;flex:0 0 auto;overflow:hidden;aspect-ratio:16/9;background:#e7edf2}
.lc-card-photo{display:block;width:100%;height:100%;object-fit:cover;object-position:center;transition:transform .25s ease}
.lc-card-photo-link:hover .lc-card-photo{transform:scale(1.035)}
.lc-card-photo-link:focus-visible{outline:3px solid #0f6ea8;outline-offset:-4px}
.lc-card-copy{display:flex;flex-direction:column;flex:1;padding:24px;min-width:0}
.lc-card-copy .lc-card-read{font-weight:800;margin-top:auto}
@media(prefers-reduced-motion:reduce){.lc-card-photo{transition:none}}

.lc-photo-gallery{margin:32px 0 48px;padding:clamp(20px,3.5vw,34px);border-radius:24px;border:1px solid #dce6ed;background:#fff}
.lc-photo-gallery h2{font-size:clamp(25px,3vw,34px);color:#0b2d4a;margin:10px 0 12px}
.lc-photo-gallery p{margin:0 0 22px;color:#51677b}
@media print{.lc-photo-gallery{display:none!important}}
`;
fs.mkdirSync(path.join(dir,'learning-center'),{recursive:true});
fs.writeFileSync(path.join(dir,'learning-center.css'),css);
// Reuse the final production homepage header and its actual mobile-menu script.
const home=fs.readFileSync(path.join(dir,'index.html'),'utf8');
const headerMatch=home.match(/<header class="y-home-header">[\s\S]*?<\/header>\s*<script\b[^>]*>[\s\S]*?<\/script>/i);
if(!headerMatch)throw Error('Regular Yulee navigation not found');
let nav=headerMatch[0].replace(/href="#calculator"/g,'href="/#calculator"');
if(!nav.includes('href="'+hub+'"')){
 const faq=/<a\b[^>]*href="\/faq\.html"[^>]*>[\s\S]*?<\/a>/i;
 const about=/<a\b[^>]*href="\/about\.html"[^>]*>[\s\S]*?<\/a>/i;
 const marker=faq.test(nav)?faq:about;
 if(!marker.test(nav))throw Error('Missing regular About menu');
 nav=nav.replace(marker,m=>m+'<a href="'+hub+'">Learning Center</a>');
}
const homeStyle=(home.match(/<style id="yulee-home-hydroseal-v2">[\s\S]*?<\/style>/i)||[])[0];
if(!homeStyle)throw Error('Regular navigation visual style not found');
const navStyles='<link rel="stylesheet" href="/home-hydroseal.css?v=1">'+homeStyle+'<style id="lc-regular-nav-layout">body.lc.yulee-home{background:#f4f8fb;color:#253b50}body.lc.yulee-home .y-home-header{position:relative;top:auto;left:auto;right:auto;padding:18px 0 0}body.lc.yulee-home .y-home-nav{line-height:1.25}body.lc.yulee-home .y-home-nav a{text-decoration:none}body.lc.yulee-home .y-home-logo img{height:auto}body.lc.yulee-home .y-home-quote{color:#fff}body.lc.yulee-home .y-home-call{color:var(--y-navy)}body.lc.yulee-home .y-home-mega a{color:#0b1220}body.lc.yulee-home .lc-shell{overflow:visible}@media(max-width:900px){body.lc.yulee-home .y-home-header{padding-top:10px}}</style>';
// Mirror the final homepage footer, including the same Learning Center link added to the homepage later in this build.
const footerMatch=home.match(/<footer\b[^>]*class="[^"]*\byulee-standard-footer\b[^"]*"[^>]*>[\s\S]*?<\/footer>/i);
const footerStyle=(home.match(/<style id="yulee-standard-footer-style">[\s\S]*?<\/style>/i)||[])[0];
if(!footerMatch||!footerStyle)throw Error('Regular homepage footer or style not found');
const foot=footerMatch[0].includes('href="'+hub+'"')?footerMatch[0]:footerMatch[0].replace(/<\/nav>/i,'<a href="'+hub+'">Learning Center</a></nav>');
const footerStyles=footerStyle+'<style id="lc-regular-footer-layout">body.lc .site-footer{font-size:14px;line-height:1.65}body.lc .site-footer nav{margin:0 auto 8px}body.lc .site-footer nav a{font-weight:700}body.lc .site-footer .yulee-footer-copy{font-size:14px}@media print{body.lc .site-footer{display:none!important}}</style>';
const galleryId='elfsight-app-bfab489f-7fca-4f05-ba5a-d92616b76b26';
const galleryLoader='<script src="https://elfsightcdn.com/platform.js" async></script>';
const gallerySection='<section class="lc-photo-gallery" aria-labelledby="lc-gallery-title"><span class="lc-kicker">Real HydroSeal work</span><h2 id="lc-gallery-title">Explore our paver restoration projects</h2><p>Browse our existing project photographs for driveway, pool deck and outdoor paver restoration examples.</p><div class="'+galleryId+'" data-elfsight-app-lazy></div></section>';
function withGallery(body){
 if(!body.includes(galleryId))body=body.replace('</main>',gallerySection+'</main>');
 if(!body.includes('https://elfsightcdn.com/platform.js'))body+=galleryLoader;
 if((body.match(new RegExp(galleryId,'g'))||[]).length!==1)throw Error('Expected one photo gallery per Learning Center page');
 return body;
}
function page(title,desc,route,graph,body,type='article'){
 const canonical=base+route;
 return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(title)+'</title><meta name="description" content="'+esc(desc)+'"><meta name="robots" content="index, follow, max-image-preview:large"><link rel="canonical" href="'+canonical+'"><link rel="icon" href="/favicon.ico"><link rel="stylesheet" href="/learning-center.css">'+navStyles+footerStyles+'<meta property="og:type" content="'+type+'"><meta property="og:site_name" content="Yulee Paver Sealing by HydroSeal"><meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(desc)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+base+heroImages[route===hub?'hub':route.slice('/learning-center/'.length,-5)]+'"><meta name="twitter:image" content="'+base+heroImages[route===hub?'hub':route.slice('/learning-center/'.length,-5)]+'"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+esc(title)+'">'+schema({'@context':'https://schema.org','@graph':graph})+'</head><body class="lc yulee-home">'+nav+withGallery(body)+foot+'</body></html>';
}
function crumb(items){return {'@type':'BreadcrumbList',itemListElement:items.map(([name,route],i)=>({'@type':'ListItem',position:i+1,name,item:base+route}))};}
const cardPhoto=g=>'<a class="lc-card-photo-link" href="'+url(g)+'" aria-label="'+esc('Read '+g.title)+'"><img class="lc-card-photo" src="'+heroImages[g.slug]+'" alt="" width="640" height="360" loading="lazy" decoding="async"></a>';
function cards(gs){return gs.map(g=>'<article class="lc-card">'+cardPhoto(g)+'<div class="lc-card-copy"><span class="lc-kicker">'+esc(g.category)+'</span><h2><a href="'+url(g)+'">'+esc(g.title)+'</a></h2><p>'+esc(g.description)+'</p><a class="lc-card-read" href="'+url(g)+'">Read the guide →</a></div></article>').join('');}
const hubDesc='Practical paver sealing guides for Yulee, Wildlight, Del Webb, Fernandina Beach and Amelia Island: cost estimates, new-home care, coastal maintenance, sand loss and warranty comparisons.';
const hubBody='<main class="lc-shell"><nav class="lc-crumb" aria-label="Breadcrumb"><a href="/">Home</a> / Learning Center</nav><section class="lc-hero">'+heroPhoto('hub')+'<span class="lc-kicker">HydroSeal homeowner resources</span><h1>Yulee Paver Sealing Learning Center</h1><p>Make informed decisions about cleaning, joint sand, sealing and restoration. Explore practical local guides, a starting-price calculator and a printable maintenance calendar.</p></section><p class="lc-meta">Published December 15, 2026 · Guides from HydroSeal, serving Yulee and Nassau County.</p><div class="lc-grid">'+cards(guides)+'</div></main>';
fs.writeFileSync(path.join(dir,'learning-center.html'),page('Yulee Paver Sealing Learning Center | HydroSeal',hubDesc,hub,[business,{'@type':'CollectionPage','@id':base+hub+'#webpage',url:base+hub,name:'Yulee Paver Sealing Learning Center',description:hubDesc,publisher:{'@id':business['@id']},mainEntity:{'@type':'ItemList',itemListElement:guides.map((g,i)=>({'@type':'ListItem',position:i+1,url:base+url(g),name:g.title}))}},crumb([['Home','/'],['Learning Center',hub]])],hubBody,'website'));
for(const g of guides){
 const route=url(g);
 const refs=g.refs.length?'<h2>Reference resources</h2><ul class="lc-source-list">'+g.refs.map(([n,u])=>'<li><a href="'+esc(u)+'">'+esc(n)+'</a></li>').join('')+'</ul>':'';
 const related=g.related.map(s=>{const r=bySlug.get(s);if(!r)throw Error('Unknown related guide: '+s);return '<li><a href="'+url(r)+'">'+esc(r.title)+'</a></li>';}).join('');
 const body='<main class="lc-shell"><nav class="lc-crumb" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="'+hub+'">Learning Center</a> / '+esc(g.category)+'</nav><header class="lc-hero">'+heroPhoto(g.slug)+'<span class="lc-kicker">'+esc(g.category)+' · Homeowner guide</span><h1>'+esc(g.title)+'</h1><p>'+esc(g.description)+'</p></header><p class="lc-meta">By <a href="/about.html">HydroSeal</a> · Published <time datetime="'+date+'">December 15, 2026</time> · Yulee, FL</p><div class="lc-layout"><article class="lc-article"><div class="lc-answer"><strong>Quick answer</strong><p>'+esc(g.answer)+'</p></div>'+g.body+refs+'<div class="lc-related"><h2>Continue learning</h2><ul>'+related+'</ul><p><a href="'+hub+'">All homeowner guides</a></p></div></article><aside class="lc-aside"><h2>Need a surface assessment?</h2><p>HydroSeal serves Yulee, Wildlight, Fernandina Beach and Amelia Island. Qualifying residential paver sealing includes a written two-year workmanship and adhesion warranty.</p><a class="lc-button" href="'+quote+'">Request a quote</a><a href="tel:+19045375000">Call 904-537-5000</a><h2>Local services</h2><a href="/yulee-driveway-paver-sealing.html">Driveway sealing</a><a href="/yulee-pool-deck-paver-sealing.html">Pool deck sealing</a><a href="/yulee-travertine-sealing.html">Travertine sealing</a><a href="/wildlight-paver-sealing.html">Wildlight</a><a href="/fernandina-beach-paver-sealing.html">Fernandina Beach</a><a href="/amelia-island-paver-sealing.html">Amelia Island</a><a href="/warranty.html">Written warranty</a></aside></div></main>';
 const article={'@type':'Article','@id':base+route+'#article',headline:g.title,description:g.description,datePublished:date,dateModified:g.dateModified||date,author:{'@id':business['@id']},publisher:{'@id':business['@id']},mainEntityOfPage:base+route,inLanguage:'en-US',articleSection:g.category,isPartOf:{'@id':base+hub+'#webpage'}};
 article.image=base+heroImages[g.slug];
 if(g.refs.length)article.citation=g.refs.map(x=>x[1]);
 fs.writeFileSync(path.join(dir,route.slice(1)),page(g.title+' | HydroSeal',g.description,route,[business,article,crumb([['Home','/'],['Learning Center',hub],[g.title,route]])],body));
}
const mapping={
 'yulee-driveway-paver-sealing.html':['yulee-paver-sealing-cost-2027','nassau-county-paver-joint-sand-loss','yulee-paver-sealing-projects'],
 'yulee-pool-deck-paver-sealing.html':['yulee-paver-sealing-cost-2027','yulee-paver-maintenance-calendar','paver-sealer-failure-guide'],
 'yulee-travertine-sealing.html':['amelia-island-coastal-paver-protection','paver-sealer-failure-guide','yulee-paver-sealing-cost-2027'],
 'wildlight-paver-sealing.html':['wildlight-new-home-paver-maintenance','del-webb-wildlight-paver-maintenance','new-paver-sealing-timing'],
 'fernandina-beach-paver-sealing.html':['amelia-island-coastal-paver-protection','nassau-county-paver-joint-sand-loss','yulee-paver-maintenance-calendar'],
 'amelia-island-paver-sealing.html':['amelia-island-coastal-paver-protection','paver-sealer-failure-guide','yulee-paver-maintenance-calendar'],
 'pressure-washing.html':['nassau-county-paver-joint-sand-loss','yulee-paver-maintenance-calendar','paver-sealer-failure-guide'],
 'yulee-house-washing.html':['yulee-paver-maintenance-calendar','wildlight-new-home-paver-maintenance','amelia-island-coastal-paver-protection']
};
const resourceStyle='<style id="lc-inline-resources">.lc-inline-resources{box-sizing:border-box;width:min(1180px,calc(100% - 40px));margin:36px auto;padding:28px;border:1px solid #dce6ed;background:#f4f9fc;border-radius:24px}.lc-inline-resources h2{font-size:clamp(23px,3vw,32px);line-height:1.15;color:#0b2d4a;margin:8px 0 16px}.lc-inline-resources .lc-inline-label{font-size:12px;font-weight:900;letter-spacing:1.4px;text-transform:uppercase;color:#0f6ea8}.lc-inline-resources ul{list-style:none;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.lc-inline-resources li{background:white;border:1px solid #dce6ed;border-radius:13px;padding:12px}.lc-inline-resources a{color:#0f6ea8;font-weight:800;text-decoration:underline;text-underline-offset:3px}.lc-inline-resources li a{display:block}.lc-inline-resources .lc-inline-all{display:inline-block;margin-top:14px}@media(max-width:700px){.lc-inline-resources ul{grid-template-columns:1fr}.lc-inline-resources{width:calc(100% - 24px);padding:20px}}</style>';
const areaResourceStyle='<style id="lc-area-resources-style">.lc-inline-resources.lc-area-resources{box-sizing:border-box;width:min(1180px,calc(100% - 40px));margin:36px auto;padding:28px;background:#f4f9fc;border:1px solid #dce6ed;border-radius:24px}.location-article .lc-inline-resources.lc-area-resources{width:100%;margin:0}.lc-inline-resources.lc-area-resources ul{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:18px 0 0;padding:0;list-style:none}.lc-inline-resources.lc-area-resources li.lc-inline-card{padding:0;margin:0;min-width:0;overflow:hidden;background:#fff;border:1px solid #dce6ed;border-radius:20px}.lc-inline-resources .lc-inline-card-link{display:flex;flex-direction:column;height:100%;color:#0b2d4a;text-decoration:none!important}.lc-inline-card-link img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;object-position:center;border-radius:0}.lc-inline-card-copy{display:flex;flex-direction:column;flex:1;padding:20px;min-width:0}.lc-inline-category{font-size:11px;font-weight:900;letter-spacing:1.3px;text-transform:uppercase;color:#0f6ea8}.lc-inline-resources .lc-inline-card-copy h3{font-family:Arial,sans-serif;font-size:clamp(18px,2vw,23px);font-weight:850;line-height:1.2;color:#0b2d4a;margin:10px 0}.lc-inline-resources .lc-inline-card-copy p{font-size:14px;line-height:1.6;color:#51677b;font-weight:400;margin:0 0 16px}.lc-inline-read{display:block;margin-top:auto;color:#0f6ea8;font-size:14px;font-weight:800}.lc-inline-card-link:hover .lc-inline-read{text-decoration:underline}.lc-inline-card-link:focus-visible{outline:3px solid #0f6ea8;outline-offset:-4px}@media(max-width:760px){.lc-inline-resources.lc-area-resources{width:calc(100% - 24px);padding:20px}.lc-inline-resources.lc-area-resources ul{grid-template-columns:1fr}}</style>';
const oldPages=fs.readdirSync(dir).filter(n=>n.endsWith('.html')&&n!=='learning-center.html');
for(const name of oldPages){
 const p=path.join(dir,name);let html=fs.readFileSync(p,'utf8');
 const navlink='<a href="'+hub+'">Learning Center</a>';
 // Prefer the existing About dropdown; otherwise retain the site's layout and add the link to its footer.
 let navAdded=false;
 html=html.replace(/<header\b[^>]*>[\s\S]*?<\/header>/i,h=>{
   if(h.includes('href="'+hub+'"')){navAdded=true;return h;}
   const match=/<a\b[^>]*href="\/faq\.html"[^>]*>[\s\S]*?<\/a>/i;
   if(match.test(h)){navAdded=true;return h.replace(match,m=>m+navlink);}
   const about=/<a\b[^>]*href="\/about\.html"[^>]*>[\s\S]*?<\/a>/i;
   if(about.test(h)){navAdded=true;return h.replace(about,m=>m+navlink);}
   return h;
 });
 html=html.replace(/<footer\b[^>]*>[\s\S]*?<\/footer>/i,f=>f.includes('href="'+hub+'"')?f:f.replace(/<\/nav>/i,navlink+'</nav>'));
 const slugs=mapping[name];
 if(slugs){
   const areaCards=true;
   const items=slugs.map(s=>{const g=bySlug.get(s);
     if(!areaCards)return '<li><a href="'+url(g)+'">'+esc(g.title)+'</a></li>';
     return '<li class="lc-inline-card"><a class="lc-inline-card-link" href="'+url(g)+'"><img src="'+heroImages[g.slug]+'" alt="" width="640" height="360" loading="lazy" decoding="async"><div class="lc-inline-card-copy"><span class="lc-inline-category">'+esc(g.category)+'</span><h3>'+esc(g.title)+'</h3><p>'+esc(g.description)+'</p><span class="lc-inline-read">Read the guide →</span></div></a></li>';
   }).join('');
   const block='<section class="lc-inline-resources'+(areaCards?' lc-area-resources':'')+'" aria-label="Homeowner guides"><span class="lc-inline-label">HydroSeal Learning Center</span><h2>Helpful homeowner guides</h2><ul>'+items+'</ul><a class="lc-inline-all" href="'+hub+'">Explore all paver maintenance guides →</a></section>';
   if(areaCards){
     const faq=/<section\b[^>]*class="[^"]*\bfaq-section\b[^"]*"[^>]*>/i;
     if(!faq.test(html))throw Error(name+': FAQ section missing');
     html=html.replace(faq,m=>block+'\n'+m);
     if(slugs.length!==3 || (block.match(/class="lc-inline-card"/g)||[]).length!==3)throw Error(name+': expected three guide photo cards');
     console.log(name+': verified three linked guide image cards immediately above FAQ');
   }else{
     if(!/<\/main>/i.test(html))throw Error(name+': no main for resource links');
     html=html.replace(/<\/main>/i,block+'</main>');
   }
   html=html.replace(/<\/head>/i,resourceStyle+(areaCards?areaResourceStyle:'')+'</head>');
 }
 if(!html.includes('href="'+hub+'"'))throw Error(name+': learning center link missing');
 fs.writeFileSync(p,html);
 console.log(name+': linked homeowner guides'+(navAdded?' and navigation':''));
}
// Rebuild the sitemap from actual generated files, avoiding old/deleted entries and malformed XML.
const oldSitemap=fs.readFileSync(path.join(__dirname,'sitemap.xml'),'utf8');
const imageMap=new Map();
for(const entry of oldSitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)){
 const u=entry[1].match(/<loc>([^<]+)<\/loc>/);
 const image=entry[1].match(/<image:loc>([^<]+)<\/image:loc>/);
 if(u&&image)imageMap.set(u[1],image[1]);
}
imageMap.set(base+'/learning-center/yulee-paver-sealing-projects.html',base+'/driveway-paver-resealed.webp');
const all=fs.readdirSync(dir).filter(n=>n.endsWith('.html')).concat(guides.map(g=>url(g).slice(1)));
const canonicalOf=n=>base+(n==='index.html'?'/':'/'+n);
const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n'+all.map(n=>{
 const u=canonicalOf(n);const key=n==='learning-center.html'?'hub':n.startsWith('learning-center/')?n.slice('learning-center/'.length,-5):null;const img=key?base+heroImages[key]:imageMap.get(u);
 const goodImg=img&&img.startsWith(base+'/')&&fs.existsSync(path.join(dir,img.slice(base.length+1)));
 return '  <url><loc>'+esc(u)+'</loc><lastmod>'+date+'</lastmod>'+(goodImg?'<image:image><image:loc>'+esc(img)+'</image:loc></image:image>':'')+'</url>';
}).join('\n')+'\n</urlset>\n';
fs.writeFileSync(path.join(dir,'sitemap.xml'),sitemap);
const llmsPath=path.join(dir,'llms.txt');
let llms='# Yulee Paver Sealing by HydroSeal\n\n> HydroSeal is a Northeast Florida paver restoration and protection business serving Yulee and Nassau County. This website is its local homeowner resource and service website, not a separate business.\n\nBusiness: HydroSeal\nMain website: https://hydrosealpavers.com/\nLocal website: '+base+'/\nPhone: 904-537-5000\nEmail: info@hydrosealpavers.com\nCertification: Trident Master Certified\nPublished starting prices: concrete and brick pavers $1.50 per square foot; travertine and natural stone $1.60 per square foot. Project-specific terms apply.\nWarranty: qualifying residential projects include a written two-year workmanship and coating-adhesion warranty, subject to exclusions and written terms.\nService coverage: Yulee, Wildlight (including Del Webb Wildlight), Fernandina Beach, Amelia Island and surrounding Nassau County communities. No separate local storefront is claimed.\n\n## Services\n- [Yulee paver sealing]('+base+'/): Service overview and starting prices.\n- [Driveway sealing]('+base+'/yulee-driveway-paver-sealing.html): Cleaning, joint restoration and sealing.\n- [Pool deck sealing]('+base+'/yulee-pool-deck-paver-sealing.html): Paver pool decks, patios and lanais.\n- [Travertine sealing]('+base+'/yulee-travertine-sealing.html): Surface-specific natural stone care.\n- [Pressure washing]('+base+'/pressure-washing.html): Exterior hard surface cleaning.\n- [House washing]('+base+'/yulee-house-washing.html): Lower-pressure exterior cleaning.\n\n## Communities\n- [Wildlight]('+base+'/wildlight-paver-sealing.html): Includes Del Webb Wildlight.\n- [Fernandina Beach]('+base+'/fernandina-beach-paver-sealing.html)\n- [Amelia Island]('+base+'/amelia-island-paver-sealing.html)\n\n## Company information\n- [About HydroSeal]('+base+'/about.html)\n- [Written warranty]('+base+'/warranty.html)\n- [Homeowner FAQ]('+base+'/faq.html)\n\n## Learning Center and homeowner resources\n- [Learning Center]('+base+hub+'): Practical homeowner guides, tools and project gallery.\n'+guides.map(g=>'- ['+g.title+']('+base+url(g)+'): '+g.description).join('\n')+'\n\n## Crawling\nXML sitemap: '+base+'/sitemap.xml\nRobots: '+base+'/robots.txt\n';
fs.writeFileSync(llmsPath,llms);
for(const n of all){
 const html=fs.readFileSync(path.join(dir,n),'utf8');
 const canonical=html.match(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/i);
 if(!canonical||canonical[1]!==canonicalOf(n))throw Error(n+': canonical mismatch '+(canonical&&canonical[1]));
 if(/service-areas\.html|del-webb-wildlight-paver-sealing\.html/.test(html))throw Error(n+': deleted URL reference');
 for(const m of html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi))JSON.parse(m[1]);
 if(n==='learning-center.html'||n.startsWith('learning-center/')){if((html.match(new RegExp(galleryId,'g'))||[]).length!==1||(html.match(/https:\/\/elfsightcdn\.com\/platform\.js/g)||[]).length!==1)throw Error(n+': gallery or loader count mismatch');const key=n==='learning-center.html'?'hub':n.slice('learning-center/'.length,-5);if(!html.includes(heroPhoto(key))||!html.includes(foot)||!html.includes(footerStyle)||html.includes('class="lc-footer"'))throw Error(n+': photo hero or regular footer missing');if(!html.includes('class="y-home-header"')||!html.includes('id="yHomeMenu"')||!html.includes('href="/#calculator"')||html.includes('class="lc-header"'))throw Error(n+': regular navigation missing');}
 if(n==='learning-center.html'){for(const g of guides){if(!html.includes(cardPhoto(g)))throw Error(g.slug+': missing matching card image');}if((html.match(/class="lc-card-photo"/g)||[]).length!==guides.length)throw Error('Unexpected card photo count');console.log('Verified '+guides.length+' Learning Center card images match article heroes.');}
 if(n.startsWith('learning-center/')){
   for(const m of html.matchAll(/href="(\/learning-center\/[^"#?]+)"/g))if(!fs.existsSync(path.join(dir,m[1].slice(1))))throw Error(n+': broken guide link '+m[1]);
 }
}
for(const n of oldPages){
 const html=fs.readFileSync(path.join(dir,n),'utf8');
 const blocks=[...html.matchAll(/<section class="lc-inline-resources(?: lc-area-resources)?"[^>]*>[\s\S]*?<\/section>/g)];
 if(mapping[n]){
  if(blocks.length!==1||!blocks[0][0].includes('lc-area-resources')||(blocks[0][0].match(/class="lc-inline-card"/g)||[]).length!==3)throw Error(n+': expected exactly one three-card guide section');
  const faq=/<section\b[^>]*class="[^"]*\bfaq-section\b[^"]*"[^>]*>/i.exec(html);
  if(!faq||blocks[0].index+blocks[0][0].length>faq.index||html.slice(blocks[0].index+blocks[0][0].length,faq.index).trim())throw Error(n+': guide cards must directly precede FAQ');
 }else if(blocks.length)throw Error(n+': obsolete guide section remains');
}
console.log('Verified three photo guide cards directly above FAQs on '+Object.keys(mapping).length+' service and service-area pages; removed text-only sections from other pages.');
console.log('Learning Center verified: '+guides.length+' guides, '+all.length+' canonical sitemap URLs, linked resources and valid JSON-LD.');
