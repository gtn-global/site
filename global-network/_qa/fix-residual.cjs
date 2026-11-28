const fs = require('fs'), path = require('path');
const R = process.cwd();
const d = JSON.parse(fs.readFileSync(path.join(R, 'data/global-network.json'), 'utf8'));
const dir = { 'ADVISORS': 'advisors', 'GLOBAL MEMBERS': 'members', 'GLOBAL OPERATIONS': 'operations', 'STRATEGIC PARTNERS': 'strategic-partners' };
const byId = {}; d.profiles.forEach(p => { byId[p.id] = p; });

function walk(dir, out) {
  out = out || [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}

// fix detail pages inside category dirs: ../experts/id/ or ../member/id/ -> ../<cat>/id/
let fixed = 0;
for (const cat of Object.keys(dir).map(k => dir[k])) {
  const root = path.join(R, cat);
  for (const f of walk(root)) {
    if (!f.endsWith('.html')) continue;
    const rel = path.relative(root, f).split(path.sep).join('/');
    const id = path.basename(f, '.html');
    const p = byId[id];
    if (!p) continue;
    const target = dir[p.category];
    const up = rel.indexOf('en/') === 0 ? '../../' : '../';
    let s = fs.readFileSync(f, 'utf8');
    const before = s;
    s = s.replace(/(?:\.\.\/)+(?:experts|member)\/[a-z0-9-]+\//g, m => up + target + '/' + id + '/');
    if (s !== before) { fs.writeFileSync(f, s, 'utf8'); fixed++; }
  }
}
console.log('detail pages fixed', fixed);

// fix zhang-guosheng data fields pointing to advisors
const zg = byId['zhang-guosheng'];
['photo', 'url', 'evidence'].forEach(k => {
  if (zg[k]) zg[k] = zg[k].replace(/^advisors\//, 'members/');
});
fs.writeFileSync(path.join(R, 'data/global-network.json'), JSON.stringify(d, null, 2) + '\n');
fs.writeFileSync(path.join(R, 'data/global-network.js'), "window.GTN=window.GTN||{};window.GTN['global-network']=window.GTN.network=" + JSON.stringify(d) + ";\n");
console.log('zhang-guosheng fields fixed');
