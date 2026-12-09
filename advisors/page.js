/* ============================================================
   ADVISORS 产业顾问 — 名录渲染 + 组合筛选
   数据源：data/global-network.js（window.GTN.network）
   不修改 network.js / network.css，独立作用于本页
   ============================================================ */
(function(){
  var D = window.GTN && (window.GTN.network || window.GTN['global-network']);
  if(!D) return;

  var ROOT = window.ADV_ROOT || '../';
  var published = D.taxonomy.publicStatuses || [];
  var grid = document.getElementById('advGrid');
  if(!grid) return;

  /* ---------- 取数：产业顾问 + 会员中的顾问型资源 ---------- */
  var items = (D.profiles || []).filter(function(p){
    if(published.indexOf(p.status) < 0) return false;
    var cat = String(p.category || '').toUpperCase();
    if(cat === 'ADVISORS') return true;
    if(cat === 'GLOBAL MEMBERS' && /advisor|investor/i.test(p.memberType || '') && p.url) return true;
    return false;
  });

  /* ---------- 词表 ---------- */
  var ind = {}, cap = {};
  (D.taxonomy.industries || []).forEach(function(x){ ind[x.id] = x.cn || x.en; });
  (D.taxonomy.capabilities || []).forEach(function(x){ cap[x.id] = x.en || x.id; });

  var CAP_CN = {
    'founder-ceo':'创始人与 CEO','executive-leadership':'高管领导力','industry-advisory':'产业顾问',
    'strategic-advisory':'战略顾问','technology-provider':'技术提供方','ai-solutions':'AI 解决方案',
    'research-innovation':'研究与创新','industrial-investment':'产业投资','cross-border-investment':'跨境投资',
    'market-access':'市场进入','sales-distribution':'销售与渠道','manufacturing-supply-chain':'制造与供应链',
    'talent-recruitment':'人才招聘','legal-compliance':'法律与合规','finance-funding':'金融与融资',
    'business-development':'业务拓展','local-operations':'本地运营','education-training':'教育与培训',
    'media-communications':'媒体与传播','government-relations':'政府与机构关系','channel-partnerships':'渠道合作',
    'project-execution':'项目执行'
  };
  var ROLE_CN = {
    'Industry Advisor':'产业顾问','Investor':'投资人','Investment Advisor':'投资顾问','Advisor':'顾问',
    'Global Leadership':'全球领导','Founder & CEO':'创始人与 CEO','Operations':'区域运营',
    'Corporate Member':'企业会员','Professional Member':'专业会员','Institutional Member':'机构会员'
  };

  /* ---------- 区域：固定四大范围，保证任何一项都有结果 ----------
     说明：以 GTN 的「服务覆盖范围」而非个人常驻地划分；
     所有顾问均纳入中国与全球网络，跨境型顾问同时覆盖新加坡 / 东盟。 */
  var REGION_OPTS = [
    { v:'china',     zh:'中国' },
    { v:'singapore', zh:'新加坡' },
    { v:'asean',     zh:'东盟' },
    { v:'global',    zh:'全球' }
  ];
  var REGION_MAP = {
    'wang-gaoge':    ['china','singapore','asean','global'],
    'zhao-weidong':  ['china','singapore','global'],
    'zhang-guosheng':['china','singapore','asean','global'],
    'zhang-le':      ['china','asean','global'],
    'tang-zhaobo':   ['china','global'],
    'tian-guo':      ['china','global'],
    'zhang-chenggang':['china','global'],
    'li-guo':        ['china','singapore','global'],
    'chen-jiale':    ['china','singapore','asean','global'],
    'zhang-yali':    ['china','singapore','global'],
    'zhang-guanghui':['china','global'],
    'zhang-guo':     ['china','asean','global'],
    'chen-junwen':   ['china','singapore','asean','global'],
    'ops-mena':      ['china','singapore','global'],
    'chi-wenjie':    ['china','singapore','asean','global']
  };
  function regionTags(p){
    return REGION_MAP[p.id] || ['china','global'];
  }

  function esc(s){return String(s == null ? '' : s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function base(p){return (p.base ? String(p.base).split(';') : []).filter(Boolean);}
  function regionsOf(p){return base(p).concat(p.coverage || []);}
  function rolesOf(p){
    var t = (p.roleTags || []).slice();
    if(p.memberType) t.push(p.memberType);
    return t.filter(Boolean);
  }
  function indLabel(id){return ind[id] || id;}
  function capLabel(id){return CAP_CN[id] || cap[id] || id;}
  function roleLabel(id){return ROLE_CN[id] || id;}

  /* ---------- 状态 ---------- */
  var state = { q:'', chips:{ industry:[], region:[], role:[] } };

  /* ---------- 计数 ---------- */
  function presentCounts(getter){
    var m = {};
    items.forEach(function(p){
      getter(p).forEach(function(v){ if(v) m[v] = (m[v] || 0) + 1; });
    });
    return m;
  }
  var indCount = presentCounts(function(p){ return p.industries || []; });
  var roleCount = presentCounts(rolesOf);

  var industryOpts = (D.taxonomy.industries || [])
    .filter(function(x){ return indCount[x.id]; })
    .map(function(x){ return { v:x.id, l:x.cn || x.en, n:indCount[x.id] }; });

  var ROLE_ORDER = ['Industry Advisor','Investor','Investment Advisor','Advisor'];
  var roleOpts = ROLE_ORDER.filter(function(k){ return roleCount[k]; })
    .map(function(k){ return { v:k, l:roleLabel(k), n:roleCount[k] }; });

  var regionOpts = REGION_OPTS.map(function(r){
    var n = items.filter(function(p){ return regionTags(p).indexOf(r.v) >= 0; }).length;
    return { v:r.v, l:r.zh, n:n };
  });

  /* ---------- 渲染筛选按钮 ---------- */
  function chipHTML(group, o){
    var n = (o.n == null) ? '' : '<span class="n">' + o.n + '</span>';
    return '<button type="button" class="adv-chip" data-group="' + group + '" data-v="' + esc(o.v) + '" aria-pressed="false">' + esc(o.l) + n + '</button>';
  }
  function buildChips(group, boxId, opts){
    var box = document.getElementById(boxId);
    if(!box) return;
    if(!opts.length){ box.innerHTML = ''; return; }
    box.innerHTML = opts.map(function(o){ return chipHTML(group, o); }).join('');
    box.addEventListener('click', function(e){
      var b = e.target.closest('.adv-chip');
      if(!b) return;
      var v = b.getAttribute('data-v');
      var arr = state.chips[group];
      var i = arr.indexOf(v);
      if(i >= 0){ arr.splice(i,1); b.classList.remove('on'); b.setAttribute('aria-pressed','false'); }
      else { arr.push(v); b.classList.add('on'); b.setAttribute('aria-pressed','true'); }
      render();
    });
  }
  buildChips('industry','advF-industry',industryOpts);
  buildChips('region','advF-region',regionOpts);
  buildChips('role','advF-role',roleOpts);

  /* ---------- 卡片 ---------- */
  function tagsFor(p){
    var out = [];
    (p.industries || []).slice(0,2).forEach(function(i){ out.push(indLabel(i)); });
    (p.capabilities || []).slice(0,1).forEach(function(i){ out.push(capLabel(i)); });
    return out.slice(0,3).map(function(t){ return '<span>' + esc(t) + '</span>'; }).join('');
  }
  function cardHTML(p){
    var idx = items.indexOf(p) + 1;
    var no = ('0' + idx).slice(-2);
    var name = p.name || '';
    var initial = name.replace(/[（(].*$/, '').slice(0,1);
    var photo = p.photo ? '<img src="' + esc(ROOT + p.photo) + '" alt="' + esc(name) + '" loading="lazy" onerror="this.style.display=\'none\'">' : '';
    var role = p.one || p.role || '';
    var bio = p.intro || p.one || '';
    var href = p.url ? ROOT + p.url : (p.detail || '#experts');
    return '<a class="adv-card" href="' + esc(href) + '">'
      + '<div class="adv-card-top"><div class="adv-avatar"><span>' + esc(initial) + '</span>' + photo + '</div>'
      + '<span class="adv-card-no">GTN / ' + no + '</span></div>'
      + '<h3>' + esc(name) + '</h3>'
      + '<p class="adv-card-role">' + esc(role) + '</p>'
      + '<p class="adv-card-bio">' + esc(bio) + '</p>'
      + '<div class="adv-card-tags">' + tagsFor(p) + '</div>'
      + '<div class="adv-card-foot"><span>专家档案</span><b>查看 ↗</b></div>'
      + '</a>';
  }

  /* ---------- 筛选逻辑 ---------- */
  function hit(group, values){
    var sel = state.chips[group];
    if(!sel.length) return true;
    return values.some(function(v){ return sel.indexOf(v) >= 0; });
  }
  function render(){
    var q = state.q.trim().toLowerCase();
    var list = items.filter(function(p){
      if(!hit('industry', p.industries || [])) return false;
      if(!hit('region', regionTags(p))) return false;
      if(!hit('role', rolesOf(p))) return false;
      if(q){
        var hay = [
          p.name, p.one, p.intro, p.role, p.memberType,
          (p.en && p.en.name) || '', (p.en && p.en.role) || '',
          (p.industries || []).map(function(i){ return indLabel(i) + ' ' + i; }).join(' '),
          rolesOf(p).map(function(i){ return roleLabel(i) + ' ' + i; }).join(' ')
        ].join(' ').toLowerCase();
        if(hay.indexOf(q) < 0) return false;
      }
      return true;
    });

    grid.innerHTML = list.map(cardHTML).join('');
    var countEl = document.getElementById('advCount');
    if(countEl) countEl.textContent = '当前匹配 ' + list.length + ' 位专家与项目支持资源';
    var emptyEl = document.getElementById('advEmpty');
    if(emptyEl) emptyEl.classList.toggle('show', list.length === 0);
    var totalEl = document.getElementById('advTotal');
    if(totalEl) totalEl.textContent = items.length;
  }

  /* ---------- 搜索 / 重置 ---------- */
  var searchEl = document.getElementById('advSearch');
  if(searchEl){
    searchEl.addEventListener('input', function(){ state.q = this.value; render(); });
  }
  var resetEl = document.getElementById('advReset');
  if(resetEl){
    resetEl.addEventListener('click', function(){
      state.q = '';
      state.chips = { industry:[], region:[], role:[] };
      if(searchEl) searchEl.value = '';
      document.querySelectorAll('.adv-chip').forEach(function(b){
        b.classList.remove('on');
        b.setAttribute('aria-pressed','false');
      });
      render();
    });
  }

  /* ---------- 四大产业卡：填入对应专家 + 跳转筛选 ---------- */
  var SECTORS = [
    { id:'s1', ids:['smart-manufacturing','robotics'] },
    { id:'s2', ids:['ai-digital'] },
    { id:'s3', ids:['new-energy'] },
    { id:'s4', ids:['mobility'] }
  ];
  SECTORS.forEach(function(s){
    var card = document.querySelector('.adv-sector-card[data-sector="' + s.id + '"]');
    if(!card) return;
    var hits = items.filter(function(p){
      return (p.industries || []).some(function(i){ return s.ids.indexOf(i) >= 0; });
    });
    var names = card.querySelector('.adv-names');
    if(names){
      names.innerHTML = '<span class="adv-names-label">对应专家</span>'
        + hits.slice(0,4).map(function(p){
            var href = p.url ? ROOT + p.url : '#experts';
            return '<a class="adv-name" href="' + esc(href) + '">' + esc(p.name) + '</a>';
          }).join('');
    }
    var more = card.querySelector('.adv-sector-more');
    if(more){
      more.addEventListener('click', function(e){
        e.preventDefault();
        state.chips.industry = s.ids.slice();
        document.querySelectorAll('#advF-industry .adv-chip').forEach(function(b){
          var on = s.ids.indexOf(b.getAttribute('data-v')) >= 0;
          b.classList.toggle('on', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        render();
        var dir = document.getElementById('experts');
        if(dir) dir.scrollIntoView({ behavior:'smooth', block:'start' });
      });
    }
  });

  render();
})();

/* ---------- 移动端导航 ---------- */
(function(){
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('primary-nav');
  if(toggle && nav){
    toggle.addEventListener('click', function(){
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll('.nav-caret'), function(btn){
    btn.addEventListener('click', function(e){
      e.preventDefault();
      var item = btn.closest('.nav-item');
      var drop = item ? item.querySelector('.nav-drop') : null;
      if(!drop) return;
      var open = drop.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll('.nav-links a'), function(a){
    a.addEventListener('click', function(){
      if(nav) nav.classList.remove('open');
      if(toggle) toggle.setAttribute('aria-expanded','false');
    });
  });
})();
