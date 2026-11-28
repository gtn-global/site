const fs = require('fs'), path = require('path');
const R = process.cwd();
// remove missing flag images from 3 student pages
for (const [f, flag] of [['programs/featured/chuhaiban/gao-jiahui/index.html','gb'],['programs/featured/chuhaiban/liu-liming/index.html','gb'],['programs/featured/chuhaiban/yu-xidong/index.html','nl']]) {
  const p = path.join(R, f);
  if (!fs.existsSync(p)) continue;
  let s = fs.readFileSync(p, 'utf8');
  s = s.replace(new RegExp('<img[^>]*flags/' + flag + '\\.svg[^>]*>', 'g'), '');
  fs.writeFileSync(p, s, 'utf8');
}
// partner EN news link
const pp = path.join(R, 'strategic-partners/en/index.html');
let t = fs.readFileSync(pp, 'utf8');
t = t.split('../../../partners/news-index.html').join('../../partners/news-index.html');
fs.writeFileSync(pp, t, 'utf8');
console.log('last 4 fixed');
