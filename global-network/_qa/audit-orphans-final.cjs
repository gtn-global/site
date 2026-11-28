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
const files = walk(R).filter(f => /\.(html|js|json|txt|xml|css|md)$/.test(f) || path.basename(f) === '_redirects');
const blob = files.map(f => { try { return fs.readFileSync(f, 'utf8'); } catch(e){ return ''; } }).join('\n');

const orphans = [], weak = [];
for (const top of fs.readdirSync(R, { withFileTypes: true })) {
  if (!top.isDirectory() || SKIP.has(top.name)) continue;
  for (const sub of fs.readdirSync(path.join(R, top.name), { withFileTypes: true })) {
    if (!sub.isDirectory()) continue;
    const rel = top.name + '/' + sub.name;
    const name = sub.name;
    // count literal mentions of this dir path in entire site
    const re = new RegExp(rel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
    const full = (blob.match(re) || []).length;
    // also bare name mentions (common for JS data detail links like /members/xxx/)
    const bare = (blob.match(new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length;
    if (full === 0 && bare === 0) orphans.push({rel, full, bare});
    else if (full === 0) weak.push({rel, full, bare});
  }
}
console.log('=== truly orphan (no mention anywhere) ===', orphans.length);
orphans.forEach(x => console.log(' ', x.rel));
console.log('=== only bare-name mentions (likely via JS/data) ===', weak.length);
weak.forEach(x => console.log(' ', x.rel, '(bare=' + x.bare + ')'));
