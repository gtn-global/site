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
const allFiles = walk(R);
const htmls = allFiles.filter(f => f.endsWith('.html'));
// targets extracted from href/src, data JS detail/url fields, _redirects
const targets = new Set();
for (const f of htmls) {
  const s = fs.readFileSync(f, 'utf8');
  for (const m of s.matchAll(/(?:src|href)="([^"]+)"/g)) {
    let u = m[1];
    if (/^(https?:|#|mailto:|tel:|data:|javascript:)/.test(u)) continue;
    if (/[+'${}\s<>]/.test(u)) continue;
    targets.add(u.split('#')[0].split('?')[0].replace(/^\.\//,'').replace(/^\//,''));
  }
}
for (const f of allFiles.filter(f => f.endsWith('.js') || path.basename(f) === '_redirects')) {
  const s = fs.readFileSync(f, 'utf8');
  for (const m of s.matchAll(/"(?:\/)?([a-z0-9][a-z0-9/_-]+\.(?:html|php))"/g)) targets.add(m[1]);
  for (const m of s.matchAll(/(?:detail|url|news|href)\s*:\s*"([^"]+)"/g)) {
    let u = m[1].replace(/^\//,'');
    if (u) targets.add(u);
  }
  for (const m of s.matchAll(/^\/([^\s]+)\s+\/([^\s]+)\s+301/gm)) { targets.add(m[1].replace(/^\//,'')); targets.add(m[2].replace(/^\//,'')); }
}
function hasRealEntry(dirRel) {
  for (const t of targets) {
    if (t === dirRel || t.startsWith(dirRel + '/')) return true;
    // absolute-style target like members/xxx/ matches dirRel 'members'
  }
  return false;
}
const orphans = [];
for (const top of fs.readdirSync(R, { withFileTypes: true })) {
  if (!top.isDirectory() || SKIP.has(top.name)) continue;
  for (const sub of fs.readdirSync(path.join(R, top.name), { withFileTypes: true })) {
    if (!sub.isDirectory()) continue;
    const rel = top.name + '/' + sub.name;
    if (!hasRealEntry(rel)) orphans.push(rel);
  }
}
console.log('=== dirs with NO link/redirect/data target pointing inside ===', orphans.length);
orphans.forEach(x => console.log(' ', x));
