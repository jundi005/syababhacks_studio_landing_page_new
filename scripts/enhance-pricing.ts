import fs from 'fs';

let content = fs.readFileSync('src/pages/Home.tsx', 'utf-8');

// First make sure CheckCircle2 is imported
if (!content.includes('CheckCircle2')) {
  // If we already import from lucide-react, add CheckCircle2
  content = content.replace(
    /import \{([^}]+)\} from 'lucide-react';/,
    (match, imports) => {
      if (imports.includes('CheckCircle2')) return match;
      return `import {${imports}, CheckCircle2} from 'lucide-react';`;
    }
  );
}

// Replace the Starter div
content = content.replace(
  /<p className="font-sans text-zinc-400 text-base mb-6 leading-relaxed">\s*Cocok untuk landing page sederhana, profil usaha, atau undangan digital\.\s*<\/p>/,
  `<p className="font-sans text-zinc-400 text-base mb-6 leading-relaxed border-b border-white/[0.08] pb-6">
    Cocok untuk landing page sederhana, profil usaha, atau undangan digital.
  </p>
  <ul className="flex flex-col gap-4 mb-8 flex-1">
    {['1 Halaman Landing Page', 'Desain Template Premium', 'Responsif (Mobile & Desktop)', 'Revisi Minor 1x', 'Selesai dalam 3 Hari'].map((feat, i) => (
      <li key={i} className="flex items-start gap-3 text-zinc-300 text-sm">
        <CheckCircle2 className="w-4 h-4 text-[#4edea3] mt-0.5 shrink-0" />
        <span className="leading-tight">{feat}</span>
      </li>
    ))}
  </ul>`
);

// Replace the Business div
content = content.replace(
  /<p className="font-sans text-white text-base mb-6 leading-relaxed font-light">\s*Untuk UMKM yang butuh katalog, testimoni, tombol WhatsApp, dan desain lebih rapi dengan akses Admin\.\s*<\/p>/,
  `<p className="font-sans text-white text-base mb-6 leading-relaxed font-light border-b border-white/[0.15] pb-6">
    Untuk UMKM yang butuh katalog, testimoni, tombol WhatsApp, dan desain lebih rapi dengan akses Admin.
  </p>
  <ul className="flex flex-col gap-4 mb-8 flex-1">
    {['Up to 5 Halaman', 'Kustom Desain Lengkap', 'Katalog / Sistem Order (WA)', 'Akses Admin Panel', 'Selesai dalam 7 Hari'].map((feat, i) => (
      <li key={i} className="flex items-start gap-3 text-white text-sm">
        <CheckCircle2 className="w-4 h-4 text-[#002022] bg-[#4edea3] rounded-full p-0.5 shrink-0 mt-0.5" />
        <span className="leading-tight">{feat}</span>
      </li>
    ))}
  </ul>`
);

// Replace the Custom div
content = content.replace(
  /<p className="font-sans text-zinc-400 text-base mb-6 leading-relaxed">\s*Untuk sistem web kompleks, dashboard bisnis, absensi, SaaS sederhana, dan fitur khusus lainnya\.\s*<\/p>/,
  `<p className="font-sans text-zinc-400 text-base mb-6 leading-relaxed border-b border-white/[0.08] pb-6">
    Untuk sistem web kompleks, dashboard bisnis, absensi, SaaS sederhana, dan fitur khusus lainnya.
  </p>
  <ul className="flex flex-col gap-4 mb-8 flex-1">
    {['Fitur Sesuai Request', 'Sistem Database & Auth', 'Dashboard Analitik', 'Integrasi API External', 'Dukungan Teknis Prioritas'].map((feat, i) => (
      <li key={i} className="flex items-start gap-3 text-zinc-300 text-sm">
        <CheckCircle2 className="w-4 h-4 text-[#4edea3] mt-0.5 shrink-0" />
        <span className="leading-tight">{feat}</span>
      </li>
    ))}
  </ul>`
);

fs.writeFileSync('src/pages/Home.tsx', content);
console.log('done');
