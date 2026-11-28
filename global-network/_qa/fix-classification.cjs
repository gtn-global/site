const fs = require('fs'), path = require('path');
const R = process.cwd();
const DF = 'data/global-network.json';
const d = JSON.parse(fs.readFileSync(DF, 'utf8'));
const byId = id => d.profiles.find(p => p.id === id);
const dir = { 'ADVISORS': 'advisors', 'GLOBAL MEMBERS': 'members', 'GLOBAL OPERATIONS': 'operations', 'STRATEGIC PARTNERS': 'strategic-partners' };

function walk(dir, out) {
  out = out || [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

byId('zhang-guanghui').category = 'GLOBAL MEMBERS';
byId('chen-jiale').category = 'GLOBAL MEMBERS';
byId('ops-kazakhstan').status = 'Pending Verification';
byId('ops-singapore').status = 'Pending Verification';

d.profiles.forEach(p => {
  const x = dir[p.category];
  p.detail = x ? '/' + x + '/?profile=' + p.id : '';
  p.detailEn = x ? '/' + x + '/en/?profile=' + p.id : '';
});
fs.writeFileSync(DF, JSON.stringify(d, null, 2) + '\n');
fs.writeFileSync('data/global-network.js', "window.GTN=window.GTN||{};window.GTN['global-network']=window.GTN.network=" + JSON.stringify(d) + ";\n");

const cats = ['advisors', 'members', 'operations', 'strategic-partners'];
const pages = {};
for (const c of cats) {
  const root = path.join(R, c);
  if (!fs.existsSync(root)) continue;
  for (const f of walk(root)) {
    if (!f.endsWith('.html')) continue;
    const rel = path.relative(root, f).split(path.sep).join('/');
    if (rel === 'index.html' || rel === 'en/index.html') continue;
    const isEn = rel.startsWith('en/');
    const id = path.basename(rel, '.html');
    pages[id] = pages[id] || {};
    pages[id][isEn ? 'en' : 'zh'] = f;
  }
}

const moved = [];
for (const id of Object.keys(pages)) {
  const p = byId(id);
  if (!p) continue;
  const t = dir[p.category];
  if (!t) continue;
  const tdir = path.join(R, t);
  fs.mkdirSync(path.join(tdir, 'en'), { recursive: true });
  for (const lang of ['zh', 'en']) {
    const src = pages[id][lang];
    if (!src) continue;
    const dst = path.join(tdir, lang === 'en' ? 'en' : '', id + '.html');
    if (path.resolve(src) !== path.resolve(dst)) {
      fs.copyFileSync(src, dst);
      fs.unlinkSync(src);
      moved.push(id + ' ' + lang + ' -> ' + t);
    }
  }
}

let links = 0;
for (const c of cats) {
  for (const f of walk(path.join(R, c))) {
    if (!f.endsWith('.html')) continue;
    const rel = path.relative(path.join(R, c), f).split(path.sep).join('/');
    if (rel === 'index.html' || rel === 'en/index.html') continue;
    const p = byId(path.basename(rel, '.html'));
    if (!p) continue;
    const t = dir[p.category];
    if (!t) continue;
    const up = rel.startsWith('en/') ? '../../' : '../';
    let s = fs.readFileSync(f, 'utf8');
    const before = s;
    s = s.replace(/href="(?:\.\.\/)+(?:global-network\/)?(?:advisors|members|operations|strategic-partners)\/"(\s+class="subpage-back")?/g, 'href="' + up + t + '/"$1');
    if (s !== before) { fs.writeFileSync(f, s, 'utf8'); links++; }
  }
}

console.log('pages moved', moved.length);
moved.forEach(x => console.log('  ', x));
console.log('back links fixed', links);
console.log('public counts', cats.map(c => c + '=' + d.profiles.filter(p => dir[p.category] === c && d.taxonomy.publicStatuses.indexOf(p.status) >= 0).length).join(' '));
