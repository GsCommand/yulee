const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname,'public');
const group = 'yulee-faq-accordion';
const selector = 'details[name="'+group+'"]';
const fallback = '<script id="yulee-faq-accordion-script">(function(){var q='+JSON.stringify(selector)+';function closeOthers(active){document.querySelectorAll(q).forEach(function(item){if(item!==active&&item.open)item.open=false;});}document.addEventListener("click",function(e){var summary=e.target.closest&&e.target.closest("summary");var item=summary&&summary.parentElement;if(item&&item.matches(q)&&!item.open&&!e.defaultPrevented)closeOthers(item);});document.addEventListener("toggle",function(e){if(e.target.matches&&e.target.matches(q)&&e.target.open)closeOthers(e.target);},true);}());</script>';
let pages = 0, questions = 0;
for (const name of fs.readdirSync(dir).filter(x=>x.endsWith('.html'))) {
  const file = path.join(dir,name);
  let html = fs.readFileSync(file,'utf8');
  let count=0, seenOpen=false;
  html=html.replace(/<details\b([^>]*)>(?=\s*<summary\b)/gi,(tag,attrs)=>{
    count++;
    attrs=attrs.replace(/\s+name\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,'');
    if(/\sopen(?:\s|=|$)/i.test(attrs)){
      if(seenOpen) attrs=attrs.replace(/\s+open(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?/gi,'');
      else seenOpen=true;
    }
    return '<details'+attrs+' name="'+group+'">';
  });
  if(!count) continue;
  html=html.replace(/<script id="yulee-faq-accordion-script">[\s\S]*?<\/script>/gi,'');
  if(!/<\/body>/i.test(html)) throw new Error(name+': missing closing body');
  html=html.replace(/<\/body>/i,fallback+'\n</body>');
  if((html.match(/<details\b[^>]*\bname="yulee-faq-accordion"[^>]*>/gi)||[]).length!==count) throw new Error(name+': FAQ grouping mismatch');
  fs.writeFileSync(file,html);
  pages++;questions+=count;
  console.log(name+': enabled single-open FAQ accordion for '+count+' questions');
}
if(!pages || !questions) throw new Error('No FAQ accordions found');
console.log('Verified FAQ accordion across '+pages+' pages ('+questions+' questions).');
