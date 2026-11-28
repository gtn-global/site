const fs = require('fs');
const path = require('path');
const ROOT = process.cwd();
const GN = path.join(ROOT, 'global-network');
const DATA = path.join(ROOT, 'data/global-network.json');
const d = JSON.parse(fs.readFileSync(DATA, 'utf8'));

function addTax(list, id, en, cn) {
  if (!list.some(x => x.id === id)) list.push({ id, en, cn });
}
[
  ['low-altitude-economy', 'Low-altitude Economy', '低空经济'],
  ['robotics', 'Robotics', '机器人'],
  ['international-trade', 'International Trade', '国际贸易'],
  ['legal-compliance', 'Legal & Compliance', '法律合规'],
  ['insurance', 'Insurance', '保险'],
  ['building-envelope', 'Building Envelope & Insulation', '建筑外装与高性能断热窗'],
  ['wealth-management', 'Wealth Management', '财富管理']
].forEach(x => addTax(d.taxonomy.industries, x[0], x[1], x[2]));
[
  ['germany', 'Germany', '德国'], ['united-kingdom', 'United Kingdom', '英国'],
  ['united-arab-emirates', 'United Arab Emirates', '阿联酋'], ['saudi-arabia', 'Saudi Arabia', '沙特'],
  ['qatar', 'Qatar', '卡塔尔'], ['oman', 'Oman', '阿曼'], ['thailand', 'Thailand', '泰国'],
  ['mexico', 'Mexico', '墨西哥'], ['malaysia', 'Malaysia', '马来西亚']
].forEach(x => addTax(d.taxonomy.regions, x[0], x[1], x[2]));

const byId = id => d.profiles.find(p => p.id === id);
const advisors = ['wang-gaoge','zhang-guo','chen-junwen','zhang-chenggang','zhang-guanghui','chen-jiale','li-guo','zhang-yali','chi-wenjie','ops-mena','tian-guo','zhao-weidong'];
const members = ['aidx-tech','bodynetic','zhang-guosheng','ops-japan','ops-us','ops-pakistan','zhang-le','tang-zhaobo'];
const operations = ['donglixin','ops-beijing','ops-hangzhou','ops-suzhou','ops-ningbo','ops-shenzhen','ops-kazakhstan','ops-singapore'];
const partners = ['itcc','hejun','wtc-singapore','uibe'];
const catDir = { 'ADVISORS':'advisors','GLOBAL MEMBERS':'members','GLOBAL OPERATIONS':'operations','STRATEGIC PARTNERS':'strategic-partners' };

d.profiles.forEach(p => {
  if (advisors.indexOf(p.id) >= 0) p.category = 'ADVISORS';
  else if (members.indexOf(p.id) >= 0) p.category = 'GLOBAL MEMBERS';
  else if (operations.indexOf(p.id) >= 0) p.category = 'GLOBAL OPERATIONS';
  else if (partners.indexOf(p.id) >= 0) p.category = 'STRATEGIC PARTNERS';
});

function set(p, fields) { Object.keys(fields).forEach(k => { p[k] = fields[k]; }); }
const roles = {'wang-gaoge':'Industry Advisor','zhang-guo':'Industry Advisor','chen-junwen':'Industry Advisor','zhang-chenggang':'Industry Advisor','zhang-guanghui':'Industry Advisor','chen-jiale':'Industry Advisor','li-guo':'Industry Advisor','zhang-yali':'Investment Advisor','chi-wenjie':'Industry Advisor','ops-mena':'Industry Advisor','tian-guo':'Investor','zhao-weidong':'Investor'};
Object.keys(roles).forEach(id => set(byId(id), { role: roles[id], memberType: roles[id], roleTags: [roles[id]], pendingFields: [] }));
set(byId('chi-wenjie'), { coverage: ['germany','united-kingdom'], regionNotes: { coverage: '职业经验：德国、英国相关市场' } });
set(byId('ops-mena'), { coverage: ['united-arab-emirates','saudi-arabia','qatar','oman'], regionNotes: { coverage: '业务覆盖：阿联酋、沙特、卡塔尔、阿曼' } });
set(byId('zhang-guanghui'), { coverage: ['kazakhstan'], regionNotes: { coverage: '业务覆盖：哈萨克斯坦及中亚教育市场' } });
set(byId('wang-gaoge'), { industries: ['smart-manufacturing','mobility','robotics','low-altitude-economy'] });
set(byId('chen-jiale'), { industries: ['low-altitude-economy','mobility'] });
set(byId('li-guo'), { industries: ['ai-digital','robotics'] });
set(byId('chen-junwen'), { industries: ['international-trade'] });
set(byId('zhang-yali'), { industries: ['finance','wealth-management'] });
set(byId('ops-mena'), { industries: ['legal-compliance','international-trade'] });

set(byId('aidx-tech'), { company: 'AIDX Tech', contact: 'Dr. Yifan Jia', position: 'Founder & CEO', base: 'singapore', industries: ['ai-digital'], pendingFields: ['细分类别','资源能力','市场覆盖'] });
set(byId('bodynetic'), { company: 'Bodynetic', contact: 'Emile Dumont', position: 'Founder & CEO', base: 'singapore', industries: ['healthcare'], pendingFields: ['细分类别','资源能力','市场覆盖'] });
set(byId('zhang-guosheng'), { company: '安洁科技', contact: '张国胜', position: '董事', industries: ['smart-manufacturing'], coverage: ['mexico','thailand','united-states'], pendingFields: [] });
set(byId('ops-japan'), { name: '名城悠真', company: '株式会社 NSR；Atlas Alloy Technology 株式会社', contact: '名城悠真', position: '董事长兼 CEO', base: 'japan', industries: ['insurance','building-envelope'], pendingFields: [] });
set(byId('ops-us'), { name: '刘昀（Tom Liu）', company: 'TECH010 LLC', contact: '刘昀（Tom Liu）', position: 'Sales Lead / 业务负责人', base: 'united-states', industries: ['international-trade'], pendingFields: [] });
set(byId('ops-pakistan'), { name: '吕晓明', company: 'LandMall', contact: '吕晓明', position: 'Founder & CEO', base: 'pakistan', pendingFields: ['产业方向','细分类别','资源能力'] });
set(byId('zhang-le'), { company: '群核科技', contact: '张乐', position: '营销总经理', pendingFields: ['产业','区域','细分类别','资源能力'] });
set(byId('tang-zhaobo'), { company: '佩蒂股份', contact: '唐照波', position: '', pendingFields: ['职务','产业','区域','细分类别','资源能力'] });

set(byId('donglixin'), { role: 'Founder & CEO · Global Leadership', memberType: 'Global Leadership', roleTags: ['Global Leadership','Founder & CEO'], city: '', isLead: true });
set(byId('ops-beijing'), { city: '北京', role: '运营中心负责人', roleTags: ['Local Operations'] });
set(byId('ops-hangzhou'), { city: '杭州', role: '运营中心负责人', roleTags: ['Local Operations'] });
set(byId('ops-suzhou'), { city: '苏州', role: '运营中心负责人', roleTags: ['Local Operations'] });
set(byId('ops-ningbo'), { city: '宁波', role: '运营中心负责人', roleTags: ['Local Operations'] });
set(byId('ops-shenzhen'), { city: '深圳', role: '运营中心负责人', roleTags: ['Local Operations'] });
set(byId('ops-kazakhstan'), { city: '中亚', role: '运营中心负责人', roleTags: ['Local Operations'], pendingFields: ['正式任职与 GTN 合作关系'] });
set(byId('ops-singapore'), { city: '新加坡', role: '运营中心负责人', roleTags: ['Local Operations'], pendingFields: ['正式任职与 GTN 合作关系'] });

[['li-xuehui','李雪辉'],['han-bin','Dr. Han Bin']].forEach(x => {
  if (!byId(x[0])) d.profiles.push({ id:x[0], name:x[1], role:'', category:'GLOBAL MEMBERS', memberType:'Corporate Member', status:'Pending Verification', industries:[], capabilities:[], base:'', coverage:[], interest:[], intro:'', intro_en:'', website:'', pendingFields:['姓名','公司','职务','产业','区域'], detail:'' });
});

d.profiles.forEach(p => {
  const dir = catDir[p.category];
  p.detail = dir ? '/' + dir + '/?profile=' + p.id : '';
  p.detailEn = dir ? '/' + dir + '/en/?profile=' + p.id : '';
  if (!p.pendingFields) p.pendingFields = [];
});

fs.writeFileSync(DATA, JSON.stringify(d, null, 2) + '\n', 'utf8');
fs.writeFileSync(path.join(ROOT, 'data/global-network.js'), 'window.GTN=window.GTN||{};window.GTN[\'global-network\']=window.GTN.network=' + JSON.stringify(d) + ';\n', 'utf8');
console.log('data transformed', d.profiles.length);
