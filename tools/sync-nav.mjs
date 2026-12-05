import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SHARED = path.join(ROOT, 'shared');
const CN_SOURCE = path.join(SHARED, 'nav-cn.html');
const EN_SOURCE = path.join(SHARED, 'nav-en.html');
const CSS_SOURCE = path.join(SHARED, 'nav.css');

const SKIP_DIRS = new Set(['_archive', '_demo', '_backup', 'node_modules', '.git', 'shared']);
const MARKER_RE = /<!--\s*NAV-SYNC:START\s*-->[\s\S]*?<!--\s*NAV-SYNC:END\s*-->/g;
const NAV_RE = /<nav\b[^>]*class=["'][^"']*\bnav-links\b[^"']*["'][^>]*>[\s\S]*?<\/nav>/gi;

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) walk(full, out);
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html')) {
      out.push(full);
    }
  }
  return out;
}

function isEnglish(relPath) {
  const rel = relPath.split(path.sep).join('/');
  return /(^|\/)en\//i.test(rel) || /-en\.html$/i.test(path.basename(rel));
}

function prefixFor(file) {
  const dir = path.relative(ROOT, path.dirname(file));
  const depth = !dir || dir === '.' ? 0 : dir.split(path.sep).length;
  return depth ? '../'.repeat(depth) : '';
}

function rewriteHref(href, prefix) {
  if (!href || href.startsWith('#') || href.startsWith('//') || /^[a-z][a-z\d+.-]*:/i.test(href)) return href;
  if (href.startsWith('/')) return prefix + href.slice(1);
  return href;
}

function localizeNav(navHtml, prefix) {
  return navHtml.replace(/href="([^"]*)"/g, (_m, href) => `href="${rewriteHref(href, prefix)}"`);
}

function replaceAllBlocks(raw, regex, replacement) {
  const matches = [...raw.matchAll(regex)];
  if (!matches.length) return raw;
  let cursor = 0;
  let out = '';
  matches.forEach((match, index) => {
    out += raw.slice(cursor, match.index);
    if (index === 0) out += replacement;
    cursor = match.index + match[0].length;
  });
  out += raw.slice(cursor);
  return out;
}

const navCss = fs.readFileSync(CSS_SOURCE, 'utf8').trim();
const navCn = fs.readFileSync(CN_SOURCE, 'utf8').trim();
const navEn = fs.readFileSync(EN_SOURCE, 'utf8').trim();

let processed = 0;
let changed = 0;
let duplicatesRemoved = 0;
let english = 0;

for (const file of walk(ROOT)) {
  const rel = path.relative(ROOT, file);
  const relNorm = rel.split(path.sep).join('/');
  if (relNorm.endsWith('.bak') || /Redesign\.html$/i.test(path.basename(file))) continue;

  const rawWithBom = fs.readFileSync(file, 'utf8');
  const bom = rawWithBom.charCodeAt(0) === 0xFEFF ? '\uFEFF' : '';
  const raw = bom ? rawWithBom.slice(1) : rawWithBom;
  if (!/\bnav-links\b/.test(raw)) continue;

  processed++;
  const en = isEnglish(rel);
  if (en) english++;

  const nav = localizeNav(en ? navEn : navCn, prefixFor(file));
  const block = `<!-- NAV-SYNC:START -->\n<style>\n${navCss}\n</style>\n${nav}\n<!-- NAV-SYNC:END -->`;

  const markerMatches = [...raw.matchAll(MARKER_RE)];
  const navMatches = [...raw.matchAll(NAV_RE)];
  if (!markerMatches.length && !navMatches.length) continue;

  duplicatesRemoved += Math.max(0, navMatches.length - 1);

  const placeholder = '<!--NAV-SYNC-PLACEHOLDER-->';
  let out = markerMatches.length
    ? replaceAllBlocks(raw, MARKER_RE, placeholder)
    : replaceAllBlocks(raw, NAV_RE, placeholder);
  out = out.replace(NAV_RE, '');
  out = out.replace(placeholder, block);

  if (out !== raw) {
    fs.writeFileSync(file, bom + out, 'utf8');
    changed++;
  }
}

console.log(JSON.stringify({ processed, changed, duplicatesRemoved, english, chinese: processed - english }));
