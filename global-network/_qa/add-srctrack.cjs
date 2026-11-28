const fs = require('fs'), path = require('path');
const R = process.cwd();
for (const f of ['index.html', 'en/index.html']) {
  const p = path.join(R, f);
  let s = fs.readFileSync(p, 'utf8');
  if (s.indexOf('src-track.js') < 0) {
    s = s.replace('<script src="script.js" defer></script>', '<script src="assets/js/src-track.js" defer></script>\n<script src="script.js" defer></script>');
    fs.writeFileSync(p, s, 'utf8');
    console.log('added', f);
  } else console.log('already', f);
}
