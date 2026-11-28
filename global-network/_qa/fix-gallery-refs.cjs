const fs = require('fs'), path = require('path');
const R = process.cwd();
for (const f of ['index.html', 'en/index.html']) {
  const p = path.join(R, f);
  let s = fs.readFileSync(p, 'utf8');
  for (const n of ['main', 'a', 'b', 'c']) {
    s = s.split('04-brand/gallery/gallery-' + n + '.webp').join('04-brand/gallery/gallery-' + n + '.svg');
  }
  s = s.replace(/<video class="v" src="04-brand\/gallery\/gallery-video\.mp4"([^>]*)>/,
    '<video class="v" poster="04-brand/gallery/gallery-b.svg"$1>');
  fs.writeFileSync(p, s, 'utf8');
  console.log('gallery refs fixed', f);
}
