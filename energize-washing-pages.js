const fs=require('fs');
const path=require('path');
const dir=path.join(__dirname,'public');
const configs=[
 {name:'pressure-washing.html',type:'pressure',photo:'/images/hydroseal-house-washing.webp',caption:'Exterior cleaning and surface-specific washing',icons:['home','grid','drop'],cta:'Refresh your outdoor surfaces',link:'/yulee-house-washing.html',linkText:'Explore our dedicated house washing service'},
 {name:'yulee-house-washing.html',type:'house',photo:'/images/yulee-house-soft-washing-hero.webp',caption:'Illustrative image of a clean Florida home',icons:['home','layers','spark'],cta:'Give your home a fresh start',link:'/pressure-washing.html',linkText:'Explore driveway and exterior pressure washing'}
];
const glyphs={
 home:'<path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-7h6v7"/>',
 grid:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 12h18M12 3v18"/>',
 drop:'<path d="M12 2c3 5 7 9 7 13a7 7 0 1 1-14 0c0-4 4-8 7-13z"/><path d="M8 15a4 4 0 0 0 4 4"/>',
 layers:'<path d="M3 5h18v4H3zM5 12h14v4H5zM7 19h10"/>',
 spark:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/><path d="M19 2v4m-2-2h4"/>'
};
const icon=k=>'<span class="wash-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+glyphs[k]+'</svg></span>';
const css=String.raw`
body.yulee-home.wash-energy{--wash-blue:#0874a5;--wash-teal:#087f82;--wash-navy:#0b2d4a;--wash-ink:#253b50;--wash-line:#d4e7ed;background:#fff;color:var(--wash-ink)}
body.yulee-home.wash-energy.wash-house{--wash-teal:#087f82;--wash-blue:#087aab}
body.yulee-home.wash-energy.wash-pressure{--wash-teal:#087a97;--wash-blue:#096eae}
body.yulee-home.wash-energy .y-home-feature-wrap{margin-top:-24px!important}
body.yulee-home.wash-energy .y-home-feature-strip{background:#fff;gap:12px;box-shadow:0 14px 38px rgba(11,45,74,.11);border:1px solid var(--wash-line);border-radius:24px;padding:14px}
body.yulee-home.wash-energy .y-home-feature{background:#f2fbfc!important;border:1px solid #d8edf1!important;border-top:4px solid #1ba5b5!important;border-radius:17px;padding:20px!important;color:var(--wash-navy);box-shadow:none!important}
body.yulee-home.wash-energy .y-home-feature:nth-child(even){background:#f0f7ff!important;border-top-color:#327fb8!important}
body.yulee-home.wash-energy .y-home-feature h3{color:var(--wash-navy)!important;font-size:18px!important}
body.yulee-home.wash-energy .y-home-feature p{color:#486371}
body.yulee-home.wash-energy .service-article{width:min(1180px,calc(100% - 40px));margin:0 auto;padding:46px 0 16px}
body.yulee-home.wash-energy .service-article>.article-block{border-radius:26px;margin:0 0 34px;padding:clamp(24px,4vw,42px);border:1px solid var(--wash-line);background:#f5fbfc;box-shadow:0 10px 28px rgba(11,45,74,.05)}
body.yulee-home.wash-energy .service-article .article-block>.eyebrow{display:block;color:var(--wash-teal);font-weight:900;letter-spacing:1.3px}
body.yulee-home.wash-energy .service-article .article-block h2,body.yulee-home.wash-energy .service-article .article-card h2{font-size:clamp(28px,3.5vw,43px);line-height:1.12;letter-spacing:-.8px;color:var(--wash-navy)}
body.yulee-home.wash-energy .service-article .content-grid.three{gap:18px;margin-top:24px}
body.yulee-home.wash-energy .service-article .content-card{border:1px solid #cee6ec!important;border-top:4px solid #20a4b1!important;padding:26px!important;border-radius:20px;background:linear-gradient(150deg,#e6f8fa,#fff 65%)!important;box-shadow:0 9px 24px rgba(11,45,74,.06)!important}
body.yulee-home.wash-energy .service-article .content-card:nth-child(2){background:linear-gradient(150deg,#eaf2ff,#fff 65%)!important;border-top-color:#3b87c1!important}
body.yulee-home.wash-energy .service-article .content-card:nth-child(3){background:linear-gradient(150deg,#e7f8ee,#fff 65%)!important;border-top-color:#229783!important}
body.yulee-home.wash-energy .service-article .content-card::before{display:none}
body.yulee-home.wash-energy .service-article .content-card h3{font-family:Arial,sans-serif;font-weight:850;font-size:23px;line-height:1.15;margin:14px 0 9px;color:var(--wash-navy)}
body.yulee-home.wash-energy .wash-icon{display:inline-grid;place-items:center;width:50px;height:50px;border-radius:15px;background:#fff;color:var(--wash-teal);border:1px solid #cfe8ed;box-shadow:0 5px 12px rgba(8,127,130,.07)}
body.yulee-home.wash-energy .wash-icon svg{width:27px;height:27px}
body.yulee-home.wash-energy .service-article .article-grid{background:#eaf7f9;border-radius:26px;padding:18px;margin:34px 0;gap:18px}
body.yulee-home.wash-energy .service-article .article-card{background:#fff;box-shadow:0 8px 24px rgba(11,45,74,.06)}
body.yulee-home.wash-energy .service-article .process-grid{counter-reset:wash-step}
body.yulee-home.wash-energy .service-article .process-step{counter-increment:wash-step;padding:22px!important;border-radius:20px;background:linear-gradient(155deg,#fff,#edf8fa)!important}
body.yulee-home.wash-energy .service-article .process-step::before{content:counter(wash-step,decimal-leading-zero);position:static;display:grid;place-items:center;width:42px;height:42px;margin:0 0 12px;border-radius:12px;background:#0c6688;color:#fff;font-size:14px;font-weight:900}
body.yulee-home.wash-energy .service-article .process-step:nth-child(even)::before{background:#087f82}
body.yulee-home.wash-energy .service-article .process-step strong{font-size:18px}
body.yulee-home.wash-energy .house-home-content>.article-block.wash-intro{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,.85fr)!important;gap:30px;align-items:center}
body.yulee-home.wash-energy .wash-intro h2,body.yulee-home.wash-energy .wash-intro .lead,body.yulee-home.wash-energy .wash-intro p{grid-column:auto!important;grid-row:auto!important}
body.yulee-home.wash-energy .wash-intro figure{margin:0;border-radius:22px;overflow:hidden}
body.yulee-home.wash-energy .wash-intro img{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;border-radius:22px}
body.yulee-home.wash-energy .wash-intro figcaption{font-size:12px;color:#536475;margin-top:8px}
body.yulee-home.wash-energy .house-home-process{width:min(1180px,calc(100% - 40px))!important;margin:26px auto 36px!important;padding:clamp(26px,4vw,48px)!important;border-radius:26px!important;background:linear-gradient(130deg,#0b3658,#087f82)!important;box-shadow:0 15px 35px rgba(11,45,74,.14)!important}
body.yulee-home.wash-energy .house-home-process .steps li:before{background:#b1e9ed;color:#0b3658}
body.yulee-home.wash-energy .wash-crosslink{width:min(1180px,calc(100% - 40px));margin:30px auto;padding:clamp(24px,4vw,38px);display:flex;gap:24px;align-items:center;justify-content:space-between;border-radius:25px;background:linear-gradient(115deg,#e5f7fa,#edf7ff);border:1px solid #cbe7ed}
body.yulee-home.wash-energy .wash-crosslink h2{color:var(--wash-navy);font-size:clamp(24px,3vw,36px);line-height:1.12;margin:0 0 8px}
body.yulee-home.wash-energy .wash-crosslink p{margin:0;color:#415b6b}
body.yulee-home.wash-energy .wash-crosslink a:not(.wash-quote){color:#086da4;font-weight:800;text-decoration:underline;text-underline-offset:3px}
body.yulee-home.wash-energy .wash-quote{flex:0 0 auto;display:inline-block;padding:15px 22px;border-radius:28px;background:#086d94;color:white;font-size:14px;font-weight:850;text-decoration:none}
body.yulee-home.wash-energy .faq-section{border-top:4px solid #20a4b1;background:linear-gradient(145deg,#fff,#f1fafb);border-radius:26px;border-left:1px solid #d4e7ed;border-right:1px solid #d4e7ed;border-bottom:1px solid #d4e7ed;padding:clamp(24px,4vw,42px)!important;margin:30px auto 52px!important}
body.yulee-home.wash-energy .faq-item[open]{border-color:#79c5d0!important;background:#f5fcfd!important}
body.yulee-home.wash-energy .lc-area-resources{background:#edf9fa;border-color:#d2e9ed}
body.yulee-home.wash-energy .y-home-btn:focus-visible,body.yulee-home.wash-energy .wash-quote:focus-visible{outline:3px solid #087f82;outline-offset:3px}
@media(max-width:900px){body.yulee-home.wash-energy .y-home-feature-wrap{margin-top:0!important}body.yulee-home.wash-energy .house-home-content>.article-block.wash-intro{grid-template-columns:1fr!important}body.yulee-home.wash-energy .wash-crosslink{flex-direction:column;align-items:flex-start}}
@media(max-width:640px){body.yulee-home.wash-energy .y-home-feature-strip{grid-template-columns:repeat(2,minmax(0,1fr));padding:10px;gap:9px}body.yulee-home.wash-energy .y-home-feature{padding:14px!important}body.yulee-home.wash-energy .y-home-feature h3{font-size:16px!important}body.yulee-home.wash-energy .service-article,body.yulee-home.wash-energy .wash-crosslink,body.yulee-home.wash-energy .house-home-process,body.yulee-home.wash-energy .faq-section{width:calc(100% - 24px)!important}body.yulee-home.wash-energy .service-article .content-grid.three{grid-template-columns:1fr}body.yulee-home.wash-energy .house-home-process{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){body.wash-energy .content-card,body.wash-energy .process-step{transition:none}}
`;
for(const c of configs){
 const file=path.join(dir,c.name);
 let html=fs.readFileSync(file,'utf8');
 const before=html.match(/<title>[\s\S]*?<\/title>|<meta\s+name="description"[^>]*>|<link\s+rel="canonical"[^>]*>|<script\s+type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>|<h1\b[^>]*>[\s\S]*?<\/h1>/gi)||[];
 const faq=html.match(/<section\b[^>]*class="[^"]*\bfaq-section\b[^"]*"[^>]*>[\s\S]*?<\/section>/i);
 const hero=html.match(/<section class="hero y-home-hero">[\s\S]*?<\/section>/);
 if(!hero||!faq)throw Error(c.name+': hero or FAQ missing');
 const photo=hero[0].match(/<img class="y-home-hero-bg"[^>]*>/);
 const proof=hero[0].match(/<div class="y-home-proof-stack">[\s\S]*?<\/article>\s*<div class="y-home-proof-blue">[\s\S]*?<\/div>\s*<\/div>/);
 if(!photo||!proof||!photo[0].includes(c.photo)||!fs.existsSync(path.join(dir,c.photo.slice(1))))throw Error(c.name+': expected photo/review card missing');
 html=html.replace(/<body class="([^"]*)">/,(_,cl)=>'<body class="'+cl+' wash-energy wash-'+c.type+'">');
 if(!html.includes('wash-energy wash-'+c.type))throw Error(c.name+': body class missing');
 let n=0;
 html=html.replace(/<div class="content-card">/g,m=>n<3?m+icon(c.icons[n++]):m);
 if(n!==3)throw Error(c.name+': expected three service cards');
 if(c.type==='house'){
  const intro=html.match(/<section class="article-block"><h2>House washing built for Florida exterior buildup<\/h2>[\s\S]*?<\/section>/);
  if(!intro)throw Error(c.name+': opening copy missing');
  const content=intro[0].replace('<section class="article-block">','').replace('</section>','');
  html=html.replace(intro[0],()=>'<section class="article-block wash-intro"><div>'+content+'</div><figure><img src="/images/hydroseal-house-washing.webp" alt="Exterior washing of a stucco home" width="1100" height="927" loading="lazy" decoding="async"><figcaption>Exterior cleaning illustration</figcaption></figure></section>');
 }
 const guide=/<section class="lc-inline-resources lc-area-resources"[^>]*>/;
 if(!guide.test(html))throw Error(c.name+': guide section missing');
 const cross='<section class="wash-crosslink"><div><h2>'+c.cta+'</h2><p><a href="'+c.link+'">'+c.linkText+' →</a></p></div><a class="wash-quote" href="https://hydrosealpavers.com/get-a-quote">Request a free estimate →</a></section>';
 html=html.replace(guide,m=>cross+'\n'+m);
 html=html.replace('</head>','<style id="wash-energy-style">'+css+'</style></head>');
 for(const field of before)if(!html.includes(field))throw Error(c.name+': protected SEO field changed');
 if(!html.includes(hero[0])||!html.includes(faq[0])||!html.includes(proof[0]))throw Error(c.name+': original hero, FAQ or review content changed');
 fs.writeFileSync(file,html);
 console.log(c.name+': original full-width photo hero restored; service icons, fresh aqua styling and cross-service quote section verified; SEO and FAQ preserved.');
}
