const fs = require('fs'), path = require('path');
const R = process.cwd();
const p = path.join(R, 'global-network/en/index.html');
let s = fs.readFileSync(p, 'utf8');
const fixes = [
  ['"../07-research/matrix/', '"../../07-research/matrix/'],
  ['"../06-engage/self-test/', '"../../06-engage/self-test/'],
  ['"../02-projects/project/', '"../../02-projects/project/'],
  ['"../data/filters.js', '"../../data/filters.js'],
  ['"../data/products.js', '"../../data/products.js'],
  ['"../data/calendar.js', '"../../data/calendar.js'],
  ['"../data/index.js', '"../../data/index.js'],
  ['"../data/map.js', '"../../data/map.js'],
  ['"../data/matrix.js', '"../../data/matrix.js']
];
for (const [a, b] of fixes) s = s.split(a).join(b);
fs.writeFileSync(p, s, 'utf8');
console.log('GN en paths corrected to ../../');
