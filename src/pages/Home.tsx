import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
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
  Rocket,
  Banknote,
  Bot,
  AlertTriangle,
} from "lucide-react";
import { usePortfolio } from "../hooks/usePortfolio";
import { useServices } from "../hooks/useServices";
import { useWebsiteContent } from "../hooks/useWebsiteContent";

const WHATSAPP_NUMBER = "6282134342089"; // Replace with actual number
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Halo%20Syababhacks%20Studio,%20saya%20ingin%20konsultasi%20pembuatan%20website.`;
const LOGO_URL =
  "https://i.ibb.co.com/DfzG89Kc/syababhacks-transparent-logo-3.png";

const renderIcon = (name: string, className: string) => {
  const icons: Record<string, any> = {
    LayoutDashboard,
    Settings,
    Smartphone,
    Globe,
    Users,
    CheckCircle2,
    Video,
    ImageIcon,
    Briefcase,
    Heart,
    Zap,
    InfinityIcon,
    HeartHandshake,
  };
  const IconComponent = icons[name] || Settings;
  return <IconComponent className={className} />;
};

const getThemeClasses = (color: string) => {
  const themes: Record<
    string,
    { icon: string; button: string; shadow: string; text: string }
  > = {
    cyan: {
      icon: "text-[#4edea3]",
      button:
        "bg-[#4edea3]/15 hover:bg-[#4edea3]/25 border border-[#4edea3]/30 hover:shadow-[0_0_20px_rgba(78,222,163,0.4)]",
      shadow: "shadow-[0_0_30px_-5px_rgba(78,222,163,0.15)]",
      text: "text-[#4edea3]",
    },
    pink: {
      icon: "text-[#10b981]",
      button:
        "bg-[#10b981]/15 hover:bg-[#10b981]/25 border border-[#10b981]/30 hover:shadow-[0_0_20px_rgba(78,222,163,0.4)]",
      shadow: "shadow-[0_0_30px_-5px_rgba(78,222,163,0.15)]",
      text: "text-[#10b981]",
    },
    emerald: {
      icon: "text-[#4edea3]",
      button:
        "bg-[#4edea3]/15 hover:bg-[#4edea3]/25 border border-[#4edea3]/30 hover:shadow-[0_0_20px_rgba(78,222,163,0.4)]",
      shadow: "shadow-[0_0_30px_-5px_rgba(78,222,163,0.15)]",
      text: "text-[#4edea3]",
    },
    amber: {
      icon: "text-[#10b981]",
      button:
        "bg-[#10b981]/15 hover:bg-[#10b981]/25 border border-[#10b981]/30 hover:shadow-[0_0_20px_rgba(78,222,163,0.4)]",
      shadow: "shadow-[0_0_30px_-5px_rgba(78,222,163,0.15)]",
      text: "text-[#10b981]",
    },
    blue: {
      icon: "text-[#4edea3]",
      button:
        "bg-[#4edea3]/15 hover:bg-[#4edea3]/25 border border-[#4edea3]/30 hover:shadow-[0_0_20px_rgba(78,222,163,0.4)]",
      shadow: "shadow-[0_0_30px_-5px_rgba(78,222,163,0.15)]",
      text: "text-[#4edea3]",
    },
    purple: {
      icon: "text-[#10b981]",
      button:
        "bg-[#10b981]/15 hover:bg-[#10b981]/25 border border-[#10b981]/30 hover:shadow-[0_0_20px_rgba(78,222,163,0.4)]",
      shadow: "shadow-[0_0_30px_-5px_rgba(78,222,163,0.15)]",
      text: "text-[#10b981]",
    },
  };
  return themes[color] || themes.cyan;
};

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lightboxData, setLightboxData] = useState<{
    item: any;
    initialIndex: number;
  } | null>(null);
  const {
    items: portfolioItems,
    loading: portfolioLoading,
    resetToDefault: seedPortfolio,
  } = usePortfolio();
  const {
    items: servicesItems,
    loading: servicesLoading,
    resetToDefault: seedServices,
  } = useServices();
  const { content } = useWebsiteContent();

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
    const handleScroll = (e: Event) => {
      const target = e.target as Document | HTMLElement;
      let scrollTop = window.scrollY;
      if (target instanceof HTMLElement) {
        scrollTop = target.scrollTop;
      }
      setIsScrolled(scrollTop > 50);
    };
    window.addEventListener("scroll", handleScroll, true);
    return () => window.removeEventListener("scroll", handleScroll, true);
  }, []);

  return (
    <div className="min-h-screen bg-[#000000] text-white font-sans selection:bg-[#4edea3]/30 selection:text-[#4edea3] relative overflow-hidden mesh-bg">
      {/* Glowing Background Orbs (Global Depth) */}
      <div className="fixed top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-[#4edea3]/10 blur-[120px] rounded-full pointer-events-none z-0 "></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-[#10b981]/10 blur-[120px] rounded-full pointer-events-none z-0 "></div>

      <div className="relative z-10">
        {/* Navigation */}
        <nav
          className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-[#000000]/80 backdrop-blur-2xl border-b border-white/[0.12] shadow-[0_4px_30px_rgba(0,0,0,0.1)] py-4" : "bg-transparent py-6"}`}
        >
          <div className="max-w-[1200px] mx-auto px-6 md:px-16 flex items-center justify-between">
            <div className="flex items-center gap-3 group cursor-pointer">
              <img
                src={LOGO_URL}
                alt="Syababhacks Studio"
                className="h-10 w-auto object-contain drop-shadow-[0_0_10px_rgba(78,222,163,0.5)] group-hover:scale-110 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
              <span className="font-display text-xl font-bold tracking-tighter text-white hidden sm:block group-hover:text-white transition-colors">
                SyababHacks
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-2 text-[15px] font-sans">
              <a
                href="#services"
                className="hover:text-white text-zinc-400 font-medium px-4 py-2 rounded-lg transition-colors duration-300"
              >
                Layanan
              </a>
              <a
                href="#portfolio"
                className="hover:text-white text-zinc-400 font-medium px-4 py-2 rounded-lg transition-colors duration-300"
              >
                Portofolio
              </a>
              <a
                href="#pricing"
                className="hover:text-white text-zinc-400 font-medium px-4 py-2 rounded-lg transition-colors duration-300"
              >
                Paket Harga
              </a>
              <a
                href="#why-us"
                className="hover:text-white text-zinc-400 font-medium px-4 py-2 rounded-lg transition-colors duration-300"
              >
                Keunggulan
              </a>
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
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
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
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium text-zinc-400 hover:text-white"
              >
                Layanan
              </a>
              <a
                href="#portfolio"
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium text-zinc-400 hover:text-white"
              >
                Portofolio
              </a>
              <a
                href="#pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium text-zinc-400 hover:text-white"
              >
                Paket Harga
              </a>
              <a
                href="#why-us"
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium text-zinc-400 hover:text-white"
              >
                Keunggulan
              </a>
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium text-zinc-400 hover:text-white"
              >
                FAQ
              </a>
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
              {content.hero.badge || "High-End Digital Studio"}
            </div>
            <h1 className="font-display text-[32px] md:text-[72px] font-bold text-white mb-6 max-w-4xl tracking-tight leading-[1.1] md:leading-[1.1]">
              {content.hero.titleLine1 || "Jasa Pembuatan"}{" "}
              <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60">
                {content.hero.titleLine2 || "Website UMKM & Digital"}
              </span>
            </h1>
            <p className="font-sans text-[18px] text-zinc-400 mb-12 max-w-2xl mx-auto leading-[1.6]">
              {content.hero.subtitle ||
                "Kami membantu transformasi bisnis Anda ke dunia digital dengan desain modern, performa tinggi, dan pengalaman pengguna tingkat lanjut. Sederhana, cepat, dan premium."}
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
              <h3 className="font-display text-[40px] md:text-[56px] text-white mb-2 font-bold leading-[1.1] tracking-[-0.04em]">
                {content.stats.stat1No || "50+"}
              </h3>
              <p className="font-sans text-xs font-semibold text-zinc-400 uppercase tracking-[0.05em] leading-[1]">
                {content.stats.stat1Label || "Proyek Selesai"}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="py-4 flex flex-col items-center justify-center"
            >
              <h3 className="font-display text-[40px] md:text-[56px] text-white mb-2 font-bold leading-[1.1] tracking-[-0.04em]">
                {content.stats.stat2No || "100%"}
              </h3>
              <p className="font-sans text-xs font-semibold text-zinc-400 uppercase tracking-[0.05em] leading-[1]">
                {content.stats.stat2Label || "Kepuasan Klien"}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="py-4 flex flex-col items-center justify-center"
            >
              <h3 className="font-display text-[40px] md:text-[56px] text-white mb-2 font-bold leading-[1.1] tracking-[-0.04em]">
                {content.stats.stat3No || "24/7"}
              </h3>
              <p className="font-sans text-xs font-semibold text-zinc-400 uppercase tracking-[0.05em] leading-[1]">
                {content.stats.stat3Label || "Dukungan Teknis"}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Why Website Section */}
        <section className="py-32 px-6 md:px-16 relative z-10 bg-[#050505]">
          <div className="max-w-[1200px] mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
              {/* The Problem */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-400 text-sm font-medium">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
                  {content.whyUs.oldWayBadge || "Cara Lama"}
                </div>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-[1.1] tracking-tight">
                  {content.whyUs.oldWayTitle ||
                    "Masih promosi hanya lewat status dan chat?"}
                </h2>
                <p className="font-sans text-xl text-zinc-400 font-light leading-relaxed">
                  {content.whyUs.oldWayDesc ||
                    "Calon pembeli sering ragu dan butuh informasi yang rapi sebelum percaya. Pesan yang tenggelam dan status yang kedaluwarsa membuat Anda kehilangan potensi penjualan."}
                </p>
              </motion.div>

              {/* The Solution */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="relative p-8 md:p-12 rounded-[2rem] bg-gradient-to-b from-[#111111] to-[#0a0a0a] border border-white/10 overflow-hidden"
              >
                {/* Background Glow */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2" />

                <div className="relative z-10 space-y-8">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium">
                    <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                    {content.whyUs.newWayBadge || "Solusi Modern"}
                  </div>

                  <h3 className="font-display text-3xl font-semibold text-white leading-tight">
                    {content.whyUs.newWayTitle ||
                      "Tingkatkan kredibilitas dengan website profesional."}
                  </h3>

                  <ul className="space-y-5">
                    {(content.whyUs.newWayPoints || 
                      "Menampilkan produk dan harga 24/7 tanpa henti\nKatalog dan profil brand yang menyatu dalam satu tautan rapi\nMembangun kepercayaan secara instan dengan testimoni\nNavigasi praktis langsung ke WhatsApp Anda").split('\n').map((item, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 + i * 0.1 }}
                        className="flex items-start gap-4 text-zinc-300 font-light text-lg"
                      >
                        <div className="flex-shrink-0 w-6 h-6 mt-1 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                          <svg
                            className="w-3.5 h-3.5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg>
                        </div>
                        <span className="leading-relaxed">{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* E-commerce Problem Section */}
        <section className="py-32 px-6 md:px-16 bg-gradient-to-b from-[#050505] to-[#0a0a0a] relative z-10 border-t border-white/[0.08]">
          <div className="max-w-[1200px] mx-auto">
            {/* Centered Header */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto mb-20"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-medium mb-6">
                <AlertTriangle className="w-4 h-4" />
                {content.ecommerceProblem?.badge || "Realita E-Commerce"}
              </div>
              <h2 className="font-display text-4xl md:text-5xl lg:text-[56px] font-bold text-white leading-[1.1] tracking-tight mb-6">
                {content.ecommerceProblem?.title || "Jebakan Biaya & Kompetisi"}
              </h2>
              <p className="font-sans text-xl text-zinc-400 font-light leading-relaxed">
                {content.ecommerceProblem?.subtitle || "Berjualan di marketplace besar semakin menantang dengan beban biaya yang terus meningkat."}
              </p>
            </motion.div>

            {/* 3 Problems Layout */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {[
                { title: content.ecommerceProblem?.problem1Title, desc: content.ecommerceProblem?.problem1Desc, icon: Banknote },
                { title: content.ecommerceProblem?.problem2Title, desc: content.ecommerceProblem?.problem2Desc, icon: Users },
                { title: content.ecommerceProblem?.problem3Title, desc: content.ecommerceProblem?.problem3Desc, icon: Bot }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-amber-500/30 transition-all duration-300 group overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-[50px] rounded-full translate-x-1/2 -translate-y-1/2 group-hover:bg-amber-500/10 transition-colors" />
                  <h3 className="text-2xl font-semibold text-white mb-3 tracking-tight">{item.title || `Masalah ${i+1}`}</h3>
                  <p className="text-zinc-400 font-light leading-relaxed text-[17px]">{item.desc || "Deskripsi masalah..."}</p>
                </motion.div>
              ))}
            </div>

            {/* Wide Solution Banner */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="relative rounded-[2rem] p-10 md:p-14 lg:p-16 bg-gradient-to-r from-emerald-900/40 via-[#0a0a0a] to-[#050505] border border-emerald-500/20 overflow-hidden flex flex-col lg:flex-row items-center gap-12 lg:gap-16"
            >
              {/* Decorative Elements */}
              <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-emerald-500/10 blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2" />
              
              <div className="flex-1 relative z-10 space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-400 text-sm font-semibold tracking-[0.05em] uppercase border border-emerald-500/20">
                  <Rocket className="w-4 h-4" />
                  Solusi Mandiri
                </div>
                
                <h3 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white leading-[1.1] tracking-tight">
                  {content.ecommerceProblem?.solutionTitle || "Waktunya Memiliki Website Sendiri"}
                </h3>
                
                <p className="text-lg md:text-xl text-zinc-300 font-light max-w-2xl leading-relaxed">
                  {content.ecommerceProblem?.solutionDesc || "Ambil kembali kendali bisnis Anda. Website sendiri memberi Anda kebebasan penuh tanpa potongan biaya per transaksi, tanpa perang harga yang merugikan, dan database pelanggan sepenuhnya milik Anda."}
                </p>
              </div>

              <div className="relative z-10 grid grid-cols-1 gap-4 font-medium text-emerald-100 flex-shrink-0 w-full lg:w-auto">
                {(content.ecommerceProblem?.solutionPoints || "100% Margin Keuntungan\nBebas Perang Harga\nDatabase CRM Pribadi").split('\n').filter(Boolean).map((item, i) => (
                  <div key={i} className="flex items-center gap-4 bg-emerald-500/10 backdrop-blur-sm p-4 rounded-2xl border border-emerald-500/20">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    </div>
                    <span className="text-emerald-50 text-lg">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Services Section */}
        <section
          id="services"
          className="py-32 px-6 md:px-16 relative z-10 bg-[#0a0a0a] border-y border-white/[0.08]"
        >
          <div className="max-w-[1200px] mx-auto">
            <div className="mb-16">
              <h2 className="font-display text-[32px] md:text-[48px] font-bold text-white mb-4 tracking-tight leading-[1.1]">
                {content.services?.title || "Layanan Kami"}
              </h2>
              <div className="w-24 h-1 bg-white text-black rounded-full mb-6"></div>
              <p className="font-sans text-lg text-zinc-400 max-w-2xl font-light">
                {content.services?.subtitle ||
                  "Solusi digital yang dirancang khusus untuk memenuhi kebutuhan profesional dan personal Anda dengan standar kualitas tinggi."}
              </p>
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
                        <h3 className="font-display text-2xl md:text-[32px] font-bold mb-3 tracking-tight text-white group-hover:text-white transition-colors">
                          {service.title}
                        </h3>
                        <p className="font-sans text-zinc-400 mb-8 text-base font-light leading-relaxed">
                          {service.description}
                        </p>

                        <ul className="grid sm:grid-cols-1 gap-5 mb-10 flex-grow relative z-20">
                          {service.features.map((feature: any, i: number) => (
                            <li key={i} className="flex gap-4">
                              <div className="mt-1 p-2.5 rounded-xl bg-white/5 border border-white/[0.08] h-fit backdrop-blur-md group-hover:border-white/20 transition-all">
                                {renderIcon(
                                  feature.iconName,
                                  `w-5 h-5 ${theme.icon}`,
                                )}
                              </div>
                              <div>
                                <h4 className="font-sans font-semibold text-white text-base">
                                  {feature.title}
                                </h4>
                                <p className="font-sans text-zinc-400 text-sm mt-1 leading-relaxed">
                                  {feature.desc}
                                </p>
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
        <section
          id="pricing"
          className="py-32 md:py-40 px-6 md:px-16 relative z-10 bg-[#050505] border-y border-white/[0.05]"
        >
          {/* Background glow effects */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none"></div>

          <div className="max-w-[1200px] mx-auto relative z-10">
            <div className="text-center mb-20 max-w-2xl mx-auto flex flex-col items-center">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-400 text-sm font-medium mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                {content.pricing?.badge || "Investasi Terbaik"}
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-[1.1]">
                {content.pricing?.title || "Pilihan Paket Harga"}
              </h2>
              <p className="font-sans text-xl text-zinc-400 font-light leading-relaxed">
                {content.pricing?.subtitle ||
                  "Tersedia berbagai pilihan paket yang bisa disesuaikan dengan skala dan kebutuhan digital bisnis Anda."}
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 items-start w-full max-w-5xl mx-auto">
              {/* Starter */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-[#0a0a0a]/50 backdrop-blur-xl border border-white/10 hover:border-emerald-500/30 transition-all duration-300 rounded-[2rem] p-8 flex flex-col h-full group"
              >
                <div className="mb-8">
                  <h3 className="font-display text-xl font-medium text-white mb-2 tracking-tight">
                    {content.pricing?.starter?.name || "Starter"}
                  </h3>
                  <p className="font-sans text-sm text-zinc-400 font-medium tracking-wide mb-6 uppercase">
                    {content.pricing?.starter?.level || "ESENSIAL"}
                  </p>

                  <div className="flex flex-col mb-6">
                    <span className="text-lg font-medium text-zinc-500 line-through mb-1">
                      {content.pricing?.starter?.originalPrice || "Rp250.000"}
                    </span>
                    <div className="font-display text-4xl font-bold text-white flex items-end tracking-tight">
                      {content.pricing?.starter?.mainPrice || "Rp150"}
                      <span className="text-xl text-emerald-400 font-medium tracking-normal mb-1">
                        {content.pricing?.starter?.suffixPrice || ".000"}
                      </span>
                    </div>
                  </div>

                  <p className="font-sans text-zinc-400 text-sm leading-relaxed border-b border-white/10 pb-6">
                    {content.pricing?.starter?.description ||
                      "Cocok untuk landing page sederhana, profil usaha, atau undangan digital."}
                  </p>
                </div>

                <ul className="flex flex-col gap-4 mb-8 flex-1">
                  {(content.pricing?.starter?.features || "1 Halaman Landing Page\nDesain Template Premium\nResponsif (Mobile & Desktop)\nRevisi Minor 1x\nSelesai dalam 3 Hari")
                    .split("\n")
                    .map((feat, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-zinc-300 text-sm hover:text-white transition-colors"
                      >
                        <CheckCircle2 className="w-5 h-5 text-emerald-500/70 shrink-0" />
                        <span className="leading-tight pt-0.5">{feat}</span>
                      </li>
                    ))}
                </ul>

                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center py-3.5 rounded-xl bg-white/5 hover:bg-emerald-500/10 text-white font-medium transition-all border border-white/10 hover:border-emerald-500/30 group-hover:text-emerald-400"
                >
                  {content.pricing?.starter?.buttonText || "Pilih Starter"}
                </a>
              </motion.div>

              {/* Business (Highlighted) */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="relative p-[1px] rounded-[2rem] bg-gradient-to-b from-emerald-400 to-emerald-900/20 shadow-2xl shadow-emerald-900/20 -mt-4 lg:scale-105 z-10"
              >
                {/* Badge */}
                <div className="absolute -top-4 left-0 right-0 flex justify-center z-20">
                  <div className="bg-emerald-400 text-emerald-950 font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-widest shadow-lg shadow-emerald-500/25">
                    Terpopuler
                  </div>
                </div>

                <div className="bg-[#0f1411] border border-transparent rounded-[2rem] p-8 flex flex-col h-full relative overflow-hidden">
                  {/* Inner Glow */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[60px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/2"></div>

                  <div className="relative z-10 mb-8">
                    <h3 className="font-display text-2xl font-semibold text-white mb-2 tracking-tight">
                      {content.pricing?.business?.name || "Business"}
                    </h3>
                    <p className="font-sans text-sm text-emerald-400 font-semibold tracking-wide mb-6 uppercase">
                      {content.pricing?.business?.level || "PROFESIONAL"}
                    </p>

                    <div className="flex flex-col mb-6">
                      <span className="text-sm font-medium text-emerald-400/80 mb-1">
                        {content.pricing?.business?.pricePrefix || "Mulai dari"}
                      </span>
                      <div className="font-display text-5xl font-bold text-white flex items-end tracking-tight">
                        {content.pricing?.business?.mainPrice || "Rp350"}
                        <span className="text-xl text-emerald-400 font-medium tracking-normal mb-1.5">
                          {content.pricing?.business?.suffixPrice || ".000"}
                        </span>
                      </div>
                    </div>

                    <p className="font-sans text-zinc-300 text-sm leading-relaxed border-b border-emerald-500/20 pb-6">
                      {content.pricing?.business?.description ||
                        "Untuk UMKM yang butuh katalog, testimoni, tombol WhatsApp, dan desain lebih rapi dengan akses Admin."}
                    </p>
                  </div>

                  <ul className="flex flex-col gap-4 mb-8 flex-1 relative z-10">
                    {(content.pricing?.business?.features || "Up to 5 Halaman\nKustom Desain Lengkap\nKatalog / Sistem Order (WA)\nAkses Admin Panel\nSelesai dalam 7 Hari")
                      .split("\n")
                      .map((feat, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-white text-sm"
                        >
                          <div className="rounded-full bg-emerald-500 p-0.5 shrink-0">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#0f1411]" />
                          </div>
                          <span className="leading-tight pt-px">{feat}</span>
                        </li>
                      ))}
                  </ul>

                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-10 w-full text-center py-4 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-bold transition-all shadow-[0_0_20px_rgba(52,211,153,0.3)] hover:shadow-[0_0_30px_rgba(52,211,153,0.5)] transform hover:-translate-y-0.5"
                  >
                    {content.pricing?.business?.buttonText || "Pilih Business"}
                  </a>
                </div>
              </motion.div>

              {/* Custom */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-[#0a0a0a]/50 backdrop-blur-xl border border-white/10 hover:border-emerald-500/30 transition-all duration-300 rounded-[2rem] p-8 flex flex-col h-full group"
              >
                <div className="mb-8">
                  <h3 className="font-display text-xl font-medium text-white mb-2 tracking-tight">
                    {content.pricing?.custom?.name || "Custom"}
                  </h3>
                  <p className="font-sans text-sm text-zinc-400 font-medium tracking-wide mb-6 uppercase">
                    {content.pricing?.custom?.level || "KORPORAT & SAAS"}
                  </p>

                  <div className="flex flex-col mb-6 min-h-[96px] justify-center">
                    <div className="font-display text-3xl font-bold text-white tracking-tight">
                      {content.pricing?.custom?.priceText || "Konsultasi"}
                    </div>
                  </div>

                  <p className="font-sans text-zinc-400 text-sm leading-relaxed border-b border-white/10 pb-6">
                    {content.pricing?.custom?.description || "Untuk sistem web kompleks, dashboard bisnis, absensi, SaaS sederhana, dan fitur khusus lainnya."}
                  </p>
                </div>

                <ul className="flex flex-col gap-4 mb-8 flex-1">
                  {(content.pricing?.custom?.features || "Fitur Sesuai Request\nSistem Database & Auth\nDesain UI/UX Eksklusif\nIntegrasi Pihak Ketiga\nOptimasi Kecepatan Ekstra")
                    .split("\n")
                    .map((feat, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-zinc-300 text-sm hover:text-white transition-colors"
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-500/70 shrink-0" />
                      <span className="leading-tight pt-0.5">{feat}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center py-3.5 rounded-xl bg-white/5 hover:bg-emerald-500/10 text-white font-medium transition-all border border-white/10 hover:border-emerald-500/30 group-hover:text-emerald-400"
                >
                  {content.pricing?.custom?.buttonText || "Hubungi Kami"}
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section
          className="py-32 md:py-40 px-6 md:px-16 border-y border-white/[0.08] bg-[#0a0a0a] relative z-10"
          id="process"
        >
          <div className="max-w-[1200px] mx-auto text-center mb-16">
            <h2 className="font-display text-[32px] md:text-[48px] font-bold text-white mb-4 tracking-tight leading-[1.1]">
              {content.process?.title || "Cara Kami Bekerja"}
            </h2>

            <p className="font-sans text-lg text-zinc-400 max-w-2xl mx-auto font-normal leading-relaxed">
              {content.process?.subtitle ||
                "Proses transparan dan efisien dari ide hingga peluncuran."}
            </p>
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
              <h3 className="font-display text-[20px] font-semibold text-white mb-3 tracking-tight">
                1. {content.process?.step1Title || "Konsultasi"}
              </h3>
              <p className="font-sans text-zinc-400 font-light">
                {content.process?.step1Desc || "Kami mendengarkan visi Anda, menganalisis kebutuhan bisnis, dan merancang strategi digital yang tepat sasaran."}
              </p>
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
              <h3 className="font-display text-[20px] font-semibold text-white mb-3 tracking-tight">
                2. {content.process?.step2Title || "Pengerjaan"}
              </h3>
              <p className="font-sans text-zinc-400 font-light">
                {content.process?.step2Desc || "Tim ahli kami memulai proses desain dan pengembangan dengan laporan progres berkala untuk Anda."}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative z-10 flex flex-col items-center text-center group"
            >
              <div className="w-24 h-24 rounded-full bg-[#0a0a0a] border border-white/[0.12] flex items-center justify-center mb-6 group-hover:border-white/30 group-hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] transition-all duration-300">
                <Rocket className="w-10 h-10 text-[#4edea3]" />
              </div>
              <h3 className="font-display text-[20px] font-semibold text-white mb-3 tracking-tight">
                3. {content.process?.step3Title || "Peluncuran"}
              </h3>
              <p className="font-sans text-zinc-400 font-light">
                {content.process?.step3Desc || "Setelah pengujian menyeluruh, website siap diluncurkan dan mulai menghasilkan konversi untuk bisnis Anda."}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section
          id="portfolio"
          className="py-32 md:py-40 px-6 md:px-16 relative z-10 bg-[#000000]"
        >
          <div className="max-w-[1200px] mx-auto">
            <div className="mb-16">
              <h2 className="font-display text-[32px] md:text-[48px] font-bold text-white mb-4 tracking-tight leading-[1.1]">
                {content.portfolio?.title || "Demo Project"}
              </h2>
              <div className="w-24 h-1 bg-white text-black rounded-full mb-6"></div>
              <p className="font-sans text-lg text-zinc-400 max-w-2xl font-light">
                {content.portfolio?.subtitle ||
                  "Eksplorasi contoh tampilan dan konsep website yang dapat kami kembangkan untuk Anda."}
              </p>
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
                    onOpenLightbox={(item, idx) =>
                      setLightboxData({ item, initialIndex: idx })
                    }
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Why Us Section */}
        <section
          id="why-us"
          className="py-32 md:py-40 px-6 md:px-16 bg-[#0a0a0a] border-y border-white/[0.08] relative z-10"
        >
          <div className="max-w-[1200px] mx-auto relative z-10">
            <div className="mb-16">
              <h2 className="font-display text-[32px] md:text-[48px] font-bold text-white mb-4 tracking-tight leading-[1.1]">
                {content.hackValue?.title || 'The "Hack" Value'}
              </h2>
              <div className="w-24 h-1 bg-white text-black rounded-full mb-6"></div>
              <p className="font-sans text-lg text-zinc-400 max-w-2xl font-light">
                {content.hackValue?.subtitle ||
                  "Kenapa memilih Syababhacks Studio sebagai partner digital Anda?"}
              </p>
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
                  <h3 className="font-display text-[24px] md:text-[32px] font-semibold tracking-tight mb-4 text-white">
                    {content.hackValue?.point1Title || "Instan & Cepat"}
                  </h3>
                  <p className="font-sans text-zinc-400 leading-relaxed font-light text-base md:text-lg max-w-md">
                    {content.hackValue?.point1Desc || "Website langsung aktif dan bisa digunakan dalam hitungan hari tanpa proses berbelit. Fokus pada bisnis Anda, biarkan kami yang mengurus teknisnya."}
                  </p>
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
                  <h3 className="font-display text-2xl font-bold tracking-tight mb-4 text-white">
                    {content.hackValue?.point2Title || "Mandiri"}
                  </h3>
                  <p className="font-sans text-zinc-400 leading-relaxed font-light text-base">
                    {content.hackValue?.point2Desc || "Anda punya kendali penuh atas konten katalog melalui Admin Panel yang user-friendly."}
                  </p>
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
                  <h3 className="font-display text-2xl font-bold tracking-tight mb-4 text-white">
                    {content.hackValue?.point3Title || "Tanpa Batas"}
                  </h3>
                  <p className="font-sans text-zinc-400 leading-relaxed font-light text-base">
                    {content.hackValue?.point3Desc || "Kirim undangan pernikahan digital ke ribuan tamu tanpa biaya tambahan per orang."}
                  </p>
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
                  <h3 className="font-display text-[24px] md:text-[32px] font-semibold tracking-tight mb-4 text-white">
                    {content.hackValue?.point4Title || "Harga Fleksibel"}
                  </h3>
                  <p className="font-sans text-zinc-400 leading-relaxed font-light text-base md:text-lg max-w-md">
                    {content.hackValue?.point4Desc || "Bayar seikhlasnya sesuai budget Anda. Kami mengutamakan solusi dan silaturahmi agar setiap bisnis bisa go digital."}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section
          id="faq"
          className="py-32 md:py-40 px-6 md:px-16 bg-[#000000] relative z-10"
        >
          <div className="max-w-[1024px] mx-auto">
            <div className="mb-16">
              <h2 className="font-display text-[32px] md:text-[48px] font-bold text-white mb-4 tracking-tight leading-[1.1]">
                {content.faq?.title || "Pertanyaan Umum"}
              </h2>
              <div className="w-24 h-1 bg-white text-black rounded-full mb-6"></div>
              <p className="font-sans text-lg text-zinc-400 max-w-2xl font-light">
                {content.faq?.subtitle ||
                  "Jawaban untuk pertanyaan yang sering diajukan oleh klien kami."}
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  q: "Apakah saya bisa mengelola isi website sendiri?",
                  a: "Tentu! Untuk paket Bisnis, kami sediakan Admin Panel khusus agar Anda bisa menambah atau mengubah katalog produk tanpa perlu paham coding.",
                },
                {
                  q: "Berapa lama proses pengerjaannya?",
                  a: "Sangat cepat. Begitu data kami terima, website Anda bisa langsung mengudara (Live) dalam 2-5 hari kerja.",
                },
                {
                  q: "Bagaimana dengan domain dan hosting?",
                  a: "Tenang, sudah kami urus semua. Anda tinggal terima beres, sudah termasuk domain dan hosting gratis.",
                },
                {
                  q: "Berapa harganya?",
                  a: "Di Syababhacks Studio, kami mengutamakan solusi dan silaturahmi. Anda bisa bayar sesuai budget Anda atau seikhlasnya. Kami ingin setiap bisnis dan momen bahagia bisa memiliki wajah digital yang layak tanpa terhalang biaya.",
                },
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

            <h2 className="font-display text-[32px] md:text-[56px] font-bold mb-6 tracking-tight text-white leading-[1.1]">
              {content.cta?.titleLine1 || "Siap Mewujudkan"}{" "}
              <span className="">
                {content.cta?.titleLine2 || "Visi Digital Anda?"}
              </span>
            </h2>
            <p className="font-sans text-base md:text-xl text-zinc-400 mb-10 md:mb-12 font-light max-w-2xl mx-auto relative z-10">
              {content.cta?.subtitle ||
                "Mari diskusikan kebutuhan Anda dan temukan solusi terbaik bersama kami hari ini."}
            </p>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex px-8 py-4 rounded-full bg-white text-black hover:bg-zinc-200 font-bold items-center justify-center gap-3 transition-colors text-sm md:text-base relative z-10"
            >
              <WhatsAppIcon className="w-5 h-5 flex-shrink-0" />
              {content.cta?.buttonText || "Konsultasi Sekarang"}
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer className="w-full pt-20 pb-8 bg-[#000000] border-t border-white/[0.12] relative z-10">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-16">
              <div className="md:col-span-4 lg:col-span-5">
                <a
                  className="font-display text-[30px] font-bold tracking-[0em] text-[#4edea3] block mb-4"
                  href="#"
                >
                  SyababHacks
                </a>
                <p className="font-sans text-zinc-400 text-base font-normal max-w-sm mt-4 leading-[1.5]">
                  {content.footer?.brandDesc ||
                    "Solusi digital cerdas untuk bisnis dan momen tak terlupakan Anda."}
                </p>
              </div>

              <div className="md:col-span-8 lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10">
                <div className="flex flex-col gap-4">
                  <h4 className="font-display text-white text-[30px] font-semibold mb-1">
                    Kontak Kami
                  </h4>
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
                  <h4 className="font-display text-white text-[30px] font-semibold mb-1">
                    Alamat
                  </h4>
                  <div className="font-sans text-zinc-400 flex items-start gap-3 text-base font-normal leading-[1.5] w-fit group">
                    <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#86948a] group-hover:text-white group-hover:drop-shadow-[0_0_8px_rgba(78,222,163,0.5)] transition-colors" />
                    <span className="group-hover:text-white transition-colors">
                      Karang Agung, Lubai Ulu,
                      <br />
                      Muara Enim, Sumatera Selatan
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-white/[0.08] flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="font-sans text-[#86948a] text-xs font-semibold uppercase tracking-[0.05em] leading-[1] text-center md:text-left">
                &copy; {new Date().getFullYear()}{" "}
                {content.footer?.copyright ||
                  "Syababhacks Studio. All rights reserved."}
              </p>
              <div className="flex items-center justify-center md:justify-start gap-6 text-[#86948a] font-sans font-semibold text-xs uppercase tracking-[0.05em] leading-[1]">
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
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

function FAQItem({
  question,
  answer,
}: {
  key?: React.Key;
  question: string;
  answer: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="glass-panel border-white/[0.12] rounded-2xl overflow-hidden hover:bg-white/[0.04] transition-colors">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-5 md:px-8 md:py-6 text-left flex items-center justify-between focus:outline-none"
      >
        <span className="font-sans font-medium text-base md:text-lg pr-8 text-white">
          {question}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-zinc-400 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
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

function ProjectCard({
  item,
  index,
  onOpenLightbox,
}: {
  key?: React.Key;
  item: any;
  index: number;
  onOpenLightbox: (item: any, index: number) => void;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleDragEnd = (e: any, { offset }: any) => {
    if (offset.x < -50) {
      setCurrentIndex((prev) => (prev + 1) % item.images.length);
    } else if (offset.x > 50) {
      setCurrentIndex(
        (prev) => (prev - 1 + item.images.length) % item.images.length,
      );
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const width = rect.width;

    if (x < width * 0.25) {
      // Left 25%
      setCurrentIndex(
        (prev) => (prev - 1 + item.images.length) % item.images.length,
      );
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

  const isLarge = item.size
    ? item.size === "large"
    : index % 4 === 0 || index % 4 === 3;

  let aspectClass = item.aspectRatio || "";
  if (!aspectClass) {
    if (item.orientation === "portrait") aspectClass = "aspect-[3/4]";
    else if (item.orientation === "square") aspectClass = "aspect-square";
    else if (item.orientation === "landscape")
      aspectClass = "aspect-[4/3] md:aspect-[16/9]";
    else
      aspectClass = isLarge ? "aspect-[4/3] md:aspect-[16/9]" : "aspect-[4/3]";
  }

  const colSpanClass =
    item.gridColumnSpan || (isLarge ? "md:col-span-2" : "md:col-span-1");
  const rowSpanClass = item.gridRowSpan || "";
  const borderRadiusClass = item.borderRadius || "rounded-[2rem]";
  const customOrder =
    item.order !== undefined && item.order !== null
      ? { order: item.order }
      : {};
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
          <h4 className="text-lg md:text-xl lg:text-2xl font-display font-bold text-white mb-1">
            {item.title}
          </h4>
          <p
            className={`${item.categoryColor || "text-[#4edea3]"} text-xs md:text-sm font-sans font-medium`}
          >
            {item.category}
          </p>
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-6 md:bottom-8 right-6 md:right-8 flex gap-1.5 z-10">
        {item.images.map((_: any, i: number) => (
          <button
            key={i}
            onClick={(e) => {
              e.stopPropagation();
              setCurrentIndex(i);
            }}
            className={`h-1.5 rounded-full transition-all duration-300 ${i === currentIndex ? "bg-[#4edea3] w-4 shadow-[0_0_5px_rgba(78,222,163,0.8)]" : "bg-white/40 hover:bg-white/60 w-1.5"}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </motion.div>
  );
}

function Lightbox({
  data,
  onClose,
}: {
  data: { item: any; initialIndex: number };
  onClose: () => void;
}) {
  const [currentIndex, setCurrentIndex] = useState(data.initialIndex);
  const { item } = data;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft")
        setCurrentIndex(
          (prev) => (prev - 1 + item.images.length) % item.images.length,
        );
      if (e.key === "ArrowRight")
        setCurrentIndex((prev) => (prev + 1) % item.images.length);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [item.images.length, onClose]);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex(
      (prev) => (prev - 1 + item.images.length) % item.images.length,
    );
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
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-white/70 hover:text-white z-50 p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors border border-white/[0.12]"
      >
        <X className="w-6 h-6" />
      </button>

      {item.images.length > 1 && (
        <button
          onClick={handlePrev}
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white z-50 p-3 bg-white/5 hover:bg-white/10 rounded-full transition-colors border border-white/[0.12]"
        >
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
        <button
          onClick={handleNext}
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white z-50 p-3 bg-white/5 hover:bg-white/10 rounded-full transition-colors border border-white/[0.12]"
        >
          <ChevronRight className="w-8 h-8" />
        </button>
      )}

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white font-sans bg-black/50 backdrop-blur-md px-4 py-2 rounded-full text-sm font-medium border border-[#4edea3]/30">
        {currentIndex + 1} / {item.images.length}
      </div>
    </motion.div>
  );
}
