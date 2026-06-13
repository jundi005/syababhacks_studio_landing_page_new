import fs from 'fs';
let content = fs.readFileSync('src/pages/Home.tsx', 'utf-8');
content = content.replace(/#131314/gi, '#051424');
fs.writeFileSync('src/pages/Home.tsx', content);
console.log('done');
