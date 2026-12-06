/**
 * events.js — 海鑫汇 50+活动 单篇详情页共享脚本
 * ------------------------------------------------
 * 注意：全部交互用 click 事件实现，不用纯 CSS :hover 触发，
 * 避免重蹈首页手风琴"移动端触屏无法展开"的同类问题。
 */

document.addEventListener('DOMContentLoaded', function () {
  initMobileNav();
  initGlobalNav();
  initShareLink();
});

/* 移动端导航开关 */
function initMobileNav() {
  var toggle = document.querySelector('.ev-nav__toggle');
  var links = document.querySelector('.ev-nav__links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', function () {
    var isOpen = links.classList.toggle('ev-nav__links--open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
}

/* 全站顶部导航：移动菜单与下拉子菜单 */
function initGlobalNav() {
  var nav = document.getElementById('primary-nav');
  var toggle = document.querySelector('.topbar .nav-toggle');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll('.topbar .nav-caret'), function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var item = btn.closest('.nav-item');
      var drop = item ? item.querySelector('.nav-drop') : null;
      if (!drop) return;
      var open = drop.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll('.topbar .nav-links a'), function (a) {
    a.addEventListener('click', function () {
      if (nav) nav.classList.remove('open');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* 复制本页链接（用于分享，若页面上有 .ev-share-btn 按钮） */
function initShareLink() {
  var btn = document.querySelector('.ev-share-btn');
  if (!btn) return;

  btn.addEventListener('click', function () {
    var url = window.location.href;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(function () {
        var original = btn.textContent;
        btn.textContent = '链接已复制';
        setTimeout(function () { btn.textContent = original; }, 1800);
      });
    }
  });
}
