import React, { useState, useEffect } from 'react';
import { usePortfolio, PortfolioItem } from '../hooks/usePortfolio';
import { Plus, Trash2, Edit2, Save, X, ArrowLeft, Image as ImageIcon, LogIn, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';
import { auth, loginWithGoogle, logout } from '../firebase';
import { onAuthStateChanged, User } from 'firebase/auth';

export default function Admin() {
  const { items, loading, addItem, updateItem, deleteItem, resetToDefault } = usePortfolio();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  const [formData, setFormData] = useState<Omit<PortfolioItem, 'id' | 'createdAt'>>({
    title: '',
    category: '',
    categoryColor: 'text-emerald-400',
    images: [''],
    className: ''
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleEdit = (item: PortfolioItem) => {
    setEditingId(item.id);
    setIsAdding(false);
    setFormData({
      title: item.title,
      category: item.category,
      categoryColor: item.categoryColor,
      images: [...item.images],
      className: item.className
    });
  };

  const handleCancel = () => {
    setEditingId(null);
    setIsAdding(false);
    setFormData({
      title: '',
      category: '',
      categoryColor: 'text-emerald-400',
      images: [''],
      className: ''
    });
  };

  const handleSave = async () => {
    try {
      if (isAdding) {
        await addItem(formData);
        alert('Karya berhasil ditambahkan!');
      } else if (editingId !== null) {
        await updateItem(editingId, formData);
        alert('Karya berhasil diperbarui!');
      }
      handleCancel();
    } catch (error: any) {
      let errorMessage = error.message;
      try {
        const parsed = JSON.parse(error.message);
        errorMessage = parsed.error;
      } catch (e) {}
      alert(`Gagal menyimpan karya. Pastikan Anda login dengan email admin (assuddy005@gmail.com). Error: ${errorMessage}`);
    }
  };

  const handleAddImage = () => {
    setFormData(prev => ({ ...prev, images: [...prev.images, ''] }));
  };

  const handleImageChange = (index: number, value: string) => {
    const newImages = [...formData.images];
    newImages[index] = value;
    setFormData(prev => ({ ...prev, images: newImages }));
  };

  const handleRemoveImage = (index: number) => {
    const newImages = formData.images.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, images: newImages }));
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-50 flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-50 font-sans p-6 md:p-12 flex flex-col items-center justify-center">
        <div className="max-w-md w-full bg-slate-900/50 border border-white/10 rounded-2xl p-8 backdrop-blur-sm text-center">
          <h1 className="text-2xl font-bold mb-4">Admin Login</h1>
          <p className="text-slate-400 mb-8">Silakan login menggunakan akun Google Anda untuk mengakses panel admin.</p>
          <button 
            onClick={loginWithGoogle}
            className="w-full px-6 py-3 bg-white text-slate-950 font-bold rounded-xl flex items-center justify-center gap-3 transition-transform hover:scale-105"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Login dengan Google
          </button>
          <Link to="/" className="mt-6 inline-block text-sm text-slate-500 hover:text-emerald-400">
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans p-6 md:p-12">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 gap-4">
          <div>
            <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-emerald-400 transition-colors mb-4">
              <ArrowLeft className="w-4 h-4" /> Kembali ke Website
            </Link>
            <h1 className="text-3xl md:text-4xl font-bold text-white">Admin Panel</h1>
            <p className="text-slate-400 mt-2">Kelola gambar dan data portofolio Galeri Karya</p>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={logout}
              className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl flex items-center gap-2 transition-colors border border-white/10"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
            <button 
              onClick={() => {
                setEditingId(null);
                setIsAdding(true);
                setFormData({
                  title: '',
                  category: '',
                  categoryColor: 'text-emerald-400',
                  images: [''],
                  className: ''
                });
              }}
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl flex items-center gap-2 transition-colors"
            >
              <Plus className="w-5 h-5" /> Tambah Karya
            </button>
          </div>
        </div>

        {(editingId !== null || isAdding) && (
          <div className="bg-slate-900/50 border border-white/10 rounded-2xl p-6 mb-10 backdrop-blur-sm">
            <h2 className="text-xl font-bold mb-6">{isAdding ? 'Tambah Karya Baru' : 'Edit Karya'}</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Judul</label>
                <input 
                  type="text" 
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="Contoh: E-Commerce Dashboard"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Kategori</label>
                <input 
                  type="text" 
                  value={formData.category}
                  onChange={e => setFormData({...formData, category: e.target.value})}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="Contoh: Business & Professional"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Warna Kategori (Tailwind Class)</label>
                <input 
                  type="text" 
                  value={formData.categoryColor}
                  onChange={e => setFormData({...formData, categoryColor: e.target.value})}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="Contoh: text-emerald-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Grid Class (Opsional)</label>
                <input 
                  type="text" 
                  value={formData.className}
                  onChange={e => setFormData({...formData, className: e.target.value})}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="Contoh: md:col-span-2"
                />
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-sm font-medium text-slate-400 mb-4">URL Gambar</label>
              <div className="space-y-3">
                {formData.images.map((img, idx) => (
                  <div key={idx} className="flex gap-3">
                    <input 
                      type="text" 
                      value={img}
                      onChange={e => handleImageChange(idx, e.target.value)}
                      className="flex-1 bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                      placeholder="https://..."
                    />
                    <button 
                      onClick={() => handleRemoveImage(idx)}
                      disabled={formData.images.length === 1}
                      className="p-2.5 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-xl transition-colors disabled:opacity-50"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
              <button 
                onClick={handleAddImage}
                className="mt-4 px-4 py-2 text-sm bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg flex items-center gap-2 transition-colors"
              >
                <Plus className="w-4 h-4" /> Tambah Gambar
              </button>
            </div>

            <div className="flex justify-end gap-3">
              <button 
                onClick={handleCancel}
                className="px-6 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
              >
                Batal
              </button>
              <button 
                onClick={handleSave}
                className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold flex items-center gap-2 transition-colors"
              >
                <Save className="w-4 h-4" /> Simpan
              </button>
            </div>
          </div>
        )}

        {loading ? (
          <div className="text-center py-12 text-slate-500">
            <div className="w-8 h-8 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin mx-auto mb-4"></div>
            <p>Memuat data portofolio...</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {items.map(item => (
              <div key={item.id} className="bg-slate-900/30 border border-white/5 rounded-2xl p-5 flex flex-col sm:flex-row gap-6 items-start sm:items-center">
                <div className="w-full sm:w-48 h-32 rounded-xl overflow-hidden bg-slate-950 shrink-0 border border-white/10 relative">
                  {item.images[0] ? (
                    <img src={item.images[0]} alt={item.title} className="w-full h-full object-cover" />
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
                  <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                  <p className={`${item.categoryColor} text-sm font-medium mb-3`}>{item.category}</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 bg-white/5 rounded-md text-xs text-slate-400 border border-white/5">
                      ID: {item.id}
                    </span>
                    {item.className && (
                      <span className="px-2 py-1 bg-white/5 rounded-md text-xs text-slate-400 border border-white/5">
                        Class: {item.className}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex gap-2 w-full sm:w-auto">
                  <button 
                    onClick={() => handleEdit(item)}
                    className="flex-1 sm:flex-none p-3 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 rounded-xl transition-colors flex items-center justify-center"
                    title="Edit"
                  >
                    <Edit2 className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={async () => {
                      if(confirm('Yakin ingin menghapus karya ini?')) {
                        try {
                          await deleteItem(item.id);
                          alert('Karya berhasil dihapus!');
                        } catch (error: any) {
                          let errorMessage = error.message;
                          try {
                            const parsed = JSON.parse(error.message);
                            errorMessage = parsed.error;
                          } catch (e) {}
                          alert(`Gagal menghapus karya. Pastikan Anda login dengan email admin (assuddy005@gmail.com). Error: ${errorMessage}`);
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

            {items.length === 0 && (
              <div className="text-center py-12 text-slate-500">
                <ImageIcon className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Belum ada karya di portofolio.</p>
                <button 
                  onClick={async () => {
                    if(confirm('Tambahkan data portofolio bawaan (default) ke database?')) {
                      try {
                        await resetToDefault();
                        alert('Data bawaan berhasil ditambahkan!');
                      } catch (error: any) {
                        let errorMessage = error.message;
                        try {
                          const parsed = JSON.parse(error.message);
                          errorMessage = parsed.error;
                        } catch (e) {}
                        alert(`Gagal menambahkan data bawaan. Pastikan Anda login dengan email admin (assuddy005@gmail.com). Error: ${errorMessage}`);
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
      </div>
    </div>
  );
}
