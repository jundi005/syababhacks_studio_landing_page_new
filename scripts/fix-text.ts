import fs from 'fs';
let content = fs.readFileSync('src/pages/Home.tsx', 'utf-8');
content = content.replace(/ \!text-\[#002113\]/g, '');
fs.writeFileSync('src/pages/Home.tsx', content);
console.log('done');
