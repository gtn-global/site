const fs = require('fs'), path = require('path');
const R = process.cwd();

// Replace CSS block for gallery + members with TOKEN2049-style rules
const oldGalleryCSS = `.hm-gallery-grid{display:grid;grid-template-columns:2fr 1fr 1fr;grid-template-rows:180px 180px;gap:12px;margin-bottom:28px;}
.hm-gallery-grid .main{grid-row:1/3;}
.hm-gallery-grid .v{grid-row:1/3;}
.hm-gallery-grid img,.hm-gallery-grid video{width:100%;height:100%;object-fit:cover;border-radius:6px;background:#eee;}`;
const newGalleryCSS = `.hm-gallery-grid{display:grid;grid-template-columns:1.55fr 1fr;grid-template-rows:repeat(2,minmax(0,1fr));grid-template-areas:"video a" "video b";gap:10px;margin-bottom:30px;height:clamp(460px,52vw,680px);}
.hm-gallery-grid .v{grid-area:video;}
.hm-gallery-grid .main{display:none;}
.hm-gallery-grid img.a{grid-area:a;}
.hm-gallery-grid img.b{grid-area:b;}
.hm-gallery-grid img.c{display:none;}
.hm-gallery-grid img,.hm-gallery-grid video{width:100%;height:100%;object-fit:cover;border-radius:0;background:#12212c;display:block;}
.hm-gallery-grid img{filter:saturate(.92) contrast(1.02);}`;

const oldMemberCSS = `.hm-members-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;}
.hm-member-card{display:block;text-decoration:none;color:inherit;border:1px solid var(--rule);border-radius:8px;overflow:hidden;background:#fff;transition:.2s;}
.hm-member-card:hover{transform:translateY(-3px);box-shadow:var(--shadow);}
.hm-member-card .ph{aspect-ratio:4/5;background:linear-gradient(145deg,#e8e4db,#d5d0c5);display:flex;align-items:center;justify-content:center;font-size:54px;color:#7a6a4a;}
.hm-member-card .ph img{width:100%;height:100%;object-fit:cover;}
.hm-member-card .info{padding:14px 16px 18px;}
.hm-member-card .nm{font-size:18px;font-weight:700;margin:0 0 4px;color:var(--ink);}
.hm-member-card .co{font-size:13px;color:var(--ink-soft);margin:0 0 2px;}
.hm-member-card .ro{font-size:13px;color:var(--ink-soft);margin:0;}`;
const newMemberCSS = `.hm-members-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;}
.hm-member-card{display:flex;flex-direction:column;text-decoration:none;color:#fff;background:#111820;border:1px solid rgba(255,255,255,.08);overflow:hidden;transition:.2s;}
.hm-member-card:hover{border-color:rgba(255,255,255,.28);transform:translateY(-3px);}
.hm-member-card .info{order:1;padding:18px 16px 14px;display:flex;flex-direction:column;gap:3px;min-height:118px;}
.hm-member-card .nm{font-size:19px;font-weight:800;line-height:1.15;letter-spacing:.4px;text-transform:uppercase;margin:0;color:#fff;}
.hm-member-card .co{font-size:13px;font-weight:700;color:#fff;margin:0;}
.hm-member-card .ro{font-size:12px;color:#6ea8c9;margin:0;}
.hm-member-card .ph{order:2;aspect-ratio:4/5;background:linear-gradient(145deg,#1b2a36,#0d151c);display:flex;align-items:center;justify-content:center;font-size:54px;color:#6ea8c9;flex:1;}
.hm-member-card .ph img{width:100%;height:100%;object-fit:cover;filter:saturate(.9);}`;

const oldMobileGallery = `.hm-gallery-grid{grid-template-columns:1fr;grid-template-rows:auto;gap:10px;}
  .hm-gallery-grid .main,.hm-gallery-grid .v{grid-row:auto;}
  .hm-gallery-grid img,.hm-gallery-grid video{aspect-ratio:4/3;height:auto;}`;
const newMobileGallery = `.hm-gallery-grid{grid-template-columns:1fr;grid-template-rows:repeat(3,minmax(0,1fr));grid-template-areas:"video" "a" "b";height:auto;}
  .hm-gallery-grid .v{grid-area:video;aspect-ratio:16/10;}
  .hm-gallery-grid img.a{grid-area:a;aspect-ratio:4/3;}
  .hm-gallery-grid img.b{grid-area:b;aspect-ratio:4/3;}`;

const oldJsMembers = `var ph=p.photo?'<div class="ph">'+photo(p,p.name)+'</div>':'<div class="ph">'+e((p.name||'?').slice(0,1))+'</div>';
  return '<a class="hm-member-card" href="'+e(p.detail||'#')+'">'+ph+'<div class="info"><p class="nm">'+e(p.name)+'</p><p class="co">'+e(p.company||'')+'</p><p class="ro">'+e(p.role||'')+'</p></div></a>';`;
const newJsMembers = `var ph=p.photo?'<div class="ph">'+photo(p,p.name)+'</div>':'<div class="ph">'+e((p.name||'?').slice(0,1))+'</div>';
  return '<a class="hm-member-card" href="'+e(p.detail||'#')+'"><div class="info"><p class="nm">'+e(p.name)+'</p><p class="co">'+e(p.company||'')+'</p><p class="ro">'+e(p.role||'')+'</p></div>'+ph+'</a>';`;

for (const f of ['index.html', 'en/index.html']) {
  const p = path.join(R, f);
  let s = fs.readFileSync(p, 'utf8');
  const before = s;
  s = s.split(oldGalleryCSS).join(newGalleryCSS);
  s = s.split(oldMemberCSS).join(newMemberCSS);
  s = s.split(oldMobileGallery).join(newMobileGallery);
  s = s.split(oldJsMembers).join(newJsMembers);
  // mark gallery images with a/b classes so bento grid areas work
  s = s.replace('<img src="04-brand/gallery/gallery-a.svg" alt="GTN 活动照片 A" loading="lazy">', '<img class="a" src="04-brand/gallery/gallery-a.svg" alt="GTN 活动照片 A" loading="lazy">');
  s = s.replace('<img src="04-brand/gallery/gallery-b.svg" alt="GTN 活动照片 B" loading="lazy">', '<img class="b" src="04-brand/gallery/gallery-b.svg" alt="GTN 活动照片 B" loading="lazy">');
  fs.writeFileSync(p, s, 'utf8');
  console.log('updated', f, s !== before);
}
