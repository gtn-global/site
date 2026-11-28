const fs = require('fs'), path = require('path');
const R = process.cwd();
const d = JSON.parse(fs.readFileSync(path.join(R, 'data/global-network.json'), 'utf8'));
const dir = { 'ADVISORS': 'advisors', 'GLOBAL MEMBERS': 'members', 'GLOBAL OPERATIONS': 'operations', 'STRATEGIC PARTNERS': 'strategic-partners' };
const byId = {}; d.profiles.forEach(p => { byId[p.id] = p; });
let badCanonical = [], badBack = [];
for (const key of Object.keys(dir)) {
  const root = dir[key];
  for (const fn of fs.readdirSync(path.join(R, root))) {
    if (!fn.endsWith('.html') || fn === 'index.html') continue;
    const id = fn.replace('.html', '');
    const p = byId[id];
    const target = dir[p.category];
    const s = fs.readFileSync(path.join(R, root, fn), 'utf8');
    const cm = s.match(/<link rel="canonical" href="https:\/\/gatewaytonew\.com\/([a-z-]+)\//);
    if (!cm || cm[1] !== target) badCanonical.push(root + '/' + fn + ' -> ' + (cm ? cm[1] : 'none'));
    const bm = s.match(/class="subpage-back"[^>]*>|<a[^>]+href="([^"]+)"[^>]+class="subpage-back"/);
    const hrefM = s.match(/href="([^"]+)"\s+class="subpage-back"/);
    if (!hrefM || hrefM[1] !== '../' + target + '/') badBack.push(root + '/' + fn + ' -> ' + (hrefM ? hrefM[1] : 'none'));
  }
  const enRoot = path.join(R, root, 'en');
  for (const fn of fs.readdirSync(enRoot)) {
    if (!fn.endsWith('.html') || fn === 'index.html') continue;
    const id = fn.replace('.html', '');
    const p = byId[id];
    const target = dir[p.category];
    const s = fs.readFileSync(path.join(enRoot, fn), 'utf8');
    const cm = s.match(/<link rel="canonical" href="https:\/\/gatewaytonew\.com\/([a-z-]+)\//);
    if (!cm || cm[1] !== target) badCanonical.push(root + '/en/' + fn + ' -> ' + (cm ? cm[1] : 'none'));
    const hrefM = s.match(/href="([^"]+)"\s+class="subpage-back"/);
    if (!hrefM || hrefM[1] !== '../../' + target + '/') badBack.push(root + '/en/' + fn + ' -> ' + (hrefM ? hrefM[1] : 'none'));
  }
}
console.log('wrong canonical', badCanonical.length);
badCanonical.slice(0, 10).forEach(x => console.log('  ', x));
console.log('wrong back-link', badBack.length);
badBack.slice(0, 10).forEach(x => console.log('  ', x));
