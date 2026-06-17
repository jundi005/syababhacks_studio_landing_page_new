import React, { useState, useEffect, useRef } from "react";
import { usePortfolio, PortfolioItem } from "../hooks/usePortfolio";
import { useServices, ServiceItem, ServiceFeature } from "../hooks/useServices";
import { useWebsiteContent, WebsiteContent, WebsiteContentContext } from "../hooks/useWebsiteContent";
import {
  Plus, Trash2, Edit2, Save, X, ArrowLeft, Image as ImageIcon,
  LogOut, Upload, LayoutDashboard, Settings, Smartphone, Globe,
  Users, CheckCircle2, Video, Briefcase, Heart, Zap, Infinity as InfinityIcon,
  HeartHandshake, Monitor, Tablet
} from "lucide-react";
import { Link } from "react-router-dom";
import { auth, loginWithGoogle, logout } from "../firebase";
import { onAuthStateChanged, User } from "firebase/auth";
import Home from "./Home";

// Helper to render icons based on string name
const renderIcon = (name: string, className: string) => {
  const icons: Record<string, any> = {
    LayoutDashboard, Settings, Smartphone, Globe, Users,
    CheckCircle2, Video, ImageIcon, Briefcase, Heart, Zap,
    InfinityIcon, HeartHandshake,
  };
  const IconComponent = icons[name] || Settings;
  return <IconComponent className={className} />;
};

export default function Admin() {
  const [activeTab, setActiveTab] = useState<"portfolio" | "services" | "content">("content");

  // Auth State
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Layout State
  const [leftPaneWidth, setLeftPaneWidth] = useState(45);
  const [isDraggingPane, setIsDraggingPane] = useState(false);
  const [previewMode, setPreviewMode] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const previewContainerRef = useRef<HTMLDivElement>(null);
  const [previewScale, setPreviewScale] = useState(1);
  const [isPreviewReady, setIsPreviewReady] = useState(false);

  useEffect(() => {
    const updateScale = () => {
      if (!previewContainerRef.current) return;
      const containerWidth = previewContainerRef.current.clientWidth;
      const targetWidth = previewMode === "desktop" ? 1280 : previewMode === "tablet" ? 768 : 375;
      
      if (containerWidth < targetWidth) {
         setPreviewScale((containerWidth * 0.95) / targetWidth); // 95% to leave some margin
      } else {
         setPreviewScale(1);
      }
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [previewMode, leftPaneWidth]);

  // Content State
  const { content, loading: contentLoading, updateContent } = useWebsiteContent();
  const [editingContent, setEditingContent] = useState<WebsiteContent | null>(null);

  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (e.data?.type === "PREVIEW_READY") {
        setIsPreviewReady(true);
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  useEffect(() => {
    if (isPreviewReady && iframeRef.current?.contentWindow && editingContent) {
      iframeRef.current.contentWindow.postMessage(
        { type: "UPDATE_CONTENT", content: editingContent },
        "*"
      );
    }
  }, [isPreviewReady, editingContent]);

  // Portfolio State
  const { items: portfolioItems, loading: portfolioLoading, addItem: addPortfolio, updateItem: updatePortfolio, deleteItem: deletePortfolio, resetToDefault: resetPortfolio } = usePortfolio();
  const [editingPortfolioId, setEditingPortfolioId] = useState<string | null>(null);
  const [isAddingPortfolio, setIsAddingPortfolio] = useState(false);
  const [portfolioData, setPortfolioData] = useState<Omit<PortfolioItem, "id" | "createdAt">>({ title: "", category: "", categoryColor: "text-emerald-400", images: [""], size: "small", orientation: "landscape", });

  // Services State
  const { items: servicesItems, loading: servicesLoading, addItem: addService, updateItem: updateService, deleteItem: deleteService, resetToDefault: resetServices } = useServices();
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [isAddingService, setIsAddingService] = useState(false);
  const [serviceData, setServiceData] = useState<Omit<ServiceItem, "id" | "createdAt">>({ title: "", description: "", image: "", themeColor: "cyan", features: [] });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!contentLoading && content && !editingContent) {
      setEditingContent(content);
    }
  }, [contentLoading, content, editingContent]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggingPane) return;
      const newWidth = (e.clientX / window.innerWidth) * 100;
      if (newWidth >= 20 && newWidth <= 80) {
        setLeftPaneWidth(newWidth);
      }
    };
    const handleMouseUp = () => {
      setIsDraggingPane(false);
    };

    if (isDraggingPane) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      document.body.style.cursor = "col-resize";
      document.body.style.userSelect = "none";
    } else {
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };
  }, [isDraggingPane]);

  // Auth Guards
  if (authLoading) return <div className="min-h-screen bg-[#051424] flex items-center justify-center"><div className="w-8 h-8 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin"></div></div>;
  if (!user) return (
    <div className="min-h-screen bg-[#051424] text-slate-50 flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full bg-[#0f172a]/50 border border-white/10 rounded-2xl p-8 backdrop-blur-sm text-center">
        <h1 className="text-2xl font-bold mb-4">Admin Login</h1>
        <p className="text-slate-400 mb-8">Silakan login menggunakan akun Google Anda.</p>
        <button onClick={loginWithGoogle} className="w-full px-6 py-3 bg-white text-slate-950 font-bold rounded-xl hover:scale-105 transition-transform text-center shadow">Login dengan Google</button>
      </div>
    </div>
  );
  if (user.email !== "assuddy005@gmail.com") return (
    <div className="min-h-screen bg-[#051424] text-slate-50 flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full bg-[#0f172a]/50 border border-red-500/20 rounded-2xl p-8 text-center text-slate-300">
        <h1 className="text-2xl font-bold text-white mb-4">Akses Ditolak</h1>
        <p className="mb-8">Akun {user.email} tidak memiliki izin.</p>
        <button onClick={logout} className="px-6 py-3 bg-red-500 text-slate-950 font-bold rounded-xl w-full">Logout & Ganti Akun</button>
      </div>
    </div>
  );

  const handleSaveContent = async () => {
    if (!editingContent) return;
    try { await updateContent(editingContent); alert("Konten website berhasil diperbarui!"); }
    catch (e: any) { alert("Gagal menyimpan konten: " + e.message); }
  };

  const handleTextChange = (section: keyof WebsiteContent, key: string, val: string) => {
    setEditingContent(prev => prev ? { ...prev, [section]: { ...(prev[section] || {}), [key]: val } } as WebsiteContent : null);
  };
  const handleDeepChange = (section: keyof WebsiteContent, sub: string, key: string, val: string) => {
    setEditingContent(prev => {
        if (!prev) return null;
        const sec = prev[section] as any;
        return { ...prev, [section]: { ...sec, [sub]: { ...sec[sub], [key]: val } } };
    });
  };

  const handleSavePortfolio = async () => {
    try {
      if (editingPortfolioId) {
        await updatePortfolio(editingPortfolioId, portfolioData);
      } else {
        await addPortfolio(portfolioData);
      }
      setIsAddingPortfolio(false);
      setEditingPortfolioId(null);
      setPortfolioData({ title: "", category: "", categoryColor: "text-emerald-400", images: [""], size: "small", orientation: "landscape" });
    } catch (e: any) { alert("Error: " + e.message); }
  };

  const handlePortfolioImageUpload = async (event: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let width = img.width;
        let height = img.height;

        const MAX_WIDTH = 1920;
        const MAX_HEIGHT = 1920;

        if (width > height) {
          if (width > MAX_WIDTH) { height *= MAX_WIDTH / width; width = MAX_WIDTH; }
        } else {
          if (height > MAX_HEIGHT) { width *= MAX_HEIGHT / height; height = MAX_HEIGHT; }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx?.drawImage(img, 0, 0, width, height);

        const dataUrl = canvas.toDataURL("image/webp", 0.85);
        const newImages = [...portfolioData.images];
        newImages[idx] = dataUrl;
        setPortfolioData(prev => ({ ...prev, images: newImages }));
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleEditPortfolioClick = (item: PortfolioItem) => {
    setPortfolioData({ ...item });
    setEditingPortfolioId(item.id);
    setIsAddingPortfolio(true);
  };

  const handleSaveService = async () => {
    try {
      if (editingServiceId) {
         await updateService(editingServiceId, serviceData);
      } else {
         await addService({ ...serviceData, features: serviceData.features || [] });
      }
      setIsAddingService(false);
      setEditingServiceId(null);
      setServiceData({ title: "", description: "", image: "", themeColor: "cyan", features: [] });
    } catch (e: any) { alert("Error: " + e.message); }
  };

  const handleEditServiceClick = (item: ServiceItem) => {
     setServiceData({ ...item, features: item.features || [] });
     setEditingServiceId(item.id);
     setIsAddingService(true);
  };

  // --- RENDERING FORM FIELDS ---
  const renderInput = (label: string, value: string, onChange: (v: string) => void, multiline = false) => (
    <div className="mb-4">
      <label className="block text-sm font-medium text-slate-400 mb-2">{label}</label>
      {multiline ? (
        <textarea rows={3} value={value} onChange={e => onChange(e.target.value)} className="w-full bg-[#051424] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:border-emerald-500" />
      ) : (
        <input type="text" value={value} onChange={e => onChange(e.target.value)} className="w-full bg-[#051424] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:border-emerald-500" />
      )}
    </div>
  );

  if (activeTab === "content" && editingContent) {
    return (
      <div className="flex flex-col lg:flex-row bg-[#051424] text-slate-50 font-sans h-[100dvh] overflow-hidden">
        {/* Left Panel */}
        <div 
          className="w-full h-full overflow-y-auto border-r border-white/10 relative custom-scrollbar pb-12 lg:w-auto flex-shrink-0"
          style={{ width: window.innerWidth >= 1024 ? `${leftPaneWidth}%` : '100%' }}
        >
          <div className="sticky top-0 z-30 bg-[#051424]/95 backdrop-blur-xl p-4 sm:p-6 border-b border-white/10 flex justify-between items-center">
             <div className="flex items-center gap-4">
                <button onClick={() => setActiveTab("portfolio")} className="p-2 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-emerald-400 rounded-xl"><ArrowLeft className="w-5 h-5" /></button>
                <div><h2 className="text-xl font-bold text-white">CMS Editor</h2></div>
             </div>
             <div className="flex gap-2">
                <button onClick={() => setEditingContent(content)} className="px-4 py-2 bg-white/5 text-slate-300 rounded-xl font-medium text-sm">Batal</button>
                <button onClick={handleSaveContent} className="px-4 py-2 bg-emerald-500 text-emerald-950 font-bold rounded-xl flex items-center gap-2 text-sm"><Save className="w-4 h-4" /> Simpan</button>
             </div>
          </div>
          <div className="p-6 space-y-10">
            {/* HER0 */}
            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="font-bold text-emerald-400 mb-4">Bagian Hero</h3>
              {renderInput("Badge", editingContent.hero.badge, v => handleTextChange("hero", "badge", v))}
              {renderInput("Title Line 1", editingContent.hero.titleLine1, v => handleTextChange("hero", "titleLine1", v))}
              {renderInput("Title Line 2", editingContent.hero.titleLine2, v => handleTextChange("hero", "titleLine2", v))}
              {renderInput("Subtitle", editingContent.hero.subtitle, v => handleTextChange("hero", "subtitle", v), true)}
            </div>

            {/* WHY US */}
            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="font-bold text-emerald-400 mb-4">Bagian Masalah (Why Us)</h3>
              {renderInput("Old Way Badge", editingContent.whyUs.oldWayBadge, v => handleTextChange("whyUs", "oldWayBadge", v))}
              {renderInput("Old Way Title", editingContent.whyUs.oldWayTitle, v => handleTextChange("whyUs", "oldWayTitle", v))}
              {renderInput("Old Way Desc", editingContent.whyUs.oldWayDesc, v => handleTextChange("whyUs", "oldWayDesc", v), true)}
              {renderInput("New Way Badge", editingContent.whyUs.newWayBadge, v => handleTextChange("whyUs", "newWayBadge", v))}
              {renderInput("New Way Title", editingContent.whyUs.newWayTitle, v => handleTextChange("whyUs", "newWayTitle", v))}
              {renderInput("New Way Points (Pisahkan baris)", editingContent.whyUs.newWayPoints, v => handleTextChange("whyUs", "newWayPoints", v), true)}
            </div>

            {/* ECOMMERCE PROBLEM */}
            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="font-bold text-emerald-400 mb-4">Solusi E-Commerce</h3>
              {renderInput("Badge", editingContent.ecommerceProblem.badge, v => handleTextChange("ecommerceProblem", "badge", v))}
              {renderInput("Title", editingContent.ecommerceProblem.title, v => handleTextChange("ecommerceProblem", "title", v))}
              {renderInput("Subtitle", editingContent.ecommerceProblem.subtitle, v => handleTextChange("ecommerceProblem", "subtitle", v), true)}
              
              <div className="my-4 border-l-2 border-emerald-500/30 pl-4">
                 <p className="font-semibold text-white mb-2 text-sm">Poin Masalah 1</p>
                 {renderInput("Judul", editingContent.ecommerceProblem.problem1Title, v => handleTextChange("ecommerceProblem", "problem1Title", v))}
                 {renderInput("Deskripsi", editingContent.ecommerceProblem.problem1Desc, v => handleTextChange("ecommerceProblem", "problem1Desc", v), true)}
              </div>
              <div className="my-4 border-l-2 border-emerald-500/30 pl-4">
                 <p className="font-semibold text-white mb-2 text-sm">Poin Masalah 2</p>
                 {renderInput("Judul", editingContent.ecommerceProblem.problem2Title, v => handleTextChange("ecommerceProblem", "problem2Title", v))}
                 {renderInput("Deskripsi", editingContent.ecommerceProblem.problem2Desc, v => handleTextChange("ecommerceProblem", "problem2Desc", v), true)}
              </div>
              <div className="my-4 border-l-2 border-emerald-500/30 pl-4">
                 <p className="font-semibold text-white mb-2 text-sm">Poin Masalah 3</p>
                 {renderInput("Judul", editingContent.ecommerceProblem.problem3Title, v => handleTextChange("ecommerceProblem", "problem3Title", v))}
                 {renderInput("Deskripsi", editingContent.ecommerceProblem.problem3Desc, v => handleTextChange("ecommerceProblem", "problem3Desc", v), true)}
              </div>

              {renderInput("Solution Title", editingContent.ecommerceProblem.solutionTitle, v => handleTextChange("ecommerceProblem", "solutionTitle", v))}
              {renderInput("Solution Desc", editingContent.ecommerceProblem.solutionDesc, v => handleTextChange("ecommerceProblem", "solutionDesc", v), true)}
              {renderInput("Points Solusi (Pisahkan baris)", editingContent.ecommerceProblem.solutionPoints, v => handleTextChange("ecommerceProblem", "solutionPoints", v), true)}
            </div>

            {/* SERVICES */}
            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="font-bold text-emerald-400 mb-4">Layanan Kami</h3>
              {renderInput("Title", editingContent.services.title, v => handleTextChange("services", "title", v))}
              {renderInput("Subtitle", editingContent.services.subtitle, v => handleTextChange("services", "subtitle", v), true)}
            </div>

            {/* PORTFOLIO */}
            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="font-bold text-emerald-400 mb-4">Portfolio / Demo Project</h3>
              {renderInput("Title", editingContent.portfolio.title, v => handleTextChange("portfolio", "title", v))}
              {renderInput("Subtitle", editingContent.portfolio.subtitle, v => handleTextChange("portfolio", "subtitle", v), true)}
            </div>

            {/* PRICING */}
            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="font-bold text-emerald-400 mb-4">Pilihan Paket Harga</h3>
              {renderInput("Badge", editingContent.pricing.badge, v => handleTextChange("pricing", "badge", v))}
              {renderInput("Title", editingContent.pricing.title, v => handleTextChange("pricing", "title", v))}
              {renderInput("Subtitle", editingContent.pricing.subtitle, v => handleTextChange("pricing", "subtitle", v), true)}
              
              <div className="mt-8 pt-6 border-t border-white/10">
                 <h4 className="font-semibold text-white mb-4">Paket Starter</h4>
                 {renderInput("Nama Paket", editingContent.pricing.starter.name, v => handleDeepChange("pricing", "starter", "name", v))}
                 {renderInput("Level (Badge)", editingContent.pricing.starter.level, v => handleDeepChange("pricing", "starter", "level", v))}
                 {renderInput("Harga Coret (Original)", editingContent.pricing.starter.originalPrice, v => handleDeepChange("pricing", "starter", "originalPrice", v))}
                 {renderInput("Harga Angka Utama", editingContent.pricing.starter.mainPrice, v => handleDeepChange("pricing", "starter", "mainPrice", v))}
                 {renderInput("Akhiran Harga", editingContent.pricing.starter.suffixPrice, v => handleDeepChange("pricing", "starter", "suffixPrice", v))}
                 {renderInput("Deskripsi", editingContent.pricing.starter.description, v => handleDeepChange("pricing", "starter", "description", v), true)}
                 {renderInput("Fitur (Pisahkan baris)", editingContent.pricing.starter.features, v => handleDeepChange("pricing", "starter", "features", v), true)}
                 {renderInput("Teks Tombol", editingContent.pricing.starter.buttonText, v => handleDeepChange("pricing", "starter", "buttonText", v))}
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                 <h4 className="font-semibold text-white mb-4">Paket Business</h4>
                 {renderInput("Nama Paket", editingContent.pricing.business.name, v => handleDeepChange("pricing", "business", "name", v))}
                 {renderInput("Level (Badge)", editingContent.pricing.business.level, v => handleDeepChange("pricing", "business", "level", v))}
                 {renderInput("Prefix Harga (Mulai dari)", editingContent.pricing.business.pricePrefix, v => handleDeepChange("pricing", "business", "pricePrefix", v))}
                 {renderInput("Harga Angka Utama", editingContent.pricing.business.mainPrice, v => handleDeepChange("pricing", "business", "mainPrice", v))}
                 {renderInput("Akhiran Harga", editingContent.pricing.business.suffixPrice, v => handleDeepChange("pricing", "business", "suffixPrice", v))}
                 {renderInput("Deskripsi", editingContent.pricing.business.description, v => handleDeepChange("pricing", "business", "description", v), true)}
                 {renderInput("Fitur (Pisahkan baris)", editingContent.pricing.business.features, v => handleDeepChange("pricing", "business", "features", v), true)}
                 {renderInput("Teks Tombol", editingContent.pricing.business.buttonText, v => handleDeepChange("pricing", "business", "buttonText", v))}
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                 <h4 className="font-semibold text-white mb-4">Paket Custom</h4>
                 {renderInput("Nama Paket", editingContent.pricing.custom.name, v => handleDeepChange("pricing", "custom", "name", v))}
                 {renderInput("Level (Badge)", editingContent.pricing.custom.level, v => handleDeepChange("pricing", "custom", "level", v))}
                 {renderInput("Harga Text", editingContent.pricing.custom.priceText, v => handleDeepChange("pricing", "custom", "priceText", v))}
                 {renderInput("Deskripsi", editingContent.pricing.custom.description, v => handleDeepChange("pricing", "custom", "description", v), true)}
                 {renderInput("Fitur (Pisahkan baris)", editingContent.pricing.custom.features, v => handleDeepChange("pricing", "custom", "features", v), true)}
                 {renderInput("Teks Tombol", editingContent.pricing.custom.buttonText, v => handleDeepChange("pricing", "custom", "buttonText", v))}
              </div>
            </div>

            {/* CTA */}
            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="font-bold text-emerald-400 mb-4">Statistik (Stats)</h3>
              <div className="grid grid-cols-2 gap-4">
                 {renderInput("Stat 1 No", editingContent.stats.stat1No, v => handleTextChange("stats", "stat1No", v))}
                 {renderInput("Stat 1 Label", editingContent.stats.stat1Label, v => handleTextChange("stats", "stat1Label", v))}
                 {renderInput("Stat 2 No", editingContent.stats.stat2No, v => handleTextChange("stats", "stat2No", v))}
                 {renderInput("Stat 2 Label", editingContent.stats.stat2Label, v => handleTextChange("stats", "stat2Label", v))}
                 {renderInput("Stat 3 No", editingContent.stats.stat3No, v => handleTextChange("stats", "stat3No", v))}
                 {renderInput("Stat 3 Label", editingContent.stats.stat3Label, v => handleTextChange("stats", "stat3Label", v))}
              </div>
            </div>

            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="font-bold text-emerald-400 mb-4">Cara Kami Bekerja (Process)</h3>
              {renderInput("Title", editingContent.process.title, v => handleTextChange("process", "title", v))}
              {renderInput("Subtitle", editingContent.process.subtitle, v => handleTextChange("process", "subtitle", v), true)}
              <div className="mt-4 border-l-2 border-emerald-500/30 pl-4">
                 <p className="font-semibold text-white mb-2 text-sm">Langkah 1</p>
                 {renderInput("Title", editingContent.process.step1Title, v => handleTextChange("process", "step1Title", v))}
                 {renderInput("Deskripsi", editingContent.process.step1Desc, v => handleTextChange("process", "step1Desc", v), true)}
              </div>
              <div className="mt-4 border-l-2 border-emerald-500/30 pl-4">
                 <p className="font-semibold text-white mb-2 text-sm">Langkah 2</p>
                 {renderInput("Title", editingContent.process.step2Title, v => handleTextChange("process", "step2Title", v))}
                 {renderInput("Deskripsi", editingContent.process.step2Desc, v => handleTextChange("process", "step2Desc", v), true)}
              </div>
              <div className="mt-4 border-l-2 border-emerald-500/30 pl-4">
                 <p className="font-semibold text-white mb-2 text-sm">Langkah 3</p>
                 {renderInput("Title", editingContent.process.step3Title, v => handleTextChange("process", "step3Title", v))}
                 {renderInput("Deskripsi", editingContent.process.step3Desc, v => handleTextChange("process", "step3Desc", v), true)}
              </div>
            </div>

            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="font-bold text-emerald-400 mb-4">The "Hack" Value</h3>
              {renderInput("Title", editingContent.hackValue.title, v => handleTextChange("hackValue", "title", v))}
              {renderInput("Subtitle", editingContent.hackValue.subtitle, v => handleTextChange("hackValue", "subtitle", v), true)}
              <div className="mt-4 border-l-2 border-emerald-500/30 pl-4">
                 <p className="font-semibold text-white mb-2 text-sm">Poin 1</p>
                 {renderInput("Title", editingContent.hackValue.point1Title, v => handleTextChange("hackValue", "point1Title", v))}
                 {renderInput("Deskripsi", editingContent.hackValue.point1Desc, v => handleTextChange("hackValue", "point1Desc", v), true)}
              </div>
              <div className="mt-4 border-l-2 border-emerald-500/30 pl-4">
                 <p className="font-semibold text-white mb-2 text-sm">Poin 2</p>
                 {renderInput("Title", editingContent.hackValue.point2Title, v => handleTextChange("hackValue", "point2Title", v))}
                 {renderInput("Deskripsi", editingContent.hackValue.point2Desc, v => handleTextChange("hackValue", "point2Desc", v), true)}
              </div>
              <div className="mt-4 border-l-2 border-emerald-500/30 pl-4">
                 <p className="font-semibold text-white mb-2 text-sm">Poin 3</p>
                 {renderInput("Title", editingContent.hackValue.point3Title, v => handleTextChange("hackValue", "point3Title", v))}
                 {renderInput("Deskripsi", editingContent.hackValue.point3Desc, v => handleTextChange("hackValue", "point3Desc", v), true)}
              </div>
              <div className="mt-4 border-l-2 border-emerald-500/30 pl-4">
                 <p className="font-semibold text-white mb-2 text-sm">Poin 4</p>
                 {renderInput("Title", editingContent.hackValue.point4Title, v => handleTextChange("hackValue", "point4Title", v))}
                 {renderInput("Deskripsi", editingContent.hackValue.point4Desc, v => handleTextChange("hackValue", "point4Desc", v), true)}
              </div>
            </div>

            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="font-bold text-emerald-400 mb-4">Pertanyaan Umum (FAQ)</h3>
              {renderInput("Title", editingContent.faq.title, v => handleTextChange("faq", "title", v))}
              {renderInput("Subtitle", editingContent.faq.subtitle, v => handleTextChange("faq", "subtitle", v), true)}
            </div>

            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="font-bold text-emerald-400 mb-4">Call to Action (Bawah)</h3>
              {renderInput("Title Line 1", editingContent.cta.titleLine1, v => handleTextChange("cta", "titleLine1", v))}
              {renderInput("Title Line 2", editingContent.cta.titleLine2, v => handleTextChange("cta", "titleLine2", v))}
              {renderInput("Subtitle", editingContent.cta.subtitle, v => handleTextChange("cta", "subtitle", v), true)}
              {renderInput("Button Text", editingContent.cta.buttonText, v => handleTextChange("cta", "buttonText", v))}
            </div>

          </div>
        </div>

        {/* Resizer Divider */}
        <div 
          className="hidden lg:flex w-1.5 hover:w-2 bg-transparent hover:bg-emerald-500/50 cursor-col-resize z-40 transition-all items-center justify-center group flex-shrink-0"
          onMouseDown={() => setIsDraggingPane(true)}
        >
          <div className="h-8 w-1 bg-white/20 group-hover:bg-white rounded-full transition-colors" />
        </div>

        {/* Right Panel */}
        <div className={`flex-1 h-full bg-[#03080e] relative flex flex-col min-w-0 ${isDraggingPane ? 'pointer-events-none' : ''}`}>
          <div className="w-full px-4 py-2 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-white/10 flex justify-between items-center shadow-xl shrink-0 z-50">
             <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-red-400/80"></div><div className="w-3 h-3 rounded-full bg-amber-400/80"></div><div className="w-3 h-3 rounded-full bg-emerald-400/80"></div></div>
             <div className="flex-1 max-w-md mx-4 hidden sm:flex items-center justify-center bg-white/5 border border-white/10 rounded-md py-1 px-3">
                <Globe className="w-3 h-3 text-slate-400 mr-2" />
                <span className="text-xs text-slate-300 font-mono truncate">preview.website.com</span>
             </div>
             <div className="flex bg-white/5 border border-white/10 rounded-lg p-1">
                <button onClick={() => setPreviewMode("desktop")} className={`p-1.5 rounded-md transition-colors ${previewMode === "desktop" ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"}`}><Monitor className="w-4 h-4"/></button>
                <button onClick={() => setPreviewMode("tablet")} className={`p-1.5 rounded-md transition-colors ${previewMode === "tablet" ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"}`}><Tablet className="w-4 h-4"/></button>
                <button onClick={() => setPreviewMode("mobile")} className={`p-1.5 rounded-md transition-colors ${previewMode === "mobile" ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"}`}><Smartphone className="w-4 h-4"/></button>
             </div>
          </div>
          <div ref={previewContainerRef} className={`flex-1 w-full bg-[#000000] flex justify-center overflow-y-auto overflow-x-hidden relative items-start ${previewMode === "desktop" ? "pt-0 pb-0" : "pt-8 pb-8"}`}>
            <div 
              style={{
                width: previewMode === "desktop" ? "1280px" : previewMode === "tablet" ? "768px" : "375px",
                height: previewMode === "desktop" ? `calc(100% / ${previewScale})` : previewMode === "tablet" ? "1024px" : "812px",
                transform: `scale(${previewScale})`,
                transformOrigin: "top center",
              }}
              className={`bg-[#051424] overflow-hidden border shadow-2xl transition-all duration-500 relative flex flex-col shrink-0 ${previewMode === "desktop" ? "border-none rounded-none" : "border-white/10 rounded-[3rem]"}`}
            >
              <iframe
                ref={iframeRef}
                src="/preview"
                className="w-full h-full border-0 outline-none"
                title="Preview"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#051424] text-slate-50 font-sans p-6 md:p-12">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-emerald-400 mb-4"><ArrowLeft className="w-4 h-4" /> Kembali ke Website</Link>
            <h1 className="text-3xl lg:text-4xl font-bold">Admin Panel</h1>
          </div>
          <button onClick={logout} className="px-4 py-2 bg-white/5 text-white border border-white/10 rounded-xl flex items-center gap-2 hover:bg-white/10"><LogOut className="w-4 h-4"/> Logout</button>
        </div>
        
        <div className="flex gap-4 mb-8 border-b border-white/10 pb-4">
          <button onClick={() => setActiveTab("portfolio")} className={`px-6 py-2.5 rounded-full font-medium ${activeTab === "portfolio" ? "bg-emerald-500 text-slate-950" : "bg-white/5 text-slate-400 hover:text-white"}`}>Galeri Karya</button>
          <button onClick={() => setActiveTab("services")} className={`px-6 py-2.5 rounded-full font-medium ${activeTab === "services" ? "bg-emerald-500 text-slate-950" : "bg-white/5 text-slate-400 hover:text-white"}`}>Layanan Kami</button>
          <button onClick={() => setActiveTab("content")} className={`px-6 py-2.5 rounded-full font-medium ${activeTab === "content" ? "bg-emerald-500 text-slate-950" : "bg-white/5 text-slate-400 hover:text-white"}`}>Editor Konten CMS</button>
        </div>

        {activeTab === "portfolio" && (
           <div className="space-y-4">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
                 <h3 className="font-bold text-emerald-400 mb-4">Pengaturan Judul Section (Demo Project)</h3>
                 {renderInput("Title", editingContent.portfolio.title, v => handleTextChange("portfolio", "title", v))}
                 {renderInput("Subtitle", editingContent.portfolio.subtitle, v => handleTextChange("portfolio", "subtitle", v), true)}
                 
                 <div className="flex justify-end mt-4">
                    <button onClick={handleSaveContent} className="px-4 py-2 bg-emerald-500 text-emerald-950 font-bold rounded-xl flex items-center gap-2 hover:bg-emerald-400"><Save className="w-4 h-4"/> Simpan Perubahan Konten</button>
                 </div>
              </div>

              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-white">Daftar Karya</h2>
                {!isAddingPortfolio && (
                   <button onClick={() => { setIsAddingPortfolio(true); setEditingPortfolioId(null); setPortfolioData({ title: "", category: "", categoryColor: "text-emerald-400", images: [""], size: "small", orientation: "landscape" }); }} className="px-4 py-2 bg-emerald-500 text-emerald-950 font-bold rounded-xl flex items-center gap-2 hover:bg-emerald-400"><Plus className="w-4 h-4"/> Tambah Karya</button>
                )}
              </div>
              
              {isAddingPortfolio ? (
                 <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                    <div className="flex justify-between items-center mb-6">
                       <h3 className="font-bold text-lg">{editingPortfolioId ? "Edit Karya" : "Tambah Karya Baru"}</h3>
                       <button onClick={() => setIsAddingPortfolio(false)} className="text-slate-400 hover:text-white"><X className="w-5 h-5"/></button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                       {renderInput("Judul", portfolioData.title, v => setPortfolioData({...portfolioData, title: v}))}
                       {renderInput("Kategori", portfolioData.category, v => setPortfolioData({...portfolioData, category: v}))}
                       {renderInput("Warna Kategori (Class Tailwind)", portfolioData.categoryColor || "", v => setPortfolioData({...portfolioData, categoryColor: v}))}
                       <div className="flex flex-col gap-2">
                           <label className="text-sm font-medium text-slate-400">Ukuran Gambar (Grid)</label>
                           <select 
                             value={portfolioData.size || "small"} 
                             onChange={e => setPortfolioData({...portfolioData, size: e.target.value as any})}
                             className="w-full bg-[#051424] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500"
                           >
                             <option value="small">Kecil (1 Kolom)</option>
                             <option value="large">Besar (2 Kolom)</option>
                           </select>
                       </div>
                       <div className="flex flex-col gap-2">
                           <label className="text-sm font-medium text-slate-400">Orientasi Gambar</label>
                           <select 
                             value={portfolioData.orientation || "landscape"} 
                             onChange={e => setPortfolioData({...portfolioData, orientation: e.target.value as any})}
                             className="w-full bg-[#051424] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500"
                           >
                             <option value="landscape">Landscape (Lebar)</option>
                             <option value="portrait">Portrait (Tinggi)</option>
                             <option value="square">Square (Kotak)</option>
                           </select>
                       </div>
                    </div>

                    <div className="border border-emerald-500/20 rounded-2xl p-6 mb-8 bg-black/20">
                      <h3 className="text-lg font-bold text-white mb-4">Pengaturan Tataletak Lanjutan (Opsional)</h3>
                      <p className="text-sm text-slate-400 mb-6">Kostumisasi ukuran grid, kelengkungan sudut, rasio, dan urutan untuk mengatur tata letak yang presisi.</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-slate-400">Lebar Grid (Kolom)</label>
                            <select 
                              value={portfolioData.gridColumnSpan || ""} 
                              onChange={e => setPortfolioData({...portfolioData, gridColumnSpan: e.target.value})}
                              className="w-full bg-[#051424] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500"
                            >
                              <option value="">Otomatis (Bawaan)</option>
                              <option value="md:col-span-1">Lebar 1 Kotak (Standar)</option>
                              <option value="md:col-span-2">Lebar 2 Kotak (Lebih Lebar)</option>
                              <option value="md:col-span-3">Lebar 3 Kotak (Sangat Lebar)</option>
                              <option value="md:col-span-full">Lebar Penuh (Sepanjang Layar)</option>
                            </select>
                         </div>
                         <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-slate-400">Tinggi Grid (Baris)</label>
                            <select 
                              value={portfolioData.gridRowSpan || ""} 
                              onChange={e => setPortfolioData({...portfolioData, gridRowSpan: e.target.value})}
                              className="w-full bg-[#051424] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500"
                            >
                              <option value="">Otomatis (Bawaan)</option>
                              <option value="md:row-span-1">Tinggi 1 Kotak (Standar)</option>
                              <option value="md:row-span-2">Tinggi 2 Kotak (Lebih Tinggi)</option>
                              <option value="md:row-span-3">Tinggi 3 Kotak (Sangat Tinggi)</option>
                            </select>
                         </div>
                         <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-slate-400">Rasio Gambar (Aspect Ratio)</label>
                            <select 
                              value={portfolioData.aspectRatio || ""} 
                              onChange={e => setPortfolioData({...portfolioData, aspectRatio: e.target.value})}
                              className="w-full bg-[#051424] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500"
                            >
                              <option value="">Mengikuti Pengaturan Orientasi</option>
                              <option value="aspect-[4/3]">Standar (4:3)</option>
                              <option value="aspect-[3/4]">Potret (3:4)</option>
                              <option value="aspect-square">Kotak Sempurna (1:1)</option>
                              <option value="aspect-video">Memanjang (16:9)</option>
                              <option value="aspect-[9/16]">Layar HP (9:16)</option>
                            </select>
                         </div>
                         <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-slate-400">Kelengkungan Sudut (Border Radius)</label>
                            <select 
                              value={portfolioData.borderRadius || ""} 
                              onChange={e => setPortfolioData({...portfolioData, borderRadius: e.target.value})}
                              className="w-full bg-[#051424] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500"
                            >
                              <option value="">Otomatis (Bawaan)</option>
                              <option value="rounded-none">Sudut Tajam</option>
                              <option value="rounded-md">Sedikit Melengkung</option>
                              <option value="rounded-xl">Melengkung Menengah</option>
                              <option value="rounded-[2rem]">Melengkung Standar Tema</option>
                              <option value="rounded-3xl">Melengkung Lebar</option>
                              <option value="rounded-full">Membulat Penuh</option>
                            </select>
                         </div>
                         <div>
                            {renderInput("Order (Misal 1, 2, 3)", portfolioData.order?.toString() || "", v => setPortfolioData({...portfolioData, order: v ? parseInt(v) : undefined}))}
                         </div>
                         <div>
                            {renderInput("Lainnya (Custom CSS Classes)", portfolioData.className || "", v => setPortfolioData({...portfolioData, className: v}))}
                         </div>
                      </div>
                    </div>

                    <div className="mb-8 p-6 bg-black/20 border border-white/10 rounded-2xl">
                      <label className="block font-bold text-white mb-4">Gambar (URL atau Upload)</label>
                      <div className="space-y-4">
                        {portfolioData.images.map((img, idx) => (
                           <div key={idx} className="flex gap-3 items-center">
                             <label className="cursor-pointer p-3 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 rounded-xl transition-colors shrink-0 tooltip-trigger">
                               <Upload className="w-5 h-5"/>
                               <input type="file" accept="image/*" className="hidden" onChange={e => handlePortfolioImageUpload(e, idx)} />
                             </label>
                             <input type="text" value={img} onChange={(e) => {
                               const newImages = [...portfolioData.images];
                               newImages[idx] = e.target.value;
                               setPortfolioData(prev => ({...prev, images: newImages}));
                             }} className="flex-1 bg-[#051424] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors" placeholder="https://... atau klik ikon upload di samping"/>
                             <button onClick={() => {
                               setPortfolioData(prev => ({...prev, images: prev.images.filter((_, i) => i !== idx)}));
                             }} disabled={portfolioData.images.length === 1} className="p-3 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-xl transition-colors disabled:opacity-50 shrink-0">
                               <Trash2 className="w-5 h-5"/>
                             </button>
                           </div>
                        ))}
                      </div>
                      <button onClick={() => setPortfolioData(prev => ({...prev, images: [...prev.images, ""]}))} className="mt-4 px-4 py-2.5 text-sm bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl flex items-center gap-2 transition-colors">
                        <Plus className="w-4 h-4"/> Tambah Gambar Log/Screen
                      </button>
                    </div>

                    <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                       <button onClick={() => setIsAddingPortfolio(false)} className="px-6 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-colors">Batal</button>
                       <button onClick={handleSavePortfolio} className="px-6 py-2.5 bg-emerald-500 text-emerald-950 font-bold hover:bg-emerald-400 rounded-xl flex items-center gap-2 transition-colors"><Save className="w-4 h-4"/> Simpan</button>
                    </div>
                 </div>
              ) : (
                <div className="grid gap-4">
                   {portfolioItems.map(item => (
                      <div key={item.id} className="bg-white/5 border border-white/10 rounded-2xl p-4 flex gap-4 items-center">
                         <div className="w-16 h-16 rounded-xl bg-black/50 overflow-hidden shrink-0">
                            {item.images?.[0] ? <img src={item.images[0]} className="w-full h-full object-cover" /> : <ImageIcon />}
                         </div>
                         <div className="flex-1">
                            <h3 className="font-bold">{item.title}</h3>
                            <p className="text-sm text-slate-400">{item.category}</p>
                         </div>
                         <button onClick={() => handleEditPortfolioClick(item)} className="p-2 text-blue-400 bg-blue-400/10 hover:bg-blue-400/20 rounded-lg"><Edit2 className="w-4 h-4"/></button>
                         <button onClick={() => deletePortfolio(item.id)} className="p-2 text-red-400 bg-red-400/10 hover:bg-red-400/20 rounded-lg"><Trash2 className="w-4 h-4"/></button>
                      </div>
                   ))}
                   {portfolioItems.length === 0 && (
                      <button onClick={resetPortfolio} className="py-12 border-2 border-dashed border-white/10 rounded-2xl text-slate-500 hover:text-emerald-400 hover:border-emerald-400/50 transition-colors">
                         Reset ke Data Bawaan (Default Portfolio)
                      </button>
                   )}
                </div>
              )}
           </div>
        )}
        {activeTab === "services" && (
           <div className="space-y-4">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-white">Layanan Kami</h2>
                {!isAddingService && (
                   <button onClick={() => { setIsAddingService(true); setEditingServiceId(null); setServiceData({ title: "", description: "", image: "", themeColor: "cyan", features: [] }); }} className="px-4 py-2 bg-emerald-500 text-emerald-950 font-bold rounded-xl flex items-center gap-2 hover:bg-emerald-400"><Plus className="w-4 h-4"/> Tambah Layanan</button>
                )}
              </div>
              
              {isAddingService ? (
                 <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                    <div className="flex justify-between items-center mb-6">
                       <h3 className="font-bold text-lg">{editingServiceId ? "Edit Layanan" : "Tambah Layanan Baru"}</h3>
                       <button onClick={() => setIsAddingService(false)} className="text-slate-400 hover:text-white"><X className="w-5 h-5"/></button>
                    </div>
                    <div className="grid gap-4 mb-6">
                       {renderInput("Judul", serviceData.title, v => setServiceData({...serviceData, title: v}))}
                       {renderInput("Deskripsi", serviceData.description, v => setServiceData({...serviceData, description: v}), true)}
                       {renderInput("Warna Tema (Class Tailwind)", serviceData.themeColor, v => setServiceData({...serviceData, themeColor: v}))}
                       {renderInput("URL Gambar/Ikon Utama", serviceData.image || "", v => setServiceData({...serviceData, image: v}))}
                    </div>
                    <div className="flex justify-end gap-3">
                       <button onClick={() => setIsAddingService(false)} className="px-4 py-2 bg-white/5 text-white rounded-xl">Batal</button>
                       <button onClick={handleSaveService} className="px-4 py-2 bg-emerald-500 text-emerald-950 font-bold rounded-xl flex items-center gap-2"><Save className="w-4 h-4"/> Simpan</button>
                    </div>
                 </div>
              ) : (
                <div className="grid gap-4">
                   {servicesItems.map(item => (
                      <div key={item.id} className="bg-white/5 border border-white/10 rounded-2xl p-4 flex gap-4 items-center">
                         <div className="w-16 h-16 rounded-xl bg-black/50 overflow-hidden shrink-0">
                            {item.image ? <img src={item.image} className="w-full h-full object-cover" /> : <Briefcase />}
                         </div>
                         <div className="flex-1">
                            <h3 className="font-bold">{item.title}</h3>
                            <p className="text-sm text-slate-400 line-clamp-1">{item.description}</p>
                         </div>
                         <button onClick={() => handleEditServiceClick(item)} className="p-2 text-blue-400 bg-blue-400/10 hover:bg-blue-400/20 rounded-lg"><Edit2 className="w-4 h-4"/></button>
                         <button onClick={() => deleteService(item.id)} className="p-2 text-red-400 bg-red-400/10 hover:bg-red-400/20 rounded-lg"><Trash2 className="w-4 h-4"/></button>
                      </div>
                   ))}
                   {servicesItems.length === 0 && (
                      <button onClick={resetServices} className="py-12 border-2 border-dashed border-white/10 rounded-2xl text-slate-500 hover:text-emerald-400 hover:border-emerald-400/50 transition-colors w-full">
                         Reset ke Data Bawaan (Default Services)
                      </button>
                   )}
                </div>
              )}
           </div>
        )}

      </div>
    </div>
  );
}
