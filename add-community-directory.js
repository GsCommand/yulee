const fs=require('fs');
const path=require('path');
const dir=path.join(__dirname,'public');
const file=path.join(dir,'index.html');
const base='https://www.yuleepaversealing.com/';
const entries=[
 {key:'wildlight',name:'Wildlight',type:'Place',parent:'yulee',description:'New-home driveway pavers, patios and screened lanais. Assess installation history and joint condition before sealing.',internal:'/wildlight-paver-sealing.html',label:'Wildlight paver sealing',sources:[['Wildlight community website','https://wildlight.com/']]},
 {key:'del-webb-wildlight',name:'Del Webb Wildlight',type:'Place',parent:'wildlight',description:'Driveway, entryway and lanai paver maintenance, with planning for access and curing.',internal:'/learning-center/del-webb-wildlight-paver-maintenance.html',label:'Del Webb paver maintenance guide',sources:[['Del Webb Wildlight HOA','https://delwebbwildlight.com/']]},
 {key:'amelia-concourse',name:'Amelia Concourse',type:'Place',parent:'county',description:'Residential paver cleaning, joint-sand restoration and resealing. Check applicable community requirements before work.',internal:'/yulee-driveway-paver-sealing.html',label:'Driveway paver sealing services',sources:[['Amelia Concourse HOA','https://ameliaconcoursehoa.com/'],['Community Development District','https://ameliaconcoursecdd.com/']]},
 {key:'heron-isles',name:'Heron Isles',type:'Place',parent:'yulee',description:'Paver maintenance for residential driveways, walkways and outdoor areas, with attention to joint loss and existing coatings.',internal:'/learning-center/paver-sealer-failure-guide.html',label:'Paver restoration guide',sources:[['Heron Isles Owners Association','https://www.heronislesoa.org/'],['Heron Isles CDD','https://heronislescdd.com/']]},
 {key:'plummer-creek',name:'Plummer Creek',type:'Place',parent:'county',description:'Cleaning, re-sanding and compatible sealing for suitable residential pavers. Identify prior sealer before choosing a finish.',internal:'/learning-center/new-paver-sealing-timing.html',label:'When to seal your pavers',sources:[['Plummer Creek HOA','https://plummercreekhoa.com/']]},
 {key:'tributary',name:'Tributary',type:'Place',parent:'yulee',description:'New-home and established paver care, including moisture checks and ongoing surface maintenance.',internal:'/learning-center/yulee-paver-maintenance-calendar.html',label:'Annual paver maintenance guide',sources:[['Tributary CDD and HOA information','https://tributaryliving.com/community/cdd/']]},
 {key:'fernandina-beach',name:'Fernandina Beach',type:'City',parent:'county',description:'Coastal driveway paver cleaning, joint-sand replacement and restoration of worn or previously sealed surfaces.',internal:'/fernandina-beach-paver-sealing.html',label:'Fernandina Beach paver sealing',sources:[['City of Fernandina Beach','https://www.fbfl.us/54/Community']]},
 {key:'amelia-island',name:'Amelia Island',type:'Place',parent:'county',description:'Pool deck pavers, travertine, patios and natural stone protection matched to coastal conditions.',internal:'/amelia-island-paver-sealing.html',label:'Amelia Island paver sealing',sources:[['Amelia Island visitor information','https://www.ameliaisland.com/faqs/']]},
 {key:'callahan',name:'Callahan',type:'City',parent:'county',description:'Residential paver cleaning and maintenance for suitable projects in western Nassau County.',internal:'/learning-center/yulee-paver-sealing-cost-2027.html',label:'Paver sealing cost guide',sources:[['Town of Callahan official website','https://www.townofcallahan-fl.gov/']]}
];
const photos={"wildlight":"/images/yulee-wildlight-paver-sealing.webp","del-webb-wildlight":"/yulee-sealing-pavers-header.png","amelia-concourse":"/driveway-paver-resealed.webp","heron-isles":"/driveway-lnk.png","plummer-creek":"/yulee-paver-pool-deck-sealing.jpg","tributary":"/yulee-paver-pool-sealing.jpeg","fernandina-beach":"/yulee-paver-resealing.webp","amelia-island":"/yulee-sealing-travertine.jpeg","callahan":"/yulee-pool-sealing.png"};
const crypto=require('crypto');
const hashes=entries.map(c=>crypto.createHash('sha256').update(fs.readFileSync(path.join(dir,photos[c.key].slice(1)))).digest('hex'));
if(new Set(hashes).size!==entries.length)throw Error('Community directory has duplicated photo content');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const id=k=>base+'#place-'+k;
const county={'@type':'AdministrativeArea','@id':id('county'),name:'Nassau County, Florida',containedInPlace:{'@type':'State',name:'Florida',containedInPlace:{'@type':'Country',name:'United States'}}};
const yulee={'@type':'Place','@id':id('yulee'),name:'Yulee, Florida',containedInPlace:{'@id':id('county')}};
const places=entries.map(c=>({'@type':c.type,'@id':id(c.key),name:c.name+', Florida',containedInPlace:{'@id':id(c.parent)},subjectOf:c.sources.map(([name,url])=>({'@type':'WebPage',name,url}))}));
const areaServed=[county,yulee,...places].map(x=>({'@id':x['@id']}));
const itemList={'@type':'ItemList','@id':base+'#community-directory',name:'Yulee and Nassau County paver sealing service areas',numberOfItems:entries.length,itemListElement:entries.map((c,i)=>({'@type':'ListItem',position:i+1,item:{'@id':id(c.key)}}))};
const service={'@type':'Service','@id':base+'#paver-sealing-service',name:'Residential paver cleaning, re-sanding and sealing in Yulee and Nassau County',serviceType:'Paver cleaning, joint-sand replacement, restoration and sealing',provider:{'@id':'https://hydrosealpavers.com/#business'},areaServed,url:base};
let html=fs.readFileSync(file,'utf8');
const old=html.match(/<section id="areas" class="section home-service-area-section">[\s\S]*?<\/section>/);
if(!old)throw Error('Expected homepage area section missing');
const cards=entries.map(c=>'<article class="community-directory-card"><img class="community-directory-photo" src="'+photos[c.key]+'" alt="" loading="lazy" decoding="async"><div class="community-directory-copy"><h3>'+esc(c.name)+'</h3><p>'+esc(c.description)+'</p><a class="community-directory-service" href="'+esc(c.internal)+'">'+esc(c.label)+' <span aria-hidden="true">→</span></a><div class="community-directory-sources"><span>Community resources</span>'+c.sources.map(([name,url])=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(name)+' <span aria-hidden="true">↗</span></a>').join('')+'</div></div></article>').join('\n');
const section='<section id="areas" class="section home-service-area-section community-directory" aria-labelledby="community-directory-heading"><div class="section-heading"><p class="eyebrow">Local service areas &amp; homeowner resources</p><h2 id="community-directory-heading">Yulee neighborhoods and Nassau County areas we serve</h2><p>HydroSeal provides professional paver cleaning, re-sanding, restoration and sealing throughout Yulee and surrounding Nassau County communities. Explore local services and independent HOA, community and municipal resources to check neighborhood requirements before scheduling paver maintenance.</p></div><div class="community-directory-grid">'+cards+'</div><div class="community-directory-bottom"><p>Planning a project? Review your association requirements for exterior changes, access and approved finishes where applicable. Photographs show representative paver surfaces and finishes, not verified projects in each named neighborhood. HydroSeal is an independent contractor and is not affiliated with or endorsed by the associations or public agencies listed.</p><a href="/learning-center.html">Explore the HydroSeal Learning Center →</a></div></section>';
html=html.replace(old[0],()=>section);
const styles=String.raw`
<style id="community-directory-style">
body.yulee-home .community-directory{padding:clamp(24px,4vw,42px)!important}
body.yulee-home .community-directory-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;position:relative;z-index:1}
body.yulee-home .community-directory-card{display:flex;flex-direction:column;min-width:0;background:#fff;border:1px solid #d6e6ed;border-top:4px solid #39bfea;border-radius:18px;padding:21px;box-shadow:0 8px 24px rgba(11,54,88,.06)}
body.yulee-home .community-directory-card:nth-child(3n+2){border-top-color:#2bb7a9}
body.yulee-home .community-directory-card:nth-child(3n){border-top-color:#0f6ea8}
body.yulee-home .community-directory-card h3{font-size:22px;color:#0b3658;margin:0 0 10px;line-height:1.16}
body.yulee-home .community-directory-card p{font-size:14px;color:#536475;line-height:1.65;margin:0 0 16px}
body.yulee-home .community-directory-service{font-size:14px;color:#086da4;font-weight:850;text-decoration:underline;text-underline-offset:3px;margin-top:auto}
body.yulee-home .community-directory-sources{display:grid;gap:6px;border-top:1px solid #e1e9ed;margin-top:16px;padding-top:12px}
body.yulee-home .community-directory-sources>span{font-size:10px;letter-spacing:1px;text-transform:uppercase;color:#657683;font-weight:800}
body.yulee-home .community-directory-sources>a{font-size:13px;color:#3c6577;line-height:1.4;overflow-wrap:anywhere;text-decoration:underline;text-underline-offset:3px}
body.yulee-home .community-directory-bottom{position:relative;z-index:1;margin-top:24px;border-top:1px solid #d6e6ed;padding-top:17px;color:#536475;font-size:13px;line-height:1.65}
body.yulee-home .community-directory-bottom>a{font-weight:850;color:#086da4;text-decoration:underline}
@media(max-width:900px){body.yulee-home .community-directory-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:580px){body.yulee-home .community-directory-grid{grid-template-columns:1fr}body.yulee-home .community-directory-card{padding:18px}}
body.yulee-home .community-directory-card{padding:0!important;overflow:hidden}
body.yulee-home .community-directory-photo{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;object-position:center}
body.yulee-home .community-directory-copy{display:flex;flex-direction:column;flex:1;padding:21px}
@media(max-width:580px){body.yulee-home .community-directory-copy{padding:18px}}
</style>
`;
html=html.replace('</head>',styles+'</head>');
let found=false;
html=html.replace(/(<script\s+type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/gi,(m,open,raw,close)=>{
 const data=JSON.parse(raw);
 if(!Array.isArray(data['@graph']))return m;
 const business=data['@graph'].find(x=>x['@id']==='https://hydrosealpavers.com/#business');
 if(!business)return m;
 if(found)throw Error('Duplicate HydroSeal business schema graph');
 found=true;
 business.areaServed=areaServed;
 data['@graph'].push(county,yulee,...places,itemList,service);
 return open+JSON.stringify(data)+close;
});
if(!found)throw Error('Homepage business graph missing');
const rendered=html.match(/<section id="areas"[^>]*>[\s\S]*?<\/section>/)[0];
for(const c of entries){
 if(!rendered.includes('src="'+photos[c.key]+'"')||!rendered.includes('<h3>'+esc(c.name)+'</h3>')||!rendered.includes('href="'+esc(c.internal)+'"'))throw Error(c.name+': missing directory content');
 if(!fs.existsSync(path.join(dir,c.internal.slice(1))))throw Error(c.name+': missing linked internal page');
 for(const [,url] of c.sources)if(!rendered.includes('href="'+esc(url)+'"'))throw Error(c.name+': missing external source');
}
for(const x of html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi))JSON.parse(x[1]);
fs.writeFileSync(file,html);
console.log('Verified '+entries.length+' visible community cards, '+entries.reduce((n,c)=>n+c.sources.length,0)+' external community references, internal links and geographic Service / Place / ItemList schema.');
