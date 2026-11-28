const fs = require('fs'), path = require('path');
const R = process.cwd();
const SKIP = new Set(['.git','node_modules','_qa','.github']);
function walk(dir, out) {
  out = out || [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}
const allHtml = walk(R).filter(f => f.endsWith('.html'));
const linkSet = new Set();
for (const f of allHtml) {
  const s = fs.readFileSync(f, 'utf8');
  for (const m of s.matchAll(/(?:src|href)="([^"]+)"/g)) {
    let u = m[1];
    if (/^(https?:|#|mailto:|tel:|data:|javascript:)/.test(u)) continue;
    if (/[+'${}\s<>]/.test(u)) continue;
    u = u.split('#')[0].split('?')[0].replace(/^\.\//,'');
    if (!u) continue;
    linkSet.add(u.replace(/^\//,''));
  }
}
function hasInbound(dirRel) {
  for (const u of linkSet) {
    if (u === dirRel || u === dirRel + '/' || u.startsWith(dirRel + '/') || u.endsWith('/' + dirRel) || u.endsWith('/' + dirRel + '/')) return true;
  }
  return false;
}
const orphans = [];
for (const top of fs.readdirSync(R, { withFileTypes: true })) {
  if (!top.isDirectory() || SKIP.has(top.name)) continue;
  const topRel = top.name;
  for (const sub of fs.readdirSync(path.join(R, topRel), { withFileTypes: true })) {
    if (!sub.isDirectory() || sub.name === 'en' || sub.name === '_qa') continue;
    const rel = topRel + '/' + sub.name;
    if (!hasInbound(rel)) orphans.push(rel);
  }
}
console.log('orphan subdirs (no inbound link anywhere):', orphans.length);
orphans.forEach(x => console.log(' ', x));
