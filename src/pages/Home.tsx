import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Image as ImageIcon, 
  Briefcase, 
  Heart, 
  Zap, 
  Settings, 
  Infinity as InfinityIcon, 
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  CheckCircle2,
  Smartphone,
  Globe,
  Video,
  Users,
  LayoutDashboard,
  ArrowRight,
  HeartHandshake,
  Instagram,
  Phone,
  MapPin
} from 'lucide-react';
import { usePortfolio } from '../hooks/usePortfolio';
import { useServices } from '../hooks/useServices';

const WHATSAPP_NUMBER = "6282134342089"; // Replace with actual number
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Halo%20Syababhacks%20Studio,%20saya%20ingin%20konsultasi%20pembuatan%20website.`;
const LOGO_URL = "https://i.ibb.co.com/DfzG89Kc/syababhacks-transparent-logo-3.png";

const renderIcon = (name: string, className: string) => {
  const icons: Record<string, any> = {
    LayoutDashboard, Settings, Smartphone, Globe, Users, CheckCircle2, Video, ImageIcon, Briefcase, Heart, Zap, InfinityIcon, HeartHandshake
  };
  const IconComponent = icons[name] || Settings;
  return <IconComponent className={className} />;
};

const getThemeClasses = (color: string) => {
  const themes: Record<string, { icon: string, button: string, shadow: string, text: string }> = {
    cyan: { icon: 'text-[#00F0FF]', button: 'bg-[#00F0FF]/15 hover:bg-[#00F0FF]/25 border border-[#00F0FF]/30 hover:shadow-[0_0_20px_rgba(0,240,255,0.4)]', shadow: 'shadow-[0_0_30px_-5px_rgba(0,240,255,0.15)]', text: 'text-[#00F0FF]' },
    pink: { icon: 'text-[#BC13FE]', button: 'bg-[#BC13FE]/15 hover:bg-[#BC13FE]/25 border border-[#BC13FE]/30 hover:shadow-[0_0_20px_rgba(188,19,254,0.4)]', shadow: 'shadow-[0_0_30px_-5px_rgba(188,19,254,0.15)]', text: 'text-[#BC13FE]' },
    emerald: { icon: 'text-[#00F0FF]', button: 'bg-[#00F0FF]/15 hover:bg-[#00F0FF]/25 border border-[#00F0FF]/30 hover:shadow-[0_0_20px_rgba(0,240,255,0.4)]', shadow: 'shadow-[0_0_30px_-5px_rgba(0,240,255,0.15)]', text: 'text-[#00F0FF]' },
    amber: { icon: 'text-[#BC13FE]', button: 'bg-[#BC13FE]/15 hover:bg-[#BC13FE]/25 border border-[#BC13FE]/30 hover:shadow-[0_0_20px_rgba(188,19,254,0.4)]', shadow: 'shadow-[0_0_30px_-5px_rgba(188,19,254,0.15)]', text: 'text-[#BC13FE]' },
    blue: { icon: 'text-[#00F0FF]', button: 'bg-[#00F0FF]/15 hover:bg-[#00F0FF]/25 border border-[#00F0FF]/30 hover:shadow-[0_0_20px_rgba(0,240,255,0.4)]', shadow: 'shadow-[0_0_30px_-5px_rgba(0,240,255,0.15)]', text: 'text-[#00F0FF]' },
    purple: { icon: 'text-[#BC13FE]', button: 'bg-[#BC13FE]/15 hover:bg-[#BC13FE]/25 border border-[#BC13FE]/30 hover:shadow-[0_0_20px_rgba(188,19,254,0.4)]', shadow: 'shadow-[0_0_30px_-5px_rgba(188,19,254,0.15)]', text: 'text-[#BC13FE]' },
  };
  return themes[color] || themes.cyan;
};

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
    </svg>
  );
}

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lightboxData, setLightboxData] = useState<{ item: any, initialIndex: number } | null>(null);
  const { items: portfolioItems, loading: portfolioLoading, resetToDefault: seedPortfolio } = usePortfolio();
  const { items: servicesItems, loading: servicesLoading, resetToDefault: seedServices } = useServices();

  useEffect(() => {
    if (!servicesLoading && servicesItems.length === 0) {
      seedServices();
    }
  }, [servicesLoading, servicesItems.length, seedServices]);

  useEffect(() => {
    if (!portfolioLoading && portfolioItems.length === 0) {
      seedPortfolio();
    }
  }, [portfolioLoading, portfolioItems.length, seedPortfolio]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#01030d] text-[#e5e2e3] font-sans selection:bg-[#00F0FF]/30 selection:text-[#00F0FF] relative overflow-hidden mesh-bg">
      {/* Glowing Background Orbs (Global Depth) */}
      <div className="fixed top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-[#00F0FF]/10 blur-[120px] rounded-full pointer-events-none z-0 animate-float"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-[#BC13FE]/10 blur-[120px] rounded-full pointer-events-none z-0 animate-float" style={{ animationDelay: '-4s' }}></div>

      <div className="relative z-10">
        {/* Navigation */}
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#01030d]/80 backdrop-blur-2xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,240,255,0.1)] py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-[1440px] mx-auto px-6 md:px-16 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <img src={LOGO_URL} alt="Syababhacks Studio" className="h-10 w-auto object-contain drop-shadow-[0_0_10px_rgba(0,240,255,0.5)] group-hover:scale-110 transition-transform duration-300" referrerPolicy="no-referrer" />
            <span className="font-display text-xl font-bold tracking-tighter text-[#e5e2e3] hidden sm:block group-hover:text-[#00F0FF] transition-colors">SyababHacks</span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-[16px] font-sans text-[#b9cacb]">
            <a href="#services" className="hover:text-[#00F0FF] hover:bg-white/5 px-4 py-2 rounded-lg transition-all duration-300">Layanan</a>
            <a href="#portfolio" className="hover:text-[#00F0FF] hover:bg-white/5 px-4 py-2 rounded-lg transition-all duration-300">Portofolio</a>
            <a href="#pricing" className="hover:text-[#00F0FF] hover:bg-white/5 px-4 py-2 rounded-lg transition-all duration-300">Paket Harga</a>
            <a href="#why-us" className="hover:text-[#00F0FF] hover:bg-white/5 px-4 py-2 rounded-lg transition-all duration-300">Keunggulan</a>
          </div>

          <a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex bg-gradient-primary text-white font-sans px-6 py-2.5 rounded-full font-medium hover:shadow-[0_0_20px_rgba(0,240,255,0.6)] transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Konsultasi Sekarang
          </a>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-[#b9cacb] hover:text-[#00F0FF]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[#01030d]/95 backdrop-blur-xl pt-24 px-6 md:hidden flex flex-col gap-6"
          >
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-[#b9cacb] hover:text-[#00F0FF]">Layanan</a>
            <a href="#portfolio" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-[#b9cacb] hover:text-[#00F0FF]">Portofolio</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-[#b9cacb] hover:text-[#00F0FF]">Paket Harga</a>
            <a href="#why-us" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-[#b9cacb] hover:text-[#00F0FF]">Keunggulan</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-[#b9cacb] hover:text-[#00F0FF]">FAQ</a>
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 px-6 py-3.5 rounded-full bg-gradient-primary text-white flex items-center justify-center gap-2 font-bold text-base shadow-[0_0_20px_rgba(0,240,255,0.4)]"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Konsultasi via WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 px-6 md:px-16 overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#131314]/40 via-transparent to-[#131314]" />
        </div>
        
        <div className="max-w-[1440px] mx-auto text-center relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-[#00F0FF]/30 bg-[#00F0FF]/5 backdrop-blur-md animate-float shadow-[0_0_15px_rgba(0,240,255,0.2)]" style={{ animationDelay: '-2s' }}>
              <span className="font-mono text-xs text-[#00F0FF] tracking-widest uppercase">SyababHacks Studio</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[72px] font-bold tracking-tighter mb-6 leading-tight text-[#e5e2e3] drop-shadow-2xl animate-float">
              Jasa Pembuatan Website <br className="hidden md:block"/>
              <span className="text-gradient-primary">UMKM & Digital</span>
            </h1>
            <p className="font-sans text-[18px] text-[#b9cacb] mb-12 max-w-2xl mx-auto leading-relaxed animate-float" style={{ animationDelay: '-1s' }}>
              Kami bantu Anda membuat landing page, website undangan, katalog produk, dan sistem sederhana yang modern, cepat, dan siap dipakai untuk promosi.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full animate-float" style={{ animationDelay: '-3s' }}>
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-gradient-primary text-white font-sans px-8 py-4 rounded-full font-bold hover:shadow-[0_0_30px_rgba(188,19,254,0.7)] transition-all duration-300 hover:scale-110 flex items-center justify-center gap-2"
              >
                <WhatsAppIcon className="w-5 h-5 flex-shrink-0" />
                Konsultasi Gratis via WhatsApp
              </a>
              <a 
                href="#pricing"
                className="glass-panel text-[#e5e2e3] font-sans px-8 py-4 rounded-full font-medium hover:bg-white/[0.08] hover:border-[#00F0FF]/50 hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all duration-300 w-full sm:w-auto flex items-center justify-center gap-2"
              >
                Lihat Paket Website
                <ArrowRight className="w-4 h-4 text-[#8a999a]" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 px-6 md:px-16 relative z-10 bg-transparent">
        <div className="max-w-4xl mx-auto text-center glass-panel rounded-3xl p-8 md:p-12 hover:bg-white/[0.04]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-2xl md:text-[32px] font-bold mb-6 text-[#e5e2e3] leading-snug tracking-tight">
              Masih promosi hanya lewat status dan chat?
            </h2>
            <p className="font-sans text-lg md:text-xl text-[#00F0FF] mb-10 max-w-2xl mx-auto font-medium leading-relaxed">
              Calon pembeli sering butuh informasi yang rapi sebelum percaya.
            </p>
            <div className="relative inline-block text-left p-6 md:p-8 rounded-2xl bg-gradient-to-br from-[#00F0FF]/10 to-[#BC13FE]/10 border border-[#00F0FF]/20 shadow-[0_0_20px_rgba(188,19,254,0.1)]">
              <p className="font-sans text-base md:text-lg text-[#e5e2e3] font-light leading-relaxed">
                Dengan website sendiri, Anda bisa menampilkan produk, harga, testimoni, profil brand, tombol WhatsApp, dan katalog dalam satu halaman yang mudah dibagikan.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 md:px-16 relative z-10 bg-transparent">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-16">
            <h2 className="font-display text-4xl md:text-[48px] font-bold text-[#e5e2e3] mb-4 tracking-tight">Layanan Kami</h2>
            <div className="w-24 h-1 bg-gradient-primary rounded-full mb-6"></div>
            <p className="font-sans text-lg text-[#b9cacb] max-w-2xl font-light">Solusi digital yang dirancang khusus untuk memenuhi kebutuhan profesional dan personal Anda dengan standar kualitas tinggi.</p>
          </div>

          {servicesLoading ? (
            <div className="text-center py-12 text-[#00F0FF]">
              <div className="w-8 h-8 rounded-full border-2 border-[#00F0FF] border-t-transparent animate-spin mx-auto mb-4"></div>
              <p className="font-sans">Memuat layanan...</p>
            </div>
          ) : servicesItems.length === 0 ? (
            <div className="text-center py-12 text-[#8a999a] font-sans">
              <p>Belum ada layanan yang ditambahkan.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {servicesItems.map((service, idx) => {
                const theme = getThemeClasses(service.themeColor);
                return (
                  <motion.div 
                    key={service.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ delay: idx * 0.1 }}
                    className="glass-panel overflow-hidden group flex flex-col rounded-2xl transform perspective-1000 relative"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-[50px] rounded-full transition-colors group-hover:bg-[#00F0FF]/20" />
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-20 group-hover:opacity-40"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1B] via-[#1A1A1B]/80 to-transparent"></div>
                    
                    <div className="relative z-10 p-8 flex flex-col h-full justify-end">
                      <h3 className="font-display text-2xl md:text-[32px] font-bold mb-3 tracking-tight text-[#e5e2e3] group-hover:text-[#00F0FF] transition-colors">{service.title}</h3>
                      <p className="font-sans text-[#b9cacb] mb-8 text-base font-light leading-relaxed">{service.description}</p>
                      
                      <ul className="grid sm:grid-cols-1 gap-5 mb-10 flex-grow relative z-20">
                        {service.features.map((feature: any, i: number) => (
                          <li key={i} className="flex gap-4">
                            <div className="mt-1 p-2.5 rounded-xl bg-white/5 border border-white/5 h-fit backdrop-blur-md group-hover:border-white/20 transition-all">
                              {renderIcon(feature.iconName, `w-5 h-5 ${theme.icon}`)}
                            </div>
                            <div>
                              <h4 className="font-sans font-semibold text-[#e5e2e3] text-base">{feature.title}</h4>
                              <p className="font-sans text-[#b9cacb] text-sm mt-1 leading-relaxed">{feature.desc}</p>
                            </div>
                          </li>
                        ))}
                      </ul>

                      <a 
                        href={WHATSAPP_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white/5 text-[#e5e2e3] font-sans px-6 py-3 rounded-xl font-medium hover:bg-white/10 hover:border-[#00F0FF]/50 hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] border border-white/10 transition-all duration-300 w-full flex items-center justify-center gap-2 relative z-20"
                      >
                        Tertarik
                        <ArrowRight className="w-5 h-5" />
                      </a>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 md:py-32 px-6 md:px-16 relative z-10 bg-[#01030d]/50 border-y border-white/5">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-16">
            <h2 className="font-display text-4xl md:text-[48px] font-bold text-[#e5e2e3] mb-4 tracking-tight">Pilihan Paket Harga</h2>
            <div className="w-24 h-1 bg-gradient-primary rounded-full mb-6"></div>
            <p className="font-sans text-lg text-[#b9cacb] max-w-2xl font-light">Tersedia berbagai pilihan paket yang bisa disesuaikan dengan skala dan kebutuhan digital bisnis Anda.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 w-full max-w-5xl mx-auto">
            {/* Starter */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel rounded-2xl p-8 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display text-2xl font-bold text-[#e5e2e3] mb-2 tracking-tight">Paket Starter</h3>
                <div className="font-display text-[32px] font-bold text-[#e5e2e3] mb-6 flex items-end gap-1">
                   <span className="text-lg font-normal text-[#8a999a] line-through mr-1">Rp250k</span>
                   Rp150<span className="text-lg text-[#00F0FF] font-normal">.000</span>
                </div>
                <p className="font-sans text-[#b9cacb] text-base mb-6 leading-relaxed">
                  Cocok untuk landing page sederhana, profil usaha, atau undangan digital.
                </p>
              </div>
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium transition-colors border border-white/10 mt-6"
              >
                Pilih Starter
              </a>
            </motion.div>

            {/* Business */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.1 }}
              className="glass-panel border-[#00F0FF]/30 rounded-2xl p-8 flex flex-col justify-between relative transform md:-translate-y-4 shadow-[0_0_30px_rgba(0,240,255,0.1)] group overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#00F0FF]/10 blur-[60px] rounded-full group-hover:bg-[#00F0FF]/25 transition-colors"></div>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#00F0FF] text-[#002022] font-mono font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-wider shadow-[0_0_15px_rgba(0,240,255,0.5)]">Terpopuler</div>
              <div className="relative z-10">
                <h3 className="font-display text-2xl font-bold text-[#e5e2e3] mb-2 pt-2 tracking-tight">Paket Business</h3>
                <div className="font-display text-[32px] font-bold text-[#00F0FF] mb-6 flex items-end gap-1 text-gradient-primary drop-shadow-[0_0_8px_rgba(0,240,255,0.4)]">
                   Mulai Rp350<span className="text-lg text-[#00F0FF]/80 font-normal">.000</span>
                </div>
                <p className="font-sans text-[#e5e2e3] text-base mb-6 leading-relaxed font-light">
                  Untuk UMKM yang butuh katalog, testimoni, tombol WhatsApp, dan desain lebih rapi dengan akses Admin.
                </p>
              </div>
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 w-full text-center py-3.5 rounded-xl bg-gradient-primary text-white font-bold transition-transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(188,19,254,0.3)] mt-6"
              >
                Pilih Business
              </a>
            </motion.div>

            {/* Custom */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-panel rounded-2xl p-8 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display text-2xl font-bold text-[#e5e2e3] mb-2 tracking-tight">Paket Custom</h3>
                <div className="font-display text-[32px] font-bold text-[#BC13FE] mb-6">Diskusi Dulu</div>
                <p className="font-sans text-[#b9cacb] text-base mb-6 leading-relaxed">
                  Untuk sistem web kompleks, dashboard bisnis, absensi, SaaS sederhana, dan fitur khusus lainnya.
                </p>
              </div>
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium transition-colors border border-white/10 mt-6"
              >
                Konsultasi Fitur
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 md:py-32 px-6 md:px-16 relative z-10 bg-transparent">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-16">
            <h2 className="font-display text-4xl md:text-[48px] font-bold text-[#e5e2e3] mb-4 tracking-tight">Demo Project</h2>
            <div className="w-24 h-1 bg-gradient-primary rounded-full mb-6"></div>
            <p className="font-sans text-lg text-[#b9cacb] max-w-2xl font-light">Eksplorasi contoh tampilan dan konsep website yang dapat kami kembangkan untuk Anda.</p>
          </div>

          {/* Masonry Layout */}
          {portfolioLoading ? (
            <div className="text-center py-12 text-[#00F0FF]">
              <div className="w-8 h-8 rounded-full border-2 border-[#00F0FF] border-t-transparent animate-spin mx-auto mb-4"></div>
              <p className="font-sans">Memuat portofolio...</p>
            </div>
          ) : portfolioItems.length === 0 ? (
            <div className="text-center py-12 text-[#8a999a] font-sans">
              <p>Belum ada karya di portofolio.</p>
            </div>
          ) : (
            <div className="columns-1 md:columns-2 lg:columns-3 gap-4 md:gap-6">
              {portfolioItems.map((item, index) => (
                <ProjectCard 
                  key={item.id} 
                  item={item} 
                  index={index} 
                  onOpenLightbox={(item, idx) => setLightboxData({ item, initialIndex: idx })} 
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why Us Section */}
      <section id="why-us" className="py-24 md:py-32 px-6 md:px-16 bg-[#01030d]/50 border-y border-white/5 relative z-10">
        <div className="max-w-[1440px] mx-auto relative z-10">
          <div className="mb-16">
            <h2 className="font-display text-4xl md:text-[48px] font-bold text-[#e5e2e3] mb-4 tracking-tight">The "Hack" Value</h2>
            <div className="w-24 h-1 bg-gradient-primary rounded-full mb-6"></div>
            <p className="font-sans text-lg text-[#b9cacb] max-w-2xl font-light">Kenapa memilih Syababhacks Studio sebagai partner digital Anda?</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* Instan */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="md:col-span-2 p-8 md:p-12 rounded-[2rem] glass-panel border border-white/5 hover:border-[#00F0FF]/30 transition-all group relative overflow-hidden"
            >
              <div className="absolute -right-10 -top-10 opacity-5 group-hover:opacity-10 transition-opacity duration-500 group-hover:scale-110">
                <Zap className="w-64 h-64 text-[#00F0FF]" />
              </div>
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-[#00F0FF]/10 text-[#00F0FF] flex items-center justify-center mb-8 backdrop-blur-md">
                  <Zap className="w-7 h-7" />
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-4 text-[#e5e2e3]">Instan & Cepat</h3>
                <p className="font-sans text-[#b9cacb] leading-relaxed font-light text-base md:text-lg max-w-md">Website langsung aktif dan bisa digunakan dalam hitungan hari tanpa proses berbelit. Fokus pada bisnis Anda, biarkan kami yang mengurus teknisnya.</p>
              </div>
            </motion.div>

            {/* Mandiri */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="md:col-span-1 p-8 md:p-12 rounded-[2rem] glass-panel border border-white/5 hover:border-[#00F0FF]/30 transition-all group relative overflow-hidden"
            >
               <div className="absolute -right-5 -bottom-5 opacity-5 group-hover:opacity-10 transition-opacity duration-500 group-hover:scale-110">
                <Settings className="w-48 h-48 text-[#00F0FF]" />
              </div>
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-[#00F0FF]/10 text-[#00F0FF] flex items-center justify-center mb-8 backdrop-blur-md">
                  <Settings className="w-7 h-7" />
                </div>
                <h3 className="font-display text-2xl font-bold tracking-tight mb-4 text-[#e5e2e3]">Mandiri</h3>
                <p className="font-sans text-[#b9cacb] leading-relaxed font-light text-base">Anda punya kendali penuh atas konten katalog melalui Admin Panel yang user-friendly.</p>
              </div>
            </motion.div>

            {/* Tanpa Batas */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="md:col-span-1 p-8 md:p-12 rounded-[2rem] glass-panel border border-white/5 hover:border-[#BC13FE]/30 transition-all group relative overflow-hidden"
            >
              <div className="absolute -right-5 -bottom-5 opacity-5 group-hover:opacity-10 transition-opacity duration-500 group-hover:scale-110">
                <InfinityIcon className="w-48 h-48 text-[#BC13FE]" />
              </div>
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-[#BC13FE]/10 text-[#BC13FE] flex items-center justify-center mb-8 backdrop-blur-md">
                  <InfinityIcon className="w-7 h-7" />
                </div>
                <h3 className="font-display text-2xl font-bold tracking-tight mb-4 text-[#e5e2e3]">Tanpa Batas</h3>
                <p className="font-sans text-[#b9cacb] leading-relaxed font-light text-base">Kirim undangan pernikahan digital ke ribuan tamu tanpa biaya tambahan per orang.</p>
              </div>
            </motion.div>

            {/* Fleksibel */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="md:col-span-2 p-8 md:p-12 rounded-[2rem] glass-panel border border-white/5 hover:border-[#BC13FE]/30 transition-all group relative overflow-hidden"
            >
              <div className="absolute -right-10 -top-10 opacity-5 group-hover:opacity-10 transition-opacity duration-500 group-hover:scale-110">
                <HeartHandshake className="w-64 h-64 text-[#BC13FE]" />
              </div>
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-[#BC13FE]/10 text-[#BC13FE] flex items-center justify-center mb-8 backdrop-blur-md">
                  <HeartHandshake className="w-7 h-7" />
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-4 text-[#e5e2e3]">Harga Fleksibel</h3>
                <p className="font-sans text-[#b9cacb] leading-relaxed font-light text-base md:text-lg max-w-md">Bayar seikhlasnya sesuai budget Anda. Kami mengutamakan solusi dan silaturahmi agar setiap bisnis bisa go digital.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 md:py-32 px-6 md:px-16 bg-transparent relative z-10">
        <div className="max-w-[1024px] mx-auto">
          <div className="mb-16">
            <h2 className="font-display text-4xl md:text-[48px] font-bold text-[#e5e2e3] mb-4 tracking-tight">Pertanyaan Umum</h2>
            <div className="w-24 h-1 bg-gradient-primary rounded-full mb-6"></div>
            <p className="font-sans text-lg text-[#b9cacb] max-w-2xl font-light">Jawaban untuk pertanyaan yang sering diajukan oleh klien kami.</p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "Apakah saya bisa mengelola isi website sendiri?",
                a: "Tentu! Untuk paket Bisnis, kami sediakan Admin Panel khusus agar Anda bisa menambah atau mengubah katalog produk tanpa perlu paham coding."
              },
              {
                q: "Berapa lama proses pengerjaannya?",
                a: "Sangat cepat. Begitu data kami terima, website Anda bisa langsung mengudara (Live) dalam 2-5 hari kerja."
              },
              {
                q: "Bagaimana dengan domain dan hosting?",
                a: "Tenang, sudah kami urus semua. Anda tinggal terima beres, sudah termasuk domain dan hosting gratis."
              },
              {
                q: "Berapa harganya?",
                a: "Di Syababhacks Studio, kami mengutamakan solusi dan silaturahmi. Anda bisa bayar sesuai budget Anda atau seikhlasnya. Kami ingin setiap bisnis dan momen bahagia bisa memiliki wajah digital yang layak tanpa terhalang biaya."
              }
            ].map((faq, i) => (
              <FAQItem key={i} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 px-6 relative overflow-hidden bg-transparent z-10">
        <div className="max-w-5xl mx-auto text-center relative z-10 p-10 md:p-16 rounded-[3rem] glass-panel border border-[#00F0FF]/25 overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#00F0FF]/10 blur-[80px] rounded-full group-hover:bg-[#00F0FF]/20 transition-colors" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#BC13FE]/10 blur-[80px] rounded-full group-hover:bg-[#BC13FE]/20 transition-colors" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#00F0FF]/50 to-transparent" />
          
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight text-[#e5e2e3]">Siap Mewujudkan <span className="text-gradient-primary">Visi Digital Anda?</span></h2>
          <p className="font-sans text-base md:text-xl text-[#b9cacb] mb-10 md:mb-12 font-light max-w-2xl mx-auto relative z-10">Mari diskusikan kebutuhan Anda dan temukan solusi terbaik bersama kami hari ini.</p>
          <a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex px-8 py-4 rounded-full bg-gradient-primary text-white font-bold items-center justify-center gap-3 transition-all hover:scale-105 shadow-[0_0_30px_rgba(188,19,254,0.4)] text-sm md:text-base relative z-10"
          >
            <WhatsAppIcon className="w-5 h-5 flex-shrink-0" />
            Konsultasi Sekarang
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 md:py-16 px-6 md:px-16 border-t border-white/10 bg-[#01030d]/80 backdrop-blur-2xl relative z-10">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 mb-12">
            <div className="md:col-span-5 flex flex-col items-start gap-4">
              <div className="flex items-center gap-3">
                <img src={LOGO_URL} alt="Syababhacks Studio" className="h-8 w-auto object-contain drop-shadow-[0_0_5px_rgba(0,240,255,0.3)] transition-all" referrerPolicy="no-referrer" />
                <span className="font-display font-bold text-xl tracking-tighter text-[#e5e2e3]">SyababHacks</span>
              </div>
              <p className="font-sans text-[#b9cacb] text-sm md:text-base font-light max-w-sm mt-2 leading-relaxed">
                Solusi digital cerdas untuk bisnis dan momen tak terlupakan Anda.
              </p>
            </div>
            
            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10">
              <div className="flex flex-col gap-4">
                <h4 className="font-display text-[#e5e2e3] font-semibold mb-1">Kontak Kami</h4>
                <a 
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-[#b9cacb] hover:text-[#00F0FF] transition-colors flex items-center gap-3 text-sm font-medium w-fit group"
                >
                  <WhatsAppIcon className="w-4 h-4 group-hover:drop-shadow-[0_0_8px_rgba(0,240,255,0.5)]" />
                  WhatsApp
                </a>
                <a 
                  href="https://www.instagram.com/syababhacks.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-[#b9cacb] hover:text-[#00F0FF] transition-colors flex items-center gap-3 text-sm font-medium w-fit group"
                >
                  <Instagram className="w-4 h-4 group-hover:drop-shadow-[0_0_8px_rgba(0,240,255,0.5)]" />
                  @syababhacks.id
                </a>
                <a 
                  href="tel:+6282134342089"
                  className="font-sans text-[#b9cacb] hover:text-[#00F0FF] transition-colors flex items-center gap-3 text-sm font-medium w-fit group"
                >
                  <Phone className="w-4 h-4 group-hover:drop-shadow-[0_0_8px_rgba(0,240,255,0.5)]" />
                  0821-3434-2089
                </a>
              </div>
              
              <div className="flex flex-col gap-4">
                <h4 className="font-display text-[#e5e2e3] font-semibold mb-1">Alamat</h4>
                <div className="font-sans text-[#b9cacb] flex items-start gap-3 text-sm font-medium leading-relaxed w-fit group">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#8a999a] group-hover:text-[#00F0FF] group-hover:drop-shadow-[0_0_8px_rgba(0,240,255,0.5)] transition-colors" />
                  <span className="group-hover:text-[#00F0FF] transition-colors">Karang Agung, Lubai Ulu,<br/>Muara Enim, Sumatera Selatan</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-sans text-[#8a999a] text-xs md:text-sm font-light text-center md:text-left">
              © 2026 Syababhacks Studio. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxData && (
          <Lightbox data={lightboxData} onClose={() => setLightboxData(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}

function FAQItem({ question, answer }: { key?: React.Key, question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="glass-panel border-white/10 rounded-2xl overflow-hidden hover:bg-white/[0.04] transition-colors">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-5 md:px-8 md:py-6 text-left flex items-center justify-between focus:outline-none"
      >
        <span className="font-sans font-medium text-base md:text-lg pr-8 text-[#e5e2e3]">{question}</span>
        <ChevronDown className={`w-5 h-5 text-[#b9cacb] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-6 pb-5 md:px-8 md:pb-6 text-[#b9cacb] leading-relaxed font-sans font-light text-sm md:text-base border-t border-[#00F0FF]/10 pt-4 mt-2 mx-4">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ProjectCard({ item, index, onOpenLightbox }: { key?: React.Key, item: any, index: number, onOpenLightbox: (item: any, index: number) => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleDragEnd = (e: any, { offset }: any) => {
    if (offset.x < -50) {
      setCurrentIndex((prev) => (prev + 1) % item.images.length);
    } else if (offset.x > 50) {
      setCurrentIndex((prev) => (prev - 1 + item.images.length) % item.images.length);
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const width = rect.width;
    
    if (x < width * 0.25) {
      // Left 25%
      setCurrentIndex((prev) => (prev - 1 + item.images.length) % item.images.length);
    } else if (x > width * 0.75) {
      // Right 25%
      setCurrentIndex((prev) => (prev + 1) % item.images.length);
    } else {
      // Middle 50%
      if (onOpenLightbox) {
        onOpenLightbox(item, currentIndex);
      }
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={`mb-4 md:mb-6 rounded-[2rem] overflow-hidden relative group border border-white/10 cursor-pointer bg-white/[0.02] break-inside-avoid shadow-xl`}
      onClick={handleClick}
    >
      <motion.div 
        className="w-full flex items-start active:cursor-grabbing"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.2}
        onDragEnd={handleDragEnd}
        animate={{ x: `-${currentIndex * 100}%` }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        {item.images.map((img: string, i: number) => (
          <img 
            key={i}
            src={img} 
            alt={`${item.title} ${i + 1}`} 
            className="w-full h-auto object-contain shrink-0 pointer-events-none group-hover:scale-105 transition-transform duration-700" 
            referrerPolicy="no-referrer"
          />
        ))}
      </motion.div>
      
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent opacity-80 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 pointer-events-none flex items-end p-6 md:p-8">
        <div>
          <h4 className="text-lg md:text-xl lg:text-2xl font-display font-bold text-white mb-1">{item.title}</h4>
          <p className={`${item.categoryColor || 'text-[#00F0FF]'} text-xs md:text-sm font-sans font-medium`}>{item.category}</p>
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-6 md:bottom-8 right-6 md:right-8 flex gap-1.5 z-10">
        {item.images.map((_: any, i: number) => (
          <button 
            key={i} 
            onClick={(e) => { e.stopPropagation(); setCurrentIndex(i); }}
            className={`h-1.5 rounded-full transition-all duration-300 ${i === currentIndex ? 'bg-[#00F0FF] w-4 shadow-[0_0_5px_rgba(0,240,255,0.8)]' : 'bg-white/40 hover:bg-white/60 w-1.5'}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </motion.div>
  );
}

function Lightbox({ data, onClose }: { data: { item: any, initialIndex: number }, onClose: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(data.initialIndex);
  const { item } = data;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') setCurrentIndex((prev) => (prev - 1 + item.images.length) % item.images.length);
      if (e.key === 'ArrowRight') setCurrentIndex((prev) => (prev + 1) % item.images.length);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item.images.length, onClose]);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + item.images.length) % item.images.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % item.images.length);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050505]/95 backdrop-blur-xl" 
      onClick={onClose}
    >
      <button onClick={onClose} className="absolute top-6 right-6 text-white/70 hover:text-[#00F0FF] z-50 p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors border border-white/10">
        <X className="w-6 h-6" />
      </button>
      
      {item.images.length > 1 && (
        <button onClick={handlePrev} className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-[#00F0FF] z-50 p-3 bg-white/5 hover:bg-white/10 rounded-full transition-colors border border-white/10">
          <ChevronLeft className="w-8 h-8" />
        </button>
      )}

      <motion.img 
        key={currentIndex}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
        src={item.images[currentIndex]} 
        alt={item.title} 
        className="max-w-[90vw] max-h-[85vh] object-contain rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.8)]"
        onClick={(e) => e.stopPropagation()}
        referrerPolicy="no-referrer"
      />

      {item.images.length > 1 && (
        <button onClick={handleNext} className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-[#00F0FF] z-50 p-3 bg-white/5 hover:bg-white/10 rounded-full transition-colors border border-white/10">
          <ChevronRight className="w-8 h-8" />
        </button>
      )}

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[#e5e2e3] font-sans bg-black/50 backdrop-blur-md px-4 py-2 rounded-full text-sm font-medium border border-[#00F0FF]/30">
        {currentIndex + 1} / {item.images.length}
      </div>
    </motion.div>
  );
}
