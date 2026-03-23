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

const WHATSAPP_NUMBER = "6281234567890"; // Replace with actual number
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Halo%20Syababhacks%20Studio,%20saya%20ingin%20konsultasi%20pembuatan%20website.`;
const LOGO_URL = "https://i.ibb.co.com/hRXYmjhs/syababhacks-logo.png";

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
  const { items: portfolioItems, loading: portfolioLoading } = usePortfolio();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-emerald-500/30 relative overflow-hidden">
      {/* Ambient Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vh] rounded-full bg-emerald-500/10 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vh] rounded-full bg-indigo-500/10 blur-[120px]" />
        <div className="absolute top-[30%] left-[50%] w-[40vw] h-[40vh] rounded-full bg-purple-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10">
        {/* Navigation */}
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-slate-950/80 backdrop-blur-xl border-b border-white/5 py-4 shadow-2xl shadow-black/50' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={LOGO_URL} alt="Syababhacks Studio" className="h-8 w-auto object-contain" referrerPolicy="no-referrer" />
            <span className="font-bold text-xl tracking-tight hidden sm:block">Syababhacks Studio</span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#services" className="hover:text-emerald-400 transition-colors">Layanan</a>
            <a href="#portfolio" className="hover:text-emerald-400 transition-colors">Portofolio</a>
            <a href="#why-us" className="hover:text-emerald-400 transition-colors">Keunggulan</a>
            <a href="#faq" className="hover:text-emerald-400 transition-colors">FAQ</a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-slate-300 hover:text-white"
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
            className="fixed inset-0 z-40 bg-slate-950/95 backdrop-blur-xl pt-24 px-6 md:hidden flex flex-col gap-6"
          >
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-slate-300 hover:text-emerald-400">Layanan</a>
            <a href="#portfolio" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-slate-300 hover:text-emerald-400">Portofolio</a>
            <a href="#why-us" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-slate-300 hover:text-emerald-400">Keunggulan</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-slate-300 hover:text-emerald-400">FAQ</a>
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 px-6 py-3.5 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center gap-2 font-bold text-base"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Konsultasi via WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 px-6 overflow-hidden min-h-[90vh] flex items-center justify-center">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-20 mix-blend-luminosity"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/80 to-transparent" />
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-white/5 border border-white/10 text-emerald-400 text-[10px] md:text-xs font-semibold uppercase tracking-widest mb-6 backdrop-blur-md shadow-lg shadow-emerald-500/5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
               Solusi Digital Cerdas
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter mb-6 leading-[1.1] text-white">
              Syababhacks <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">Studio</span>
            </h1>
            <h2 className="text-lg md:text-2xl lg:text-3xl font-medium text-slate-200 mb-6 max-w-3xl mx-auto leading-snug">
              Dari bisnis yang bertumbuh hingga momen yang tak terlupakan
            </h2>
            <p className="text-sm md:text-lg text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed font-light">
              Spesialis pembuatan Landing Page dengan Katalog Produk & Admin Panel, serta Undangan Pernikahan Digital yang elegan dan interaktif.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_-5px_rgba(16,185,129,0.5)]"
              >
                <WhatsAppIcon className="w-5 h-5" />
                Konsultasi via WhatsApp
              </a>
              <a 
                href="#services"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium flex items-center justify-center gap-2 transition-all backdrop-blur-md"
              >
                Pelajari Lebih Lanjut
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 md:py-32 px-6 relative z-10 bg-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 md:mb-24">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 tracking-tight">Layanan Kami</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-base md:text-lg font-light">Solusi digital yang dirancang khusus untuk memenuhi kebutuhan profesional dan personal Anda dengan standar kualitas tinggi.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Business Service */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="relative rounded-[2.5rem] overflow-hidden border border-white/10 group bg-slate-900/40 backdrop-blur-sm flex flex-col"
            >
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop" 
                alt="Business Dashboard" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-60"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent"></div>
              
              <div className="relative z-10 p-8 md:p-10 lg:p-12 flex flex-col h-full justify-end">
                <h3 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight text-white">Business & Professional</h3>
                <p className="text-slate-300 mb-8 text-base font-light leading-relaxed">Bangun kredibilitas bisnis Anda dengan website yang profesional, fungsional, dan mudah dikelola.</p>
                
                <ul className="grid sm:grid-cols-1 gap-5 mb-10 flex-grow">
                  {[
                    { icon: <LayoutDashboard className="w-5 h-5 text-cyan-400" />, title: "Smart Catalog", desc: "Katalog produk yang rapi dengan tampilan modern." },
                    { icon: <Settings className="w-5 h-5 text-cyan-400" />, title: "Admin Panel (Full Access)", desc: "Tambah, ubah, atau hapus produk Anda sendiri kapan saja." },
                    { icon: <Smartphone className="w-5 h-5 text-cyan-400" />, title: "Social Integration", desc: "Sinkronisasi langsung ke WhatsApp & Instagram." },
                    { icon: <Globe className="w-5 h-5 text-cyan-400" />, title: "Full Service", desc: "Gratis Domain & Hosting dengan garansi 1 bulan." }
                  ].map((feature, i) => (
                    <li key={i} className="flex gap-4">
                      <div className="mt-1 p-2.5 rounded-xl bg-white/10 border border-white/10 h-fit backdrop-blur-md">{feature.icon}</div>
                      <div>
                        <h4 className="font-semibold text-slate-100 text-base">{feature.title}</h4>
                        <p className="text-slate-400 text-sm mt-1 leading-relaxed">{feature.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>

                <a 
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex px-8 py-4 rounded-full bg-cyan-500/75 hover:bg-cyan-400/75 text-white font-bold items-center justify-center gap-2 transition-all hover:scale-105 shadow-[0_0_30px_-5px_rgba(6,182,212,0.4)] backdrop-blur-sm w-fit"
                >
                  Tertarik
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </motion.div>

            {/* Wedding Service */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="relative rounded-[2.5rem] overflow-hidden border border-white/10 group bg-slate-900/40 backdrop-blur-sm flex flex-col"
            >
              <img 
                src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2369&auto=format&fit=crop" 
                alt="Wedding Invitation" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-60"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent"></div>
              
              <div className="relative z-10 p-8 md:p-10 lg:p-12 flex flex-col h-full justify-end">
                <h3 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight text-white">Personal & Wedding</h3>
                <p className="text-slate-300 mb-8 text-base font-light leading-relaxed">Bagikan kebahagiaan Anda dengan sentuhan teknologi yang personal, elegan, dan mewah.</p>
                
                <ul className="grid sm:grid-cols-1 gap-5 mb-10 flex-grow">
                  {[
                    { icon: <Users className="w-5 h-5 text-pink-400" />, title: "Guest Name Automation", desc: "Nama tamu otomatis muncul di undangan via Custom Link." },
                    { icon: <CheckCircle2 className="w-5 h-5 text-pink-400" />, title: "RSVP & Guestbook", desc: "Sistem buku tamu online terintegrasi ke Google Spreadsheet." },
                    { icon: <ImageIcon className="w-5 h-5 text-pink-400" />, title: "Multimedia Experience", desc: "Galeri foto sinematik dan pemutar musik latar." },
                    { icon: <Video className="w-5 h-5 text-pink-400" />, title: "Video Invitation", desc: "Termasuk pembuatan video undangan untuk media sosial." }
                  ].map((feature, i) => (
                    <li key={i} className="flex gap-4">
                      <div className="mt-1 p-2.5 rounded-xl bg-white/10 border border-white/10 h-fit backdrop-blur-md">{feature.icon}</div>
                      <div>
                        <h4 className="font-semibold text-slate-100 text-base">{feature.title}</h4>
                        <p className="text-slate-400 text-sm mt-1 leading-relaxed">{feature.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>

                <a 
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex px-8 py-4 rounded-full bg-pink-500/75 hover:bg-pink-400/75 text-white font-bold items-center justify-center gap-2 transition-all hover:scale-105 shadow-[0_0_30px_-5px_rgba(236,72,153,0.4)] backdrop-blur-sm w-fit"
                >
                  Tertarik
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 md:py-32 px-6 relative z-10 bg-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 md:mb-20">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 tracking-tight">Galeri Karya</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-base md:text-lg font-light">Beberapa portofolio terbaik kami yang telah membantu klien mencapai tujuan digital mereka.</p>
          </div>

          {/* Masonry Layout */}
          {portfolioLoading ? (
            <div className="text-center py-12 text-slate-500">
              <div className="w-8 h-8 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin mx-auto mb-4"></div>
              <p>Memuat portofolio...</p>
            </div>
          ) : portfolioItems.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              <p>Belum ada karya di portofolio.</p>
            </div>
          ) : (
            <div className="columns-1 md:columns-2 lg:columns-3 gap-4 md:gap-6">
              {portfolioItems.map((item, index) => (
                <ProjectCard key={item.id} item={item} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why Us Section */}
      <section id="why-us" className="py-24 md:py-32 px-6 bg-white/[0.02] backdrop-blur-sm border-y border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 md:mb-20">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 tracking-tight">The "Hack" Value</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-base md:text-lg font-light">Kenapa memilih Syababhacks Studio sebagai partner digital Anda?</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* Instan */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="md:col-span-2 p-8 md:p-12 rounded-[2.5rem] bg-gradient-to-br from-amber-500/10 via-white/[0.02] to-transparent border border-white/10 hover:border-amber-500/30 transition-all group relative overflow-hidden"
            >
              <div className="absolute -right-10 -top-10 opacity-10 group-hover:opacity-20 transition-opacity duration-500 group-hover:scale-110">
                <Zap className="w-64 h-64 text-amber-500" />
              </div>
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-500/30 text-amber-400 flex items-center justify-center mb-8 backdrop-blur-md">
                  <Zap className="w-7 h-7" />
                </div>
                <h3 className="text-2xl md:text-4xl font-bold tracking-tight mb-4 text-white">Instan & Cepat</h3>
                <p className="text-slate-400 leading-relaxed font-light text-base md:text-lg max-w-md">Website langsung aktif dan bisa digunakan dalam hitungan hari tanpa proses berbelit. Fokus pada bisnis Anda, biarkan kami yang mengurus teknisnya.</p>
              </div>
            </motion.div>

            {/* Mandiri */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="md:col-span-1 p-8 md:p-12 rounded-[2.5rem] bg-gradient-to-br from-emerald-500/10 via-white/[0.02] to-transparent border border-white/10 hover:border-emerald-500/30 transition-all group relative overflow-hidden"
            >
               <div className="absolute -right-5 -bottom-5 opacity-10 group-hover:opacity-20 transition-opacity duration-500 group-hover:scale-110">
                <Settings className="w-48 h-48 text-emerald-500" />
              </div>
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mb-8 backdrop-blur-md">
                  <Settings className="w-7 h-7" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-4 text-white">Mandiri</h3>
                <p className="text-slate-400 leading-relaxed font-light text-base">Anda punya kendali penuh atas konten katalog melalui Admin Panel yang user-friendly.</p>
              </div>
            </motion.div>

            {/* Tanpa Batas */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="md:col-span-1 p-8 md:p-12 rounded-[2.5rem] bg-gradient-to-br from-blue-500/10 via-white/[0.02] to-transparent border border-white/10 hover:border-blue-500/30 transition-all group relative overflow-hidden"
            >
              <div className="absolute -right-5 -bottom-5 opacity-10 group-hover:opacity-20 transition-opacity duration-500 group-hover:scale-110">
                <InfinityIcon className="w-48 h-48 text-blue-500" />
              </div>
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-blue-500/20 border border-blue-500/30 text-blue-400 flex items-center justify-center mb-8 backdrop-blur-md">
                  <InfinityIcon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-4 text-white">Tanpa Batas</h3>
                <p className="text-slate-400 leading-relaxed font-light text-base">Kirim undangan pernikahan digital ke ribuan tamu tanpa biaya tambahan per orang.</p>
              </div>
            </motion.div>

            {/* Fleksibel */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="md:col-span-2 p-8 md:p-12 rounded-[2.5rem] bg-gradient-to-br from-purple-500/10 via-white/[0.02] to-transparent border border-white/10 hover:border-purple-500/30 transition-all group relative overflow-hidden"
            >
              <div className="absolute -right-10 -top-10 opacity-10 group-hover:opacity-20 transition-opacity duration-500 group-hover:scale-110">
                <HeartHandshake className="w-64 h-64 text-purple-500" />
              </div>
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-purple-500/20 border border-purple-500/30 text-purple-400 flex items-center justify-center mb-8 backdrop-blur-md">
                  <HeartHandshake className="w-7 h-7" />
                </div>
                <h3 className="text-2xl md:text-4xl font-bold tracking-tight mb-4 text-white">Harga Fleksibel</h3>
                <p className="text-slate-400 leading-relaxed font-light text-base md:text-lg max-w-md">Bayar seikhlasnya sesuai budget Anda. Kami mengutamakan solusi dan silaturahmi agar setiap bisnis bisa go digital.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 md:py-32 px-6 bg-transparent relative z-10">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 tracking-tight">Pertanyaan Umum</h2>
            <p className="text-slate-400 text-base md:text-lg font-light">Jawaban untuk pertanyaan yang sering diajukan oleh klien kami.</p>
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
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-emerald-900/10 pointer-events-none" />
        <div className="max-w-5xl mx-auto text-center relative z-10 p-10 md:p-16 rounded-[3rem] bg-gradient-to-b from-white/[0.05] to-transparent border border-white/10 backdrop-blur-xl overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />
          
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">Siap Mewujudkan Visi Digital Anda?</h2>
          <p className="text-base md:text-xl text-slate-400 mb-10 md:mb-12 font-light max-w-2xl mx-auto">Mari diskusikan kebutuhan Anda dan temukan solusi terbaik bersama kami hari ini.</p>
          <a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex px-6 py-3 md:px-8 md:py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold items-center justify-center gap-3 transition-all hover:scale-105 shadow-[0_0_40px_-10px_rgba(16,185,129,0.5)] text-sm md:text-base"
          >
            <WhatsAppIcon className="w-5 h-5" />
            Konsultasi Sekarang
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 md:py-16 px-6 border-t border-white/5 bg-slate-950/50 backdrop-blur-lg relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 mb-12">
            <div className="md:col-span-5 flex flex-col items-start gap-4">
              <div className="flex items-center gap-3">
                <img src={LOGO_URL} alt="Syababhacks Studio" className="h-7 w-auto object-contain opacity-90 grayscale hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
                <span className="font-bold text-lg tracking-tight text-slate-200">Syababhacks Studio</span>
              </div>
              <p className="text-slate-400 text-sm md:text-base font-light max-w-sm mt-2 leading-relaxed">
                Solusi digital cerdas untuk bisnis dan momen tak terlupakan Anda.
              </p>
            </div>
            
            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10">
              <div className="flex flex-col gap-4">
                <h4 className="text-slate-100 font-semibold mb-1">Kontak Kami</h4>
                <a 
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-3 text-sm font-medium w-fit"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  WhatsApp
                </a>
                <a 
                  href="https://instagram.com/syababhacks"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-3 text-sm font-medium w-fit"
                >
                  <Instagram className="w-4 h-4" />
                  @syababhacks
                </a>
                <a 
                  href="tel:+6281234567890"
                  className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-3 text-sm font-medium w-fit"
                >
                  <Phone className="w-4 h-4" />
                  +62 812-3456-7890
                </a>
              </div>
              
              <div className="flex flex-col gap-4">
                <h4 className="text-slate-100 font-semibold mb-1">Alamat</h4>
                <div className="text-slate-400 flex items-start gap-3 text-sm font-medium leading-relaxed">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-slate-500" />
                  <span>Jl. Teknologi Cerdas No. 123,<br/>Jakarta Selatan, Indonesia</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-xs md:text-sm font-light text-center md:text-left">
              © 2026 Syababhacks Studio. All rights reserved.
            </p>
            <a href="/admin" className="text-slate-500 hover:text-emerald-400 text-xs md:text-sm transition-colors">
              Admin Panel
            </a>
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
}

function FAQItem({ question, answer }: { key?: React.Key, question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-white/5 rounded-2xl bg-white/[0.02] overflow-hidden hover:bg-white/[0.04] transition-colors">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-5 md:px-8 md:py-6 text-left flex items-center justify-between focus:outline-none"
      >
        <span className="font-medium text-base md:text-lg pr-8 text-slate-200">{question}</span>
        <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-6 pb-5 md:px-8 md:pb-6 text-slate-400 leading-relaxed font-light text-sm md:text-base">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ProjectCard({ item, index }: { key?: React.Key, item: any, index: number }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleDragEnd = (e: any, { offset }: any) => {
    if (offset.x < -50) {
      setCurrentIndex((prev) => (prev + 1) % item.images.length);
    } else if (offset.x > 50) {
      setCurrentIndex((prev) => (prev - 1 + item.images.length) % item.images.length);
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    // Prevent click if it was a drag (framer-motion usually handles this, but just in case)
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    if (x > rect.width / 2) {
      setCurrentIndex((prev) => (prev + 1) % item.images.length);
    } else {
      setCurrentIndex((prev) => (prev - 1 + item.images.length) % item.images.length);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={`mb-4 md:mb-6 rounded-[2rem] overflow-hidden relative group border border-white/10 cursor-pointer bg-slate-900/40 break-inside-avoid`}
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
            className="w-full h-auto object-contain shrink-0 pointer-events-none" 
            referrerPolicy="no-referrer"
          />
        ))}
      </motion.div>
      
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent opacity-80 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 pointer-events-none flex items-end p-6 md:p-8">
        <div>
          <h4 className="text-lg md:text-xl lg:text-2xl font-bold text-white mb-1">{item.title}</h4>
          <p className={`${item.categoryColor} text-xs md:text-sm font-medium`}>{item.category}</p>
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-6 md:bottom-8 right-6 md:right-8 flex gap-1.5 z-10">
        {item.images.map((_: any, i: number) => (
          <button 
            key={i} 
            onClick={(e) => { e.stopPropagation(); setCurrentIndex(i); }}
            className={`h-1.5 rounded-full transition-all duration-300 ${i === currentIndex ? 'bg-emerald-400 w-4' : 'bg-white/40 hover:bg-white/60 w-1.5'}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </motion.div>
  );
}
