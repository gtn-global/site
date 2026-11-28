const fs = require('fs'), path = require('path');
const R = process.cwd();
const ids = ['gao-jiahui', 'qian-tianyi', 'zhang-liang', 'zhang-ruoyi', 'wu-qunwei', 'yu-xidong', 'liu-liming', 'li-nifang'];
const SRC = 'member';
const DST = '02-projects/featured/chuhaiban';

function walk(dir, out) {
  out = out || [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}
function addDepth(s, n) {
  return s.replace(/(?:\.\.\/)+/g, m => '../'.repeat(m.length / 3 + n));
}

let moved = 0;
for (const id of ids) {
  const src = path.join(R, SRC, id);
  const dst = path.join(R, DST, id);
  if (!fs.existsSync(src)) { console.log('MISSING', src); continue; }
  if (fs.existsSync(dst)) fs.rmSync(dst, { recursive: true, force: true });
  fs.mkdirSync(dst, { recursive: true });
  for (const f of walk(src)) {
    const rel = path.relative(src, f);
    const t = path.join(dst, rel);
    fs.mkdirSync(path.dirname(t), { recursive: true });
    fs.copyFileSync(f, t);
  }
  for (const f of walk(dst)) {
    if (!f.endsWith('.html')) continue;
    let s = fs.readFileSync(f, 'utf8');
    s = addDepth(s, 2);
    s = s.split('gatewaytonew.com/member/' + id + '/').join('gatewaytonew.com/' + DST + '/' + id + '/');
    fs.writeFileSync(f, s, 'utf8');
  }
  fs.rmSync(src, { recursive: true, force: true });
  moved++;
}

let refs = 0;
for (const f of walk(R)) {
  if (!f.endsWith('.html')) continue;
  const rel = path.relative(R, f).split(path.sep).join('/');
  if (rel.startsWith(DST + '/')) continue;
  let s = fs.readFileSync(f, 'utf8');
  const before = s;
  for (const id of ids) {
    s = s.split('member/' + id + '/').join(DST + '/' + id + '/');
  }
  if (s !== before) { fs.writeFileSync(f, s, 'utf8'); refs++; }
}
console.log('student dirs moved', moved);
console.log('referring files updated', refs);
