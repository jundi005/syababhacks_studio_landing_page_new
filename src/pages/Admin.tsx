import React, { useState, useEffect } from "react";
import { usePortfolio, PortfolioItem } from "../hooks/usePortfolio";
import { useServices, ServiceItem } from "../hooks/useServices";
import {
  Plus,
  Trash2,
  Edit2,
  Save,
  X,
  ArrowLeft,
  Image as ImageIcon,
  LogIn,
  LogOut,
  Upload,
  LayoutDashboard,
  Settings,
  Smartphone,
  Globe,
  Users,
  CheckCircle2,
  Video,
  Briefcase,
  Heart,
  Zap,
  Infinity as InfinityIcon,
  HeartHandshake,
} from "lucide-react";
import { Link } from "react-router-dom";
import { auth, loginWithGoogle, logout } from "../firebase";
import { onAuthStateChanged, User } from "firebase/auth";

// Helper to render icons based on string name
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

export default function Admin() {
  const [activeTab, setActiveTab] = useState<"portfolio" | "services">(
    "portfolio",
  );

  // Portfolio State
  const {
    items: portfolioItems,
    loading: portfolioLoading,
    addItem: addPortfolio,
    updateItem: updatePortfolio,
    deleteItem: deletePortfolio,
    resetToDefault: resetPortfolio,
  } = usePortfolio();
  const [editingPortfolioId, setEditingPortfolioId] = useState<string | null>(
    null,
  );
  const [isAddingPortfolio, setIsAddingPortfolio] = useState(false);
  const [portfolioData, setPortfolioData] = useState<
    Omit<PortfolioItem, "id" | "createdAt">
  >({
    title: "",
    category: "",
    categoryColor: "text-emerald-400",
    images: [""],
    size: "small",
    orientation: "landscape",
  });

  // Services State
  const {
    items: servicesItems,
    loading: servicesLoading,
    addItem: addService,
    updateItem: updateService,
    deleteItem: deleteService,
  } = useServices();
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [isAddingService, setIsAddingService] = useState(false);
  const [serviceData, setServiceData] = useState<
    Omit<ServiceItem, "id" | "createdAt">
  >({
    title: "",
    description: "",
    image: "",
    themeColor: "cyan",
    features: [],
  });

  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // --- Portfolio Handlers ---
  const handleEditPortfolio = (item: PortfolioItem) => {
    setEditingPortfolioId(item.id);
    setIsAddingPortfolio(false);
    setPortfolioData({
      title: item.title,
      category: item.category,
      categoryColor: item.categoryColor,
      images: [...item.images],
      size: item.size || "small",
      orientation: item.orientation || "landscape",
      gridColumnSpan: item.gridColumnSpan || "",
      gridRowSpan: item.gridRowSpan || "",
      aspectRatio: item.aspectRatio || "",
      borderRadius: item.borderRadius || "",
      order: item.order,
      className: item.className || "",
    });
  };

  const handleCancelPortfolio = () => {
    setEditingPortfolioId(null);
    setIsAddingPortfolio(false);
    setPortfolioData({
      title: "",
      category: "",
      categoryColor: "text-emerald-400",
      images: [""],
      size: "small",
      orientation: "landscape",
      gridColumnSpan: "",
      gridRowSpan: "",
      aspectRatio: "",
      borderRadius: "",
      order: undefined,
      className: "",
    });
  };

  const handlePortfolioImageUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
    idx: number,
  ) => {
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
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx?.drawImage(img, 0, 0, width, height);

        const dataUrl = canvas.toDataURL("image/webp", 0.85);

        const newImages = [...portfolioData.images];
        newImages[idx] = dataUrl;
        setPortfolioData((prev) => ({
          ...prev,
          images: newImages,
        }));
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleSavePortfolio = async () => {
    try {
      if (isAddingPortfolio) {
        await addPortfolio(portfolioData);
        alert("Karya berhasil ditambahkan!");
      } else if (editingPortfolioId !== null) {
        await updatePortfolio(editingPortfolioId, portfolioData);
        alert("Karya berhasil diperbarui!");
      }
      handleCancelPortfolio();
    } catch (error: any) {
      let errorMessage = error.message;
      try {
        errorMessage = JSON.parse(error.message).error;
      } catch (e) {}
      alert(
        `Gagal menyimpan karya. Pastikan Anda login dengan email admin (assuddy005@gmail.com). Error: ${errorMessage}`,
      );
    }
  };

  // --- Service Handlers ---
  const handleEditService = (item: ServiceItem) => {
    setEditingServiceId(item.id);
    setIsAddingService(false);
    setServiceData({
      title: item.title,
      description: item.description,
      image: item.image,
      themeColor: item.themeColor,
      features: [...item.features],
    });
  };

  const handleCancelService = () => {
    setEditingServiceId(null);
    setIsAddingService(false);
    setServiceData({
      title: "",
      description: "",
      image: "",
      themeColor: "cyan",
      features: [],
    });
  };

  const handleServiceImageUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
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
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx?.drawImage(img, 0, 0, width, height);

        const dataUrl = canvas.toDataURL("image/webp", 0.85);

        setServiceData((prev) => ({
          ...prev,
          image: dataUrl,
        }));
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleSaveService = async () => {
    try {
      if (isAddingService) {
        await addService(serviceData);
        alert("Layanan berhasil ditambahkan!");
      } else if (editingServiceId !== null) {
        await updateService(editingServiceId, serviceData);
        alert("Layanan berhasil diperbarui!");
      }
      handleCancelService();
    } catch (error: any) {
      let errorMessage = error.message;
      try {
        errorMessage = JSON.parse(error.message).error;
      } catch (e) {}
      alert(
        `Gagal menyimpan layanan. Pastikan Anda login dengan email admin (assuddy005@gmail.com). Error: ${errorMessage}`,
      );
    }
  };

  const handleAddFeature = () => {
    setServiceData((prev) => ({
      ...prev,
      features: [
        ...prev.features,
        { title: "", desc: "", iconName: "Settings" },
      ],
    }));
  };

  const handleUpdateFeature = (index: number, field: string, value: string) => {
    const newFeatures = [...serviceData.features];
    newFeatures[index] = { ...newFeatures[index], [field]: value };
    setServiceData((prev) => ({ ...prev, features: newFeatures }));
  };

  const handleRemoveFeature = (index: number) => {
    const newFeatures = serviceData.features.filter((_, i) => i !== index);
    setServiceData((prev) => ({ ...prev, features: newFeatures }));
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#051424] text-slate-50 flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#051424] text-slate-50 font-sans p-6 md:p-12 flex flex-col items-center justify-center">
        <div className="max-w-md w-full bg-[#0f172a]/50 border border-white/10 rounded-2xl p-8 backdrop-blur-sm text-center">
          <h1 className="text-2xl font-bold mb-4">Admin Login</h1>
          <p className="text-slate-400 mb-8">
            Silakan login menggunakan akun Google Anda untuk mengakses panel
            admin.
          </p>
          <button
            onClick={loginWithGoogle}
            className="w-full px-6 py-3 bg-white text-slate-950 font-bold rounded-xl flex items-center justify-center gap-3 transition-transform hover:scale-105"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Login dengan Google
          </button>
          <Link
            to="/"
            className="mt-6 inline-block text-sm text-slate-500 hover:text-emerald-400"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  if (user.email !== "assuddy005@gmail.com") {
    return (
      <div className="min-h-screen bg-[#051424] text-slate-50 font-sans p-6 md:p-12 flex flex-col items-center justify-center">
        <div className="max-w-md w-full bg-[#0f172a]/50 border border-red-500/20 rounded-2xl p-8 backdrop-blur-sm text-center">
          <div className="w-16 h-16 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <X className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-4">Akses Ditolak</h1>
          <p className="text-slate-400 mb-8">
            Akun <strong className="text-slate-300">{user.email}</strong> tidak
            memiliki izin untuk mengakses halaman Admin. Pastikan Anda login
            dengan akun admin yang terdaftar.
          </p>
          <button
            onClick={logout}
            className="w-full px-6 py-3 bg-red-500 hover:bg-red-400 text-slate-950 font-bold rounded-xl flex items-center justify-center gap-3 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Logout & Ganti Akun
          </button>
          <Link
            to="/"
            className="mt-6 inline-block text-sm text-slate-500 hover:text-emerald-400"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#051424] text-slate-50 font-sans p-6 md:p-12">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-slate-400 hover:text-emerald-400 transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" /> Kembali ke Website
            </Link>
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Admin Panel
            </h1>
            <p className="text-slate-400 mt-2">Kelola konten website Anda</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={logout}
              className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl flex items-center gap-2 transition-colors border border-white/10"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-white/10 pb-4">
          <button
            onClick={() => setActiveTab("portfolio")}
            className={`px-6 py-2.5 rounded-full font-medium transition-colors ${activeTab === "portfolio" ? "bg-emerald-500 text-slate-950" : "bg-white/5 text-slate-400 hover:text-white hover:bg-white/10"}`}
          >
            Galeri Karya
          </button>
          <button
            onClick={() => setActiveTab("services")}
            className={`px-6 py-2.5 rounded-full font-medium transition-colors ${activeTab === "services" ? "bg-emerald-500 text-slate-950" : "bg-white/5 text-slate-400 hover:text-white hover:bg-white/10"}`}
          >
            Layanan Kami
          </button>
        </div>

        {/* ================= PORTFOLIO TAB ================= */}
        {activeTab === "portfolio" && (
          <>
            <div className="flex justify-end mb-6">
              <button
                onClick={() => {
                  setEditingPortfolioId(null);
                  setIsAddingPortfolio(true);
                  setPortfolioData({
                    title: "",
                    category: "",
                    categoryColor: "text-emerald-400",
                    images: [""],
                    size: "small",
                    orientation: "landscape",
                    gridColumnSpan: "",
                    gridRowSpan: "",
                    aspectRatio: "",
                    borderRadius: "",
                    order: undefined,
                    className: "",
                  });
                }}
                className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl flex items-center gap-2 transition-colors"
              >
                <Plus className="w-5 h-5" /> Tambah Karya
              </button>
            </div>

            {(editingPortfolioId !== null || isAddingPortfolio) && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0f172a] border border-emerald-500/30 rounded-2xl p-6 md:p-8 shadow-2xl relative">
                  <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
                    <h2 className="text-2xl font-bold text-white">
                      {isAddingPortfolio ? "Tambah Karya Baru" : "Edit Karya"}
                    </h2>
                    <button
                      onClick={handleCancelPortfolio}
                      className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">
                        Judul
                      </label>
                      <input
                        type="text"
                        value={portfolioData.title}
                        onChange={(e) =>
                          setPortfolioData({
                            ...portfolioData,
                            title: e.target.value,
                          })
                        }
                        className="w-full bg-[#051424] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                        placeholder="Contoh: E-Commerce Dashboard"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">
                        Kategori
                      </label>
                      <input
                        type="text"
                        value={portfolioData.category}
                        onChange={(e) =>
                          setPortfolioData({
                            ...portfolioData,
                            category: e.target.value,
                          })
                        }
                        className="w-full bg-[#051424] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                        placeholder="Contoh: Business & Professional"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">
                        Warna Kategori (Tailwind Class)
                      </label>
                      <input
                        type="text"
                        value={portfolioData.categoryColor}
                        onChange={(e) =>
                          setPortfolioData({
                            ...portfolioData,
                            categoryColor: e.target.value,
                          })
                        }
                        className="w-full bg-[#051424] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                        placeholder="Contoh: text-emerald-400"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">
                        Ukuran Gambar (Grid)
                      </label>
                      <select
                        value={portfolioData.size}
                        onChange={(e) =>
                          setPortfolioData({
                            ...portfolioData,
                            size: e.target.value as "small" | "large",
                          })
                        }
                        className="w-full bg-[#051424] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                      >
                        <option value="small">Kecil (1 Kolom)</option>
                        <option value="large">Besar (2 Kolom)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">
                        Orientasi Gambar
                      </label>
                      <select
                        value={portfolioData.orientation}
                        onChange={(e) =>
                          setPortfolioData({
                            ...portfolioData,
                            orientation: e.target.value as
                              | "landscape"
                              | "portrait"
                              | "square",
                          })
                        }
                        className="w-full bg-[#051424] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                      >
                        <option value="landscape">Landscape (Lebar)</option>
                        <option value="portrait">Portrait (Tinggi)</option>
                        <option value="square">Square (Kotak)</option>
                      </select>
                    </div>
                  </div>

                  {/* Detail Tataletak Section */}
                  <div className="border border-emerald-500/20 rounded-2xl p-6 mb-8 bg-[#051424]/50">
                    <h3 className="text-lg font-bold text-white mb-4">
                      Pengaturan Tataletak Lanjutan (Opsional)
                    </h3>
                    <p className="text-sm text-slate-400 mb-6">
                      Kostumisasi ukuran grid, kelengkungan sudut, rasio, dan
                      urutan untuk mengatur tata letak yang presisi.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-400 mb-2">
                          Lebar Grid (Kolom)
                        </label>
                        <select
                          value={portfolioData.gridColumnSpan || ""}
                          onChange={(e) =>
                            setPortfolioData({
                              ...portfolioData,
                              gridColumnSpan: e.target.value,
                            })
                          }
                          className="w-full bg-[#051424] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                        >
                          <option value="">Otomatis (Bawaan)</option>
                          <option value="md:col-span-1">
                            Lebar 1 Kotak (Standar)
                          </option>
                          <option value="md:col-span-2">
                            Lebar 2 Kotak (Lebih Lebar)
                          </option>
                          <option value="md:col-span-3">
                            Lebar 3 Kotak (Sangat Lebar)
                          </option>
                          <option value="md:col-span-full">
                            Lebar Penuh (Sepanjang Layar)
                          </option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-400 mb-2">
                          Tinggi Grid (Baris)
                        </label>
                        <select
                          value={portfolioData.gridRowSpan || ""}
                          onChange={(e) =>
                            setPortfolioData({
                              ...portfolioData,
                              gridRowSpan: e.target.value,
                            })
                          }
                          className="w-full bg-[#051424] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                        >
                          <option value="">Otomatis (Bawaan)</option>
                          <option value="md:row-span-1">
                            Tinggi 1 Kotak (Standar)
                          </option>
                          <option value="md:row-span-2">
                            Tinggi 2 Kotak (Lebih Tinggi)
                          </option>
                          <option value="md:row-span-3">
                            Tinggi 3 Kotak (Sangat Tinggi)
                          </option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-400 mb-2">
                          Rasio Gambar (Aspect Ratio)
                        </label>
                        <select
                          value={portfolioData.aspectRatio || ""}
                          onChange={(e) =>
                            setPortfolioData({
                              ...portfolioData,
                              aspectRatio: e.target.value,
                            })
                          }
                          className="w-full bg-[#051424] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                        >
                          <option value="">
                            Mengikuti Pengaturan Orientasi
                          </option>
                          <option value="aspect-[4/3]">Standar (4:3)</option>
                          <option value="aspect-[3/4]">Potret (3:4)</option>
                          <option value="aspect-square">
                            Kotak Sempurna (1:1)
                          </option>
                          <option value="aspect-video">
                            Memanjang / Layar Lebar (16:9)
                          </option>
                          <option value="aspect-[9/16]">
                            Layar HP / Potret Penuh (9:16)
                          </option>
                          <option value="aspect-[2/3]">
                            Potret Panjang (2:3)
                          </option>
                          <option value="aspect-[3/2]">
                            Lanskap Lebar (3:2)
                          </option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-400 mb-2">
                          Kelengkungan Sudut (Border Radius)
                        </label>
                        <select
                          value={portfolioData.borderRadius || ""}
                          onChange={(e) =>
                            setPortfolioData({
                              ...portfolioData,
                              borderRadius: e.target.value,
                            })
                          }
                          className="w-full bg-[#051424] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                        >
                          <option value="">Otomatis (Tampilan Bawaan)</option>
                          <option value="rounded-none">
                            Sudut Tajam (Kotak Kaku)
                          </option>
                          <option value="rounded-md">Sedikit Melengkung</option>
                          <option value="rounded-xl">
                            Melengkung Menengah
                          </option>
                          <option value="rounded-[2rem]">
                            Melengkung Standar Tema
                          </option>
                          <option value="rounded-3xl">Melengkung Lebar</option>
                          <option value="rounded-full">
                            Membulat Penuh (Seperti Pil / Oval)
                          </option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-400 mb-2">
                          Nomor Urutan Tampil (Order)
                        </label>
                        <input
                          type="number"
                          value={
                            portfolioData.order === undefined
                              ? ""
                              : portfolioData.order
                          }
                          onChange={(e) =>
                            setPortfolioData({
                              ...portfolioData,
                              order: e.target.value
                                ? parseInt(e.target.value)
                                : undefined,
                            })
                          }
                          className="w-full bg-[#051424] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                          placeholder="Contoh: 1, 2, 3..."
                        />
                        <p className="text-xs text-slate-500 mt-1">
                          Isi 1, 2, 3.. untuk urutan kustom yang paling awal.
                        </p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-400 mb-2">
                          Lainnya (Custom CSS Classes)
                        </label>
                        <input
                          type="text"
                          value={portfolioData.className || ""}
                          onChange={(e) =>
                            setPortfolioData({
                              ...portfolioData,
                              className: e.target.value,
                            })
                          }
                          className="w-full bg-[#051424] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                          placeholder="Contoh: shadow-2xl rotate-2"
                        />
                        <p className="text-xs text-slate-500 mt-1">
                          Tambahkan kelas spesifik TailwindCSS lainnya disini.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-8">
                    <label className="block text-sm font-medium text-slate-400 mb-4">
                      Gambar (URL atau Upload)
                    </label>
                    <div className="space-y-3">
                      {portfolioData.images.map((img, idx) => (
                        <div key={idx} className="flex gap-3 items-center">
                          <label className="cursor-pointer p-2.5 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 rounded-xl transition-colors shrink-0 tooltip-trigger">
                            <Upload className="w-5 h-5" />
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handlePortfolioImageUpload(e, idx)
                              }
                            />
                          </label>
                          <input
                            type="text"
                            value={img}
                            onChange={(e) => {
                              const newImages = [...portfolioData.images];
                              newImages[idx] = e.target.value;
                              setPortfolioData((prev) => ({
                                ...prev,
                                images: newImages,
                              }));
                            }}
                            className="flex-1 bg-[#051424] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                            placeholder="https://... atau klik ikon upload di samping"
                          />
                          <button
                            onClick={() => {
                              const newImages = portfolioData.images.filter(
                                (_, i) => i !== idx,
                              );
                              setPortfolioData((prev) => ({
                                ...prev,
                                images: newImages,
                              }));
                            }}
                            disabled={portfolioData.images.length === 1}
                            className="p-2.5 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-xl transition-colors disabled:opacity-50 shrink-0"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={() =>
                        setPortfolioData((prev) => ({
                          ...prev,
                          images: [...prev.images, ""],
                        }))
                      }
                      className="mt-4 px-4 py-2 text-sm bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg flex items-center gap-2 transition-colors"
                    >
                      <Plus className="w-4 h-4" /> Tambah Gambar
                    </button>
                  </div>

                  <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                    <button
                      onClick={handleCancelPortfolio}
                      className="px-6 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                    >
                      Batal
                    </button>
                    <button
                      onClick={handleSavePortfolio}
                      className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold flex items-center gap-2 transition-colors"
                    >
                      <Save className="w-4 h-4" /> Simpan
                    </button>
                  </div>
                </div>
              </div>
            )}

            {portfolioLoading ? (
              <div className="text-center py-12 text-slate-500">
                <div className="w-8 h-8 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin mx-auto mb-4"></div>
                <p>Memuat data portofolio...</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {portfolioItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-[#0f172a]/30 border border-white/5 rounded-2xl p-5 flex flex-col sm:flex-row gap-6 items-start sm:items-center"
                  >
                    <div className="w-full sm:w-48 h-32 rounded-xl overflow-hidden bg-[#051424] shrink-0 border border-white/10 relative">
                      {item.images[0] ? (
                        <img
                          src={item.images[0]}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-600">
                          <ImageIcon className="w-8 h-8" />
                        </div>
                      )}
                      <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md text-xs font-medium">
                        {item.images.length} Gambar
                      </div>
                    </div>

                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-1">
                        {item.title}
                      </h3>
                      <p
                        className={`${item.categoryColor} text-sm font-medium mb-3`}
                      >
                        {item.category}
                      </p>
                    </div>

                    <div className="flex gap-2 w-full sm:w-auto">
                      <button
                        onClick={() => handleEditPortfolio(item)}
                        className="flex-1 sm:flex-none p-3 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 rounded-xl transition-colors flex items-center justify-center"
                        title="Edit"
                      >
                        <Edit2 className="w-5 h-5" />
                      </button>
                      <button
                        onClick={async () => {
                          if (confirm("Yakin ingin menghapus karya ini?")) {
                            try {
                              await deletePortfolio(item.id);
                              alert("Karya berhasil dihapus!");
                            } catch (error: any) {
                              let errorMessage = error.message;
                              try {
                                errorMessage = JSON.parse(error.message).error;
                              } catch (e) {}
                              alert(
                                `Gagal menghapus karya. Pastikan Anda login dengan email admin (assuddy005@gmail.com). Error: ${errorMessage}`,
                              );
                            }
                          }
                        }}
                        className="flex-1 sm:flex-none p-3 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-xl transition-colors flex items-center justify-center"
                        title="Hapus"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}

                {portfolioItems.length === 0 && (
                  <div className="text-center py-12 text-slate-500">
                    <ImageIcon className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Belum ada karya di portofolio.</p>
                    <button
                      onClick={async () => {
                        if (
                          confirm(
                            "Tambahkan data portofolio bawaan (default) ke database?",
                          )
                        ) {
                          try {
                            await resetPortfolio();
                            alert("Data bawaan berhasil ditambahkan!");
                          } catch (error: any) {
                            let errorMessage = error.message;
                            try {
                              errorMessage = JSON.parse(error.message).error;
                            } catch (e) {}
                            alert(
                              `Gagal menambahkan data bawaan. Pastikan Anda login dengan email admin (assuddy005@gmail.com). Error: ${errorMessage}`,
                            );
                          }
                        }
                      }}
                      className="mt-6 px-6 py-2 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 rounded-full transition-colors text-sm font-medium"
                    >
                      Tambahkan Data Bawaan
                    </button>
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {/* ================= SERVICES TAB ================= */}
        {activeTab === "services" && (
          <>
            <div className="flex justify-end mb-6">
              <button
                onClick={() => {
                  setEditingServiceId(null);
                  setIsAddingService(true);
                  setServiceData({
                    title: "",
                    description: "",
                    image: "",
                    themeColor: "cyan",
                    features: [],
                  });
                }}
                className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl flex items-center gap-2 transition-colors"
              >
                <Plus className="w-5 h-5" /> Tambah Layanan
              </button>
            </div>

            {(editingServiceId !== null || isAddingService) && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0f172a] border border-emerald-500/30 rounded-2xl p-6 md:p-8 shadow-2xl relative">
                  <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
                    <h2 className="text-2xl font-bold text-white">
                      {isAddingService ? "Tambah Layanan Baru" : "Edit Layanan"}
                    </h2>
                    <button
                      onClick={handleCancelService}
                      className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">
                        Judul Layanan
                      </label>
                      <input
                        type="text"
                        value={serviceData.title}
                        onChange={(e) =>
                          setServiceData({
                            ...serviceData,
                            title: e.target.value,
                          })
                        }
                        className="w-full bg-[#051424] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                        placeholder="Contoh: Business & Professional"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">
                        Warna Tema (Tailwind Color)
                      </label>
                      <input
                        type="text"
                        value={serviceData.themeColor}
                        onChange={(e) =>
                          setServiceData({
                            ...serviceData,
                            themeColor: e.target.value,
                          })
                        }
                        className="w-full bg-[#051424] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                        placeholder="Contoh: cyan, pink, emerald"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-slate-400 mb-2">
                        Deskripsi
                      </label>
                      <textarea
                        value={serviceData.description}
                        onChange={(e) =>
                          setServiceData({
                            ...serviceData,
                            description: e.target.value,
                          })
                        }
                        className="w-full bg-[#051424] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors min-h-[100px]"
                        placeholder="Deskripsi singkat layanan..."
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-slate-400 mb-2">
                        Gambar Background (URL atau Upload)
                      </label>
                      <div className="flex gap-3 items-center">
                        <label className="cursor-pointer p-2.5 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 rounded-xl transition-colors shrink-0">
                          <Upload className="w-5 h-5" />
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleServiceImageUpload}
                          />
                        </label>
                        <input
                          type="text"
                          value={serviceData.image}
                          onChange={(e) =>
                            setServiceData({
                              ...serviceData,
                              image: e.target.value,
                            })
                          }
                          className="w-full bg-[#051424] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                          placeholder="https://... atau klik ikon upload di samping"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mb-8">
                    <label className="block text-sm font-medium text-slate-400 mb-4">
                      Fitur Layanan
                    </label>
                    <div className="space-y-4">
                      {serviceData.features.map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex flex-col sm:flex-row gap-3 p-4 bg-[#051424]/50 rounded-xl border border-white/5"
                        >
                          <div className="flex-1 space-y-3">
                            <input
                              type="text"
                              value={feature.title}
                              onChange={(e) =>
                                handleUpdateFeature(
                                  idx,
                                  "title",
                                  e.target.value,
                                )
                              }
                              className="w-full bg-[#0f172a] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                              placeholder="Judul Fitur"
                            />
                            <input
                              type="text"
                              value={feature.desc}
                              onChange={(e) =>
                                handleUpdateFeature(idx, "desc", e.target.value)
                              }
                              className="w-full bg-[#0f172a] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                              placeholder="Deskripsi Fitur"
                            />
                            <input
                              type="text"
                              value={feature.iconName}
                              onChange={(e) =>
                                handleUpdateFeature(
                                  idx,
                                  "iconName",
                                  e.target.value,
                                )
                              }
                              className="w-full bg-[#0f172a] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                              placeholder="Nama Icon (contoh: LayoutDashboard, Users)"
                            />
                          </div>
                          <button
                            onClick={() => handleRemoveFeature(idx)}
                            className="p-2.5 h-fit bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-xl transition-colors"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={handleAddFeature}
                      className="mt-4 px-4 py-2 text-sm bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg flex items-center gap-2 transition-colors"
                    >
                      <Plus className="w-4 h-4" /> Tambah Fitur
                    </button>
                  </div>

                  <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                    <button
                      onClick={handleCancelService}
                      className="px-6 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                    >
                      Batal
                    </button>
                    <button
                      onClick={handleSaveService}
                      className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold flex items-center gap-2 transition-colors"
                    >
                      <Save className="w-4 h-4" /> Simpan
                    </button>
                  </div>
                </div>
              </div>
            )}

            {servicesLoading ? (
              <div className="text-center py-12 text-slate-500">
                <div className="w-8 h-8 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin mx-auto mb-4"></div>
                <p>Memuat data layanan...</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {servicesItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-[#0f172a]/30 border border-white/5 rounded-2xl p-5 flex flex-col sm:flex-row gap-6 items-start sm:items-center"
                  >
                    <div className="w-full sm:w-48 h-32 rounded-xl overflow-hidden bg-[#051424] shrink-0 border border-white/10 relative">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover opacity-60"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-600">
                          <ImageIcon className="w-8 h-8" />
                        </div>
                      )}
                    </div>

                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-1">
                        {item.title}
                      </h3>
                      <p
                        className={`text-${item.themeColor}-400 text-sm font-medium mb-2`}
                      >
                        {item.features.length} Fitur
                      </p>
                      <p className="text-slate-400 text-sm line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex gap-2 w-full sm:w-auto">
                      <button
                        onClick={() => handleEditService(item)}
                        className="flex-1 sm:flex-none p-3 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 rounded-xl transition-colors flex items-center justify-center"
                        title="Edit"
                      >
                        <Edit2 className="w-5 h-5" />
                      </button>
                      <button
                        onClick={async () => {
                          if (confirm("Yakin ingin menghapus layanan ini?")) {
                            try {
                              await deleteService(item.id);
                              alert("Layanan berhasil dihapus!");
                            } catch (error: any) {
                              let errorMessage = error.message;
                              try {
                                errorMessage = JSON.parse(error.message).error;
                              } catch (e) {}
                              alert(
                                `Gagal menghapus layanan. Pastikan Anda login dengan email admin (assuddy005@gmail.com). Error: ${errorMessage}`,
                              );
                            }
                          }
                        }}
                        className="flex-1 sm:flex-none p-3 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-xl transition-colors flex items-center justify-center"
                        title="Hapus"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}

                {servicesItems.length === 0 && (
                  <div className="text-center py-12 text-slate-500">
                    <Briefcase className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Belum ada layanan yang ditambahkan.</p>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
