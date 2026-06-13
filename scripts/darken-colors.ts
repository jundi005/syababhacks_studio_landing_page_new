import fs from 'fs';
let content = fs.readFileSync('src/pages/Home.tsx', 'utf-8');

// The main sections in order:
// 1. Hero (relative pt-24)
// 2. Stats (py-12)
// 3. Problem/Cara Bekerja (py-24)
// 4. Services (id="services")
// 5. Pricing (id="pricing")
// 6. Process (id="process")
// 7. Portfolio (id="portfolio")
// 8. Why Us (id="why-us")
// 9. FAQ (id="faq")
// 10. CTA (CTA Section)
// 11. Footer

// We want to make them VERY dark but distinct.
// Let's use two distinct dark navy colors:
const DARK_1 = '#01060e'; // Almost black navy
const DARK_2 = '#071221'; // Deep navy surface
const DARK_3 = '#030b17'; // Mid deep navy

// 1. Hero: mesh-bg uses root CSS. We'll set root to DARK_1 in CSS.
// So Hero is basically DARK_1.
content = content.replace(/<div className="min-h-screen [^"]*">/, (match) => {
    return match.replace(/bg-\[#[0-9a-fA-F]+\]/, `bg-[${DARK_1}]`);
});

// 2. Stats
content = content.replace(/<section className="py-12 border-y[^"]*">/, (match) => {
    return match.replace(/bg-\[#[0-9a-fA-F]+\]/, `bg-[${DARK_2}]`);
});

// 3. Problem
content = content.replace(/<section className="py-24 px-6 md:px-16 relative z-10 [^"]*">/, (match) => {
    return match.replace(/bg-(?:transparent|\[#[0-9a-fA-F]+\])/, `bg-[${DARK_1}]`);
});

// 4. Services
content = content.replace(/<section id="services"[^>]*>/, (match) => {
    return match.replace(/bg-(?:transparent|\[#[0-9a-fA-F]+\])/, `bg-[${DARK_2}]`);
});

// 5. Pricing
content = content.replace(/<section id="pricing"[^>]*>/, (match) => {
    return match.replace(/bg-(?:transparent|\[#[0-9a-fA-F]+\])/, `bg-[${DARK_1}]`);
});

// 6. Process
content = content.replace(/<section className="py-24 md:py-32 px-6 md:px-16 border-y[^>]*id="process">/, (match) => {
    return match.replace(/bg-(?:transparent|\[#[0-9a-fA-F]+\])/, `bg-[${DARK_2}]`);
});

// 7. Portfolio
content = content.replace(/<section id="portfolio"[^>]*>/, (match) => {
    return match.replace(/bg-(?:transparent|\[#[0-9a-fA-F]+\])/, `bg-[${DARK_1}]`);
});

// 8. Why Us
content = content.replace(/<section id="why-us"[^>]*>/, (match) => {
    return match.replace(/bg-(?:transparent|\[#[0-9a-fA-F]+\])/, `bg-[${DARK_2}]`);
});

// 9. FAQ
content = content.replace(/<section id="faq"[^>]*>/, (match) => {
    return match.replace(/bg-(?:transparent|\[#[0-9a-fA-F]+\])/, `bg-[${DARK_1}]`);
});

// 10. CTA
content = content.replace(/<section className="py-24 md:py-32 px-6 relative overflow-hidden[^>]*>/, (match) => {
    return match.replace(/bg-(?:transparent|\[#[0-9a-fA-F]+\])/, `bg-[${DARK_2}]`);
});

// 11. Footer
content = content.replace(/<footer className="w-full pt-20 pb-8[^>]*>/, (match) => {
    return match.replace(/bg-(?:transparent|\[#[0-9a-fA-F]+\])/, `bg-[${DARK_1}]`);
});

fs.writeFileSync('src/pages/Home.tsx', content);

let indexContent = fs.readFileSync('src/index.css', 'utf-8');
// Update mesh-bg to use DARK_1
indexContent = indexContent.replace(/rgba\(1,15,31,1\)/g, 'rgba(1,6,14,1)'); 
indexContent = indexContent.replace(/rgba\(3,8,18,1\)/g, 'rgba(1,6,14,1)'); 
fs.writeFileSync('src/index.css', indexContent);

console.log('done');
