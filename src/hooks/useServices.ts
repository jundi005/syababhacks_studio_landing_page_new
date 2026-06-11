import { useState, useEffect } from 'react';
import { db, auth } from '../firebase';
import { collection, onSnapshot, doc, addDoc, updateDoc, deleteDoc, serverTimestamp, query, orderBy } from 'firebase/firestore';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: any;
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData.map(provider => ({
        providerId: provider.providerId,
        displayName: provider.displayName,
        email: provider.email,
        photoUrl: provider.photoURL
      })) || []
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export interface ServiceFeature {
  title: string;
  desc: string;
  iconName: string; // e.g., 'LayoutDashboard', 'Settings'
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  features: ServiceFeature[];
  themeColor: string; // e.g., 'cyan', 'pink'
  createdAt?: any;
}

export function useServices() {
  const [items, setItems] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'services'), orderBy('createdAt', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedItems = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as ServiceItem[];
      setItems(fetchedItems);
      setLoading(false);
    }, (err) => {
      setLoading(false);
      handleFirestoreError(err, OperationType.LIST, 'services');
    });

    return () => unsubscribe();
  }, []);

  const addItem = async (item: Omit<ServiceItem, 'id' | 'createdAt'>) => {
    try {
      await addDoc(collection(db, 'services'), {
        ...item,
        createdAt: serverTimestamp()
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'services');
    }
  };

  const updateItem = async (id: string, updatedItem: Omit<ServiceItem, 'id' | 'createdAt'>) => {
    try {
      const itemRef = doc(db, 'services', id);
      await updateDoc(itemRef, updatedItem);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `services/${id}`);
    }
  };

  const deleteItem = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'services', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `services/${id}`);
    }
  };

  const resetToDefault = async () => {
    if (items.length > 0) {
      console.log("Database not empty, skipping seed.");
      return;
    }
    
    const DEFAULT_SERVICES = [
      {
        title: "Landing Page UMKM",
        description: "Website satu halaman elegan untuk menampilkan produk, profil produk, testimoni, dan tombol langsung terhubung ke WhatsApp.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
        themeColor: "cyan",
        features: [
          { title: "Katalog Produk", desc: "Tampilkan menu atau produk andalan", iconName: "LayoutDashboard" },
          { title: "Direct WhatsApp", desc: "Satu klik langsung chat", iconName: "Smartphone" },
          { title: "Responsive Design", desc: "Sempurna di HP maupun Laptop", iconName: "Globe" }
        ]
      },
      {
        title: "Web Undangan Digital",
        description: "Bagikan momen bahagiamu dengan desain menawan, mudah diakses, tanpa batasan jumlah tamu, dan langsung ke perangkat mereka.",
        image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2369&auto=format&fit=crop",
        themeColor: "pink",
        features: [
          { title: "Tanpa Batas Tamu", desc: "Bebas sebar undangan sebanyaknya", iconName: "Users" },
          { title: "Hitung Mundur", desc: "Waktu menuju hari H", iconName: "CheckCircle2" },
          { title: "Galeri Foto", desc: "Tampilkan momen pre-wedding", iconName: "ImageIcon" }
        ]
      },
      {
        title: "Mini Admin Panel & Form",
        description: "Sistem pendataan sederhana, formulir pendaftaran acara komunal, atau dashboard mini untuk absensi khusus UMKM.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2370&auto=format&fit=crop",
        themeColor: "amber",
        features: [
          { title: "Kelola Data", desc: "Lihat siapa saja yang mendaftar", iconName: "Users" },
          { title: "Akses Mandiri", desc: "Ubah isi kapan saja di mana saja", iconName: "Settings" },
          { title: "Aman & Cepat", desc: "Sistem dibangun modern", iconName: "Zap" }
        ]
      }
    ];

    try {
      for (const item of DEFAULT_SERVICES) {
        await addDoc(collection(db, 'services'), {
          ...item,
          createdAt: serverTimestamp()
        });
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'services');
    }
  };

  return {
    items,
    loading,
    addItem,
    updateItem,
    deleteItem,
    resetToDefault
  };
}
