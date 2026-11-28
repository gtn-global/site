const fs = require('fs'), path = require('path');
const R = process.cwd();
const cats = ['advisors', 'members', 'operations', 'strategic-partners'];
const zh = { advisors: 'ADVISORS 产业顾问', members: 'GLOBAL MEMBERS 全球会员', operations: 'GLOBAL OPERATIONS 全球运营', 'strategic-partners': 'STRATEGIC PARTNERS 战略合作伙伴' };
for (const c of cats) {
  const d = path.join(R, 'global-network', c);
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
  const html = `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8"><meta http-equiv="refresh" content="0; url=/${c}/"><link rel="canonical" href="https://gatewaytonew.com/${c}/"><title>${zh[c]}</title></head><body><a href="/${c}/">${zh[c]} →</a></body></html>`;
  fs.writeFileSync(path.join(d, 'index.html'), html, 'utf8');
  const enDir = path.join(d, 'en');
  if (!fs.existsSync(enDir)) fs.mkdirSync(enDir, { recursive: true });
  const enHtml = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta http-equiv="refresh" content="0; url=/${c}/en/"><link rel="canonical" href="https://gatewaytonew.com/${c}/en/"><title>${c.toUpperCase()}</title></head><body><a href="/${c}/en/">${c.toUpperCase()} →</a></body></html>`;
  fs.writeFileSync(path.join(enDir, 'index.html'), enHtml, 'utf8');
}
console.log('GN compatibility pages created');
