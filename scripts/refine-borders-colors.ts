import fs from 'fs';

let content = fs.readFileSync('src/pages/Home.tsx', 'utf-8');

// Section Titles (h2): Make them very clean
content = content.replace(
  /h2 className="font-display text-4xl md:text-\[48px\] font-bold text-white mb-4 tracking-tight"/g,
  'h2 className="font-display text-[32px] md:text-[48px] font-bold text-white mb-4 tracking-tight leading-[1.1]"'
);

content = content.replace(
  /h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight text-white"/g,
  'h2 className="font-display text-[32px] md:text-[56px] font-bold mb-6 tracking-tight text-white leading-[1.1]"'
);

// "Cara Kami Bekerja" / Process section items
content = content.replace(
  /h3 className="font-display text-2xl font-bold text-white mb-3"/g,
  'h3 className="font-display text-[20px] font-semibold text-white mb-3 tracking-tight"'
);

content = content.replace(
  /h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-4 text-white"/g,
  'h3 className="font-display text-[24px] md:text-[32px] font-semibold tracking-tight mb-4 text-white"'
);

// Pricing packages title
content = content.replace(
  /h3 className="font-display text-2xl font-bold text-white mb-2 tracking-tight"/g,
  'h3 className="font-display text-[24px] font-semibold text-white mb-2 tracking-tight"'
);

// Make the text zinc-400 slightly more elegant leading
content = content.replace(
  /className="font-sans text-zinc-400 max-w-2xl font-light"/g,
  'className="font-sans text-lg text-zinc-400 max-w-2xl font-normal leading-relaxed"'
);

content = content.replace(
  /className="font-sans text-lg text-zinc-400 max-w-2xl mx-auto font-light"/g,
  'className="font-sans text-lg text-zinc-400 max-w-2xl mx-auto font-normal leading-relaxed"'
);

// Top border subtle color for cards
content = content.replace(/border-white\/5/g, 'border-white/[0.08]');
content = content.replace(/border-white\/10/g, 'border-white/[0.12]');

// The `bg-[#071221]` and `bg-[#01060e]` are our alternations. Let's make them even more "midnight monochromatic" 
// #000000 and #0a0a0a are the classic Vercel dark mode.
content = content.replace(/#01060e/g, '#000000');
content = content.replace(/#071221/g, '#0a0a0a'); // #0a0a0a or #050505

fs.writeFileSync('src/pages/Home.tsx', content);

// Update root mesh-bg colors
let css = fs.readFileSync('src/index.css', 'utf-8');
// remove the cyan completely from mesh-bg
css = css.replace(
  /background: radial-gradient\(circle at top, rgba\(255, 255, 255, 0\.03\) 0%, transparent 60%\), #000000;/,
  `background: radial-gradient(circle at top, rgba(255, 255, 255, 0.05) 0%, transparent 70%), #000000;`
);

css = css.replace(
  /background: rgba\(15, 23, 42, 0.5\); \/\* Deep Dark Blue \*\//,
  `background: rgba(10, 10, 10, 0.6); /* Translucent Black */`
);

fs.writeFileSync('src/index.css', css);

console.log('done');
