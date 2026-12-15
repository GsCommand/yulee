const fs=require('fs');
const path=require('path');
const dir=path.join(__dirname,'public');
const configs=require('./community-page-content.json');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const quote='https://hydrosealpavers.com/get-a-quote';
const services={
 driveway:{title:'Driveway paver sealing',image:'/yulee-paver-resealing.webp',href:'/yulee-driveway-paver-sealing.html',desc:'Concrete and brick driveway cleaning, joint-sand restoration, compatible resealing and corrective preparation where needed.'},
 pool:{title:'Pool deck and patio paver sealing',image:'/yulee-paver-pool-sealing.jpeg',href:'/yulee-pool-deck-paver-sealing.html',desc:'Moisture-aware cleaning and sealing for pool decks, walkways, patios and screened lanais.'},
 stone:{title:'Travertine and natural stone sealing',image:'/yulee-natural-stone.jpg',href:'/yulee-travertine-sealing.html',desc:'Stone-specific preparation and breathable protection matched to the material, finish and wet-area conditions.'}
};
const steps=[
 ['Paver inspection','Identify surface material, old sealer, staining, joint depth and drainage.'],
 ['Targeted stain treatment','Treat agreed stains with surface-appropriate products before the final finish.'],
 ['Controlled deep cleaning','Remove dirt, organic residue and loose joint material using appropriate methods.'],
 ['Small repairs and joint preparation','Complete agreed repairs, address low joints and assess any underlying movement.'],
 ['Joint sand replacement','Restore suitable depleted paver joints with compatible graded sand where included.'],
 ['Moisture check and sealing','Verify product-specific conditions and apply the selected compatible protection system.']
];
const css=String.raw`
body.community-rebuilt{--cb-navy:#0b2d4a;--cb-blue:#0f6ea8;--cb-accent:#39bfea;--cb-line:#dce5ea;background:#fff;color:#142338}
body.community-rebuilt.community-fernandina-beach{--cb-accent:#1686bd}
body.community-rebuilt.community-amelia-island{--cb-accent:#28a89e}
body.community-rebuilt main{overflow:hidden;background:white}
body.community-rebuilt .community-shell{width:min(1180px,calc(100% - 40px));margin-inline:auto}
body.community-rebuilt .community-hero{position:relative;isolation:isolate;display:flex;align-items:center;min-height:630px;width:100%;margin:0;padding:144px 0 88px;background:#0b2d4a;color:white;overflow:hidden}
body.community-rebuilt .community-hero-photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;z-index:-2}
body.community-rebuilt .community-hero::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(5,26,44,.44),rgba(5,26,44,.25) 62%,rgba(5,26,44,.08))}
body.community-rebuilt .community-hero-inner{display:grid;grid-template-columns:minmax(0,1fr) minmax(240px,.39fr);gap:30px;align-items:center}
body.community-rebuilt .community-hero-copy{max-width:790px;padding:clamp(24px,4vw,42px);border-radius:26px;background:rgba(5,30,49,.22);border:1px solid rgba(255,255,255,.22);box-shadow:0 18px 48px rgba(0,0,0,.15);backdrop-filter:blur(1px)}
body.community-rebuilt .community-kicker{display:block;font-size:12px;font-weight:900;text-transform:uppercase;letter-spacing:1.55px;color:var(--cb-blue);margin:0 0 10px}
body.community-rebuilt .community-hero .community-kicker{color:#b8edff}
body.community-rebuilt .community-hero h1{margin:0 0 14px;color:#fff;font-family:"Arial Black",Arial,sans-serif;font-size:clamp(40px,5.2vw,70px);line-height:1.03;letter-spacing:-1.5px;text-shadow:0 2px 12px rgba(0,0,0,.78)}
body.community-rebuilt .community-hero .community-tagline{font-size:clamp(20px,2.7vw,30px);font-weight:850;color:#fff;margin:0 0 14px;line-height:1.25}
body.community-rebuilt .community-hero-copy p{text-shadow:0 1px 5px rgba(0,0,0,.8);color:#f5fbff;font-size:16px;line-height:1.7;margin:0 0 20px}
body.community-rebuilt .community-hero-aside{padding:25px;background:#fff;border:1px solid rgba(255,255,255,.8);border-radius:24px;box-shadow:0 18px 40px rgba(0,0,0,.15);color:var(--cb-navy)}
body.community-rebuilt .community-hero-aside .community-kicker{color:var(--cb-blue)}
body.community-rebuilt .community-hero-aside strong{font-size:clamp(29px,3vw,42px);display:block;line-height:1.1;color:var(--cb-navy);margin:8px 0}
body.community-rebuilt .community-hero-aside p{font-size:14px;color:#536475;margin:10px 0;line-height:1.6}
body.community-rebuilt .community-hero-aside a{font-weight:800;color:var(--cb-blue);text-decoration:underline;text-underline-offset:3px}
body.community-rebuilt .community-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
body.community-rebuilt .community-btn{display:inline-flex;justify-content:center;align-items:center;padding:14px 21px;border-radius:28px;background:#0f6ea8;color:white;font-size:13px;font-weight:900;text-decoration:none;text-transform:uppercase;letter-spacing:.55px}
body.community-rebuilt .community-btn--light{background:white;color:var(--cb-navy)}
body.community-rebuilt .community-btn:focus-visible,body.community-rebuilt .community-service:focus-visible{outline:3px solid var(--cb-accent);outline-offset:3px}
body.community-rebuilt .community-trust{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));position:relative;margin:-38px auto 0;z-index:2;background:#fff;border:1px solid var(--cb-line);border-radius:23px;box-shadow:0 14px 36px rgba(11,45,74,.13);overflow:hidden}
body.community-rebuilt .community-trust>div,body.community-rebuilt .community-trust>a{padding:24px 20px;text-decoration:none;border-right:1px solid var(--cb-line);color:var(--cb-navy)}
body.community-rebuilt .community-trust>:last-child{border-right:0}
body.community-rebuilt .community-trust strong{display:block;font-size:15px;font-weight:900;line-height:1.2;margin-bottom:6px}
body.community-rebuilt .community-trust span{font-size:13px;color:#536475;line-height:1.4;display:block}
body.community-rebuilt .community-block{margin:46px auto;scroll-margin-top:25px}
body.community-rebuilt .community-block h2{font-family:"Arial Black",Arial,sans-serif;font-size:clamp(28px,3.6vw,43px);line-height:1.09;letter-spacing:-.75px;color:var(--cb-navy);margin:0 0 16px}
body.community-rebuilt .community-block h3{font-size:21px;line-height:1.2;color:var(--cb-navy);margin:0 0 9px}
body.community-rebuilt .community-block h4{font-size:16px;color:var(--cb-blue);line-height:1.3;margin:14px 0 6px}
body.community-rebuilt .community-block p{font-size:15px;line-height:1.7;color:#536475;margin:0 0 12px}
body.community-rebuilt .community-block .community-lead{font-size:17px;max-width:930px}
body.community-rebuilt .community-focus{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(300px,.9fr);gap:clamp(24px,4vw,45px);align-items:stretch}
body.community-rebuilt .community-stack{display:grid;gap:14px;margin-top:24px}
body.community-rebuilt .community-condition{display:grid;grid-template-columns:42px 1fr;gap:14px;padding:20px;border:1px solid var(--cb-line);border-left:4px solid var(--cb-accent);border-radius:19px;background:linear-gradient(135deg,#f1f9fd,#fff 75%);box-shadow:0 8px 22px rgba(11,45,74,.05)}
body.community-rebuilt .community-number{display:flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:12px;background:var(--cb-navy);color:#fff;font-size:13px;font-weight:900}
body.community-rebuilt .community-condition p{margin:0}
body.community-rebuilt .community-focus-image{margin:0;border:1px solid var(--cb-line);border-left:5px solid var(--cb-accent);border-radius:24px;padding:9px;background:#f5f9fc;overflow:hidden;box-shadow:0 15px 32px rgba(11,45,74,.12)}
body.community-rebuilt .community-focus-image img{display:block;width:100%;height:100%;min-height:450px;max-height:700px;object-fit:cover;border-radius:15px}
body.community-rebuilt .community-panel{padding:clamp(24px,4vw,40px);border:1px solid var(--cb-line);border-top:4px solid var(--cb-accent);border-radius:26px;background:linear-gradient(145deg,#f2f9fc,#fff 70%);box-shadow:0 12px 30px rgba(11,45,74,.06)}
body.community-rebuilt .community-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:22px}
body.community-rebuilt .community-card{background:white;border:1px solid var(--cb-line);border-radius:19px;padding:24px;min-width:0}
body.community-rebuilt .community-card a{font-weight:800;color:var(--cb-blue);text-decoration:underline;text-underline-offset:3px;font-size:14px}
body.community-rebuilt .community-band{background:#0b3658;padding:44px 0}
body.community-rebuilt .community-band .community-block{margin:0 auto}
body.community-rebuilt .community-band .community-block>h2{color:white}
body.community-rebuilt .community-band .community-block>.community-kicker{color:#a9e7ff}
body.community-rebuilt .community-band .community-block>.community-lead{color:#dcecf6}
body.community-rebuilt .community-process-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:22px}
body.community-rebuilt .community-process-grid .community-card{border-top:3px solid var(--cb-accent)}
body.community-rebuilt .community-process-grid .community-number{margin:0 0 14px}
body.community-rebuilt .community-service-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-top:22px}
body.community-rebuilt .community-service{display:flex;flex-direction:column;overflow:hidden;border:1px solid var(--cb-line);border-radius:22px;background:#fff;box-shadow:0 9px 25px rgba(11,45,74,.08);color:var(--cb-navy);text-decoration:none}
body.community-rebuilt .community-service img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover}
body.community-rebuilt .community-service-copy{padding:22px;flex:1;display:flex;flex-direction:column}
body.community-rebuilt .community-service-copy strong{display:block;margin-top:auto;color:var(--cb-blue);font-size:14px}
body.community-rebuilt .community-service:hover strong{text-decoration:underline}
body.community-rebuilt .community-pricing{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(260px,.9fr);gap:24px}
body.community-rebuilt .community-table{overflow-x:auto;background:white;border:1px solid var(--cb-line);border-radius:17px}
body.community-rebuilt .community-table table{border-collapse:collapse;width:100%;font-size:14px}
body.community-rebuilt .community-table th,body.community-rebuilt .community-table td{padding:15px;border-bottom:1px solid var(--cb-line);text-align:left}
body.community-rebuilt .community-table th{background:var(--cb-navy);color:#fff}
body.community-rebuilt .community-table td:last-child{font-weight:850;color:var(--cb-navy);white-space:nowrap}
body.community-rebuilt .community-price-note{padding:24px;border:1px solid var(--cb-line);background:#fff;border-radius:18px}
body.community-rebuilt .community-price-note a:not(.community-btn){color:var(--cb-blue);font-weight:800}
body.community-rebuilt .community-gallery{margin-top:35px;border:1px solid var(--cb-line);border-radius:24px;padding:clamp(20px,3vw,30px);background:#fff}
body.community-rebuilt .faq-section{width:min(1180px,calc(100% - 40px));margin:36px auto 48px;padding:clamp(24px,4vw,40px);border:1px solid var(--cb-line);border-top:4px solid var(--cb-accent);border-radius:26px;background:#fff}
body.community-rebuilt .yulee-location-live-reviews{width:min(1180px,calc(100% - 40px));margin:0 auto 36px;border:1px solid var(--cb-line);border-radius:22px;padding:18px;background:white}
@media(max-width:850px){body.community-rebuilt .community-hero-inner,body.community-rebuilt .community-focus,body.community-rebuilt .community-pricing{grid-template-columns:1fr}body.community-rebuilt .community-hero-aside{max-width:380px}body.community-rebuilt .community-trust{grid-template-columns:repeat(2,minmax(0,1fr))}body.community-rebuilt .community-trust>div,body.community-rebuilt .community-trust>a{border-bottom:1px solid var(--cb-line)}body.community-rebuilt .community-service-grid,body.community-rebuilt .community-process-grid{grid-template-columns:repeat(2,minmax(0,1fr))}body.community-rebuilt .community-focus-image img{min-height:0;max-height:420px}}
@media(max-width:600px){body.community-rebuilt .community-shell,body.community-rebuilt .faq-section{width:calc(100% - 24px)}body.community-rebuilt .community-hero{padding:100px 0 64px;min-height:0}body.community-rebuilt .community-hero-copy{padding:22px 18px}body.community-rebuilt .community-hero h1{font-size:40px}body.community-rebuilt .community-hero::before{background:rgba(5,26,44,.31)}body.community-rebuilt .community-trust{margin-top:-28px}body.community-rebuilt .community-trust>div,body.community-rebuilt .community-trust>a{padding:15px 12px}body.community-rebuilt .community-block{margin:32px auto}body.community-rebuilt .community-pair,body.community-rebuilt .community-process-grid,body.community-rebuilt .community-service-grid{grid-template-columns:1fr}body.community-rebuilt .community-condition{padding:17px;grid-template-columns:38px 1fr}body.community-rebuilt .community-number{width:38px;height:38px}body.community-rebuilt .community-focus-image img{max-height:330px}body.community-rebuilt .community-band{padding:34px 0}}
`;
const galleryId='elfsight-app-bfab489f-7fca-4f05-ba5a-d92616b76b26';
const reviewsId='elfsight-app-6c4e28f8-e9a0-49a8-b07c-0c224e121a67';
const platform='https://elfsightcdn.com/platform.js';
for(const c of configs){
 const filename=c.slug+'-paver-sealing.html',file=path.join(dir,filename);
 let html=fs.readFileSync(file,'utf8');
 const main=html.match(/<main\b[^>]*>[\s\S]*?<\/main>/i);
 if(!main)throw Error(filename+': main missing');
 const faq=main[0].match(/<section\b[^>]*class="[^"]*\bfaq-section\b[^"]*"[^>]*>[\s\S]*?<\/section>/i);
 if(!faq)throw Error(filename+': FAQ missing');
 for(const img of [c.hero,c.photo,...c.services.map(k=>services[k].image)])if(!fs.existsSync(path.join(dir,img.slice(1))))throw Error(filename+': missing image '+img);
 const oldSchema=[...html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi)].map(x=>x[0]);
 const conditions=c.conditions.map(([h,p],i)=>'<article class="community-condition"><span class="community-number">0'+(i+1)+'</span><div><h3>'+esc(h)+'</h3><p>'+esc(p)+'</p></div></article>').join('');
 const local=c.localCards.map(([h,p,u,l])=>'<article class="community-card"><h3>'+esc(h)+'</h3><p>'+esc(p)+'</p><a href="'+esc(u)+'">'+esc(l)+' →</a></article>').join('');
 const restore=c.restore.map(([h,p])=>'<article class="community-card"><h3>'+esc(h)+'</h3><p>'+esc(p)+'</p></article>').join('');
 const process=steps.map(([h,p],i)=>'<article class="community-card"><span class="community-number">0'+(i+1)+'</span><h3>'+esc(h)+'</h3><p>'+esc(p)+'</p></article>').join('');
 const serviceCards=c.services.map(k=>{const v=services[k];return '<a class="community-service" href="'+v.href+'"><img src="'+v.image+'" alt="" width="640" height="360" loading="lazy" decoding="async"><div class="community-service-copy"><h3>'+esc(v.title)+'</h3><p>'+esc(v.desc)+'</p><strong>Explore the service →</strong></div></a>';}).join('');
 const place=esc(c.place);
 const newMain='<main><section class="hero community-hero"><img class="community-hero-photo" src="'+c.hero+'" alt="" aria-hidden="true" fetchpriority="high" decoding="async"><div class="community-hero-inner community-shell"><div class="community-hero-copy"><span class="community-kicker">'+esc(c.kicker)+'</span><h1>'+esc(c.h1)+'</h1><p class="community-tagline">'+esc(c.tagline)+'</p><p>'+esc(c.intro)+'</p><div class="community-actions"><a class="community-btn" href="'+quote+'">Get a paver sealing quote</a><a class="community-btn community-btn--light" href="tel:+19045375000">Call 904.537.5000</a></div></div><aside class="community-hero-aside"><span class="community-kicker">Published starting price</span><strong>$1.50 / sq. ft.</strong><p>Concrete and brick pavers. Travertine and natural stone start at $1.60 / sq. ft. Final price depends on surface condition and preparation.</p><a href="#community-pricing">View '+place+' paver sealing pricing →</a></aside></div></section>'+
 '<div class="community-trust community-shell" aria-label="HydroSeal service standards"><div><strong>Trident Master Certified</strong><span>Professional paver protection</span></div><div><strong>Licensed &amp; insured</strong><span>Residential surface services</span></div><a href="/warranty.html"><strong>2-year warranty</strong><span>Qualifying workmanship and adhesion coverage</span></a><a href="/learning-center/yulee-paver-sealing-cost-2027.html"><strong>Published starting rates</strong><span>Clear scope and price guidance</span></a></div>'+
 '<section class="community-block community-shell community-focus"><div><span class="community-kicker">Surface inspection &amp; preparation</span><h2>'+esc(c.focusTitle)+'</h2><p class="community-lead">'+esc(c.focusIntro)+'</p><div class="community-stack">'+conditions+'</div></div><figure class="community-focus-image"><img src="'+c.photo+'" alt="'+esc(c.alt)+'" loading="lazy" decoding="async"></figure></section>'+
 '<section class="community-block community-shell community-panel"><span class="community-kicker">Local paver maintenance</span><h2>'+esc(c.localTitle)+'</h2><p class="community-lead">'+esc(c.localIntro)+'</p><div class="community-pair">'+local+'</div></section>'+
 '<section class="community-block community-shell community-gallery"><span class="community-kicker">Real HydroSeal work</span><h2>Paver cleaning and sealing project gallery</h2><p>Explore examples of HydroSeal restoration work. Photos illustrate surface types and finishes; project location and specifications vary.</p><div class="'+galleryId+'" data-elfsight-app-lazy></div></section>'+
 '<section class="community-band"><div class="community-block community-shell"><span class="community-kicker">Preparation before protection</span><h2>'+esc(c.restoreTitle)+'</h2><p class="community-lead">A maintenance coat is not the same as a restoration. The existing pavers and coating determine the correct scope.</p><div class="community-pair">'+restore+'</div></div></section>'+
 '<section class="community-block community-shell"><span class="community-kicker">Our professional process</span><h2>How paver sealing in '+place+' works</h2><p class="community-lead">Prep first. Conditions second. Sealer last. Each step is matched to the material and site.</p><div class="community-process-grid">'+process+'</div><div class="community-card" style="margin-top:18px"><h3>Paver sealing readiness and cure</h3><h4>Moisture and weather checks</h4><p>Check the dampest area and the product-specific application and cure requirements before coating. Rain, irrigation and shade may extend the schedule.</p><h4>Foot traffic, furniture and vehicle access</h4><p>Follow the project instructions before returning traffic or furniture. For qualifying residential driveways, vehicle access is generally restricted for at least 48 hours unless specific conditions require longer.</p></div></section>'+
 '<section id="community-pricing" class="community-block community-shell community-panel"><span class="community-kicker">Transparent starting prices</span><h2>Paver sealing cost in '+place+', FL</h2><div class="community-pricing"><div class="community-table"><table><thead><tr><th>Service</th><th>Starting rate</th></tr></thead><tbody><tr><td>Concrete or brick pavers – clean, re-sand, seal</td><td>$1.50 / sq. ft.</td></tr><tr><td>Travertine or natural stone</td><td>$1.60 / sq. ft.</td></tr><tr><td>Failed-sealer stripping</td><td>+$1.50 / sq. ft.</td></tr><tr><td>Efflorescence treatment</td><td>+$0.05 / sq. ft.</td></tr><tr><td>Paver repair or releveling</td><td>$8 / paver</td></tr></tbody></table></div><div class="community-price-note"><h3>What affects your '+place+' quote?</h3><p>'+esc(c.priceText)+'</p><p>Starting rates are not a binding quote. See the <a href="/learning-center/yulee-paver-sealing-cost-2027.html">paver sealing cost guide</a> for example budgets.</p><a class="community-btn" href="'+quote+'">Request a quote</a></div></div></section>'+
 '<section class="community-block community-shell"><span class="community-kicker">Choose your surface</span><h2>Paver and natural stone sealing services in '+place+'</h2><div class="community-service-grid">'+serviceCards+'</div></section>'+
 '<section class="section gallery-embed" aria-label="Recent customer reviews"><div class="'+reviewsId+'" data-elfsight-app-lazy></div></section>'+faq[0]+'</main>';
 html=html.replace(main[0],()=>newMain);
 html=html.replace(/<body\b[^>]*>/i,tag=>tag.includes('class="')?tag.replace(/class="([^"]*)"/,(_,v)=>'class="'+v+' community-rebuilt community-'+c.slug+'"'):tag.replace(/>$/,' class="community-rebuilt community-'+c.slug+'">'));
 html=html.replace(/href="#wildlight-services"/g,'href="/#calculator"').replace(/href="#wildlight-pricing"/g,'href="#community-pricing"');
 html=html.replace(/<meta property="og:image" content="[^"]*"[^>]*>/i,'<meta property="og:image" content="https://www.yuleepaversealing.com'+c.hero+'" />');
 html=html.replace(/<\/head>/i,'<style id="community-redesign-style">'+css+'</style></head>');
 if(!html.includes(platform))html=html.replace('</body>','<script src="'+platform+'" async></script></body>');
 for(const item of oldSchema)if(!html.includes(item))throw Error(filename+': structured data changed');
 if(!html.includes(faq[0])||(html.match(/<h1\b/gi)||[]).length!==1)throw Error(filename+': FAQ or H1 verification failed');
 fs.writeFileSync(file,html);
 console.log(filename+': rebuilt service-page-inspired layout; local H1/H2/H3/H4 headings, pricing, photos, existing FAQ and schema preserved.');
}
