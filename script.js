// ============================================================
// 海鑫汇 Global Expansion Desk — shared behavior
// Used by: index.html / events/ / advisors/index.html
// Defensive: every block checks the element exists before acting,
// so this one file is safe to include on every page even if a
// given page doesn't have all the same elements.
// ============================================================

// ---- desk clock: rendered entirely from JS so a single change here
//      propagates to every page (no per-HTML hardcoding) ----
// 国家顺序 / 文案 / 时区都只在这里定义一次。
const CLOCK_ZONES = [
  { label: 'Kazakhstan', tz: 'Asia/Almaty' },
  { label: 'United States', tz: 'America/New_York' },
  { label: 'Singapore',  tz: 'Asia/Singapore' },
  { label: 'Germany',    tz: 'Europe/Berlin' },
  { label: 'Japan',      tz: 'Asia/Tokyo' }
];

function renderClocks(){
  const roots = document.querySelectorAll('.desk-clock');
  if(!roots.length) return;
  const now = new Date();
  roots.forEach(root => {
    // 仅在首次构建 DOM 结构（避免每 30s 重建节点）
    if(!root.dataset.built){
      root.innerHTML = CLOCK_ZONES.map((z, i) =>
        '<span><span class="clk-label">' + z.label + '</span> ' +
        '<b data-tz="' + z.tz + '">--:--</b></span>'
      ).join('');
      root.dataset.built = '1';
    }
    root.querySelectorAll('b[data-tz]').forEach(b => {
      b.textContent = new Intl.DateTimeFormat('zh-CN',{
        timeZone: b.dataset.tz, hour:'2-digit', minute:'2-digit', hour12:false
      }).format(now);
    });
  });
}
renderClocks();
setInterval(renderClocks, 30000);

// ---- scroll reveal (fade-up on entry into viewport) ----
const revealEls = document.querySelectorAll('.reveal');
if(revealEls.length){
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  },{threshold:0.12});
  revealEls.forEach(el=>io.observe(el));
}

// ---- nav active-state (only relevant on index.html, which has matching #ids) ----
const sections = document.querySelectorAll('.section[id]');
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
if(sections.length && navLinks.length){
  const navIo = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        navLinks.forEach(l=>l.classList.remove('active'));
        const active = document.querySelector('.nav-links a[href="#'+entry.target.id+'"]');
        if(active) active.classList.add('active');
      }
    });
  },{rootMargin:'-45% 0px -50% 0px'});
  sections.forEach(s=>navIo.observe(s));
}

// ---- 手风琴（首页行业决策情境 + 政府/机构对接）----
// 交互：鼠标悬停（mouseenter）展开，悬停到另一项时切换；
// 鼠标离开整个手风琴容器（mouseleave）时全部收起，避免移走后仍摊开。
// ⚠️ 严格禁止 click 作为展开条件。
function initAccordion(rootId){
  const root = document.getElementById(rootId);
  if(!root) return;
  const items = root.querySelectorAll('.accordion-item');
  if(!items.length) return;
  const closeAll = ()=>{
    items.forEach(it=>{
      it.classList.remove('open');
      const t = it.querySelector('.accordion-trigger');
      if(t) t.setAttribute('aria-expanded', 'false');
    });
  };
  items.forEach(item=>{
    const trigger = item.querySelector('.accordion-trigger');
    if(!trigger) return;
    trigger.addEventListener('mouseenter', ()=>{
      // 同一手风琴内只保持一项展开：先收起其他项
      items.forEach(other=>{
        if(other !== item){
          other.classList.remove('open');
          const ot = other.querySelector('.accordion-trigger');
          if(ot) ot.setAttribute('aria-expanded', 'false');
        }
      });
      item.classList.add('open');
      trigger.setAttribute('aria-expanded', 'true');
    });
  });
  // 鼠标移出手风琴区域：全部收起
  root.addEventListener('mouseleave', closeAll);
}
initAccordion('situation-accordion');
initAccordion('govtrack-accordion');
initAccordion('decision-accordion');

// ---- 行业决策情境：绿色胶囊统一为最宽宽度 ----
// 运行时测量每个胶囊真实渲染宽度，取最大值套用到全部，保证等长对齐。
function equalizeScenarioTags(){
  const tags = document.querySelectorAll('#situation-accordion .accordion-trigger .tag');
  if(tags.length < 2) return;
  let max = 0;
  tags.forEach(t=>{ t.style.minWidth = ''; }); // 先清除，测自然宽度
  tags.forEach(t=>{ max = Math.max(max, t.getBoundingClientRect().width); });
  const w = Math.ceil(max) + 'px';
  tags.forEach(t=>{ t.style.minWidth = w; });
}
equalizeScenarioTags();
window.addEventListener('resize', equalizeScenarioTags);
// 字体加载完成后宽度会变，重新校准一次
if(document.fonts && document.fonts.ready){
  document.fonts.ready.then(equalizeScenarioTags);
}

// ===== #content-hub 背景轮播（6张图自动切换） =====
(function() {
  var slides = document.querySelectorAll('#content-hub .hub-slide');
  var dots = document.querySelectorAll('#content-hub .hub-dots .dot');
  if (!slides.length) return;
  var current = 0, timer = null;

  function loadSlide(slide) {
    if (slide && slide.dataset.bg && !slide.style.backgroundImage) {
      slide.style.backgroundImage = 'url(\'' + slide.dataset.bg + '\')';
    }
  }

  function goTo(index) {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    slides.forEach(function(s) { s.classList.remove('active'); });
    dots.forEach(function(d) { d.classList.remove('active'); });
    loadSlide(slides[index]);
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    current = index;
    // 预载下一张，避免切换时闪白
    loadSlide(slides[(index + 1) % slides.length]);
  }

  function next() { goTo(current + 1); }

  function start() {
    if (timer) clearInterval(timer);
    timer = setInterval(next, 4000);
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }

  dots.forEach(function(dot, i) {
    dot.addEventListener('click', function() {
      stop();
      goTo(i);
      start();
    });
  });

  var container = document.getElementById('content-hub');
  if (container) {
    container.addEventListener('mouseenter', stop);
    container.addEventListener('mouseleave', start);
  }

  goTo(0);
  start();
})();

// ===== #content-hub Logo 跑马灯（自动探测 logo-01 ~ logo-99） =====
// 你只需把图片按 logo-01.png、logo-02.png … 顺序放进 logo/ 文件夹，
// 本脚本会自动加载存在的图片并生成无缝双组跑马灯，不存在的编号自动跳过。
(function() {
  var track = document.getElementById('hubMarqueeTrack');
  if (!track) return;

  var MAX = 99;          // 最多探测到 logo-99
  var BASE = 'logo/logo-';
  var SUFFIX = '.webp';
  var found = [];

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  // 顺序探测，避免并发导致顺序错乱
  function probe(i) {
    if (i > MAX) { build(); return; }
    var img = new Image();
    img.onload = function() {
      found.push(BASE + pad(i) + SUFFIX);
      probe(i + 1);
    };
    img.onerror = function() { probe(i + 1); };
    img.src = BASE + pad(i) + SUFFIX;
  }

  function build() {
    if (!found.length) return;
    // 双组相同列表，保证 translateX(-50%) 无缝
    var lists = ['', 'aria-hidden="true"'];
    lists.forEach(function(attr) {
      var list = document.createElement('div');
      list.className = 'marquee-list';
      if (attr) list.setAttribute('aria-hidden', 'true');
      found.forEach(function(src) {
        var im = document.createElement('img');
        im.src = src;
        im.alt = 'partner';
        list.appendChild(im);
      });
      track.appendChild(list);
    });
  }

  probe(1);
})();

// ===== 统计数字 count-up 增长动画（参考 startupalliance 效果） =====
// 进入视口时，数字从 0 滚动增长到 data-count 目标值，停留在该值。
(function() {
  var line = document.querySelector('.stat-line') || document.querySelector('.stat-row');
  if (!line) return;
  var nums = line.querySelectorAll('.stat-count');
  if (!nums.length) return;

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function animate(el) {
    var raw = el.getAttribute('data-count');
    if (raw === null) return; // 无 data-count 时保留 HTML 中的最终数字，绝不归零
    var target = parseInt(raw, 10) || 0;
    if (reduce) { el.textContent = target; return; }
    var duration = 2000;
    var start = null;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      // easeOutCubic 缓动，先快后慢，停在目标值
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(eased * target);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(entries) {
      entries.forEach(function(e) {
        if (e.isIntersecting) {
          nums.forEach(animate);
          io.disconnect();
        }
      });
    }, { threshold: 0.4 });
    io.observe(line);
  } else {
    nums.forEach(animate);
  }
})();

// ---- 首页「活动分类计数」自动同步：数字只以 data/index.js（window.GTN.index.event）为唯一真源 ----
// 直接用数据里的活动数组按 type 归类计数，避免 file:// 下 fetch 本地文件报错，也保证与决策台同源。
function syncEventBreakdown(){
  const wrap = document.querySelector('.event-breakdown');
  if(!wrap) return; // 仅首页有此区块
  const idx = (window.GTN && window.GTN.index) || {};
  const events = idx.event || [];
  // 活动 type → 一级板块（与 events/ 分组一致）
  const TYPE_TO_CAT = {
    tour: 'industry-research', salon: 'industry-research',
    interview: 'talk',
    visit: 'global-trip',
    forum: 'partners', exchange: 'partners',
    review: 'history'
  };
  const counts = {};
  events.forEach(e => { const c = TYPE_TO_CAT[e.type]; if(c) counts[c] = (counts[c] || 0) + 1; });
  wrap.querySelectorAll('a[data-type]').forEach(a => {
    const n = counts[a.getAttribute('data-type')];
    if(n != null){ const el = a.querySelector('.n'); if(el) el.textContent = n; }
  });
}
syncEventBreakdown();

// ---- 统一 footer：内容只在这里定义一次，所有页面（含三级页）共用 ----
const FOOTER_LINKS = [
  { label: '产业出海研究报告', en: 'Industry Research Reports', href: 'research/reports/index.html', hrefEn: 'research/reports/en/index.html' },
  { label: '出海日程', en: 'Global Events', href: 'calendar.html', hrefEn: 'calendar-en.html' },

  { label: '全球 CEO 中国行', en: 'Global CEO China Tour', href: 'programs/GTN-China-Tour/index.html', hrefEn: 'programs/GTN-China-Tour/en/index.html' },
  { label: '常见问题', en: 'FAQ', href: 'about/faq/index.html' },
  { label: '专家顾问', en: 'Expert Advisors', href: 'advisors/index.html', hrefEn: 'advisors/en/index.html' },
  { label: '战略合作伙伴与生态', en: 'Strategic Partners and Ecosystem', href: 'strategic-partners/index.html', hrefEn: 'strategic-partners/en/index.html' },
  { label: '全球生态', en: 'Global Ecosystem', href: 'https://gatewaytonew.com/#network' },
  { label: '出海调研', en: 'Global Field Research', href: 'events/index.html', hrefEn: 'events/en/index.html' },
  { label: '新闻报道', en: 'News and Insights', href: 'strategic-partners/news/index.html' }
];
const FOOTER_SOCIAL = [
  { label: 'LinkedIn', en: 'LinkedIn', url: 'https://www.linkedin.com/company/gatewaytonew' },
  { label: 'X', en: 'X', url: 'https://x.com/BruceDongGTN' },
  { label: '今日头条', en: 'Toutiao', url: 'https://www.toutiao.com/c/user/token/CibxivXEaZigI2NJ8r3tA3uAWYIM3aZ4EQ4JEzXwbKKUTdE6I155QxpJCjwAAAAAAAAAAAAAUTILED_ohvvdiGwnoXm82vAm4t7JNr450RXl_NXAor76KZlseEQsJiLaIYRWC2ktuYYQ1vWiDhjDxYPqBCIBA49HIOo=/?enter_from=mp_profile' },
  { label: '知乎', en: 'Zhihu', url: 'https://www.zhihu.com/people/dong-li-xin-52' }
];

function renderFooter(){
  const root = document.querySelector('.footer');
  if(!root) return;
  let depth = parseInt(root.dataset.depth || '0', 10);
  const sc = document.currentScript;
  if(sc && sc.src){
    const base = sc.src.replace(/\\/g,'/').replace(/script\.js(\?.*)?$/,'');
    const here = location.href.split(/[?#]/)[0].replace(/\\/g,'/');
    if(here.indexOf(base) === 0) depth = ((here.slice(base.length)).match(/\//g) || []).length;
  }
  const prefix = '../'.repeat(depth);
  const en = document.documentElement.lang === 'en';
  const social = (window.GTN && window.GTN.social) || {};

  const socialItems = FOOTER_SOCIAL.map(x => {
    const label = (en && x.en) ? x.en : x.label;
    const link = '<a href="' + x.url.replace(/&/g,'&amp;') + '" target="_blank" rel="noopener">' + label + ' ↗</a>';
    if(!x.qr) return link;
    return '<span class="ft-qr-hover">' + link +
      '<span class="ft-qr-pop"><img src="' + prefix + 'assets/img/' + x.qr + '" alt="' + (en ? 'WeChat Official Account QR Code' : '微信公众号二维码') + '">' +
      '<em>' + (en ? 'Scan with WeChat' : '微信扫一扫关注') + '</em></span></span>';
  });

  const linkHref = l => prefix + ((en && l.hrefEn) ? l.hrefEn : l.href);
  const colA = FOOTER_LINKS.slice(0, 5).map(l =>
    '<a href="' + linkHref(l) + '">' + (en ? l.en : l.label) + '</a>').join('');
  const colB = FOOTER_LINKS.slice(5).map(l =>
    '<a href="' + linkHref(l) + '">' + (en ? l.en : l.label) + '</a>').join('');
  const extra = (social.friendlyLinks || []).filter(x => x && x.label && x.url)
    .map(x => '<a href="' + x.url + '" target="_blank" rel="noopener">' + x.label + '</a>').join(' · ');

  root.innerHTML =
    '<div class="ft-top">' +
      '<div class="ft-top-col">' +
        '<div class="ft-h">' + (en ? 'STAY CONNECTED' : '保持连接') + '</div>' +
        '<div class="ft-social">' + socialItems.join('') + '</div>' +
      '</div>' +
      '<div class="ft-top-col ft-sub-col">' +
        '<div class="ft-h">' + (en ? 'SIGN-UP FOR UPDATES' : '订阅更新') + '</div>' +
        '<form class="ft-sub" onsubmit="return false;">' +
          '<input type="email" placeholder="' + (en ? 'YOUR EMAIL HERE' : '输入你的邮箱') + '" aria-label="' + (en ? 'Email' : '邮箱') + '">' +
          '<button type="submit" onclick="this.parentNode.querySelector(\'.ft-sub-msg\').textContent=\'' + (en ? 'Subscription coming soon' : '订阅功能即将开放') + '\';">' + (en ? 'SUBSCRIBE' : '订阅') + '</button>' +
          '<span class="ft-sub-msg"></span>' +
        '</form>' +
      '</div>' +
    '</div>' +
    '<div class="ft-rule"></div>' +
    '<div class="ft-main">' +
      '<div class="ft-brand">' +
        '<a href="' + prefix + (en ? 'en/index.html' : 'index.html') + '"><img src="' + prefix + 'assets/img/logo-primary.svg" alt="' + (en ? 'Gateway To New (GTN)' : '海鑫汇 Gateway To New') + '"></a>' +
        '<div class="ft-copy">© 2026 Gateway To New (GTN)<br>All rights reserved.</div>' +
      '</div>' +
      '<nav class="ft-nav"><div class="ft-nav-col">' + colA + '</div><div class="ft-nav-col">' + colB + '<a href="' + prefix + 'privacy/index.html">' + (en ? 'Privacy Policy' : '隐私政策') + '</a></div></nav>' +
    '</div>';
  const ab = document.getElementById('aboutSocial');
  if(ab){ ab.innerHTML = extra || (en ? 'Friendly links and social channels coming soon.' : '友情链接与社媒账号待公布。'); }
}
renderFooter();
renderClocks();


/* 统一返回按钮：回到来源页并恢复原滚动位置，并在顶部导航与底部自动加返回按钮 */
(function () {
  var KEY = 'gtn:scroll:';
  var pathKey = function () { return location.pathname + location.search; };
  try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) {}
  var prefix = (function () {
    var ss = document.getElementsByTagName('script');
    for (var i = 0; i < ss.length; i++) {
      var src = ss[i].src || '';
      if (/script\.js(\?|#|$)/.test(src)) {
        try {
          var rootPath = decodeURIComponent(new URL(src).pathname).replace(/script\.js$/, '');
          var pageDir = decodeURIComponent(location.pathname).replace(/[^/]*$/, '');
          if (pageDir.indexOf(rootPath) === 0) {
            var rel = pageDir.slice(rootPath.length);
            return new Array(rel.split('/').filter(Boolean).length + 1).join('../');
          }
        } catch (e) {}
      }
    }
    return '';
  })();
  var isHome = false;
  try {
    var pn = decodeURIComponent(location.pathname);
    if (prefix === '' && /(^|\/)index\.html$/i.test(pn)) isHome = true;
  } catch (e) {}
  var isEn = false;
  try {
    var lg = (document.documentElement.getAttribute('lang') || '').toLowerCase();
    isEn = lg.indexOf('en') === 0 || /\/en\//i.test(decodeURIComponent(location.pathname));
  } catch (e) {}
  var save = function () {
    try { sessionStorage.setItem(KEY + pathKey(), String(window.scrollY || window.pageYOffset || 0)); } catch (e) {}
  };
  var restore = function () {
    var raw;
    try { raw = sessionStorage.getItem(KEY + pathKey()); } catch (e) { return; }
    if (raw == null) return;
    var y = parseInt(raw, 10) || 0;
    try { sessionStorage.removeItem(KEY + pathKey()); } catch (e) {}
    var html = document.documentElement;
    var oldSB = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    var tries = 0;
    var apply = function () {
      window.scrollTo(0, y);
      tries++;
      if (Math.abs((window.scrollY || 0) - y) > 2 && tries < 90) {
        requestAnimationFrame(apply);
      } else {
        html.style.scrollBehavior = oldSB;
      }
    };
    var start = function () { apply(); setTimeout(apply, 150); setTimeout(apply, 500); };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start);
  };
  var injectBack = function () {
    if (isHome) return;
    var href = prefix + 'index.html';
    var link = '<a class="gtn-back" href="' + href + '">&larr; ' + (isEn ? 'Back' : '返回上一页') + '</a>';
    var nav = document.querySelector('#primary-nav, #gtnNav, #gtn-nav, .gtn-nav, .nav-links, .main-nav, .bd-nav, header nav');
    if (nav && !nav.querySelector('.gtn-back')) {
      nav.insertAdjacentHTML('afterbegin', link);
    } else if (!nav) {
      var header = document.querySelector('header');
      if (header && !header.querySelector('.gtn-back')) {
        var top = header.querySelector('.topbar-inner, .gtn-header-inner, .site-header-inner, .header-inner') || header;
        top.insertAdjacentHTML('beforeend', link);
      } else if (!header) {
        var main = document.querySelector('main');
        if (main && !main.querySelector('.gtn-back')) main.insertAdjacentHTML('afterbegin', link);
      }
    }
    var footer = document.querySelector('footer');
    if (footer && !footer.querySelector('.gtn-back')) {
      var holder = footer.querySelector('.ft-nav-col:last-child, .ft-nav, .site-footer-inner, .footer-inner, .footer-bottom, .footer-nav, .bottom-bar') || footer;
      holder.insertAdjacentHTML('beforeend', link);
    }
  };
  window.addEventListener('pagehide', save);
  window.addEventListener('pageshow', function (e) { if (e.persisted) restore(); });
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    var ahref = a.getAttribute('href') || '';
    if (!ahref || ahref.charAt(0) === '#' || /^(mailto:|tel:|javascript:)/i.test(ahref)) return;
    if (a.classList.contains('gtn-back')) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      if (history.length > 1) { e.preventDefault(); history.back(); return; }
      save();
      return;
    }
    save();
  }, true);
  restore();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', injectBack);
  else injectBack();
})();

/* 活动总场次统一：以 events/index.html 的 data-gtn-event-total 为唯一数字来源 */
(function () {
  var FALLBACK = '86';
  var prefix = (function () {
    var ss = document.getElementsByTagName('script');
    for (var i = 0; i < ss.length; i++) {
      var src = ss[i].src || '';
      if (/script\.js(\?|#|$)/.test(src)) {
        try {
          var rootPath = decodeURIComponent(new URL(src).pathname).replace(/script\.js$/, '');
          var pageDir = decodeURIComponent(location.pathname).replace(/[^/]*$/, '');
          if (pageDir.indexOf(rootPath) === 0) {
            var rel = pageDir.slice(rootPath.length);
            return new Array(rel.split('/').filter(Boolean).length + 1).join('../');
          }
        } catch (e) {}
      }
    }
    return '';
  })();
  function setLeading(el, val) {
    if (el.firstChild && el.firstChild.nodeType === 3 && /\d/.test(el.firstChild.nodeValue)) {
      el.firstChild.nodeValue = el.firstChild.nodeValue.replace(/\d+/, String(val));
    } else {
      el.textContent = String(val);
    }
  }
  function apply(total, cats, isSource) {
    total = String(total || FALLBACK);
    document.querySelectorAll('body [data-gtn-event-total]').forEach(function (el) { el.textContent = total; });
    if (cats) {
      document.querySelectorAll('body [data-gtn-event-cat]').forEach(function (el) {
        var idx = parseInt(el.getAttribute('data-gtn-event-cat'), 10) - 1;
        if (cats[idx] != null) setLeading(el, cats[idx]);
      });
    }
    if (isSource) {
      var fix = function (txt) {
        return txt.replace(/(\d+)( 项活动与合作实践)/g, total + '$2')
                  .replace(/(All )(\d+)( Events)/g, '$1' + total + '$3');
      };
      document.title = fix(document.title);
      document.querySelectorAll('meta[name="description"],meta[property="og:title"],meta[property="og:description"]').forEach(function (m) {
        m.setAttribute('content', fix(m.getAttribute('content') || ''));
      });
      document.querySelectorAll('script[type="application/ld+json"]').forEach(function (sc) {
        try { sc.textContent = fix(sc.textContent); } catch (e) {}
      });
    }
    try { localStorage.setItem('gtn:event-total', total); } catch (e) {}
  }
  var parseCats = function (raw) {
    if (!raw) return null;
    var a = raw.split(',').map(function (x) { return parseInt(x, 10); });
    return a.length === 5 && a.every(function (n) { return !isNaN(n); }) ? a : null;
  };
  var isSource = /\/events\/index\.html$/i.test(location.pathname) && !!document.body.getAttribute('data-gtn-event-total');
  if (isSource) {
    apply(document.body.getAttribute('data-gtn-event-total'), parseCats(document.body.getAttribute('data-gtn-event-cats')), true);
  } else {
    var cached = null;
    try { cached = localStorage.getItem('gtn:event-total'); } catch (e) {}
    apply(cached || FALLBACK, null, false);
    if (/^https?:$/.test(location.protocol)) {
      fetch(prefix + 'events/index.html', { cache: 'no-cache' })
        .then(function (r) { return r.ok ? r.text() : ''; })
        .then(function (html) {
          var m = html.match(/data-gtn-event-total="(\d+)"/);
          var c = html.match(/data-gtn-event-cats="([^"]+)"/);
          if (m) apply(m[1], parseCats(c ? c[1] : ''), false);
        }).catch(function () {});
    }
  }
})();

// ---- 通用整屏翻页：仅 html.gtn-paged 页面启用，方向键 / PageUp / PageDown / Home / End ----
(function () {
  if (!document.documentElement.classList.contains('gtn-paged')) return;
  var pages = Array.prototype.slice.call(document.querySelectorAll('.gtn-page'));
  if (!pages.length) return;
  var footer = document.querySelector('.footer') || document.querySelector('body footer');
  if (footer && footer.offsetHeight) pages.push(footer);
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function topOf(el) { return Math.round(el.getBoundingClientRect().top + (window.scrollY || pageYOffset || 0)); }
  function maxScroll() { return Math.max(0, document.documentElement.scrollHeight - (window.innerHeight || 0)); }
  function stopTop(el) { return Math.min(topOf(el), maxScroll()); }
  function currentIndex() {
    if ((window.scrollY || pageYOffset || 0) >= maxScroll() - 2) return pages.length - 1;
    var y = (window.scrollY || pageYOffset || 0) + (window.innerHeight || 0) * 0.35;
    var idx = 0;
    pages.forEach(function (p, i) { if (stopTop(p) <= y) idx = i; });
    return idx;
  }
  function go(i) {
    i = Math.max(0, Math.min(pages.length - 1, i));
    window.scrollTo({ top: stopTop(pages[i]), behavior: reduce ? 'auto' : 'smooth' });
  }
  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var t = e.target, tag = (t && t.tagName || '').toLowerCase();
    if (['input', 'textarea', 'select'].indexOf(tag) >= 0 || (t && t.isContentEditable)) return;
    var modal = document.querySelector('.intent-modal:not([hidden])');
    if (modal) return;
    var i = currentIndex();
    if (['ArrowDown', 'ArrowRight', 'PageDown'].indexOf(e.key) >= 0) { e.preventDefault(); go(i + 1); }
    else if (['ArrowUp', 'ArrowLeft', 'PageUp'].indexOf(e.key) >= 0) { e.preventDefault(); go(i - 1); }
    else if (e.key === 'Home') { e.preventDefault(); go(0); }
    else if (e.key === 'End') { e.preventDefault(); go(pages.length - 1); }
  });
})();
