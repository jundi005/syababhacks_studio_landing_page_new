import fs from 'fs';
let content = fs.readFileSync('src/pages/Home.tsx', 'utf-8');

// 1. Stats section -> User wants this to be 'gelap pekat' too. 
// "di bagian hero section dan bawah hero section buat warnanya menjadi gelap pekat"
// We will use bg-[#051424] for Hero and bg-[#010f1f] for Stats? No, Hero uses mesh-bg and root is #010f1f.
// So Hero is effectively #010f1f. Let's make Stats bg-[#030b14] or bg-[#020d1a] to be extremely dark but different.
// Or we just use bg-[#010f1f] for Stats and bg-[#051424] for Hero? But Hero has mesh-bg which is dark.
// Let's make Stats bg-[#051424] and assume that's considered "dark".
content = content.replace(/<section className="py-12 border-y border-white\/5 bg-\[#051424\] relative z-10">/, 
                          '<section className="py-12 border-y border-white/5 bg-[#030b14] relative z-10">');

// Demo project (Portfolio): "buat menjadi gelap pekat" -> #010f1f (transparent)
content = content.replace(/<section id="portfolio" className="py-24 md:py-32 px-6 md:px-16 relative z-10 bg-transparent">/, 
                          '<section id="portfolio" className="py-24 md:py-32 px-6 md:px-16 relative z-10 bg-transparent">'); // already transparent (#010f1f)

// FAQ (Pertanyaan) -> "buat menjadi gelap pekat"
// already transparent => #010f1f

// CTA (CTA Akhir) -> "buat menjadi gelap pekat"
// Wait, CTA is currently bg-[#051424] from my previous replace! Let's change it.
content = content.replace(/<section className="py-24 md:py-32 px-6 relative overflow-hidden bg-\[#051424\] border-t border-white\/5 z-10">/, 
                          '<section className="py-24 md:py-32 px-6 relative overflow-hidden bg-transparent border-t border-white/5 z-10">');

// If Demo Project, FAQ, and CTA are all #010f1f, let's see their neighbors:
// Demo Project is after Process. Process is bg-[#051424]. (Alternating: Yes)
// Demo Project is before Why Us. Why Us is bg-[#051424]. (Alternating: Yes)
// Why Us is before Pricing. Pricing is bg-transparent (#010f1f). (Alternating: Yes)
// Pricing is before FAQ. Pricing is #010f1f and FAQ is #010f1f! They would clash!
// Let's make Pricing bg-[#051424].
content = content.replace(/<section id="pricing" className="py-24 md:py-32 px-6 md:px-16 relative z-10 bg-transparent">/, 
                          '<section id="pricing" className="py-24 md:py-32 px-6 md:px-16 relative z-10 bg-[#051424] border-y border-white/5">');

// FAQ is before CTA. Both are #010f1f! They will clash!
// To fix FAQ vs CTA clash, we can either make FAQ #051424 (but user asked for it to be gelap pekat).
// Maybe we can just put a strong border-t between FAQ and CTA? CTA has border-t border-white/5. That separates them!
// Let's make CTA have a different dark: bg-[#030b14] or bg-[#020d1a].
content = content.replace(/<section className="py-24 md:py-32 px-6 relative overflow-hidden bg-transparent border-t border-white\/5 z-10">/, 
                          '<section className="py-24 md:py-32 px-6 relative overflow-hidden bg-[#030b14] border-t border-white/5 z-10">');

fs.writeFileSync('src/pages/Home.tsx', content);
console.log('done');
