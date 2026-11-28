const fs = require('fs'), path = require('path');
const R = process.cwd();
let n = 0;
function edit(f, pairs) {
  const p = path.join(R, f);
  if (!fs.existsSync(p)) return;
  let s = fs.readFileSync(p, 'utf8');
  const before = s;
  for (const [a,b] of pairs) s = s.split(a).join(b);
  if (s !== before) { fs.writeFileSync(p, s, 'utf8'); n++; }
}
// 1) four category EN pages: news-index path (from /advisors/en/ -> /partners/news-index.html)
for (const f of ['advisors/en/index.html','members/en/index.html','operations/en/index.html']) {
  edit(f, [['../../../partners/news-index.html','../../partners/news-index.html']]);
}
// 2) industries/* pages: ../script.js -> ../../script.js (they are /industries/<slug>/index.html)
for (const d of fs.readdirSync(path.join(R,'industries'))) {
  const f = 'industries/' + d + '/index.html';
  if (fs.existsSync(path.join(R,f))) edit(f, [['src="../script.js"','src="../../script.js"']]);
}
// 3) advisor zhao-weidong: remove invalid Chinese industry link
edit('advisors/zhao-weidong/index.html', [['href="../../industries/投资/"','href="../../industries/ai-industry/index.html"']]);
// 4) ops-shenzhen: remove dead link to li-nifang (student page moved to chuhaiban)
edit('operations/ops-shenzhen/index.html', [['href="../li-nifang/index.html"','href="../../programs/featured/chuhaiban/li-nifang/index.html"']]);
console.log('files fixed', n);
