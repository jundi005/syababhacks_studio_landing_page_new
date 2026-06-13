import fs from 'fs';
let content = fs.readFileSync('src/pages/Home.tsx', 'utf-8');

// replace bg-transparent on exact sections.
content = content.replace(/<section id="portfolio" className="py-24 md:py-32 px-6 md:px-16 relative z-10 bg-transparent">/, '<section id="portfolio" className="py-24 md:py-32 px-6 md:px-16 relative z-10 bg-[#010f1f]">');
content = content.replace(/<section id="faq" className="py-24 md:py-32 px-6 md:px-16 bg-transparent relative z-10">/, '<section id="faq" className="py-24 md:py-32 px-6 md:px-16 bg-[#010f1f] relative z-10">');
content = content.replace(/<section className="py-24 md:py-32 px-6 relative overflow-hidden bg-transparent z-10">/, '<section className="py-24 md:py-32 px-6 relative overflow-hidden bg-[#010f1f] border-t border-white/5 z-10">');

// also replace others that might be transparent? "semua section..."
// Let's also update the "problem" / features...
content = content.replace(/<section className="py-24 px-6 md:px-16 relative z-10 bg-transparent">/, '<section className="py-24 px-6 md:px-16 relative z-10 bg-[#010f1f] border-t border-white/5">');
content = content.replace(/<section id="services" className="py-32 px-6 md:px-16 relative z-10 bg-transparent">/, '<section id="services" className="py-32 px-6 md:px-16 relative z-10 bg-[#051424] border-t border-white/5">');

content = content.replace(/bg-\[#051424\]\/50/g, 'bg-[#010f1f]'); // pricing and why-us changing to solid dark too

fs.writeFileSync('src/pages/Home.tsx', content);
console.log('done');
