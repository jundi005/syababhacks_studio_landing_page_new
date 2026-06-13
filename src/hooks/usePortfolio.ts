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

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  categoryColor: string;
  images: string[];
  size: 'small' | 'large';
  orientation: 'landscape' | 'portrait' | 'square';
  gridColumnSpan?: string;
  gridRowSpan?: string;
  aspectRatio?: string;
  borderRadius?: string;
  order?: number;
  className?: string; // For general custom CSS classes if any
  createdAt?: any;
}

export function usePortfolio() {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'portfolio'), orderBy('createdAt', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedItems = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as PortfolioItem[];

      // Urutkan berdasarkan "order" secara kustom, jika tidak ada, biarkan berdasar urutan bawaan
      fetchedItems.sort((a, b) => {
        const orderA = a.order !== undefined && a.order !== null ? a.order : Number.MAX_SAFE_INTEGER;
        const orderB = b.order !== undefined && b.order !== null ? b.order : Number.MAX_SAFE_INTEGER;
        if (orderA !== orderB) {
          return orderA - orderB;
        }
        return 0; // Tetap ikuti urutan createdAt dari Firestore jika order sama
      });

      setItems(fetchedItems);
      setLoading(false);
    }, (err) => {
      setLoading(false);
      handleFirestoreError(err, OperationType.LIST, 'portfolio');
    });

    return () => unsubscribe();
  }, []);

  const addItem = async (item: Omit<PortfolioItem, 'id' | 'createdAt'>) => {
    try {
      await addDoc(collection(db, 'portfolio'), {
        ...item,
        createdAt: serverTimestamp()
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'portfolio');
    }
  };

  const updateItem = async (id: string, updatedItem: Omit<PortfolioItem, 'id' | 'createdAt'>) => {
    try {
      const itemRef = doc(db, 'portfolio', id);
      await updateDoc(itemRef, updatedItem);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `portfolio/${id}`);
    }
  };

  const deleteItem = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'portfolio', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `portfolio/${id}`);
    }
  };

  const resetToDefault = async () => {
    if (items.length > 0) {
      console.log("Database not empty, skipping seed.");
      return;
    }
    
    const DEFAULT_PORTFOLIO_ITEMS = [
      {
        title: "Katalog UMKM Kuliner",
        category: "Katalog & UMKM",
        categoryColor: "text-[#4edea3]",
        images: [
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2370&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1558769132-cb1fac084092?q=80&w=2400&auto=format&fit=crop"
        ],
        size: "large",
        orientation: "landscape"
      },
      {
        title: "Undangan Digital Eksklusif",
        category: "Personal & Wedding",
        categoryColor: "text-[#4edea3]",
        images: [
          "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2370&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2369&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2400&auto=format&fit=crop"
        ],
        size: "small",
        orientation: "landscape"
      },
      {
        title: "Company Profile Agensi",
        category: "Business & Digital",
        categoryColor: "text-[#4edea3]",
        images: [
          "https://images.unsplash.com/photo-1555421689-491a97ff2040?q=80&w=2370&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2400&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2400&auto=format&fit=crop"
        ],
        size: "small",
        orientation: "landscape"
      },
      {
        title: "Sistem Order Sederhana",
        category: "Business & Digital",
        categoryColor: "text-[#4edea3]",
        images: [
          "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=2370&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2372&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=2376&auto=format&fit=crop"
        ],
        size: "large",
        orientation: "landscape"
      },
      {
        title: "Undangan Digital Rustic",
        category: "Personal & Wedding",
        categoryColor: "text-[#4edea3]",
        images: [
          "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=2370&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2370&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=2370&auto=format&fit=crop"
        ],
        size: "small",
        orientation: "landscape"
      }
    ];

    try {
      for (const item of DEFAULT_PORTFOLIO_ITEMS) {
        await addDoc(collection(db, 'portfolio'), {
          ...item,
          createdAt: serverTimestamp()
        });
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'portfolio');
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
