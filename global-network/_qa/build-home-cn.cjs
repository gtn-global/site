const fs = require('fs'), path = require('path');
const R = process.cwd();
const f = path.join(R, 'index.html');
let s = fs.readFileSync(f, 'utf8');

// 1) head meta replacements
s = s.replace(/<title>[\s\S]*?<\/title>/, '<title>海鑫汇全球华语企业家俱乐部｜Gateway To New</title>');
s = s.replace(/<meta name="description" content="[^"]*"\/>/, '<meta name="description" content="海鑫汇（Gateway To New，简称 GTN）是一家立足新加坡、连接全球的华语企业家俱乐部。">');
s = s.replace(/<meta property="og:title" content="[^"]*"\/>/, '<meta property="og:title" content="海鑫汇全球华语企业家俱乐部｜Gateway To New">');
s = s.replace(/<meta property="og:description" content="[^"]*"\/>/, '<meta property="og:description" content="海鑫汇（Gateway To New，简称 GTN）是一家立足新加坡、连接全球的华语企业家俱乐部。">');
s = s.replace(/<meta name="twitter:title" content="[^"]*"\/>/, '<meta name="twitter:title" content="海鑫汇全球华语企业家俱乐部｜Gateway To New">');
s = s.replace(/<meta name="twitter:description" content="[^"]*"\/>/, '<meta name="twitter:description" content="海鑫汇（Gateway To New，简称 GTN）是一家立足新加坡、连接全球的华语企业家俱乐部。">');
s = s.replace(/<meta property="og:image:alt" content="[^"]*"\/>/, '<meta property="og:image:alt" content="海鑫汇全球华语企业家俱乐部">');

// 2) insert new styles before </style> in head (first </style>)
const css = `
/* ===== GTN HOME 2026 — six sections ===== */
.hm-section{padding:76px 0;border-top:1px solid var(--rule);}
.hm-section:first-of-type{border-top:none;}
.hm-wrap{max-width:1120px;margin:0 auto;padding:0 28px;}
.hm-eyebrow{font-family:'IBM Plex Mono',monospace;font-size:12px;letter-spacing:2px;color:var(--brass);margin-bottom:16px;}
.hm-h2{font-family:'Noto Serif SC',serif;font-size:34px;line-height:1.3;margin:0 0 12px;color:var(--ink);}
.hm-lede{font-size:16px;line-height:1.85;color:var(--ink-soft);max-width:860px;margin:0 0 24px;}
.hm-hero{display:grid;grid-template-columns:1.1fr .9fr;gap:48px;align-items:center;}
.hm-hero-media{position:relative;aspect-ratio:4/3;border-radius:8px;overflow:hidden;background:#0d1a24;}
.hm-hero-media video,.hm-hero-media img{width:100%;height:100%;object-fit:cover;}
.hm-hero-media img.hm-gif{position:absolute;inset:auto 16px 16px auto;width:140px;height:auto;background:rgba(255,255,255,.9);border-radius:4px;}
.hm-gallery-grid{display:grid;grid-template-columns:2fr 1fr 1fr;grid-template-rows:180px 180px;gap:12px;margin-bottom:28px;}
.hm-gallery-grid .main{grid-row:1/3;}
.hm-gallery-grid .v{grid-row:1/3;}
.hm-gallery-grid img,.hm-gallery-grid video{width:100%;height:100%;object-fit:cover;border-radius:6px;background:#eee;}
.hm-members-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;}
.hm-member-card{display:block;text-decoration:none;color:inherit;border:1px solid var(--rule);border-radius:8px;overflow:hidden;background:#fff;transition:.2s;}
.hm-member-card:hover{transform:translateY(-3px);box-shadow:var(--shadow);}
.hm-member-card .ph{aspect-ratio:4/5;background:linear-gradient(145deg,#e8e4db,#d5d0c5);display:flex;align-items:center;justify-content:center;font-size:54px;color:#7a6a4a;}
.hm-member-card .ph img{width:100%;height:100%;object-fit:cover;}
.hm-member-card .info{padding:14px 16px 18px;}
.hm-member-card .nm{font-size:18px;font-weight:700;margin:0 0 4px;color:var(--ink);}
.hm-member-card .co{font-size:13px;color:var(--ink-soft);margin:0 0 2px;}
.hm-member-card .ro{font-size:13px;color:var(--ink-soft);margin:0;}
.hm-members-foot{margin-top:28px;display:flex;align-items:center;gap:18px;flex-wrap:wrap;}
.hm-link{color:var(--seal);font-size:14px;text-decoration:none;font-weight:600;}
.hm-more{font-size:13px;color:var(--ink-faint);letter-spacing:1px;}
.hm-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin:24px 0;}
.hm-stat{padding:20px;border:1px solid var(--rule);border-radius:6px;background:var(--paper-alt);text-align:center;}
.hm-stat b{display:block;font-family:'IBM Plex Mono',monospace;font-size:34px;color:var(--seal);}
.hm-stat span{font-size:13px;color:var(--ink-soft);}
.hm-tri{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin:24px 0;}
.hm-tri img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:6px;}
.hm-tri figure{margin:0;}
.hm-tri figcaption{font-size:13px;color:var(--ink-soft);margin-top:8px;}
.hm-two{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:28px;}
.hm-two .card{border:1px solid var(--rule);border-radius:8px;padding:26px;background:var(--paper-alt);}
.hm-two h3{font-family:'IBM Plex Mono',monospace;font-size:20px;color:var(--seal);margin:0 0 10px;}
.hm-adv-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:18px;margin-top:24px;}
.hm-adv{text-align:center;cursor:pointer;}
.hm-adv img,.hm-adv .ph{width:88px;height:88px;border-radius:50%;object-fit:cover;margin:0 auto 10px;display:flex;align-items:center;justify-content:center;background:#e8e4db;color:#7a6a4a;font-size:32px;}
.hm-adv .nm{font-size:14px;font-weight:600;color:var(--ink);margin-bottom:6px;}
.hm-pills{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;}
.hm-pill{font-size:11px;padding:3px 8px;border-radius:999px;background:var(--gold-bg);color:var(--brass);white-space:nowrap;}
.hm-pill.reg{background:#E9F0F2;color:#3E616B;}
.hm-ops-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:18px;margin-top:24px;}
.hm-partners{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-top:24px;}
.hm-partner{border:1px solid var(--rule);border-radius:8px;padding:18px;text-align:center;background:#fff;}
.hm-partner img{max-height:56px;max-width:100%;object-fit:contain;margin-bottom:12px;}
.hm-partner h4{font-size:15px;margin:0 0 6px;color:var(--ink);}
.hm-partner .st{font-size:12px;color:var(--seal);}
.hm-sheet{position:fixed;inset:auto 0 0 0;background:#fff;border-radius:18px 18px 0 0;box-shadow:0 -8px 40px rgba(0,0,0,.2);z-index:9999;padding:24px 24px 40px;transform:translateY(110%);transition:.28s;}
.hm-sheet.open{transform:translateY(0);}
.hm-sheet h3{margin:0 0 6px;font-size:22px;color:var(--ink);}
.hm-sheet .role{font-size:13px;color:var(--ink-soft);margin-bottom:14px;}
.hm-sheet a{color:var(--seal);font-size:14px;}
.hm-backdrop{position:fixed;inset:0;background:rgba(10,20,30,.45);z-index:9998;display:none;}
.hm-backdrop.open{display:block;}
.hm-join-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-top:24px;}
.hm-join-card{border:1px solid var(--rule);border-radius:8px;padding:20px;background:var(--paper-alt);}
.hm-join-card h4{font-size:16px;margin:0 0 12px;color:var(--seal);}
.hm-join-card a{display:block;font-size:13px;color:var(--ink);text-decoration:none;padding:6px 0;border-bottom:1px dashed var(--rule);}
.hm-join-card a:hover{color:var(--seal);}
.hm-intent-chips{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 18px;}
.hm-intent-chips label{border:1px solid var(--rule);border-radius:999px;padding:8px 14px;font-size:13px;cursor:pointer;}
.hm-intent-chips input{accent-color:var(--seal);}
@media(max-width:900px){
  .hm-hero{grid-template-columns:1fr;gap:24px;}
  .hm-members-grid,.hm-partners,.hm-join-grid{grid-template-columns:1fr 1fr;}
  .hm-adv-grid,.hm-ops-grid{grid-template-columns:repeat(3,1fr);}
  .hm-stats{grid-template-columns:1fr 1fr;}
  .hm-tri,.hm-two{grid-template-columns:1fr;}
}
@media(max-width:620px){
  .hm-section{padding:52px 0;}
  .hm-wrap{padding:0 18px;}
  .hm-h2{font-size:26px;}
  .hm-gallery-grid{grid-template-columns:1fr;grid-template-rows:auto;gap:10px;}
  .hm-gallery-grid .main,.hm-gallery-grid .v{grid-row:auto;}
  .hm-gallery-grid img,.hm-gallery-grid video{aspect-ratio:4/3;height:auto;}
  .hm-members-grid{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px;padding-bottom:10px;}
  .hm-member-card{flex:0 0 82vw;scroll-snap-align:center;}
  .hm-dots{display:flex;justify-content:center;gap:8px;margin-top:12px;}
  .hm-dots i{width:7px;height:7px;border-radius:50%;background:var(--rule);}
  .hm-dots i.on{background:var(--seal);}
  .hm-adv-grid{grid-template-columns:1fr 1fr;}
  .hm-adv .hm-pills .hm-pill:nth-child(n+2){display:none;}
  .hm-ops-grid{grid-template-columns:1fr 1fr;}
  .hm-partners,.hm-join-grid{grid-template-columns:1fr;}
  .hm-two{grid-template-columns:1fr;}
}
`;
s = s.replace('</style>', css + '\n</style>');

// 3) replace body between <body...> and footer
const bodyStart = s.indexOf('<body');
const bodyTagEnd = s.indexOf('>', bodyStart) + 1;
const footerIdx = s.indexOf('<footer class="footer"');
if (bodyStart < 0 || footerIdx < 0) throw new Error('body/footer not found');

const navMatch = s.match(/<header class="topbar"[\s\S]*?<\/header>/);
const nav = navMatch ? navMatch[0] : '';

const body = `${nav}
<main class="home-2026">
<section class="hm-section" id="about"><div class="hm-wrap">
  <div class="hm-eyebrow">SEE YOU AT GTN</div>
  <h1 class="hm-h2">海鑫汇全球华语企业家俱乐部</h1>
  <div class="hm-hero">
    <div>
      <p class="hm-lede"><strong>海鑫汇（Gateway To New，简称 GTN）是一家立足新加坡、连接全球的华语企业家俱乐部，致力于汇聚来自世界各地的华人、华侨、华裔企业家，以及以中文开展商务交流的国际企业家，同时连接具有国际化发展潜力的中国创新型企业负责人。</strong></p>
      <p class="hm-lede">GTN 以企业家会员为核心，汇聚全球产业顾问、投资人及区域合作伙伴，通过企业家交流、产业沙龙、主题论坛、企业参访、上市公司研学及产业研究等活动，为会员创造交流学习、资源共享与商业合作的机会。GTN 帮助会员拓展国际视野、了解全球市场、建立跨区域商业联系、发掘新的合作机会，共同构建一个连接全球市场的华语企业家网络。</p>
    </div>
    <div class="hm-hero-media"><video src="01-about/vedio-compressed.mp4" autoplay muted loop playsinline></video><img class="hm-gif" src="01-about/slogen.gif" alt="连接中国优势，GLOBALLY"></div>
  </div>
</div></section>

<section class="hm-section" id="gallery"><div class="hm-wrap">
  <div class="hm-eyebrow">MORE THAN JUST A CLUB</div>
  <div class="hm-gallery-grid">
    <img class="main" src="04-brand/gallery/gallery-main.webp" alt="GTN 活动照片" loading="lazy">
    <video class="v" src="04-brand/gallery/gallery-video.mp4" muted loop playsinline preload="none"></video>
    <img src="04-brand/gallery/gallery-a.webp" alt="GTN 活动照片 A" loading="lazy">
    <img src="04-brand/gallery/gallery-b.webp" alt="GTN 活动照片 B" loading="lazy">
    <img src="04-brand/gallery/gallery-c.webp" alt="GTN 活动照片 C" loading="lazy">
  </div>
  <h2 class="hm-h2">不只是一个群，一个真正见得到面的圈子。</h2>
  <p class="hm-lede">在新加坡、东京、芝加哥做企业的华语创始人，在中国做先进制造和科技创新的董事长和总经理，还有熟悉产业、资本和人才的顾问与投资人，在这里认识彼此。他们通过闭门交流、企业互访、海鑫汇全球行和全球 CEO 中国行见面，聊的是业务、资金和下一个市场。</p>
</div></section>

<section class="hm-section" id="members"><div class="hm-wrap">
  <div class="hm-eyebrow">OUR MEMBERS / 我们的会员</div>
  <h2 class="hm-h2">各个行业的决策者，在这里认识彼此。</h2>
  <div class="hm-members-grid" id="hmMembers"></div>
  <div class="hm-dots" id="hmDots"></div>
  <div class="hm-members-foot"><a class="hm-link" href="/global-network/members/">查看全部会员 →</a><span class="hm-more">AND MANY MORE / 更多会员</span></div>
</div></section>

<section class="hm-section" id="connected"><div class="hm-wrap">
  <div class="hm-eyebrow">CONNECTED IN PERSON / 真实的连接</div>
  <h2 class="hm-h2">始于2012：从中国走向世界</h2>
  <div class="hm-stats"><div class="hm-stat"><b>70+</b><span>出海企业调研</span></div><div class="hm-stat"><b>20+</b><span>国家 · 地区</span></div><div class="hm-stat"><b>1000+</b><span>人次</span></div><div class="hm-stat"><b>30+</b><span>签约顾问</span></div></div>
  <div class="hm-tri">
    <figure><img src="04-brand/webp/visit-33-2025-beyondsoft-singapore.webp" alt="新加坡企业参访" loading="lazy"><figcaption>企业参访 · 新加坡</figcaption></figure>
    <figure><img src="04-brand/webp/visit-34-2025-coohom-bangkok-thailand01-hero.webp" alt="泰国考察" loading="lazy"><figcaption>海外考察 · 泰国</figcaption></figure>
    <figure><img src="04-brand/webp/visit-31-2025-tiktok-kuala-lumpur-malaysia.webp" alt="马来西亚交流" loading="lazy"><figcaption>产业交流 · 马来西亚</figcaption></figure>
  </div>
  <p class="hm-lede">70+ 场活动，覆盖产业研究与对接、海鑫汇 Talk、海鑫汇全球行、全球 CEO 中国行、战略合作伙伴与生态。</p>
  <div class="hm-two">
    <div class="card"><h3>GO OUT 走出去</h3><p class="hm-lede">连接全球产业资源，走进海外市场与本地商业社群。</p><a class="hm-link" href="/02-projects/global-trip/index.html">海鑫汇全球行 →</a>　<a class="hm-link" href="/02-projects/ceo-tour/index.html">全球 CEO 中国行 →</a></div>
    <div class="card"><h3>COME IN 请进来</h3><p class="hm-lede">把海外企业家与产业资源带到中国，促成面对面的合作。</p><a class="hm-link" href="/02-projects/closed-door/index.html">产业研究与对接 →</a>　<a class="hm-link" href="/events-index.html">查看活动 →</a></div>
  </div>
  <a class="hm-link" href="/events-index.html" style="display:inline-block;margin-top:24px;">我们的 70+ 场实践记录　查看全部 →</a>
</div></section>

<section class="hm-section" id="network"><div class="hm-wrap">
  <div class="hm-eyebrow">GLOBAL NETWORK 全球网络</div>
  <h2 class="hm-h2">GLOBAL NETWORK 全球网络</h2>

  <h3 style="font-size:20px;margin:30px 0 6px;">ADVISORS 产业顾问</h3>
  <p class="hm-lede">来自上市公司、跨国投资与产业一线的产业顾问</p>
  <div class="hm-adv-grid" id="hmAdvisors"></div>

  <h3 style="font-size:20px;margin:44px 0 6px;">GLOBAL OPERATIONS 全球运营</h3>
  <p class="hm-lede">落地，交给在当地的人。</p>
  <div class="hm-ops-grid" id="hmOps"></div>

  <h3 style="font-size:20px;margin:44px 0 6px;">STRATEGIC PARTNERS 战略合作伙伴</h3>
  <p class="hm-lede">连接全球机构，共建合作生态。</p>
  <div class="hm-partners" id="hmPartners"></div>
</div></section>

<section class="hm-section" id="join"><div class="hm-wrap">
  <div class="hm-eyebrow">JOIN US</div>
  <h2 class="hm-h2">加入海鑫汇 / JOIN GTN</h2>
  <p class="hm-lede">不用先选产品，先说说你的处境。</p>
  <form id="hmJoinForm" class="contact-form" style="max-width:620px;margin-top:20px;">
    <div class="hm-intent-chips">
      <label><input type="checkbox" name="intent" value="我想找钱"> 我想找钱</label>
      <label><input type="checkbox" name="intent" value="我想找业务"> 我想找业务</label>
      <label><input type="checkbox" name="intent" value="我想找专家"> 我想找专家</label>
      <label><input type="checkbox" name="intent" value="其他"> 其他</label>
    </div>
    <div class="form-grid">
      <div class="field"><label>姓名（选填）</label><input type="text" name="name"></div>
      <div class="field"><label>公司（选填）</label><input type="text" name="company"></div>
      <div class="field full"><label>联系方式（必填）</label><input type="text" name="contact" required></div>
      <div class="field full"><label class="consent"><input type="checkbox" name="consent" required> 我已阅读并同意<a href="/privacy.html" target="_blank" rel="noopener">隐私说明</a></label></div>
    </div>
    <div class="form-submit"><button type="submit" class="btn-submit btn-seal">提交登记</button></div>
    <p class="form-ok" id="hmJoinOk" hidden>已提交，我们会联系你。</p>
  </form>
  <div class="hm-join-grid">
    <div class="hm-join-card"><h4>还没想清楚</h4><a href="/03-diagnose/ready-to-go-global/index.html">出海自测　查看往期 →</a><a href="/07-research/reports/index.html">产业出海研究报告　查看往期 →</a></div>
    <div class="hm-join-card"><h4>想学明白</h4><a href="/02-projects/featured/chuhaiban/index.html">和君商学院出海班　查看往期 →</a><a href="/07-research/reports/index.html">外贸业绩增长密码　查看往期 →</a></div>
    <div class="hm-join-card"><h4>想进圈子</h4><a href="/02-projects/closed-door/index.html">产业研究与对接　查看往期 →</a><a href="/events-index.html">海鑫汇 Talk　查看往期 →</a></div>
    <div class="hm-join-card"><h4>想亲眼去看</h4><a href="/02-projects/global-trip/index.html">海鑫汇全球行　查看往期 →</a><a href="/02-projects/ceo-tour/index.html">全球 CEO 中国行　查看往期 →</a></div>
  </div>
</div></section>
</main>
`;

s = s.slice(0, bodyTagEnd) + '\n' + body + s.slice(footerIdx);

// 4) replace all trailing scripts with new minimal ones (keep script.js + new data + render)
const scriptStart = s.indexOf('<script src="assets/js/src-track.js"');
if (scriptStart >= 0) {
  s = s.slice(0, scriptStart) + `<script src="script.js" defer></script>
<script src="data/home-members.js"></script>
<script src="data/home-advisors.js"></script>
<script src="data/home-operations.js"></script>
<script src="data/home-partners.js"></script>
<script src="data/global-network.js?v=2"></script>
<script>
(function(){
var L=document.documentElement.lang.indexOf('en')===0?'en':'zh';
function e(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function photo(p,label){return p&&p.photo?'<img src="'+e(p.photo)+'" alt="'+e(label)+'" loading="lazy">':'';}
/* members */
var M=(window.GTN&&window.GTN.members&&window.GTN.members.items||[]).filter(function(p){return p.status==='Confirmed'||p.status==='Active';});
var mb=document.getElementById('hmMembers');
if(mb){mb.innerHTML=M.map(function(p){
  var ph=p.photo?'<div class="ph">'+photo(p,p.name)+'</div>':'<div class="ph">'+e((p.name||'?').slice(0,1))+'</div>';
  return '<a class="hm-member-card" href="'+e(p.detail||'#')+'">'+ph+'<div class="info"><p class="nm">'+e(p.name)+'</p><p class="co">'+e(p.company||'')+'</p><p class="ro">'+e(p.role||'')+'</p></div></a>';
}).join('');}
var dots=document.getElementById('hmDots');if(dots){dots.innerHTML=M.map(function(_,i){return '<i class="'+(i===0?'on':'')+'"></i>';}).join('');}
if(mb&&window.innerWidth<=620){var cards=mb.querySelectorAll('.hm-member-card');var ds=dots.querySelectorAll('i');mb.addEventListener('scroll',function(){var i=Math.round(mb.scrollLeft/(cards[0]?cards[0].offsetWidth+12:1));ds.forEach(function(d,j){d.classList.toggle('on',j===i);});});}
/* advisors */
var A=(window.GTN&&window.GTN.advisors&&window.GTN.advisors.items||[]);
var AP=(window.GTN&&window.GTN.advisors&&window.GTN.advisors.pills)||{cn:[],en:[]};
var ab=document.getElementById('hmAdvisors');
if(ab){ab.innerHTML=A.map(function(p,idx){
  var pills=p.pills.map(function(i){return '<span class="hm-pill">'+e(AP[L][i]||i)+'</span>';}).join('');
  var inner=p.photo?'<img src="'+e(p.photo)+'" alt="'+e(p.name)+'" loading="lazy">':'<div class="ph">'+e(p.name.slice(0,1))+'</div>';
  return '<div class="hm-adv" data-i="'+idx+'">'+inner+'<div class="nm">'+e(L==='en'?p.nameEn:p.name)+'</div><div class="hm-pills">'+pills+'</div></div>';
}).join('');}
/* advisors bottom sheet */
var backdrop=document.createElement('div');backdrop.className='hm-backdrop';document.body.appendChild(backdrop);
var sheet=document.createElement('div');sheet.className='hm-sheet';document.body.appendChild(sheet);
function closeSheet(){sheet.classList.remove('open');backdrop.classList.remove('open');}
backdrop.addEventListener('click',closeSheet);
document.addEventListener('click',function(ev){var card=ev.target.closest('.hm-adv');if(!card)return;var p=A[+card.getAttribute('data-i')];if(!p)return;var pills=p.pills.map(function(i){return '<span class="hm-pill">'+e(AP[L][i]||i)+'</span>';}).join('');
  var links=[兼顾课程(p)];sheet.innerHTML='<button type="button" class="intent-x" aria-label="关闭" style="float:right">✕</button><h3>'+e(L==='en'?p.nameEn:p.name)+'</h3><p class="role">'+e(L==='en'?p.role:p.roleCn)+'</p><div class="hm-pills" style="justify-content:flex-start">'+pills+'</div>'+(p.detail?'<p><a href="'+e(p.detail)+'">'+(L==='en'?'View profile →':'查看个人页 →')+'</a></p>':'')+links.join('');
  sheet.querySelector('.intent-x').addEventListener('click',closeSheet);sheet.classList.add('open');backdrop.classList.add('open');});
function 兼顾课程(p){if(p.id==='donglixin')return '<p> <a href="/courses/">董立鑫 · 主讲课程 →</a></p>';if(p.id==='chen-junwen')return '<p><a href="/courses/">陈俊文 · 主讲课程 →</a></p>';return '';}
/* operations */
var O=(window.GTN&&window.GTN.operations&&window.GTN.operations.items||[]);
var ob=document.getElementById('hmOps');
if(ob){ob.innerHTML=O.map(function(p){var inner=p.photo?'<img src="'+e(p.photo)+'" alt="'+e(p.name)+'" loading="lazy">':'<div class="ph">'+e(p.name.slice(0,1))+'</div>';
  return '<a class="hm-adv" href="'+e(p.detail)+'">'+inner+'<div class="nm">'+e(L==='en'?p.nameEn:p.name)+'</div><div class="hm-pills"><span class="hm-pill reg">'+e(L==='en'?p.cityEn:p.city)+'</span></div></a>';}).join('');}
/* partners */
var P=(window.GTN&&window.GTN.partners&&window.GTN.partners.items||[]).filter(function(p){return p.publicStatus==='Active'||p.publicStatus==='Confirmed';});
var pb=document.getElementById('hmPartners');
if(pb){pb.innerHTML=P.map(function(p){var logo=p.logo?'<img src="'+e(p.logo)+'" alt="'+e(p.name)+'">':'';
  return '<div class="hm-partner">'+logo+'<h4>'+e(L==='en'?p.name:p.nameCn||p.name)+'</h4><div class="st">'+e(L==='en'?p.statusEn:p.status)+'</div>'+(p.news?'<a class="hm-link" href="'+e(p.news)+'" style="display:inline-block;margin-top:8px">'+(L==='en'?'Related news →':'相关新闻 →')+'</a>':'')+'</div>';}).join('');}
/* join form */
var jf=document.getElementById('hmJoinForm');if(jf){jf.addEventListener('submit',function(ev){ev.preventDefault();var f=this;if(f.dataset.busy)return;f.dataset.busy='1';var intents=Array.prototype.slice.call(f.querySelectorAll('[name=intent]:checked')).map(function(x){return x.value;}).join('、');
  var brief=window.GTN_SRC_BRIEF?GTN_SRC_BRIEF('首页加入意向：'+intents):('首页加入意向：'+intents);
  var d={name:f.name.value,company:f.company.value,contact:f.contact.value,brief:brief,source:'product-interest',intents:intents};
  fetch('/feishu-proxy',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)}).then(function(r){return r.json();}).then(function(j){if(!j.ok)throw new Error('error');document.getElementById('hmJoinOk').hidden=false;}).catch(function(){f.dataset.busy='';alert('提交失败，请稍后重试');});});}
})();
</script>
</body>
</html>
`;
}
fs.writeFileSync(f, s, 'utf8');
console.log('home cn rebuilt');
