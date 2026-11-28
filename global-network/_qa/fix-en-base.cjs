const fs=require('fs');
const f='C:/Users/bruce/Desktop/bruce/GTN-site/gtn-global-site-3.0/en/index.html';
let s=fs.readFileSync(f,'utf8');
const before=s;
s=s.replace(/<base href="\.\.\/">\s*\n?/,'');
s=s.replace(/(href|src)="((?!\.\.\/|\/|#|https?:|mailto:|tel:|data:|javascript:)[^"]+)"/g,(m,attr,url)=>{
  if(/^\{\{/.test(url)) return m;
  return attr+'="../'+url+'"';
});
fs.writeFileSync(f,s,'utf8');
console.log('changed:',before!==s);
console.log('base remains:',/<base /.test(s));
console.log('remaining relative:',(s.match(/(?:href|src)="(?!\.\.\/|\/|#|https?:|mailto:|tel:|data:|javascript:)[^"]+"/g)||[]).length);
