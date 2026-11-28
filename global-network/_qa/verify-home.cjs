const fs = require('fs'), path = require('path');
const R = process.cwd();
let bad = [];
function chk(from, url, base) {
  if (!url || /^(https?:|#|mailto:|tel:|data:|javascript:)/.test(url)) return;
  if (url.indexOf('+e(') >= 0 || url.indexOf("'+") >= 0) return;
  let p = url.split('#')[0].split('?')[0];
  if (!p) return;
  if (p[0] === '/') p = p.slice(1);
  else p = path.join(base, p);
  if (!fs.existsSync(path.join(R, p))) bad.push(from + ' -> ' + url);
}
for (const f of ['index.html', 'en/index.html', 'global-network/index.html', 'global-network/en/index.html']) {
  const p = path.join(R, f);
  if (!fs.existsSync(p)) { bad.push('MISSING PAGE ' + f); continue; }
  const s = fs.readFileSync(p, 'utf8');
  const hasBase = /<base href="\.\.\/">/.test(s);
  const base = hasBase ? '.' : path.dirname(f);
  for (const m of s.matchAll(/(?:src|href)="([^"]+)"/g)) chk(f, m[1], base);
}
console.log('checked. broken:', bad.length);
bad.slice(0, 40).forEach(x => console.log(' ', x));
