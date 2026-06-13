import fs from 'fs';
let content = fs.readFileSync('src/pages/Home.tsx', 'utf-8');

// 1. Stats section
content = content.replace(/<section className="py-12 border-t border-\[#3c4a42\]\/10 bg-\[#0d1c2d\]\/30 backdrop-blur-sm relative z-10">/g, '<section className="py-12 border-y border-white/5 bg-[#051424] relative z-10">');

// 2. Problem section
content = content.replace(/<section className="py-24 px-6 md:px-16 relative z-10 bg-\[#010f1f\] border-t border-white\/5">/g, '<section className="py-24 px-6 md:px-16 relative z-10 bg-transparent">');

// 3. Services 
content = content.replace(/<section id="services" className="py-32 px-6 md:px-16 relative z-10 bg-\[#051424\] border-t border-white\/5">/g, '<section id="services" className="py-32 px-6 md:px-16 relative z-10 bg-[#051424] border-y border-white/5">');

// 4. Pricing
content = content.replace(/<section id="pricing" className="py-24 md:py-32 px-6 md:px-16 relative z-10 bg-\[#010f1f\] border-y border-white\/5">/g, '<section id="pricing" className="py-24 md:py-32 px-6 md:px-16 relative z-10 bg-transparent">');

// 5. Process
content = content.replace(/<section className="py-24 md:py-32 px-6 md:px-16 border-t border-white\/5 bg-\[#051424\] relative z-10" id="process">/g, '<section className="py-24 md:py-32 px-6 md:px-16 border-y border-white/5 bg-[#051424] relative z-10" id="process">');

// 6. Portfolio
content = content.replace(/<section id="portfolio" className="py-24 md:py-32 px-6 md:px-16 relative z-10 bg-\[#010f1f\]">/g, '<section id="portfolio" className="py-24 md:py-32 px-6 md:px-16 relative z-10 bg-transparent">');

// 7. Why Us
content = content.replace(/<section id="why-us" className="py-24 md:py-32 px-6 md:px-16 bg-\[#010f1f\] border-y border-white\/5 relative z-10">/g, '<section id="why-us" className="py-24 md:py-32 px-6 md:px-16 bg-[#051424] border-y border-white/5 relative z-10">');

// 8. FAQ
content = content.replace(/<section id="faq" className="py-24 md:py-32 px-6 md:px-16 bg-\[#010f1f\] relative z-10">/g, '<section id="faq" className="py-24 md:py-32 px-6 md:px-16 bg-transparent relative z-10">');

// 9. CTA
content = content.replace(/<section className="py-24 md:py-32 px-6 relative overflow-hidden bg-\[#010f1f\] border-t border-white\/5 z-10">/g, '<section className="py-24 md:py-32 px-6 relative overflow-hidden bg-[#051424] border-t border-white/5 z-10">');

// 10. Footer 
content = content.replace(/<footer className="w-full pt-20 pb-8 bg-\[#010f1f\] border-t border-\[#3c4a42\]\/20 relative z-10">/g, '<footer className="w-full pt-20 pb-8 bg-[#010f1f] border-t border-white/10 relative z-10">');

fs.writeFileSync('src/pages/Home.tsx', content);
console.log('done');
