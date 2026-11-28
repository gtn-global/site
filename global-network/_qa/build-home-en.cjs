const fs = require('fs'), path = require('path');
const R = process.cwd();
const cn = fs.readFileSync(path.join(R, 'index.html'), 'utf8');
let s = cn;

s = s.replace('<html lang="zh-CN">', '<html lang="en">');
s = s.replace('<title>海鑫汇全球华语企业家俱乐部｜Gateway To New</title>', '<title>Gateway To New · Global Chinese-Speaking Entrepreneurs Club</title>');
s = s.replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="Gateway To New (GTN) is a Singapore-based club connecting Chinese-speaking entrepreneurs around the world.">');
s = s.replace(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="Gateway To New · Global Chinese-Speaking Entrepreneurs Club">');
s = s.replace(/<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="Gateway To New (GTN) is a Singapore-based club connecting Chinese-speaking entrepreneurs around the world.">');
s = s.replace(/<meta property="og:image:alt" content="[^"]*">/, '<meta property="og:image:alt" content="Gateway To New · Global Chinese-Speaking Entrepreneurs Club">');
s = s.replace(/<meta name="twitter:title" content="[^"]*">/, '<meta name="twitter:title" content="Gateway To New · Global Chinese-Speaking Entrepreneurs Club">');
s = s.replace(/<meta name="twitter:description" content="[^"]*">/, '<meta name="twitter:description" content="Gateway To New (GTN) is a Singapore-based club connecting Chinese-speaking entrepreneurs around the world.">');
s = s.replace('<link rel="canonical" href="https://gatewaytonew.com/">', '<base href="../">\n<link rel="canonical" href="https://gatewaytonew.com/en/">');
s = s.replace('<link rel="alternate" hreflang="zh-CN" href="https://gatewaytonew.com/">', '<link rel="alternate" hreflang="zh-CN" href="https://gatewaytonew.com/">');
s = s.replace('<link rel="alternate" hreflang="en" href="https://gatewaytonew.com/en/">', '<link rel="alternate" hreflang="en" href="https://gatewaytonew.com/en/">');

const map = [
  ['海鑫汇全球华语企业家俱乐部', 'Gateway To New · Global Chinese-Speaking Entrepreneurs Club'],
  ['<strong>海鑫汇（Gateway To New，简称 GTN）是一家立足新加坡、连接全球的华语企业家俱乐部，致力于汇聚来自世界各地的华人、华侨、华裔企业家，以及以中文开展商务交流的国际企业家，同时连接具有国际化发展潜力的中国创新型企业负责人。</strong>', '<strong>Gateway To New (GTN) is a Singapore-based club connecting Chinese-speaking entrepreneurs around the world. It brings together entrepreneurs from Chinese communities worldwide, international business leaders who conduct business in Chinese, and leaders of innovative Chinese companies with global ambitions.</strong>'],
  ['GTN 以企业家会员为核心，汇聚全球产业顾问、投资人及区域合作伙伴，通过企业家交流、产业沙龙、主题论坛、企业参访、上市公司研学及产业研究等活动，为会员创造交流学习、资源共享与商业合作的机会。GTN 帮助会员拓展国际视野、了解全球市场、建立跨区域商业联系、发掘新的合作机会，共同构建一个连接全球市场的华语企业家网络。', 'At the heart of GTN is a curated network of entrepreneurs, industry advisors, investors and regional partners. Through entrepreneur gatherings, industry roundtables, business forums, corporate visits, listed-company study programmes and industry research, GTN creates opportunities for members to exchange insights, share resources and build meaningful business relationships. The club helps members broaden their global perspectives, better understand international markets, develop cross-border connections and explore new business opportunities, while building a global network of Chinese-speaking entrepreneurs.'],
  ['不只是一个群，一个真正见得到面的圈子。', 'More than a chat group. A circle you actually meet in person.'],
  ['在新加坡、东京、芝加哥做企业的华语创始人，在中国做先进制造和科技创新的董事长和总经理，还有熟悉产业、资本和人才的顾问与投资人，在这里认识彼此。他们通过闭门交流、企业互访、海鑫汇全球行和全球 CEO 中国行见面，聊的是业务、资金和下一个市场。', 'Chinese-speaking founders in Singapore, Tokyo and Chicago, chairmen and general managers of technology companies in China, and advisors and investors who know industry, capital and talent. They meet through closed-door exchanges, company visits, GTN Global Trips and the Global CEO China Tour, and talk about business, funding and the next market.'],
  ['OUR MEMBERS / 我们的会员', 'OUR MEMBERS'],
  ['各个行业的决策者，在这里认识彼此。', 'Decision-makers across industries, meeting here.'],
  ['查看全部会员 →', 'View all members →'],
  ['AND MANY MORE / 更多会员', 'AND MANY MORE'],
  ['CONNECTED IN PERSON / 真实的连接', 'CONNECTED IN PERSON'],
  ['始于2012：从中国走向世界', 'Since 2012: From China to the World'],
  ['出海企业调研', 'Company research missions'],
  ['国家 · 地区', 'Countries · regions'],
  ['人次', 'Participants'],
  ['签约顾问', 'Signed advisors'],
  ['企业参访 · 新加坡', 'Company visit · Singapore'],
  ['海外考察 · 泰国', 'Field visit · Thailand'],
  ['产业交流 · 马来西亚', 'Industry exchange · Malaysia'],
  ['70+ 场活动，覆盖产业研究与对接、海鑫汇 Talk、海鑫汇全球行、全球 CEO 中国行、战略合作伙伴与生态。', '70+ events covering industry research and matching, GTN Talk, GTN Global Trips, the Global CEO China Tour, and strategic partner activities.'],
  ['GO OUT 走出去', 'GO OUT'],
  ['连接全球产业资源，走进海外市场与本地商业社群。', 'Connecting global industry resources and entering overseas markets and local business communities.'],
  ['海鑫汇全球行 →', 'GTN Global Trip →'],
  ['全球 CEO 中国行 →', 'Global CEO China Tour →'],
  ['COME IN 请进来', 'COME IN'],
  ['把海外企业家与产业资源带到中国，促成面对面的合作。', 'Bringing overseas entrepreneurs and industry resources to China for face-to-face cooperation.'],
  ['产业研究与对接 →', 'Industry research →'],
  ['查看活动 →', 'View events →'],
  ['我们的 70+ 场实践记录　查看全部 →', 'Our 70+ track record　View all →'],
  ['来自上市公司、跨国投资与产业一线的产业顾问', 'Industry advisors from listed companies, cross-border investment and frontline industry practice'],
  ['落地，交给在当地的人。', 'Local execution, with people on the ground.'],
  ['连接全球机构，共建合作生态。', 'Connecting global institutions and building a shared ecosystem.'],
  ['加入海鑫汇 / JOIN GTN', 'JOIN GTN'],
  ['不用先选产品，先说说你的处境。', 'You do not need to choose a product first. Just tell us where you stand.'],
  ['我想找钱', 'Looking for capital'],
  ['我想找业务', 'Looking for business'],
  ['我想找专家', 'Looking for experts'],
  ['其他', 'Other'],
  ['姓名（选填）', 'Name (optional)'],
  ['公司（选填）', 'Company (optional)'],
  ['联系方式（必填）', 'Contact (required)'],
  ['我已阅读并同意', 'I have read and agree to the '],
  ['隐私说明', 'Privacy Policy'],
  ['提交登记', 'Submit'],
  ['已提交，我们会联系你。', 'Submitted. We will be in touch.'],
  ['还没想清楚', 'Still exploring'],
  ['出海自测　查看往期 →', 'Global readiness self-test　Past events →'],
  ['产业出海研究报告　查看往期 →', 'Industry research reports　Past events →'],
  ['想学明白', 'Want to learn'],
  ['和君商学院出海班　查看往期 →', 'Hejun Business School programme　Past events →'],
  ['外贸业绩增长密码　查看往期 →', 'Export growth programme　Past events →'],
  ['想进圈子', 'Want to join the circle'],
  ['海鑫汇 Talk　查看往期 →', 'GTN Talk　Past events →'],
  ['想亲眼去看', 'Want to see in person'],
  ['海鑫汇全球行　查看往期 →', 'GTN Global Trip　Past events →'],
  ['全球 CEO 中国行　查看往期 →', 'Global CEO China Tour　Past events →'],
  ['查看个人页 →', 'View profile →'],
  ['查看全部会员 →', 'View all members →'],
  ['相关新闻 →', 'Related news →'],
  ['返回首页', 'Back to home'],
  ['点击上方图片，登记出海班意向', 'Register interest']
];
for (const [a, b] of map) s = s.split(a).join(b);

// nav Chinese strings
s = s.split('首页<span class="en">HOME</span>').join('Home<span class="en">HOME</span>');
s = s.split('关于海鑫汇<span class="en">ABOUT</span>').join('About GTN<span class="en">ABOUT</span>');
s = s.split('解决方案<span class="en">SOLUTIONS</span>').join('Solutions<span class="en">SOLUTIONS</span>');
s = s.split('研究与洞察<span class="en">RESEARCH</span>').join('Research<span class="en">RESEARCH</span>');
s = s.split('项目与活动<span class="en">PROGRAMS</span>').join('Programs<span class="en">PROGRAMS</span>');
s = s.split('战略合作伙伴<span class="en">STRATEGIC PARTNERS</span>').join('Partners<span class="en">STRATEGIC PARTNERS</span>');
s = s.split('产业与市场<span class="en">MARKETS</span>').join('Markets<span class="en">MARKETS</span>');
s = s.split('联系我们<span class="en">CONTACT</span>').join('Contact<span class="en">CONTACT</span>');

// language switch point to CN home
s = s.replace(/<a href="index.html" hreflang="zh-CN" lang="zh-CN">CN<\/a>/, '<a href="index.html" hreflang="zh-CN" lang="zh-CN">CN</a>');

fs.writeFileSync(path.join(R, 'en/index.html'), s, 'utf8');
console.log('home en rebuilt');
