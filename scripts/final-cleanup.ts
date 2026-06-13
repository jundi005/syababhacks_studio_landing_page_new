import fs from 'fs';

let content = fs.readFileSync('src/pages/Home.tsx', 'utf-8');

// Fix Business package button
content = content.replace(
  /className="relative z-10 w-full text-center py-3\.5 rounded-xl bg-white text-black font-bold transition-transform hover:scale-105 active:scale-95 shadow-\[0_0_20px_rgba\(78,222,163,0\.3\)\] mt-6"/,
  'className="relative z-10 w-full text-center py-3.5 rounded-xl bg-white text-black hover:bg-zinc-200 font-bold transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)] mt-6"'
);

// Fix Business package heading text (make it consistent with others)
content = content.replace(
  /<h3 className="font-display text-2xl font-bold text-white mb-2 pt-2 tracking-tight">Paket Business<\/h3>/,
  '<h3 className="font-display text-[24px] font-semibold text-white mb-2 tracking-tight">Paket Business</h3>'
);

// Fix remaining shadow-[0_0_20px_rgba(78,222,163,0.2)] on hover groups
content = content.replace(/group-hover:shadow-\[0_0_20px_rgba\(78,222,163,0\.2\)\]/g, 'group-hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]');

// Also remove text-gradient-primary if it's there
content = content.replace(/text-gradient-primary/g, '');

fs.writeFileSync('src/pages/Home.tsx', content);
console.log('done');
