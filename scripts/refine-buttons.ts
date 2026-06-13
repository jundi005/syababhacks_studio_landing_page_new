import fs from 'fs';

let theme = fs.readFileSync('src/pages/Home.tsx', 'utf-8');

// The main CTA in packages is "Pilih Business", it has: bg-[#4edea3] text-[#002113] hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(78,222,163,0.3)]
theme = theme.replace(
  /className="relative z-10 w-full text-center py-3\.5 rounded-xl bg-\[#4edea3\] text-\[#002113\] font-bold transition-transform hover:scale-105 active:scale-95 shadow-\[0_0_20px_rgba\(78,222,163,0\.3\)\] mt-6"/,
  'className="relative z-10 w-full text-center py-3.5 rounded-xl bg-white text-black hover:bg-zinc-200 font-bold transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)] mt-6"'
);

// We replace hover:opacity-80 on the top CTA
theme = theme.replace(
  /hover:opacity-80 transition-all duration-300 active:scale-95 flex items-center justify-center gap-2(\s*)shadow-\[0_0_20px_rgba\(255,255,255,0.1\)\]/,
  'hover:bg-zinc-200 transition-colors duration-300 flex items-center justify-center gap-2$1shadow-[0_0_20px_rgba(255,255,255,0.1)]'
);

// We should fix the "Tertarik" button in services to be more elegant
// Currently:
// bg-white/5 text-white font-sans px-6 py-3 rounded-xl font-medium hover:bg-white/10 hover:border-white/30 hover:shadow-[0_0_20px_rgba(78,222,163,0.4)] border border-white/10 transition-all duration-300
theme = theme.replace(
  /bg-white\/5 text-white font-sans px-6 py-3 rounded-xl font-medium hover:bg-white\/10 hover:border-white\/30 hover:shadow-\[0_0_20px_rgba\(78,222,163,0\.4\)\] border border-white\/10 transition-all duration-300/,
  'bg-transparent text-zinc-300 hover:text-white font-sans px-6 py-3 rounded-xl font-medium hover:bg-white/5 hover:border-white/20 border border-white/10 transition-colors duration-300'
);

// Change the footer links "text-zinc-400 font-sans text-[#bbcabf]..."
theme = theme.replace(
  /className="font-sans text-zinc-400 hover:text-\[#4edea3\] transition-colors flex items-center gap-3 text-base font-normal w-fit group"/g,
  'className="font-sans text-zinc-400 hover:text-white transition-colors flex items-center gap-3 text-base font-normal w-fit group"'
);

theme = theme.replace(
  /className="hover:text-\[#4edea3\] transition-colors"/g,
  'className="hover:text-white transition-colors"'
);

// Mobile menu
theme = theme.replace(
  /hover:text-\[#4edea3\]/g,
  'hover:text-white'
);

// Desktop nav
theme = theme.replace(
  /className="hover:text-white hover:bg-white\/5 px-4 py-2 rounded-lg transition-all duration-300"/g,
  'className="hover:text-white text-zinc-400 font-medium px-4 py-2 rounded-lg transition-colors duration-300"'
);

// Update nav active/inactive links
theme = theme.replace(
  /className="hidden md:flex items-center gap-8 text-\[16px\] font-sans text-zinc-400"/,
  'className="hidden md:flex items-center gap-2 text-[15px] font-sans"'
);

// Remove the `mt-6` from buttons that don't need it if flex-col takes care of it, but it's fine.

// Bottom CTA text colors
theme = theme.replace(
  /text-\[#d4e4fa\]/g,
  'text-white'
);

theme = theme.replace(
  /Siap Mewujudkan <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white\/60">Visi Digital Anda\?<\/span>/,
  'Siap Mewujudkan <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">Visi Digital Anda?</span>'
);

// Main CTA section button
theme = theme.replace(
  /className="inline-flex px-8 py-4 rounded-full bg-white text-black font-bold items-center justify-center gap-3 transition-all hover:scale-105 shadow-\[0_0_30px_rgba\(78,222,163,0\.4\)\] text-sm md:text-base relative z-10"/,
  'className="inline-flex px-8 py-4 rounded-full bg-white text-black hover:bg-zinc-200 font-bold items-center justify-center gap-3 transition-colors text-sm md:text-base relative z-10"'
);

fs.writeFileSync('src/pages/Home.tsx', theme);
console.log('done');
