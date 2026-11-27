(function(){
var D=window.GTN&&(window.GTN.network||window.GTN['global-network']);
var noneEl=document.getElementById('gnNone');if(noneEl)noneEl.style.display='none';
if(!D)return;
var lang=document.documentElement.lang.indexOf('en')===0?'en':'zh';
var grid=document.getElementById('gnGrid');if(!grid)return;
var rootPrefix=window.GN_ROOT||'';
var pub=D.taxonomy.publicStatuses;
var cat=String(window.GN_CAT||'').toUpperCase();
var items=D.profiles.filter(function(p){return String(p.category||'').toUpperCase()===cat&&pub.indexOf(p.status)>=0;});
if(noneEl)noneEl.textContent=items.length?(lang==='en'?'No matching profiles found.':'暂时没有符合条件的档案。'):(lang==='en'?'No profiles listed yet.':'暂未收录档案。');
var state={q:'',chips:{}};
(function(){var q=new URLSearchParams(location.search);state.q=q.get('q')||'';
['industry','region','capability','memberType','coverage','industryFocus'].forEach(function(g){var v=q.get(g);if(v)state.chips[g]=v.split(',').filter(Boolean);});})();
var ind={},reg={},cap={};
D.taxonomy.industries.forEach(function(x){ind[x.id]=lang==='en'?x.en:x.cn;});
D.taxonomy.regions.forEach(function(x){reg[x.id]=lang==='en'?x.en:x.cn;});
D.taxonomy.capabilities.forEach(function(x){cap[x.id]=x.en;});
function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function syncUrl(){var u=new URL(location.href);['industry','region','capability','memberType','coverage','industryFocus'].forEach(function(g){var a=state.chips[g]||[];if(a.length)u.searchParams.set(g,a.join(','));else u.searchParams.delete(g);});if(state.q)u.searchParams.set('q',state.q);else u.searchParams.delete('q');history.replaceState(null,'',u.pathname+(u.search?'?'+u.searchParams.toString():''));}
function tags(ids,dict,cls){return (ids||[]).slice(0,3).map(function(i){return '<span class="gn-tag gtn-network-tag '+cls+'">'+esc(dict[i]||i)+'</span>';}).join('');}
function base(p){return (p.base||'').split(';').filter(Boolean);}
function coverage(p){return (p.coverage||[]).slice();}
function chipRow(group,opts){var box=document.getElementById('gnF-'+group);if(!box)return;
box.innerHTML='<button type="button" class="gn-chip'+((state.chips[group]||[]).length?'':' on')+'" data-v="">'+(lang==='en'?'All':'全部')+'</button>'+opts.map(function(o){return '<button type="button" class="gn-chip'+((state.chips[group]||[]).indexOf(o.v)>=0?' on':'')+'" data-v="'+esc(o.v)+'">'+esc(o.l)+'</button>';}).join('');
box.addEventListener('click',function(e){var b=e.target.closest('.gn-chip');if(!b)return;var v=b.getAttribute('data-v')||'';var arr=state.chips[group]||(state.chips[group]=[]);var i=arr.indexOf(v);if(i>=0)arr.splice(i,1);else if(v)arr.push(v);else state.chips[group]=[];
if(!v){box.querySelectorAll('.gn-chip').forEach(function(x){x.classList.toggle('on',x===b);});}else b.classList.toggle('on');syncUrl();render();});}
function sel(group,arr){var a=state.chips[group]||[];return !a.length||arr.some(function(x){return a.indexOf(x)>=0;});}
function render(){var q=state.q.toLowerCase().trim();var list=items.filter(function(p){
  var inds=p.industries||[],regs=base(p).concat(coverage(p)),caps=p.capabilities||[];
  if(!sel('industry',inds))return false;
  if(!sel('region',regs))return false;
  if(!sel('capability',caps))return false;
  if(!sel('coverage',coverage(p)))return false;
  if(!sel('industryFocus',inds))return false;
  if(!sel('memberType',[p.memberType]))return false;
  if(q){var hay=[p.name,p.role,p.id,p.memberType,(p.contact||''),(p.subIndustries||[]).join(' '),(p.en&&p.en.name||''),(p.en&&p.en.role||''),inds.map(function(i){return ind[i]+' '+i;}).join(' '),regs.map(function(i){return reg[i]+' '+i;}).join(' '),caps.map(function(i){return cap[i]+' '+i;}).join(' '),(p.intro||''),(p.intro_en||'')].join(' ').toLowerCase();if(hay.indexOf(q)<0)return false;}
  return true;});
  grid.innerHTML=list.map(function(p){return '<a class="gn-card gtn-network-card" href="'+esc(rootPrefix+(p.detail||'#')+(lang==='en'&&p.detail?'en/':''))+'"><div class="gn-card-head">'+(p.photo?'<img class="gn-photo" src="'+esc(rootPrefix+p.photo)+'" alt="">':'')+'<div><h3>'+esc(lang==='en'&&p.en&&p.en.name?p.en.name:p.name)+'</h3><p class="gn-role">'+esc(lang==='en'&&p.en&&p.en.role?p.en.role:p.role)+'</p></div></div><div class="gn-tags gtn-network-tags">'+tags(p.industries,ind,'')+tags(base(p).concat(coverage(p)).slice(0,2),reg,'reg')+tags(p.capabilities.slice(0,2),cap,'cap')+'</div></a>';}).join('');
  var none=document.getElementById('gnNone');if(none)none.style.display=list.length?'none':'block';
  var c=document.getElementById('gnCount');if(c)c.textContent=list.length+(lang==='en'?' profiles found':' 条档案');
}
var s=document.getElementById('gnSearch');if(s){s.value=state.q;s.addEventListener('input',function(){state.q=this.value;syncUrl();render();});}
var r=document.getElementById('gnReset');if(r)r.addEventListener('click',function(){state.q='';if(s)s.value='';state.chips={};document.querySelectorAll('.gn-chip').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-v')==='');});history.replaceState(null,'',location.pathname);render();});
var io=D.taxonomy.industries.map(function(x){return {v:x.id,l:lang==='en'?x.en:x.cn};});chipRow('industry',io);chipRow('industryFocus',io);
var ro=D.taxonomy.regions.map(function(x){return {v:x.id,l:lang==='en'?x.en:x.cn};});chipRow('region',ro);chipRow('coverage',ro);
var co=D.taxonomy.capabilities.map(function(x){return {v:x.id,l:x.en};});chipRow('capability',co);
if(window.GN_CAT==='GLOBAL MEMBERS'){var mo=[['Corporate Member','Corporate Member'],['Entrepreneur Member','Entrepreneur Member'],['Professional Member','Professional Member'],['Institutional Member','Institutional Member']].map(function(x){return {v:x[0],l:x[1]};});chipRow('memberType',mo);}
render();
})();
