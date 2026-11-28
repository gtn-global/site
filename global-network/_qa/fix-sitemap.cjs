const fs = require('fs'), path = require('path');
const R = process.cwd();
const d = JSON.parse(fs.readFileSync(path.join(R, 'data/global-network.json'), 'utf8'));
const dir = { 'ADVISORS': 'advisors', 'GLOBAL MEMBERS': 'members', 'GLOBAL OPERATIONS': 'operations', 'STRATEGIC PARTNERS': 'strategic-partners' };
const map = {};
d.profiles.forEach(p => { map[p.id] = dir[p.category]; });
const pub = d.taxonomy.publicStatuses;
const hidden = d.profiles.filter(p => pub.indexOf(p.status) < 0).map(p => p.id);

const urlRe = /\/(advisors|members|operations|strategic-partners)\/((?:en\/)?)([a-z0-9-]+)\.html/g;
function fix(s) {
  return s.replace(urlRe, function (m, old, en, id) {
    const n = map[id];
    if (n && n !== old) return '/' + n + '/' + en + id + '.html';
    return m;
  });
}

let sm = fs.readFileSync(path.join(R, 'sitemap.xml'), 'utf8');
sm = fix(sm);
sm = sm.split(/(<url>[\s\S]*?<\/url>)/).filter(function (part) {
  const m = part.match(/<loc>[^<]*\/(?:en\/)?([a-z0-9-]+)\.html<\/loc>/);
  return !(m && hidden.indexOf(m[1]) >= 0);
}).join('');
fs.writeFileSync(path.join(R, 'sitemap.xml'), sm, 'utf8');

let lm = fs.readFileSync(path.join(R, 'llms.txt'), 'utf8');
lm = fix(lm);
lm = lm.split(/\r?\n/).filter(function (line) {
  const m = line.match(/gatewaytonew\.com\/(?:advisors|members|operations|strategic-partners)\/(?:en\/)?([a-z0-9-]+)\.html/);
  return !(m && hidden.indexOf(m[1]) >= 0);
}).join('\n');
fs.writeFileSync(path.join(R, 'llms.txt'), lm, 'utf8');

console.log('sitemap/llms urls remapped by new category; hidden removed:', hidden.join(', '));
