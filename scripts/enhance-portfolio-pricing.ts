import fs from 'fs';

let content = fs.readFileSync('src/pages/Home.tsx', 'utf-8');

// 1. PROJECT CARDS (PORTFOLIO)
// Update the grid container to ensure it aligns nicely
content = content.replace(
  /<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">/,
  '<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">'
);

// We need to inject `isLarge` logic into ProjectCard. Let's find ProjectCard definition:
// `function ProjectCard({ item, index, onOpenLightbox }: { key?: React.Key, item: any, index: number, onOpenLightbox: (item: any, index: number) => void }) {`
// Inside ProjectCard, we add `const isLarge = index % 4 === 0 || index % 4 === 3;` before the return statement.
content = content.replace(
  /const handleClick = \(e: React.MouseEvent\) => \{[\s\S]*?^  \};/m,
  (match) => {
    return `${match}\n\n  const isLarge = index % 4 === 0 || index % 4 === 3;`;
  }
);

// Update ProjectCard wrapper class
content = content.replace(
  /className=\{`rounded-\[2rem\] overflow-hidden relative group border border-white\/\[0\.12\] cursor-pointer bg-\[#050505\] shadow-xl min-h-\[350px\] md:min-h-\[450px\] flex flex-col`\}/,
  'className={`rounded-[2rem] overflow-hidden relative group border border-white/[0.12] cursor-pointer bg-[#050505] shadow-xl flex flex-col aspect-[4/3] ${isLarge ? "md:col-span-2 md:aspect-[16/9]" : "md:col-span-1 md:aspect-[4/3]"}`}'
);

// 2. PRICING ENHANCEMENTS
// Let's make pricing even more professional and elegant.
// Make "Paket Starter", "Paket Business", "Paket Custom" look more distinct.
content = content.replace(
  /className="font-display text-\[24px\] font-semibold text-white mb-2 tracking-tight">Paket Starter<\/h3>/,
  'className="font-display text-[22px] font-semibold text-white mb-1 tracking-tight">Starter</h3>\n<p className="font-sans text-sm text-[#4edea3] font-medium tracking-wide mb-4">ESENSIAL</p>'
);

content = content.replace(
  /className="font-display text-\[24px\] font-semibold text-white mb-2 tracking-tight">Paket Business<\/h3>/,
  'className="font-display text-[22px] font-semibold text-white mb-1 tracking-tight">Business</h3>\n<p className="font-sans text-sm text-[#4edea3] font-medium tracking-wide mb-4">PROFESIONAL</p>'
);

content = content.replace(
  /className="font-display text-\[24px\] font-semibold text-white mb-2 tracking-tight">Paket Custom<\/h3>/,
  'className="font-display text-[22px] font-semibold text-white mb-1 tracking-tight">Custom</h3>\n<p className="font-sans text-sm text-[#4edea3] font-medium tracking-wide mb-4">KORPORAT & SAAS</p>'
);

// Adjust pricing price formatting
content = content.replace(
  /<div className="font-display text-\[32px\] font-bold text-white mb-6 flex items-end gap-1">/,
  '<div className="font-display text-[40px] font-bold text-white mb-6 flex items-end gap-1 tracking-tight">'
);
content = content.replace(
  /<div className="font-display text-\[32px\] font-bold text-\[#4edea3\] mb-6 flex items-end gap-1  ">/,
  '<div className="font-display text-[40px] font-bold text-white mb-6 flex items-end gap-1 tracking-tight">'
);
content = content.replace(
  /<div className="font-display text-\[32px\] font-bold text-white mb-6 flex items-end gap-1 tracking-tight">/,
  '<div className="font-display text-[40px] font-bold text-white mb-6 flex items-end gap-1 tracking-tight">'
);

// Add elegant borders between cards 
// And remove `glass-panel` which is a bit generic. Let's use `bg-[#030812]` instead.
content = content.replace(/className="glass-panel rounded-2xl p-8/g, 'className="bg-[#050505] border border-white/[0.08] hover:border-white/[0.2] transition-colors duration-300 rounded-[2rem] p-8 md:p-10');
content = content.replace(/className="glass-panel border-\[#4edea3\]\/30 rounded-2xl p-8/g, 'style={{ background: "linear-gradient(180deg, #0a111a 0%, #050505 100%)" }} className="border border-[#4edea3]/40 shadow-[0_0_40px_rgba(78,222,163,0.15)] rounded-[2rem] p-8 md:p-10');

// Make features lists more neat
content = content.replace(/<li key=\{i\} className="flex items-start gap-3 text-zinc-300 text-sm">/g, '<li key={i} className="flex items-start gap-3 text-zinc-400 text-[15px] hover:text-zinc-200 transition-colors">');
content = content.replace(/<li key=\{i\} className="flex items-start gap-3 text-white text-sm">/g, '<li key={i} className="flex items-start gap-3 text-zinc-300 text-[15px] hover:text-white transition-colors">');

// Pricing buttons
content = content.replace(/className="w-full text-center py-3\.5 rounded-xl bg-white\/5 hover:bg-white\/10 text-white font-medium transition-colors border border-white\/\[0\.12\] mt-6"/g, 'className="w-full text-center py-4 rounded-[14px] bg-transparent hover:bg-white/5 text-white font-semibold transition-all border border-white/20 hover:border-white/40 mt-8"');
content = content.replace(/className="relative z-10 w-full text-center py-3\.5 rounded-xl bg-white text-black hover:bg-zinc-200 font-bold transition-colors shadow-\[0_0_20px_rgba\(255,255,255,0\.1\)\] mt-6"/g, 'className="relative z-10 w-full text-center py-4 rounded-[14px] bg-white text-black hover:bg-zinc-200 font-bold transition-all shadow-[0_4px_20px_rgba(255,255,255,0.2)] hover:shadow-[0_4px_30px_rgba(255,255,255,0.3)] mt-8"');

fs.writeFileSync('src/pages/Home.tsx', content);
console.log('done');
