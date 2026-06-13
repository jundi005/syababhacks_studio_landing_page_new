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
  MapPin,
  MessageSquare,
  Code as CodeIcon,
  Rocket as RocketIcon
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
    cyan: { icon: 'text-[#4edea3]', button: 'bg-[#4edea3]/15 hover:bg-[#4edea3]/25 border border-[#4edea3]/30 hover:shadow-[0_0_20px_rgba(78,222,163,0.4)]', shadow: 'shadow-[0_0_30px_-5px_rgba(78,222,163,0.15)]', text: 'text-[#4edea3]' },
    pink: { icon: 'text-[#10b981]', button: 'bg-[#10b981]/15 hover:bg-[#10b981]/25 border border-[#10b981]/30 hover:shadow-[0_0_20px_rgba(78,222,163,0.4)]', shadow: 'shadow-[0_0_30px_-5px_rgba(78,222,163,0.15)]', text: 'text-[#10b981]' },
    emerald: { icon: 'text-[#4edea3]', button: 'bg-[#4edea3]/15 hover:bg-[#4edea3]/25 border border-[#4edea3]/30 hover:shadow-[0_0_20px_rgba(78,222,163,0.4)]', shadow: 'shadow-[0_0_30px_-5px_rgba(78,222,163,0.15)]', text: 'text-[#4edea3]' },
    amber: { icon: 'text-[#10b981]', button: 'bg-[#10b981]/15 hover:bg-[#10b981]/25 border border-[#10b981]/30 hover:shadow-[0_0_20px_rgba(78,222,163,0.4)]', shadow: 'shadow-[0_0_30px_-5px_rgba(78,222,163,0.15)]', text: 'text-[#10b981]' },
    blue: { icon: 'text-[#4edea3]', button: 'bg-[#4edea3]/15 hover:bg-[#4edea3]/25 border border-[#4edea3]/30 hover:shadow-[0_0_20px_rgba(78,222,163,0.4)]', shadow: 'shadow-[0_0_30px_-5px_rgba(78,222,163,0.15)]', text: 'text-[#4edea3]' },
    purple: { icon: 'text-[#10b981]', button: 'bg-[#10b981]/15 hover:bg-[#10b981]/25 border border-[#10b981]/30 hover:shadow-[0_0_20px_rgba(78,222,163,0.4)]', shadow: 'shadow-[0_0_30px_-5px_rgba(78,222,163,0.15)]', text: 'text-[#10b981]' },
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
    <div className="min-h-screen bg-[#000000] text-white font-sans selection:bg-[#4edea3]/30 selection:text-[#4edea3] relative overflow-hidden mesh-bg">
      {/* Glowing Background Orbs (Global Depth) */}
      <div className="fixed top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-[#4edea3]/10 blur-[120px] rounded-full pointer-events-none z-0 "></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-[#10b981]/10 blur-[120px] rounded-full pointer-events-none z-0 " ></div>

      <div className="relative z-10">
        {/* Navigation */}
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#000000]/80 backdrop-blur-2xl border-b border-white/[0.12] shadow-[0_4px_30px_rgba(0,0,0,0.1)] py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-[1200px] mx-auto px-6 md:px-16 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <img src={LOGO_URL} alt="Syababhacks Studio" className="h-10 w-auto object-contain drop-shadow-[0_0_10px_rgba(78,222,163,0.5)] group-hover:scale-110 transition-transform duration-300" referrerPolicy="no-referrer" />
            <span className="font-display text-xl font-bold tracking-tighter text-white hidden sm:block group-hover:text-white transition-colors">SyababHacks</span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-2 text-[15px] font-sans">
            <a href="#services" className="hover:text-white text-zinc-400 font-medium px-4 py-2 rounded-lg transition-colors duration-300">Layanan</a>
            <a href="#portfolio" className="hover:text-white text-zinc-400 font-medium px-4 py-2 rounded-lg transition-colors duration-300">Portofolio</a>
            <a href="#pricing" className="hover:text-white text-zinc-400 font-medium px-4 py-2 rounded-lg transition-colors duration-300">Paket Harga</a>
            <a href="#why-us" className="hover:text-white text-zinc-400 font-medium px-4 py-2 rounded-lg transition-colors duration-300">Keunggulan</a>
          </div>

          <a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex bg-white text-black font-sans px-6 py-2.5 rounded-full font-medium hover:shadow-[0_0_20px_rgba(78,222,163,0.6)] transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Konsultasi Sekarang
          </a>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-zinc-400 hover:text-white"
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
            className="fixed inset-0 z-40 bg-[#000000]/95 backdrop-blur-xl pt-24 px-6 md:hidden flex flex-col gap-6"
          >
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-zinc-400 hover:text-white">Layanan</a>
            <a href="#portfolio" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-zinc-400 hover:text-white">Portofolio</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-zinc-400 hover:text-white">Paket Harga</a>
            <a href="#why-us" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-zinc-400 hover:text-white">Keunggulan</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-zinc-400 hover:text-white">FAQ</a>
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 px-6 py-3.5 rounded-full bg-white text-black flex items-center justify-center gap-2 font-bold text-base shadow-[0_0_20px_rgba(78,222,163,0.4)]"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Konsultasi via WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative pt-24 pb-[8rem] px-6 flex flex-col items-center justify-center min-h-[800px] text-center max-w-[1200px] mx-auto z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/[0.12] text-white font-sans text-xs font-semibold uppercase tracking-[0.2em] mb-6">
            <span className="w-2 h-2 rounded-full bg-[#4edea3] animate-pulse"></span>
            High-End Digital Studio
          </div>
          <h1 className="font-display text-[32px] md:text-[72px] font-bold text-white mb-6 max-w-4xl tracking-tight leading-[1.1] md:leading-[1.1]">
            Jasa Pembuatan <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60">Website UMKM & Digital</span>
          </h1>
          <p className="font-sans text-[18px] text-zinc-400 mb-12 max-w-2xl mx-auto leading-[1.6]">
            Kami membantu transformasi bisnis Anda ke dunia digital dengan desain modern, performa tinggi, dan pengalaman pengguna tingkat lanjut. Sederhana, cepat, dan premium.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black font-sans text-xs font-semibold uppercase tracking-widest px-8 py-4 rounded-full hover:bg-zinc-200 transition-colors duration-300 flex items-center justify-center gap-2  shadow-[0_0_20px_rgba(255,255,255,0.1)]"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              Konsultasi Gratis
            </a>
            <a 
              href="#portfolio"
              className="bg-transparent text-white border border-white/[0.08] font-sans text-xs font-semibold uppercase tracking-widest px-8 py-4 rounded-full hover:border-white/30 transition-all duration-300 active:scale-95 flex items-center justify-center gap-2"
            >
              Lihat Portfolio
            </a>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y border-white/[0.08] bg-[#0a0a0a] relative z-10">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-[#3c4a42]/20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="py-4 flex flex-col items-center justify-center"
          >
            <h3 className="font-display text-[40px] md:text-[56px] text-white mb-2 font-bold leading-[1.1] tracking-[-0.04em]">50+</h3>
            <p className="font-sans text-xs font-semibold text-zinc-400 uppercase tracking-[0.05em] leading-[1]">Proyek Selesai</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="py-4 flex flex-col items-center justify-center"
          >
            <h3 className="font-display text-[40px] md:text-[56px] text-white mb-2 font-bold leading-[1.1] tracking-[-0.04em]">100%</h3>
            <p className="font-sans text-xs font-semibold text-zinc-400 uppercase tracking-[0.05em] leading-[1]">Kepuasan Klien</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
             className="py-4 flex flex-col items-center justify-center"
          >
            <h3 className="font-display text-[40px] md:text-[56px] text-white mb-2 font-bold leading-[1.1] tracking-[-0.04em]">24/7</h3>
            <p className="font-sans text-xs font-semibold text-zinc-400 uppercase tracking-[0.05em] leading-[1]">Dukungan Teknis</p>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-32 px-6 md:px-16 relative z-10 bg-[#000000]">
        <div className="max-w-4xl mx-auto text-center glass-panel rounded-3xl p-8 md:p-12 hover:bg-white/[0.04]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-2xl md:text-[32px] font-bold mb-6 text-white leading-snug tracking-tight">
              Masih promosi hanya lewat status dan chat?
            </h2>
            <p className="font-sans text-lg md:text-xl text-[#4edea3] mb-10 max-w-2xl mx-auto font-medium leading-relaxed">
              Calon pembeli sering butuh informasi yang rapi sebelum percaya.
            </p>
            <div className="relative inline-block text-left p-6 md:p-8 rounded-2xl bg-gradient-to-br from-[#4edea3]/10 to-[#10b981]/10 border border-[#4edea3]/20 shadow-[0_0_20px_rgba(78,222,163,0.1)]">
              <p className="font-sans text-base md:text-lg text-white font-light leading-relaxed">
                Dengan website sendiri, Anda bisa menampilkan produk, harga, testimoni, profil brand, tombol WhatsApp, dan katalog dalam satu halaman yang mudah dibagikan.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 md:px-16 relative z-10 bg-[#0a0a0a] border-y border-white/[0.08]">
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-16">
            <h2 className="font-display text-[32px] md:text-[48px] font-bold text-white mb-4 tracking-tight leading-[1.1]">Layanan Kami</h2>
            <div className="w-24 h-1 bg-white text-black rounded-full mb-6"></div>
            <p className="font-sans text-lg text-zinc-400 max-w-2xl font-light">Solusi digital yang dirancang khusus untuk memenuhi kebutuhan profesional dan personal Anda dengan standar kualitas tinggi.</p>
          </div>

          {servicesLoading ? (
            <div className="text-center py-12 text-[#4edea3]">
              <div className="w-8 h-8 rounded-full border-2 border-[#4edea3] border-t-transparent animate-spin mx-auto mb-4"></div>
              <p className="font-sans">Memuat layanan...</p>
            </div>
          ) : servicesItems.length === 0 ? (
            <div className="text-center py-12 text-[#86948a] font-sans">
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
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-[50px] rounded-full transition-colors group-hover:bg-[#4edea3]/20" />
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-20 group-hover:opacity-40"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1B] via-[#1A1A1B]/80 to-transparent"></div>
                    
                    <div className="relative z-10 p-8 flex flex-col h-full justify-end">
                      <h3 className="font-display text-2xl md:text-[32px] font-bold mb-3 tracking-tight text-white group-hover:text-white transition-colors">{service.title}</h3>
                      <p className="font-sans text-zinc-400 mb-8 text-base font-light leading-relaxed">{service.description}</p>
                      
                      <ul className="grid sm:grid-cols-1 gap-5 mb-10 flex-grow relative z-20">
                        {service.features.map((feature: any, i: number) => (
                          <li key={i} className="flex gap-4">
                            <div className="mt-1 p-2.5 rounded-xl bg-white/5 border border-white/[0.08] h-fit backdrop-blur-md group-hover:border-white/20 transition-all">
                              {renderIcon(feature.iconName, `w-5 h-5 ${theme.icon}`)}
                            </div>
                            <div>
                              <h4 className="font-sans font-semibold text-white text-base">{feature.title}</h4>
                              <p className="font-sans text-zinc-400 text-sm mt-1 leading-relaxed">{feature.desc}</p>
                            </div>
                          </li>
                        ))}
                      </ul>

                      <a 
                        href={WHATSAPP_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-transparent text-zinc-300 hover:text-white font-sans px-6 py-3 rounded-xl font-medium hover:bg-white/5 hover:border-white/20 border border-white/[0.12] transition-colors duration-300 w-full flex items-center justify-center gap-2 relative z-20"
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
      <section id="pricing" className="py-32 md:py-40 px-6 md:px-16 relative z-10 bg-[#000000] border-y border-white/[0.08]">
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-16">
            <h2 className="font-display text-[32px] md:text-[48px] font-bold text-white mb-4 tracking-tight leading-[1.1]">Pilihan Paket Harga</h2>
            <div className="w-24 h-1 bg-white text-black rounded-full mb-6"></div>
            <p className="font-sans text-lg text-zinc-400 max-w-2xl font-light">Tersedia berbagai pilihan paket yang bisa disesuaikan dengan skala dan kebutuhan digital bisnis Anda.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 w-full max-w-5xl mx-auto">
            {/* Starter */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[#050505] border border-white/[0.08] hover:border-white/[0.2] transition-colors duration-300 rounded-[2rem] p-8 md:p-10 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display text-[22px] font-semibold text-white mb-1 tracking-tight">Starter</h3>
<p className="font-sans text-sm text-[#4edea3] font-medium tracking-wide mb-4">ESENSIAL</p>
                <div className="font-display text-[40px] font-bold text-white mb-6 flex items-end gap-1 tracking-tight">
                   <span className="text-lg font-normal text-[#86948a] line-through mr-1">Rp250k</span>
                   Rp150<span className="text-lg text-[#4edea3] font-normal">.000</span>
                </div>
                <p className="font-sans text-zinc-400 text-base mb-6 leading-relaxed border-b border-white/[0.08] pb-6">
    Cocok untuk landing page sederhana, profil usaha, atau undangan digital.
  </p>
  <ul className="flex flex-col gap-4 mb-8 flex-1">
    {['1 Halaman Landing Page', 'Desain Template Premium', 'Responsif (Mobile & Desktop)', 'Revisi Minor 1x', 'Selesai dalam 3 Hari'].map((feat, i) => (
      <li key={i} className="flex items-start gap-3 text-zinc-400 text-[15px] hover:text-zinc-200 transition-colors">
        <CheckCircle2 className="w-4 h-4 text-[#4edea3] mt-0.5 shrink-0" />
        <span className="leading-tight">{feat}</span>
      </li>
    ))}
  </ul>
              </div>
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-4 rounded-[14px] bg-transparent hover:bg-white/5 text-white font-semibold transition-all border border-white/20 hover:border-white/40 mt-8"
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
              style={{ background: "linear-gradient(180deg, #0a111a 0%, #050505 100%)" }} className="border border-[#4edea3]/40 shadow-[0_0_40px_rgba(78,222,163,0.15)] rounded-[2rem] p-8 md:p-10 flex flex-col justify-between relative transform md:-translate-y-4 shadow-[0_0_30px_rgba(78,222,163,0.1)] group overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#4edea3]/10 blur-[60px] rounded-full group-hover:bg-[#4edea3]/25 transition-colors"></div>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#4edea3] text-[#002022] font-mono font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-wider shadow-[0_0_15px_rgba(78,222,163,0.5)]">Terpopuler</div>
              <div className="relative z-10">
                <h3 className="font-display text-[22px] font-semibold text-white mb-1 tracking-tight">Business</h3>
<p className="font-sans text-sm text-[#4edea3] font-medium tracking-wide mb-4">PROFESIONAL</p>
                <div className="font-display text-[40px] font-bold text-white mb-6 flex items-end gap-1 tracking-tight">
                   Mulai Rp350<span className="text-lg text-[#4edea3]/80 font-normal">.000</span>
                </div>
                <p className="font-sans text-white text-base mb-6 leading-relaxed font-light border-b border-white/[0.15] pb-6">
    Untuk UMKM yang butuh katalog, testimoni, tombol WhatsApp, dan desain lebih rapi dengan akses Admin.
  </p>
  <ul className="flex flex-col gap-4 mb-8 flex-1">
    {['Up to 5 Halaman', 'Kustom Desain Lengkap', 'Katalog / Sistem Order (WA)', 'Akses Admin Panel', 'Selesai dalam 7 Hari'].map((feat, i) => (
      <li key={i} className="flex items-start gap-3 text-zinc-300 text-[15px] hover:text-white transition-colors">
        <CheckCircle2 className="w-4 h-4 text-[#002022] bg-[#4edea3] rounded-full p-0.5 shrink-0 mt-0.5" />
        <span className="leading-tight">{feat}</span>
      </li>
    ))}
  </ul>
              </div>
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 w-full text-center py-4 rounded-[14px] bg-white text-black hover:bg-zinc-200 font-bold transition-all shadow-[0_4px_20px_rgba(255,255,255,0.2)] hover:shadow-[0_4px_30px_rgba(255,255,255,0.3)] mt-8"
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
              className="bg-[#050505] border border-white/[0.08] hover:border-white/[0.2] transition-colors duration-300 rounded-[2rem] p-8 md:p-10 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display text-[22px] font-semibold text-white mb-1 tracking-tight">Custom</h3>
<p className="font-sans text-sm text-[#4edea3] font-medium tracking-wide mb-4">KORPORAT & SAAS</p>
                <div className="font-display text-[32px] font-bold text-[#10b981] mb-6">Diskusi Dulu</div>
                <p className="font-sans text-zinc-400 text-base mb-6 leading-relaxed border-b border-white/[0.08] pb-6">
    Untuk sistem web kompleks, dashboard bisnis, absensi, SaaS sederhana, dan fitur khusus lainnya.
  </p>
  <ul className="flex flex-col gap-4 mb-8 flex-1">
    {['Fitur Sesuai Request', 'Sistem Database & Auth', 'Dashboard Analitik', 'Integrasi API External', 'Dukungan Teknis Prioritas'].map((feat, i) => (
      <li key={i} className="flex items-start gap-3 text-zinc-400 text-[15px] hover:text-zinc-200 transition-colors">
        <CheckCircle2 className="w-4 h-4 text-[#4edea3] mt-0.5 shrink-0" />
        <span className="leading-tight">{feat}</span>
      </li>
    ))}
  </ul>
              </div>
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-4 rounded-[14px] bg-transparent hover:bg-white/5 text-white font-semibold transition-all border border-white/20 hover:border-white/40 mt-8"
              >
                Konsultasi Fitur
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-32 md:py-40 px-6 md:px-16 border-y border-white/[0.08] bg-[#0a0a0a] relative z-10" id="process">
        <div className="max-w-[1200px] mx-auto text-center mb-16">
          <h2 className="font-display text-[32px] md:text-[48px] font-bold text-white mb-4 tracking-tight leading-[1.1]">Cara Kami Bekerja</h2>
          
          <p className="font-sans text-lg text-zinc-400 max-w-2xl mx-auto font-normal leading-relaxed">Proses transparan dan efisien dari ide hingga peluncuran.</p>
        </div>
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-transparent via-white/10 to-transparent z-0"></div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative z-10 flex flex-col items-center text-center group"
          >
            <div className="w-24 h-24 rounded-full bg-[#0a0a0a] border border-white/[0.12] flex items-center justify-center mb-6 group-hover:border-white/30 group-hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] transition-all duration-300">
              <MessageSquare className="w-10 h-10 text-[#4edea3]" />
            </div>
            <h3 className="font-display text-[20px] font-semibold text-white mb-3 tracking-tight">1. Konsultasi</h3>
            <p className="font-sans text-zinc-400 font-light">Kami mendengarkan visi Anda, menganalisis kebutuhan bisnis, dan merancang strategi digital yang tepat sasaran.</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="relative z-10 flex flex-col items-center text-center group"
          >
            <div className="w-24 h-24 rounded-full bg-[#0a0a0a] border border-white/[0.12] flex items-center justify-center mb-6 group-hover:border-white/30 group-hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] transition-all duration-300">
              <CodeIcon className="w-10 h-10 text-[#4edea3]" />
            </div>
            <h3 className="font-display text-[20px] font-semibold text-white mb-3 tracking-tight">2. Pengerjaan</h3>
            <p className="font-sans text-zinc-400 font-light">Tim ahli kami memulai proses desain dan pengembangan dengan laporan progres berkala untuk Anda.</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="relative z-10 flex flex-col items-center text-center group"
          >
            <div className="w-24 h-24 rounded-full bg-[#0a0a0a] border border-white/[0.12] flex items-center justify-center mb-6 group-hover:border-white/30 group-hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] transition-all duration-300">
              <RocketIcon className="w-10 h-10 text-[#4edea3]" />
            </div>
            <h3 className="font-display text-[20px] font-semibold text-white mb-3 tracking-tight">3. Peluncuran</h3>
            <p className="font-sans text-zinc-400 font-light">Setelah pengujian menyeluruh, website siap diluncurkan dan mulai menghasilkan konversi untuk bisnis Anda.</p>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-32 md:py-40 px-6 md:px-16 relative z-10 bg-[#000000]">
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-16">
            <h2 className="font-display text-[32px] md:text-[48px] font-bold text-white mb-4 tracking-tight leading-[1.1]">Demo Project</h2>
            <div className="w-24 h-1 bg-white text-black rounded-full mb-6"></div>
            <p className="font-sans text-lg text-zinc-400 max-w-2xl font-light">Eksplorasi contoh tampilan dan konsep website yang dapat kami kembangkan untuk Anda.</p>
          </div>

          {/* Masonry Layout */}
          {portfolioLoading ? (
            <div className="text-center py-12 text-[#4edea3]">
              <div className="w-8 h-8 rounded-full border-2 border-[#4edea3] border-t-transparent animate-spin mx-auto mb-4"></div>
              <p className="font-sans">Memuat portofolio...</p>
            </div>
          ) : portfolioItems.length === 0 ? (
            <div className="text-center py-12 text-[#86948a] font-sans">
              <p>Belum ada karya di portofolio.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 auto-rows-[min-content] grid-flow-dense">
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
      <section id="why-us" className="py-32 md:py-40 px-6 md:px-16 bg-[#0a0a0a] border-y border-white/[0.08] relative z-10">
        <div className="max-w-[1200px] mx-auto relative z-10">
          <div className="mb-16">
            <h2 className="font-display text-[32px] md:text-[48px] font-bold text-white mb-4 tracking-tight leading-[1.1]">The "Hack" Value</h2>
            <div className="w-24 h-1 bg-white text-black rounded-full mb-6"></div>
            <p className="font-sans text-lg text-zinc-400 max-w-2xl font-light">Kenapa memilih Syababhacks Studio sebagai partner digital Anda?</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* Instan */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="md:col-span-2 p-8 md:p-12 rounded-[2rem] glass-panel border border-white/[0.08] hover:border-[#4edea3]/30 transition-all group relative overflow-hidden"
            >
              <div className="absolute -right-10 -top-10 opacity-5 group-hover:opacity-10 transition-opacity duration-500 group-hover:scale-110">
                <Zap className="w-64 h-64 text-[#4edea3]" />
              </div>
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-[#4edea3]/10 text-[#4edea3] flex items-center justify-center mb-8 backdrop-blur-md">
                  <Zap className="w-7 h-7" />
                </div>
                <h3 className="font-display text-[24px] md:text-[32px] font-semibold tracking-tight mb-4 text-white">Instan & Cepat</h3>
                <p className="font-sans text-zinc-400 leading-relaxed font-light text-base md:text-lg max-w-md">Website langsung aktif dan bisa digunakan dalam hitungan hari tanpa proses berbelit. Fokus pada bisnis Anda, biarkan kami yang mengurus teknisnya.</p>
              </div>
            </motion.div>

            {/* Mandiri */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="md:col-span-1 p-8 md:p-12 rounded-[2rem] glass-panel border border-white/[0.08] hover:border-[#4edea3]/30 transition-all group relative overflow-hidden"
            >
               <div className="absolute -right-5 -bottom-5 opacity-5 group-hover:opacity-10 transition-opacity duration-500 group-hover:scale-110">
                <Settings className="w-48 h-48 text-[#4edea3]" />
              </div>
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-[#4edea3]/10 text-[#4edea3] flex items-center justify-center mb-8 backdrop-blur-md">
                  <Settings className="w-7 h-7" />
                </div>
                <h3 className="font-display text-2xl font-bold tracking-tight mb-4 text-white">Mandiri</h3>
                <p className="font-sans text-zinc-400 leading-relaxed font-light text-base">Anda punya kendali penuh atas konten katalog melalui Admin Panel yang user-friendly.</p>
              </div>
            </motion.div>

            {/* Tanpa Batas */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="md:col-span-1 p-8 md:p-12 rounded-[2rem] glass-panel border border-white/[0.08] hover:border-[#10b981]/30 transition-all group relative overflow-hidden"
            >
              <div className="absolute -right-5 -bottom-5 opacity-5 group-hover:opacity-10 transition-opacity duration-500 group-hover:scale-110">
                <InfinityIcon className="w-48 h-48 text-[#10b981]" />
              </div>
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-[#10b981]/10 text-[#10b981] flex items-center justify-center mb-8 backdrop-blur-md">
                  <InfinityIcon className="w-7 h-7" />
                </div>
                <h3 className="font-display text-2xl font-bold tracking-tight mb-4 text-white">Tanpa Batas</h3>
                <p className="font-sans text-zinc-400 leading-relaxed font-light text-base">Kirim undangan pernikahan digital ke ribuan tamu tanpa biaya tambahan per orang.</p>
              </div>
            </motion.div>

            {/* Fleksibel */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="md:col-span-2 p-8 md:p-12 rounded-[2rem] glass-panel border border-white/[0.08] hover:border-[#10b981]/30 transition-all group relative overflow-hidden"
            >
              <div className="absolute -right-10 -top-10 opacity-5 group-hover:opacity-10 transition-opacity duration-500 group-hover:scale-110">
                <HeartHandshake className="w-64 h-64 text-[#10b981]" />
              </div>
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-[#10b981]/10 text-[#10b981] flex items-center justify-center mb-8 backdrop-blur-md">
                  <HeartHandshake className="w-7 h-7" />
                </div>
                <h3 className="font-display text-[24px] md:text-[32px] font-semibold tracking-tight mb-4 text-white">Harga Fleksibel</h3>
                <p className="font-sans text-zinc-400 leading-relaxed font-light text-base md:text-lg max-w-md">Bayar seikhlasnya sesuai budget Anda. Kami mengutamakan solusi dan silaturahmi agar setiap bisnis bisa go digital.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-32 md:py-40 px-6 md:px-16 bg-[#000000] relative z-10">
        <div className="max-w-[1024px] mx-auto">
          <div className="mb-16">
            <h2 className="font-display text-[32px] md:text-[48px] font-bold text-white mb-4 tracking-tight leading-[1.1]">Pertanyaan Umum</h2>
            <div className="w-24 h-1 bg-white text-black rounded-full mb-6"></div>
            <p className="font-sans text-lg text-zinc-400 max-w-2xl font-light">Jawaban untuk pertanyaan yang sering diajukan oleh klien kami.</p>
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
      <section className="py-32 md:py-40 px-6 relative overflow-hidden bg-[#0a0a0a] border-t border-white/[0.08] z-10">
        <div className="max-w-5xl mx-auto text-center relative z-10 p-10 md:p-16 rounded-[3rem] glass-panel border border-[#4edea3]/25 overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#4edea3]/10 blur-[80px] rounded-full group-hover:bg-[#4edea3]/20 transition-colors" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#10b981]/10 blur-[80px] rounded-full group-hover:bg-[#10b981]/20 transition-colors" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#4edea3]/50 to-transparent" />
          
          <h2 className="font-display text-[32px] md:text-[56px] font-bold mb-6 tracking-tight text-white leading-[1.1]">Siap Mewujudkan <span className="">Visi Digital Anda?</span></h2>
          <p className="font-sans text-base md:text-xl text-zinc-400 mb-10 md:mb-12 font-light max-w-2xl mx-auto relative z-10">Mari diskusikan kebutuhan Anda dan temukan solusi terbaik bersama kami hari ini.</p>
          <a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex px-8 py-4 rounded-full bg-white text-black hover:bg-zinc-200 font-bold items-center justify-center gap-3 transition-colors text-sm md:text-base relative z-10"
          >
            <WhatsAppIcon className="w-5 h-5 flex-shrink-0" />
            Konsultasi Sekarang
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full pt-20 pb-8 bg-[#000000] border-t border-white/[0.12] relative z-10">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-16">
            <div className="md:col-span-4 lg:col-span-5">
              <a className="font-display text-[30px] font-bold tracking-[0em] text-[#4edea3] block mb-4" href="#">
                SyababHacks
              </a>
              <p className="font-sans text-zinc-400 text-base font-normal max-w-sm mt-4 leading-[1.5]">
                Solusi digital cerdas untuk bisnis dan momen tak terlupakan Anda.
              </p>
            </div>
            
            <div className="md:col-span-8 lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10">
              <div className="flex flex-col gap-4">
                <h4 className="font-display text-white text-[30px] font-semibold mb-1">Kontak Kami</h4>
                <a 
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-zinc-400 hover:text-white transition-colors flex items-center gap-3 text-base font-normal w-fit group"
                >
                  <WhatsAppIcon className="w-4 h-4 group-hover:drop-shadow-[0_0_8px_rgba(78,222,163,0.5)]" />
                  WhatsApp
                </a>
                <a 
                  href="https://www.instagram.com/syababhacks.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-zinc-400 hover:text-white transition-colors flex items-center gap-3 text-base font-normal w-fit group"
                >
                  <Instagram className="w-4 h-4 group-hover:drop-shadow-[0_0_8px_rgba(78,222,163,0.5)]" />
                  @syababhacks.id
                </a>
                <a 
                  href="tel:+6282134342089"
                  className="font-sans text-zinc-400 hover:text-white transition-colors flex items-center gap-3 text-base font-normal w-fit group"
                >
                  <Phone className="w-4 h-4 group-hover:drop-shadow-[0_0_8px_rgba(78,222,163,0.5)]" />
                  0821-3434-2089
                </a>
              </div>
              
              <div className="flex flex-col gap-4">
                <h4 className="font-display text-white text-[30px] font-semibold mb-1">Alamat</h4>
                <div className="font-sans text-zinc-400 flex items-start gap-3 text-base font-normal leading-[1.5] w-fit group">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#86948a] group-hover:text-white group-hover:drop-shadow-[0_0_8px_rgba(78,222,163,0.5)] transition-colors" />
                  <span className="group-hover:text-white transition-colors">Karang Agung, Lubai Ulu,<br/>Muara Enim, Sumatera Selatan</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/[0.08] flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-sans text-[#86948a] text-xs font-semibold uppercase tracking-[0.05em] leading-[1] text-center md:text-left">
              &copy; {new Date().getFullYear()} Syababhacks Studio. All rights reserved.
            </p>
            <div className="flex items-center justify-center md:justify-start gap-6 text-[#86948a] font-sans font-semibold text-xs uppercase tracking-[0.05em] leading-[1]">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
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
    <div className="glass-panel border-white/[0.12] rounded-2xl overflow-hidden hover:bg-white/[0.04] transition-colors">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-5 md:px-8 md:py-6 text-left flex items-center justify-between focus:outline-none"
      >
        <span className="font-sans font-medium text-base md:text-lg pr-8 text-white">{question}</span>
        <ChevronDown className={`w-5 h-5 text-zinc-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-6 pb-5 md:px-8 md:pb-6 text-zinc-400 leading-relaxed font-sans font-light text-sm md:text-base border-t border-[#4edea3]/10 pt-4 mt-2 mx-4">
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

  const isLarge = item.size ? item.size === 'large' : (index % 4 === 0 || index % 4 === 3);
  
  let aspectClass = item.aspectRatio || "";
  if (!aspectClass) {
    if (item.orientation === 'portrait') aspectClass = "aspect-[3/4]";
    else if (item.orientation === 'square') aspectClass = "aspect-square";
    else if (item.orientation === 'landscape') aspectClass = "aspect-[4/3] md:aspect-[16/9]";
    else aspectClass = isLarge ? "aspect-[4/3] md:aspect-[16/9]" : "aspect-[4/3]";
  }

  const colSpanClass = item.gridColumnSpan || (isLarge ? "md:col-span-2" : "md:col-span-1");
  const rowSpanClass = item.gridRowSpan || "";
  const borderRadiusClass = item.borderRadius || "rounded-[2rem]";
  const customOrder = item.order !== undefined && item.order !== null ? { order: item.order } : {};
  const additionalClass = item.className || "";

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={`${borderRadiusClass} overflow-hidden relative group border border-white/[0.12] cursor-pointer bg-[#050505] shadow-xl flex flex-col ${aspectClass} ${colSpanClass} ${rowSpanClass} ${additionalClass}`}
      style={customOrder}
      onClick={handleClick}
    >
      <motion.div 
        className="w-full flex-1 flex items-stretch active:cursor-grabbing h-full"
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
            className="w-full h-full object-cover object-top shrink-0 pointer-events-none transition-transform duration-700" 
            referrerPolicy="no-referrer"
          />
        ))}
      </motion.div>
      
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent opacity-80 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 pointer-events-none flex items-end p-6 md:p-8">
        <div>
          <h4 className="text-lg md:text-xl lg:text-2xl font-display font-bold text-white mb-1">{item.title}</h4>
          <p className={`${item.categoryColor || 'text-[#4edea3]'} text-xs md:text-sm font-sans font-medium`}>{item.category}</p>
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-6 md:bottom-8 right-6 md:right-8 flex gap-1.5 z-10">
        {item.images.map((_: any, i: number) => (
          <button 
            key={i} 
            onClick={(e) => { e.stopPropagation(); setCurrentIndex(i); }}
            className={`h-1.5 rounded-full transition-all duration-300 ${i === currentIndex ? 'bg-[#4edea3] w-4 shadow-[0_0_5px_rgba(78,222,163,0.8)]' : 'bg-white/40 hover:bg-white/60 w-1.5'}`}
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
      <button onClick={onClose} className="absolute top-6 right-6 text-white/70 hover:text-white z-50 p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors border border-white/[0.12]">
        <X className="w-6 h-6" />
      </button>
      
      {item.images.length > 1 && (
        <button onClick={handlePrev} className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white z-50 p-3 bg-white/5 hover:bg-white/10 rounded-full transition-colors border border-white/[0.12]">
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
        <button onClick={handleNext} className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white z-50 p-3 bg-white/5 hover:bg-white/10 rounded-full transition-colors border border-white/[0.12]">
          <ChevronRight className="w-8 h-8" />
        </button>
      )}

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white font-sans bg-black/50 backdrop-blur-md px-4 py-2 rounded-full text-sm font-medium border border-[#4edea3]/30">
        {currentIndex + 1} / {item.images.length}
      </div>
    </motion.div>
  );
}
