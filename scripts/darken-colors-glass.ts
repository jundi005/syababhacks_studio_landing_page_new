import fs from 'fs';

let content = fs.readFileSync('src/index.css', 'utf-8');
content = content.replace(/rgba\(15, 23, 42, 0\.4\)/g, 'rgba(7, 18, 33, 0.4)');
fs.writeFileSync('src/index.css', content);

let home = fs.readFileSync('src/pages/Home.tsx', 'utf-8');
// any remaining #0f172a (tailwind slate-900)
home = home.replace(/#0f172a/g, '#071221');
// any remaining #0d1c2d
home = home.replace(/#0d1c2d/g, '#071221');
// any #051424
home = home.replace(/#051424/g, '#01060e');
// any #010f1f
home = home.replace(/#010f1f/g, '#01060e');

fs.writeFileSync('src/pages/Home.tsx', home);
console.log('done');
