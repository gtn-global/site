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
function abs(f) { return path.relative(R, f).split(path.sep).join('/'); }

// 1) fix student links inside chuhaiban product page (with /index.html suffix)
const prod = path.join(R, '02-projects/featured/chuhaiban/index.html');
if (fs.existsSync(prod)) {
  let s = fs.readFileSync(prod, 'utf8');
  for (const id of ['gao-jiahui','qian-tianyi','zhang-liang','zhang-ruoyi','wu-qunwei','yu-xidong','liu-liming','li-nifang']) {
    s = s.split('../../../member/' + id + '/index.html').join('./' + id + '/index.html');
    s = s.split('member/' + id + '/index.html').join('02-projects/featured/chuhaiban/' + id + '/index.html');
  }
  fs.writeFileSync(prod, s, 'utf8');
}
console.log('step1 student links fixed');

// 2) move 26 archive profile dirs from experts/ and member/ into category dirs
const srcRoots = ['experts', 'member'];
const moved = [];
const oldToNew = {};
for (const root of srcRoots) {
  const rootAbs = path.join(R, root);
  if (!fs.existsSync(rootAbs)) continue;
  for (const e of fs.readdirSync(rootAbs, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const id = e.name;
    const p = byId[id];
    if (!p) { console.log('NO PROFILE for', root + '/' + id); continue; }
    const cat = dir[p.category];
    if (!cat) { console.log('NO CATEGORY for', id); continue; }
    const src = path.join(rootAbs, id);
    const dst = path.join(R, cat, id);
    if (fs.existsSync(dst)) fs.rmSync(dst, { recursive: true, force: true });
    fs.mkdirSync(dst, { recursive: true });
    for (const f of walk(src)) {
      const rel = path.relative(src, f);
      const t = path.join(dst, rel);
      fs.mkdirSync(path.dirname(t), { recursive: true });
      fs.copyFileSync(f, t);
    }
    // fix canonical / og:url / JSON-LD urls in moved html
    for (const f of walk(dst)) {
      if (!f.endsWith('.html')) continue;
      let s = fs.readFileSync(f, 'utf8');
      s = s.split('gatewaytonew.com/' + root + '/' + id + '/').join('gatewaytonew.com/' + cat + '/' + id + '/');
      fs.writeFileSync(f, s, 'utf8');
    }
    fs.rmSync(src, { recursive: true, force: true });
    oldToNew[root + '/' + id] = cat + '/' + id;
    moved.push(root + '/' + id + ' -> ' + cat + '/' + id);
  }
}
console.log('step2 archives moved', moved.length);
moved.forEach(x => console.log('  ', x));

// 3) update data fields url/photo and rewrite json + js
for (const p of d.profiles) {
  for (const k of ['url', 'photo', 'evidence']) {
    if (!p[k]) continue;
    for (const old of Object.keys(oldToNew)) {
      if (p[k].indexOf(old) === 0) p[k] = oldToNew[old] + p[k].slice(old.length);
    }
  }
}
fs.writeFileSync(path.join(R, 'data/global-network.json'), JSON.stringify(d, null, 2) + '\n');
fs.writeFileSync(path.join(R, 'data/global-network.js'), "window.GTN=window.GTN||{};window.GTN['global-network']=window.GTN.network=" + JSON.stringify(d) + ";\n");
console.log('step3 data fields updated');

// 4) site-wide link rewrite
let refs = 0;
for (const f of walk(R)) {
  if (!f.endsWith('.html')) continue;
  const rel = abs(f);
  if (/^(advisors|members|operations|strategic-partners)\//.test(rel)) continue;
  let s = fs.readFileSync(f, 'utf8');
  const before = s;
  for (const old of Object.keys(oldToNew)) {
    const nw = oldToNew[old];
    s = s.split('gatewaytonew.com/' + old).join('gatewaytonew.com/' + nw);
    s = s.split(old + '/index.html').join(nw + '/index.html');
    s = s.split(old + '/').join(nw + '/');
  }
  if (s !== before) { fs.writeFileSync(f, s, 'utf8'); refs++; }
}
console.log('step4 referring files updated', refs);

// 5) fix "original profile" links inside new category detail pages
let inner = 0;
for (const cat of Object.keys(dir).map(k => dir[k])) {
  const root = path.join(R, cat);
  for (const f of walk(root)) {
    if (!f.endsWith('.html')) continue;
    let s = fs.readFileSync(f, 'utf8');
    const before = s;
    s = s.replace(/(href=")([^"]*)(原始介绍|Original)/g, (m, a, href, t) => {
      for (const old of Object.keys(oldToNew)) {
        if (href.indexOf(old) >= 0) href = href.split(old).join(oldToNew[old]);
      }
      return a + href + t;
    });
    if (s !== before) { fs.writeFileSync(f, s, 'utf8'); inner++; }
  }
}
console.log('step5 inner detail links updated', inner);
