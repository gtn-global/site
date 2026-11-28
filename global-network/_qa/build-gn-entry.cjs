const fs = require('fs'), path = require('path');
const R = process.cwd();
const bak = path.join(R, '..', 'gtn-global-site-3.0-BACKUP-20261128', 'index.html');
const cnLines = fs.readFileSync(bak, 'utf8').split(/\r?\n/);
const block = cnLines.slice(410, 464).join('\n').replace(/href="(?!https?:|\/|#)/g, 'href="../');

for (const [file, isEn] of [['global-network/index.html', false], ['global-network/en/index.html', true]]) {
  const p = path.join(R, file);
  if (!fs.existsSync(p)) { console.log('skip missing', file); continue; }
  let s = fs.readFileSync(p, 'utf8');
  // inject block before footer or at end of body
  let injected = block;
  if (isEn) injected = injected.replace(/03 — INDUSTRY × REGION/, 'INDUSTRY × REGION')
    .replace(/产业与区域/, 'Industry × Region')
    .replace(/海鑫汇 GTN 为专精特新、科创企业和上市公司的管理层，做出海决策诊断：先判断，再行动。/, 'Industry and region, considered together.')
    .replace(/Decide first. Then go global./, 'Industries and regions, mapped together.')
    .replace(/我做/, 'I work in').replace(/，想去/, ', and want to enter').replace(/请选择产业/, 'Select industry').replace(/请选择区域/, 'Select region')
    .replace(/查看 →/, 'View →').replace(/热门出海组合：/, 'Popular combinations:');
  const marker = '<footer class="footer"';
  const idx = s.indexOf(marker);
  if (idx < 0) continue;
  s = s.slice(0, idx) + injected + '\n' + s.slice(idx);
  // add required data + interaction scripts before </body>
  const scripts = [
    '<script src="../data/filters.js"></script>',
    '<script src="../data/products.js"></script>',
    '<script src="../data/calendar.js"></script>',
    '<script src="../data/index.js"></script>',
    '<script src="../data/map.js"></script>',
    '<script src="../data/matrix.js"></script>',
    '<script>document.addEventListener("DOMContentLoaded",function(){var s=document.getElementById("selIndustry"),c=document.getElementById("selCountry"),g=document.getElementById("selGo");if(s&&window.GTN&&window.GTN.filters){var f=window.GTN.filters;Object.keys(f.industries||{}).forEach(function(k){var o=document.createElement("option");o.value=k;o.textContent=f.industries[k].cn||k;s.appendChild(o);});}if(c&&window.GTN&&window.GTN.map){var m=window.GTN.map;Object.keys(m.regions||{}).forEach(function(k){var o=document.createElement("option");o.value=k;o.textContent=m.regions[k].cn||k;c.appendChild(o);});}if(g)g.addEventListener("click",function(){var a=window.GTN&&window.GTN.matrix&&window.GTN.matrix.combos||[];var hit=a.find(function(x){return (!s.value||x.industry===s.value)&&(!c.value||x.region===c.value);});if(hit&&hit.url)location.href="../"+hit.url;});});</script>'
  ].join('\n');
  s = s.replace('</body>', scripts + '\n</body>');
  fs.writeFileSync(p, s, 'utf8');
  console.log('GN entry built', file);
}
