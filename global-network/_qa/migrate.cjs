const fs = require('fs');
const path = require('path');
const ROOT = process.cwd();
const cats = ['advisors', 'members', 'operations', 'strategic-partners'];

function walk(dir, out) {
  out = out || [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

function reduceDots(s, n) {
  return s.replace(/(?:\.\.\/)+/g, function (m) {
    return '../'.repeat(Math.max(1, m.length / 3 - n));
  });
}

function fixCanonical(s, rel, cat, id) {
  const old = 'https://gatewaytonew.com/global-network/' + cat + '/';
  const base = 'https://gatewaytonew.com/' + cat + '/';
  if (rel === 'index.html') return s.split(old).join(base);
  if (rel === 'en/index.html') {
    return s.split(old + 'en/').join(base + 'en/').split(old).join(base);
  }
  const zh = base + id + '.html';
  const en = base + 'en/' + id + '.html';
  s = s.split(old + id + '/en/').join(en);
  s = s.split(old + id + '/').join(zh);
  s = s.split(old + id).join(zh);
  return s;
}

for (const cat of cats) {
  const src = path.join(ROOT, 'global-network', cat);
  const dst = path.join(ROOT, cat);
  if (!fs.existsSync(src)) { console.log('MISSING', src); continue; }
  if (fs.existsSync(dst)) fs.rmSync(dst, { recursive: true, force: true });

  fs.mkdirSync(dst, { recursive: true });
  fs.mkdirSync(path.join(dst, 'en'), { recursive: true });

  // copy everything (html, images, en/*) preserving structure
  for (const f of walk(src)) {
    const rel = path.relative(src, f);
    const target = path.join(dst, rel);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.copyFileSync(f, target);
  }

  // flatten each profile subdir: {id}/index.html -> {id}.html,
  // {id}/en/index.html -> en/{id}.html, images -> {cat}/ flat
  for (const e of fs.readdirSync(dst, { withFileTypes: true })) {
    if (!e.isDirectory() || e.name === 'en') continue;
    const id = e.name;
    const inner = path.join(dst, id);
    const zhIdx = path.join(inner, 'index.html');
    if (fs.existsSync(zhIdx)) fs.copyFileSync(zhIdx, path.join(dst, id + '.html'));
    const enIdx = path.join(inner, 'en', 'index.html');
    if (fs.existsSync(enIdx)) fs.copyFileSync(enIdx, path.join(dst, 'en', id + '.html'));
    for (const f of walk(inner)) {
      if (f.endsWith('.html')) continue;
      fs.copyFileSync(f, path.join(dst, path.basename(f)));
    }
    fs.rmSync(inner, { recursive: true, force: true });
  }

  // fix relative paths and canonical urls in every html
  for (const f of walk(dst)) {
    if (!f.endsWith('.html')) continue;
    const rel = path.relative(dst, f).split(path.sep).join('/');
    const isList = (rel === 'index.html' || rel === 'en/index.html');
    const id = isList ? '' : path.basename(rel, '.html');
    let s = fs.readFileSync(f, 'utf8');
    s = reduceDots(s, isList ? 1 : 2);
    s = fixCanonical(s, rel, cat, id);
    fs.writeFileSync(f, s, 'utf8');
  }

  for (const e of fs.readdirSync(src)) {
    fs.rmSync(path.join(src, e), { recursive: true, force: true });
  }
  const htmls = walk(dst).filter(function (f) { return f.endsWith('.html'); });
  const imgs = walk(dst).filter(function (f) { return !f.endsWith('.html'); });
  console.log('MIGRATED', cat, 'html=' + htmls.length, 'assets=' + imgs.length);
}
