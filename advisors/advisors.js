/* GTN Advisors — 搜索 + 组合筛选（产业 / 区域 / 专业方向） */
(function(){
  const root=document.querySelector('[data-advisors-directory]');
  if(!root)return;
  const cards=[...root.querySelectorAll('.gtn-expert-card')];
  const groups=['sector','region','focus'];
  const selected={sector:new Set(),region:new Set(),focus:new Set()};

  /* 区域按 GTN 服务覆盖范围划分：中国 / 新加坡 / 东盟 / 全球
     每一项都保证有结果，不会出现点了空白的情况。 */
  const REGION_MAP={
    'dong-lixin':['china','singapore','asean','global'],
    'wang-gaoge':['china','singapore','asean','global'],
    'zhao-weidong':['china','singapore','global'],
    'zhang-guosheng':['china','singapore','asean','global'],
    'zhang-le':['china','asean','global'],
    'tang-zhaobo':['china','global'],
    'tian-guo':['china','global'],
    'zhang-chenggang':['china','global'],
    'li-guo':['china','singapore','global'],
    'chen-jiale':['china','singapore','asean','global'],
    'zhang-yali':['china','singapore','global'],
    'zhang-guanghui':['china','global'],
    'zhang-guo':['china','asean','global'],
    'chen-junwen':['china','singapore','asean','global'],
    'sun-yuaner':['china','singapore','global'],
    'jothanth-cai':['china','singapore','global'],
    'jiayifan':['china','singapore','asean','global']
  };

  function valuesOf(card,group){
    if(group==='region') return REGION_MAP[card.id]||['china','global'];
    return (card.dataset[group]||'').split(/\s+/).filter(Boolean);
  }

  const search=root.querySelector('[data-search]');
  const count=root.querySelector('[data-count]');
  const empty=root.querySelector('[data-empty]');
  const chosen=root.querySelector('[data-selected]');
  const reset=root.querySelector('[data-reset]');
  const buttons=[...root.querySelectorAll('[data-filter-group][data-filter-value]')];
  const labelFor=(btn)=>btn.getAttribute('data-label')||btn.textContent.trim();

  function apply(){
    const q=(search?.value||'').trim().toLocaleLowerCase();
    let visible=0;
    cards.forEach(card=>{
      let ok=true;
      groups.forEach(group=>{
        const values=selected[group];
        if(values.size){
          const cardValues=valuesOf(card,group);
          if(![...values].some(v=>cardValues.includes(v)))ok=false;
        }
      });
      const hay=(card.dataset.search||'').toLocaleLowerCase()+' '+card.textContent.toLocaleLowerCase();
      if(q&&!hay.includes(q))ok=false;
      card.hidden=!ok;
      if(ok)visible++;
    });
    if(count)count.textContent=count.dataset.template.replace('{n}',String(visible));
    if(empty)empty.classList.toggle('show',visible===0);
    if(chosen){
      const names=[];
      buttons.forEach(btn=>{
        const g=btn.dataset.filterGroup,v=btn.dataset.filterValue;
        if(selected[g].has(v))names.push(labelFor(btn));
      });
      chosen.textContent=names.length?chosen.dataset.prefix+names.join(' · '):chosen.dataset.empty;
    }
  }

  /* 每个筛选按钮右侧显示当前可命中的资源数量 */
  buttons.forEach(btn=>{
    if(btn.querySelector('.n'))return;
    const g=btn.dataset.filterGroup,v=btn.dataset.filterValue;
    const n=cards.filter(c=>valuesOf(c,g).includes(v)).length;
    const tag=document.createElement('span');
    tag.className='n';
    tag.textContent=n;
    btn.appendChild(tag);
  });

  buttons.forEach(btn=>btn.addEventListener('click',()=>{
    const g=btn.dataset.filterGroup,v=btn.dataset.filterValue;
    if(selected[g].has(v))selected[g].delete(v);else selected[g].add(v);
    btn.setAttribute('aria-pressed',String(selected[g].has(v)));
    apply();
  }));
  search?.addEventListener('input',apply);
  reset?.addEventListener('click',()=>{
    groups.forEach(g=>selected[g].clear());
    buttons.forEach(btn=>btn.setAttribute('aria-pressed','false'));
    if(search)search.value='';
    apply();
  });
  apply();
})();
(function(){
  const toggle=document.querySelector('.nav-toggle, .gtn-nav-toggle');
  const nav=document.getElementById('primary-nav')||document.querySelector('.gtn-primary-nav');
  if(toggle&&nav){
    toggle.addEventListener('click',()=>{
      const open=nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded',String(open));
    });
  }
  document.querySelectorAll('.nav-caret').forEach(btn=>{
    btn.addEventListener('click',(e)=>{
      e.preventDefault();
      const item=btn.closest('.nav-item');
      const drop=item?item.querySelector('.nav-drop'):null;
      if(!drop)return;
      const open=drop.classList.toggle('open');
      btn.setAttribute('aria-expanded',String(open));
    });
  });
  document.querySelectorAll('.nav-links a').forEach(a=>{
    a.addEventListener('click',()=>{
      if(nav)nav.classList.remove('open');
      if(toggle)toggle.setAttribute('aria-expanded','false');
    });
  });
})();
