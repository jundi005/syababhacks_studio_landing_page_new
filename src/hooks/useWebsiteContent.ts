import { useState, useEffect, createContext, useContext } from "react";
import { db } from "../firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

export interface WebsiteContent {
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
  };
  stats: {
    stat1No: string;
    stat1Label: string;
    stat2No: string;
    stat2Label: string;
    stat3No: string;
    stat3Label: string;
  };
  whyUs: {
    oldWayBadge: string;
    oldWayTitle: string;
    oldWayDesc: string;
    newWayBadge: string;
    newWayTitle: string;
    newWayPoints: string;
  };
  ecommerceProblem: {
    badge: string;
    title: string;
    subtitle: string;
    problem1Title: string;
    problem1Desc: string;
    problem2Title: string;
    problem2Desc: string;
    problem3Title: string;
    problem3Desc: string;
    solutionTitle: string;
    solutionDesc: string;
    solutionPoints: string;
  };
  services: {
    title: string;
    subtitle: string;
  };
  pricing: {
    badge: string;
    title: string;
    subtitle: string;
    starter: {
      name: string;
      level: string;
      originalPrice: string;
      mainPrice: string;
      suffixPrice: string;
      description: string;
      features: string;
      buttonText: string;
    };
    business: {
      name: string;
      level: string;
      pricePrefix: string;
      mainPrice: string;
      suffixPrice: string;
      description: string;
      features: string;
      buttonText: string;
    };
    custom: {
      name: string;
      level: string;
      priceText: string;
      description: string;
      features: string;
      buttonText: string;
    };
  };
  process: {
    title: string;
    subtitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
  };
  portfolio: {
    title: string;
    subtitle: string;
  };
  hackValue: {
    title: string;
    subtitle: string;
    point1Title: string;
    point1Desc: string;
    point2Title: string;
    point2Desc: string;
    point3Title: string;
    point3Desc: string;
    point4Title: string;
    point4Desc: string;
  };
  faq: {
    title: string;
    subtitle: string;
  };
  cta: {
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    buttonText: string;
  };
  footer: {
    brandDesc: string;
    copyright: string;
  };
}

export const defaultWebsiteContent: WebsiteContent = {
  hero: {
    badge: "High-End Digital Studio",
    titleLine1: "Jasa Pembuatan",
    titleLine2: "Website UMKM & Digital",
    subtitle:
      "Kami membantu transformasi bisnis Anda ke dunia digital dengan desain modern, performa tinggi, dan pengalaman pengguna tingkat lanjut. Sederhana, cepat, dan premium.",
  },
  stats: {
    stat1No: "50+",
    stat1Label: "Proyek Selesai",
    stat2No: "100%",
    stat2Label: "Kepuasan Klien",
    stat3No: "24/7",
    stat3Label: "Dukungan Teknis",
  },
  whyUs: {
    oldWayBadge: "Cara Lama",
    oldWayTitle: "Masih promosi hanya lewat status dan chat?",
    oldWayDesc:
      "Calon pembeli sering ragu dan butuh informasi yang rapi sebelum percaya. Pesan yang tenggelam dan status yang kedaluwarsa membuat Anda kehilangan potensi penjualan.",
    newWayBadge: "Solusi Modern",
    newWayTitle: "Tingkatkan kredibilitas dengan website profesional.",
    newWayPoints: "Menampilkan produk dan harga 24/7 tanpa henti\nKatalog dan profil brand yang menyatu dalam satu tautan rapi\nMembangun kepercayaan secara instan dengan testimoni\nNavigasi praktis langsung ke WhatsApp Anda",
  },
  ecommerceProblem: {
    badge: "Realita E-Commerce",
    title: "Jebakan Biaya & Kompetisi",
    subtitle:
      "Berjualan di marketplace besar semakin menantang dengan beban biaya yang terus meningkat.",
    problem1Title: "Biaya Admin & Pajak Tinggi",
    problem1Desc:
      "Potongan harga tiap transaksi terus naik, menggerus margin keuntungan Anda secara signifikan.",
    problem2Title: "Perang Harga Tiada Akhir",
    problem2Desc:
      "Terjebak dalam kompetisi harga yang tidak sehat dengan ribuan kompetitor di platform yang sama.",
    problem3Title: "Ketergantungan Algoritma",
    problem3Desc:
      "Jangkauan pembeli dibatasi oleh algoritma platform yang berubah sewaktu-waktu.",
    solutionTitle: "Waktunya Memiliki Website Sendiri",
    solutionDesc:
      "Ambil kembali kendali bisnis Anda. Website sendiri memberi Anda kebebasan penuh tanpa potongan biaya per transaksi, tanpa perang harga yang merugikan, dan database pelanggan sepenuhnya milik Anda.",
    solutionPoints: "100% Margin Keuntungan\nBebas Perang Harga\nDatabase CRM Pribadi",
  },
  services: {
    title: "Layanan Kami",
    subtitle:
      "Solusi digital yang dirancang khusus untuk memenuhi kebutuhan profesional dan personal Anda dengan standar kualitas tinggi.",
  },
  pricing: {
    badge: "Investasi Terbaik",
    title: "Pilihan Paket Harga",
    subtitle:
      "Tersedia berbagai pilihan paket yang bisa disesuaikan dengan skala dan kebutuhan digital bisnis Anda.",
    starter: {
      name: "Starter",
      level: "ESENSIAL",
      originalPrice: "Rp250.000",
      mainPrice: "Rp150",
      suffixPrice: ".000",
      description: "Cocok untuk landing page sederhana, profil usaha, atau undangan digital.",
      features: "1 Halaman Landing Page\nDesain Template Premium\nResponsif (Mobile & Desktop)\nRevisi Minor 1x\nSelesai dalam 3 Hari",
      buttonText: "Pilih Starter",
    },
    business: {
      name: "Business",
      level: "PROFESIONAL",
      pricePrefix: "Mulai dari",
      mainPrice: "Rp350",
      suffixPrice: ".000",
      description: "Untuk UMKM yang butuh katalog, testimoni, tombol WhatsApp, dan desain lebih rapi dengan akses Admin.",
      features: "Up to 5 Halaman\nKustom Desain Lengkap\nKatalog / Sistem Order (WA)\nAkses Admin Panel\nSelesai dalam 7 Hari",
      buttonText: "Pilih Business",
    },
    custom: {
      name: "Custom",
      level: "KORPORAT & SAAS",
      priceText: "Konsultasi",
      description: "Untuk sistem web kompleks, dashboard bisnis, absensi, SaaS sederhana, dan fitur khusus lainnya.",
      features: "Fitur Sesuai Request\nSistem Database & Auth\nDesain UI/UX Eksklusif\nIntegrasi Pihak Ketiga\nOptimasi Kecepatan Ekstra",
      buttonText: "Hubungi Kami",
    },
  },
  process: {
    title: "Cara Kami Bekerja",
    subtitle: "Proses transparan dan efisien dari ide hingga peluncuran.",
    step1Title: "Konsultasi",
    step1Desc: "Kami mendengarkan visi Anda, menganalisis kebutuhan bisnis, dan merancang strategi digital yang tepat sasaran.",
    step2Title: "Pengembangan",
    step2Desc: "Pembuatan website dengan desain modern, cepat, dan responsif. Anda dapat memantau setiap progresnya.",
    step3Title: "Peluncuran",
    step3Desc: "Website siap rilis. Kami memberikan panduan penuh agar Anda dapat mengelola website dengan mudah.",
  },
  portfolio: {
    title: "Demo Project",
    subtitle:
      "Eksplorasi contoh tampilan dan konsep website yang dapat kami kembangkan untuk Anda.",
  },
  hackValue: {
    title: 'The "Hack" Value',
    subtitle: "Kenapa memilih Syababhacks Studio sebagai partner digital Anda?",
    point1Title: "Instan & Cepat",
    point1Desc: "Website langsung aktif dan bisa digunakan dalam hitungan hari tanpa proses berbelit. Fokus pada bisnis Anda, biarkan kami yang mengurus teknisnya.",
    point2Title: "Mandiri",
    point2Desc: "Anda punya kendali penuh atas konten katalog melalui Admin Panel yang user-friendly.",
    point3Title: "Tanpa Batas",
    point3Desc: "Kirim undangan pernikahan digital ke ribuan tamu tanpa biaya tambahan per orang.",
    point4Title: "Fleksibel",
    point4Desc: "Apapun kebutuhan digital Anda, mulai dari company profile, web event, hingga custom dashboard—kami siap wujudkan.",
  },
  faq: {
    title: "Pertanyaan Umum",
    subtitle: "Jawaban untuk pertanyaan yang sering diajukan oleh klien kami.",
  },
  cta: {
    titleLine1: "Siap Mewujudkan",
    titleLine2: "Visi Digital Anda?",
    subtitle:
      "Mari diskusikan kebutuhan Anda dan temukan solusi terbaik bersama kami hari ini.",
    buttonText: "Konsultasi Sekarang",
  },
  footer: {
    brandDesc:
      "Solusi digital cerdas untuk bisnis dan momen tak terlupakan Anda.",
    copyright: "Syababhacks Studio. All rights reserved.",
  },
};

export const WebsiteContentContext = createContext<{ content: WebsiteContent | null }>({ content: null });

export function useWebsiteContent() {
  const context = useContext(WebsiteContentContext);
  const [content, setContent] = useState<WebsiteContent>(defaultWebsiteContent);
  const [loading, setLoading] = useState(!context.content);

  useEffect(() => {
    if (context.content) {
      return; // If context provides content, we don't fetch from DB
    }

    const fetchContent = async () => {
      try {
        const docRef = doc(db, "settings", "websiteContent");
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setContent({
            ...defaultWebsiteContent,
            ...docSnap.data(),
          } as WebsiteContent);
        } else {
          // If not exists, write the default content
          await setDoc(docRef, defaultWebsiteContent);
          setContent(defaultWebsiteContent);
        }
      } catch (e) {
        console.error("Failed to fetch website content", e);
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, [context.content]);

  const updateContent = async (newContent: WebsiteContent) => {
    try {
      const docRef = doc(db, "settings", "websiteContent");
      await setDoc(docRef, newContent, { merge: true });
      setContent(newContent);
    } catch (e) {
      console.error("Failed to update website content", e);
      throw e;
    }
  };

  return { content: context.content || content, loading, updateContent };
}
