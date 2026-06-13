import fs from 'fs';

let content = fs.readFileSync('src/index.css', 'utf-8');

// Modernize the Glass Panel
content = content.replace(
  /\.glass-panel \{[\s\S]*?\}/,
  `.glass-panel {
    background: rgba(255, 255, 255, 0.02);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.05);
    transition: all 0.3s ease;
  }`
);

content = content.replace(
  /\.glass-panel:hover, \.group:hover \.glass-panel-hover \{[\s\S]*?\}/,
  `.glass-panel:hover, .group:hover .glass-panel-hover {
    border-color: rgba(255, 255, 255, 0.15);
    background: rgba(255, 255, 255, 0.03);
    transform: translateY(-2px);
    box-shadow: 0 10px 40px -10px rgba(0, 0, 0, 0.5);
  }`
);

// Modernize the Mesh BG to be extremely subtle radial gradient
content = content.replace(
  /\.mesh-bg \{[\s\S]*?\}/,
  `.mesh-bg {
    background: radial-gradient(circle at top, rgba(255, 255, 255, 0.03) 0%, transparent 60%), #01060e;
  }`
);

fs.writeFileSync('src/index.css', content);

let home = fs.readFileSync('src/pages/Home.tsx', 'utf-8');

// 1. Remove aggressive floating animations from text/cards/buttons
home = home.replace(/animate-float/g, ''); 
home = home.replace(/style=\{\{ animationDelay: '[^']+' \}\}/g, ''); 

// 2. Color Palette Cleanup
// Change the secondary muted text to zinc-400 for a cleaner tech look
home = home.replace(/text-\[#bbcabf\]/g, 'text-zinc-400');
// Change the primary text to pure white for crisp contrast
home = home.replace(/text-\[#d4e4fa\]/g, 'text-white');
// Tweak the primary button color to a highly visible, slightly richer green if brand, or a clean white
// Actually, let's keep the accent to `#4edea3` but we can remove it from borders of buttons.
// Let's refine the Hero
home = home.replace(/bg-\[#4edea3\]\/10 border border-\[#4edea3\]\/20/g, 'bg-white/5 border border-white/10');
home = home.replace(/text-\[#4edea3\] font-sans text-xs font-semibold uppercase tracking-widest/g, 'text-white font-sans text-xs font-semibold uppercase tracking-[0.2em]');

// Button Refinements
// "Konsultasi Gratis" primary buttons
home = home.replace(/bg-\[#4edea3\] text-\[#003824\](.*?)shadow-\[0_0_20px_rgba\(78,222,163,0\.3\)\]/g, 'bg-white text-black$1 shadow-[0_0_20px_rgba(255,255,255,0.1)]');
home = home.replace(/bg-\[#4edea3\] text-\[#002113\]/g, 'bg-white text-black');

// Section headers: "text-transparent bg-clip-text bg-gradient-to-r from-[#4edea3] to-[#6ffbbe]"
// Let's make it a subtle white gradient or crisp white
home = home.replace(/text-transparent bg-clip-text bg-gradient-to-r from-\[#4edea3\] to-\[#6ffbbe\]/g, 'text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60');
// Let's keep the accent text #4edea3 for some headers but remove the drop shadow
home = home.replace(/text-\[#4edea3\] mb-2 font-bold leading-\[1\.1\] tracking-\[-0\.04em\]/g, 'text-white mb-2 font-bold leading-[1.1] tracking-[-0.04em]');

// Stats component text
home = home.replace(/"font-display text-\[40px\] md:text-\[56px\] text-\[#4edea3\] mb-2/g, '"font-display text-[40px] md:text-[56px] text-white mb-2');

// Fix border colors
home = home.replace(/border-\[#3c4a42\]\/20/g, 'border-white/5');
home = home.replace(/border-\[#3c4a42\]\/30/g, 'border-white/5');
home = home.replace(/bg-\[#122131\]/g, 'bg-transparent');

// Subtle hover updates
home = home.replace(/hover:border-\[#4edea3\]\/50/g, 'hover:border-white/30');
home = home.replace(/hover:shadow-\[0_0_15px_rgba\(78,222,163,0\.5\)\]/g, 'hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]');
home = home.replace(/drop-shadow-\[0_0_10px_rgba\(78,222,163,0\.3\)\]/g, '');
home = home.replace(/drop-shadow-\[0_0_5px_rgba\(78,222,163,0\.3\)\]/g, '');
home = home.replace(/shadow-\[0_4px_30px_rgba\(78,222,163,0\.1\)\]/g, 'shadow-[0_4px_30px_rgba(0,0,0,0.1)]');
home = home.replace(/drop-shadow-\[0_0_8px_rgba\(78,222,163,0\.4\)\]/g, '');

// Process line
home = home.replace(/bg-gradient-to-r from-transparent via-\[#4edea3\]\/30 to-transparent/g, 'bg-gradient-to-r from-transparent via-white/10 to-transparent');

// Make the layout wider and more breathable
home = home.replace(/max-w-\[1280px\]/g, 'max-w-[1200px]');
home = home.replace(/max-w-\[1440px\]/g, 'max-w-[1200px]');
home = home.replace(/md:py-32/g, 'md:py-40');
home = home.replace(/py-24/g, 'py-32');

// Remove excessive colored visual dividers in the headers
home = home.replace(/<div className="w-24 h-1 bg-\[#4edea3\]([^"]*)rounded-full[^>]*><\/div>/g, '');

fs.writeFileSync('src/pages/Home.tsx', home);
console.log('done');
