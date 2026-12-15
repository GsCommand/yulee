const fs = require('fs');
const path = require('path');
const removed = ['service-areas.html', 'del-webb-wildlight-paver-sealing.html'];
for (const name of removed) {
  if (fs.existsSync(path.join('public', name))) throw new Error('Deleted page was generated: ' + name);
}
for (const name of fs.readdirSync('public').filter(x => /\.(html|xml|txt)$/.test(x))) {
  const content = fs.readFileSync(path.join('public', name), 'utf8');
  for (const deleted of removed) {
    if (content.includes(deleted)) throw new Error(name + ' still references ' + deleted);
  }
}
console.log('Verified: no removed pages or links in generated site output.');
