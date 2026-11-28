const fs = require('fs'), path = require('path');
const R = process.cwd();
let bad = [], checked = 0;
function walk(dir, out) {
  out = out || [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules','.git','_qa'].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}
function chk(from, url, base) {
  if (!url || /^(https?:|#|mailto:|tel:|data:|javascript:)/.test(url)) return;
  if (url.indexOf('+e(') >= 0 || url.indexOf("'+") >= 0 || url.indexOf('${') >= 0) return;
  let p = url.split('#')[0].split('?')[0];
  if (!p) return;
  if (p[0] === '/') p = p.slice(1);
  else p = path.join(base, p);
  checked++;
  if (!fs.existsSync(path.join(R, p))) bad.push(from + ' -> ' + url);
}
for (const f of walk(R)) {
  if (!f.endsWith('.html')) continue;
  const rel = path.relative(R, f).split(path.sep).join('/');
  const s = fs.readFileSync(f, 'utf8');
  const hasBase = /<base href="\.\.\/">/.test(s);
  const base = hasBase ? '.' : path.dirname(rel);
  for (const m of s.matchAll(/(?:src|href)="([^"]+)"/g)) chk(rel, m[1], base);
}
console.log('checked links:', checked, 'broken:', bad.length);
bad.slice(0, 50).forEach(x => console.log(' ', x));
