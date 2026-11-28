const fs = require('fs'), path = require('path');
const R = process.cwd();
const d = JSON.parse(fs.readFileSync(path.join(R, 'data/global-network.json'), 'utf8'));
const dir = { 'ADVISORS': 'advisors', 'GLOBAL MEMBERS': 'members', 'GLOBAL OPERATIONS': 'operations', 'STRATEGIC PARTNERS': 'strategic-partners' };
const cn = { 'ADVISORS': '产业顾问', 'GLOBAL MEMBERS': '全球会员', 'GLOBAL OPERATIONS': '全球运营', 'STRATEGIC PARTNERS': '战略合作伙伴' };
const en = { 'ADVISORS': 'ADVISORS', 'GLOBAL MEMBERS': 'GLOBAL MEMBERS', 'GLOBAL OPERATIONS': 'GLOBAL OPERATIONS', 'STRATEGIC PARTNERS': 'STRATEGIC PARTNERS' };
const byId = {}; d.profiles.forEach(p => { byId[p.id] = p; });

function walk(dir, out) {
  out = out || [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}

let fixed = 0;
for (const cat of Object.keys(dir).map(k => dir[k])) {
  const root = path.join(R, cat);
  if (!fs.existsSync(root)) continue;
  for (const f of walk(root)) {
    if (!f.endsWith('.html')) continue;
    const rel = path.relative(root, f).split(path.sep).join('/');
    if (rel === 'index.html' || rel === 'en/index.html') continue;
    const p = byId[path.basename(rel, '.html')];
    if (!p) continue;
    const target = dir[p.category];
    const isEn = rel.indexOf('en/') === 0;
    let s = fs.readFileSync(f, 'utf8');
    const before = s;

    s = s.replace(/gatewaytonew\.com\/(?:advisors|members|operations|strategic-partners)\//g, 'gatewaytonew.com/' + target + '/');

    const up = isEn ? '../../' : '../';
    const label = isEn ? '← Back to ' + en[p.category] : '← 返回' + cn[p.category];
    s = s.replace(/<a\s+href="[^"]*"\s+class="subpage-back">[^<]*<\/a>/,
      '<a href="' + up + target + '/" class="subpage-back">' + label + '</a>');

    if (s !== before) { fs.writeFileSync(f, s, 'utf8'); fixed++; }
  }
}
console.log('detail meta fixed', fixed);
