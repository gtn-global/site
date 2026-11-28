const fs = require('fs'), path = require('path');
const R = process.cwd();
const IGNORE = new Set(['.git','node_modules','_qa','.github','preview','docs','tools','functions','fonts','flags','assets','data','images']);
const topDirs = fs.readdirSync(R, { withFileTypes: true }).filter(e => e.isDirectory() && !IGNORE.has(e.name)).map(e => e.name);

function walk(dir, out) {
  out = out || [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules','.git','_qa'].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}

// collect all href/src from all html (excluding inside dir itself when counting self-refs separately)
const allHtml = walk(R).filter(f => f.endsWith('.html'));
const links = [];
for (const f of allHtml) {
  const s = fs.readFileSync(f, 'utf8');
  for (const m of s.matchAll(/(?:src|href)="([^"]+)"/g)) {
    let u = m[1];
    if (/^(https?:|#|mailto:|tel:|data:|javascript:)/.test(u)) continue;
    if (/[+'${}\s<>]/.test(u)) continue;
    u = u.split('#')[0].split('?')[0];
    if (!u) continue;
    links.push({ from: path.relative(R, f).split(path.sep).join('/'), url: u });
  }
}

const results = [];
for (const d of topDirs) {
  let inbound = 0, selfRef = 0;
  const sources = new Set();
  for (const l of links) {
    if (l.url === d || l.url.startsWith(d + '/') || l.url === '../' + d || l.url.startsWith('../' + d + '/')) {
      if (l.from === d || l.from.startsWith(d + '/')) selfRef++;
      else { inbound++; sources.add(l.from.split('/')[0]); }
    }
  }
  results.push({ dir: d, inbound, selfRef, sources: [...sources].slice(0, 8).join(',') });
}
results.sort((a,b) => a.inbound - b.inbound);
console.log('DIR'.padEnd(22), 'INBOUND'.padEnd(8), 'SELF'.padEnd(6), 'SOURCES');
for (const r of results) console.log(r.dir.padEnd(22), String(r.inbound).padEnd(8), String(r.selfRef).padEnd(6), r.sources);
