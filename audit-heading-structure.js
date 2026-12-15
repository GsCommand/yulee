const fs=require('fs');
const path=require('path');
const root=path.join(__dirname,'public');
function walk(d){return fs.readdirSync(d,{withFileTypes:true}).flatMap(x=>x.isDirectory()?walk(path.join(d,x.name)):[path.join(d,x.name)]);}
const files=walk(root).filter(x=>x.endsWith('.html'));
let corrected=0;
for(const file of files){
 let html=fs.readFileSync(file,'utf8');
 let previous=0,h1=0,h2=0;
 const counts={1:0,2:0,3:0,4:0,5:0,6:0};
 // Ignore script/style/template contents and comments; preserve every heading's text and attributes.
 html=html.replace(/<!--[\s\S]*?-->|<(script|style|template)\b[^>]*>[\s\S]*?<\/\1\s*>|<h([1-6])(\b[^>]*)>([\s\S]*?)<\/h\2\s*>/gi,(full,skip,level,attrs,inner)=>{
   if(skip||!level)return full;
   let n=Number(level);
   if(n===1){if(h1)n=2;else h1++;}
   if(n>1&&previous>0&&n>previous+1)n=previous+1;
   if(n>1&&!previous)n=2;
   if(n===2)h2++;
   if(n!==Number(level))corrected++;
   previous=n;counts[n]++;
   return '<h'+n+attrs+'>'+inner+'</h'+n+'>';
 });
 if(counts[1]!==1||!counts[2])throw Error(path.relative(root,file)+': expected one H1 and at least one H2; '+JSON.stringify(counts));
 fs.writeFileSync(file,html);
 console.log('Heading audit '+path.relative(root,file)+': H1='+counts[1]+' H2='+counts[2]+' H3='+counts[3]+' H4='+counts[4]);
}
console.log('Heading hierarchy verified on '+files.length+' pages; corrected '+corrected+' duplicate or skipped heading levels.');
