const fs = require('fs'), path = require('path');
const R = process.cwd();
const map = { '01-about':'about','02-projects':'programs','03-diagnose':'diagnose','05-ecosystem':'partners','06-engage':'join','07-research':'research' };

const exts = ['.html','.js','.json','.css','.xml','.txt','.md'];
function walk(dir, out) {
  out = out || [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules','.git','_qa'].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}
let changed = 0;
for (const f of walk(R)) {
  if (!exts.includes(path.extname(f)) && path.basename(f) !== '_redirects') continue;
  let s = fs.readFileSync(f, 'utf8');
  const before = s;
  for (const [old, nw] of Object.entries(map)) {
    s = s.split('/' + old + '/').join('/' + nw + '/');
    s = s.split('"' + old + '/').join('"' + nw + '/');
    s = s.split("'" + old + "/").join("'" + nw + "/");
    s = s.split('(' + old + '/').join('(' + nw + '/');
    s = s.split('>' + old + '/').join('>' + nw + '/');
    s = s.split(' ' + old + '/').join(' ' + nw + '/');
    s = s.split('\n' + old + '/').join('\n' + nw + '/');
  }
  if (s !== before) { fs.writeFileSync(f, s, 'utf8'); changed++; }
}
console.log('content files updated', changed);

const redirects = path.join(R, '_redirects');
let r = fs.readFileSync(redirects, 'utf8');
const lines = [];
for (const [old, nw] of Object.entries(map)) {
  lines.push('/' + old + '/  /' + nw + '/ 301');
  lines.push('/' + old + '/*  /' + nw + '/:splat 301');
}
if (r && !r.endsWith('\n')) r += '\n';
fs.writeFileSync(redirects, r + lines.join('\n') + '\n');
console.log('301 rules appended', lines.length);
