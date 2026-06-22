"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles, User } from "lucide-react";
import PageTransition from "@/components/PageTransition";

const karakterData = [
  { nama: "Andi", karakter: "Pemimpin", desc: "Berani, tegas, dan selalu mengambil inisiatif." },
  { nama: "Sari", karakter: "Penulis", desc: "Kreatif, imajinatif, dan suka mengekspresikan diri." },
  { nama: "Budi", karakter: "Pekerja Keras", desc: "Disiplin, ulet, dan pantang menyerah." },
  { nama: "Dewi", karakter: "Penyayang", desc: "Empati, perhatian, dan selalu memberi semangat." },
  { nama: "Rudi", karakter: "Petualang", desc: "Berani, spontan, dan suka tantangan baru." },
  { nama: "Rina", karakter: "Bijaksana", desc: "Pemikir, tenang, dan selalu memberi nasihat baik." },
  { nama: "Joko", karakter: "Optimis", desc: "Percaya diri, ceria, dan selalu melihat sisi baik." },
  { nama: "Tia", karakter: "Kreatif", desc: "Imajinatif, inovatif, dan penuh ide-ide baru." },
  { nama: "Agus", karakter: "Visioner", desc: "Berpikir jauh ke depan dan selalu punya mimpi besar." },
  { nama: "Maya", karakter: "Pemaaf", desc: "Sabar, lapang dada, dan tidak suka menyimpan dendam." },
  { nama: "Rahmat", karakter: "Dermawan", desc: "Suka berbagi dan selalu membantu orang lain." },
  { nama: "Nita", karakter: "Perfeksionis", desc: "Teliti, rapih, dan selalu ingin hasil terbaik." },
  { nama: "Fajar", karakter: "Pantang Menyerah", desc: "Ulet, gigih, dan tidak mudah putus asa." },
  { nama: "Lestari", karakter: "Setia", desc: "Loyal, dapat diandalkan, dan selalu konsisten." },
  { nama: "Cahyo", karakter: "Pembawa Semangat", desc: "Energik, inspiratif, dan selalu memberi motivasi." },
  { nama: "Indah", karakter: "Sensitif", desc: "Perasa, peka, dan mudah merasakan suasana hati orang lain." },
  { nama: "Eko", karakter: "Teknokrat", desc: "Cerdas, logis, dan sangat mahir di bidang teknologi." },
  { nama: "Diah", karakter: "Ramah", desc: "Supel, terbuka, dan mudah bergaul dengan siapa saja." },
  { nama: "Hendra", karakter: "Ambisius", desc: "Mempunyai tujuan jelas dan berusaha keras meraihnya." },
  { nama: "Siska", karakter: "Mandiri", desc: "Tidak bergantung pada orang lain dan sangat percaya diri." },
];

const sifatTambahan = [
  "Kamu memiliki kepekaan yang tinggi terhadap lingkungan sekitar.",
  "Kamu adalah sosok yang selalu dicari untuk dimintai pendapat.",
  "Kehadiranmu sering membawa suasana baru yang menyenangkan.",
  "Kamu memiliki kemampuan adaptasi yang luar biasa.",
  "Orang-orang sering terinspirasi oleh semangatmu.",
  "Kamu selalu berusaha memberikan yang terbaik dalam segala hal.",
  "Kamu punya cara unik dalam menyelesaikan masalah.",
  "Kamu adalah pendengar yang baik dan bijaksana."
];

export default function NamaPage() {
  const [nama, setNama] = useState("");
  const [hasil, setHasil] = useState<null | { karakter: string; desc: string; tambahan: string }>(null);
  const [loading, setLoading] = useState(false);

  const cekNama = () => {
    if (!nama.trim()) {
      alert("Masukkan nama dulu!");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const find = karakterData.find((d) => d.nama.toLowerCase() === nama.toLowerCase());
      
      if (find) {
        setHasil({
          karakter: find.karakter,
          desc: find.desc,
          tambahan: sifatTambahan[Math.floor(Math.random() * sifatTambahan.length)]
        });
      } else {
        const index = nama.length % karakterData.length;
        const data = karakterData[index];
        setHasil({
          karakter: data.karakter,
          desc: `Kamu memiliki jiwa ${data.karakter.toLowerCase()}. ${data.desc}`,
          tambahan: sifatTambahan[Math.floor(Math.random() * sifatTambahan.length)]
        });
      }
      setLoading(false);
    }, 1200);
  };

  const reset = () => {
    setNama("");
    setHasil(null);
    setLoading(false);
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-gray-900 p-4 sm:p-6">
        <div className="max-w-lg mx-auto">
          <Link href="/" className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-4 sm:mb-6 group">
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm sm:text-base">Kembali</span>
          </Link>

          <h1 className="text-2xl sm:text-3xl font-bold text-center text-white mb-1 sm:mb-2">🔮 Ramalan Nama</h1>
          <p className="text-sm sm:text-base text-gray-400 text-center mb-4 sm:mb-6">Masukkan nama untuk tahu karakter dan nasibmu!</p>

          {!hasil ? (
            <div className="bg-gray-800 p-4 sm:p-6 rounded-2xl border border-gray-700">
              <div className="relative">
                <User className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
                <input
                  type="text"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Masukkan nama..."
                  className="w-full bg-gray-700 text-white pl-9 sm:pl-12 pr-4 py-2.5 sm:py-3 rounded-xl border border-gray-600 focus:border-purple-500 focus:outline-none transition-colors text-sm sm:text-base"
                />
              </div>
              <button
                onClick={cekNama}
                disabled={loading}
                className="w-full mt-3 sm:mt-4 bg-gradient-to-r from-purple-500 to-violet-500 hover:shadow-lg hover:shadow-purple-500/25 text-white font-bold py-2.5 sm:py-3 rounded-xl transition-all hover:scale-[1.02] text-sm sm:text-base disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Menganalisis...
                  </span>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 inline mr-1 sm:mr-2" />
                    Ramal Nama
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="bg-gray-800 p-6 sm:p-8 rounded-2xl text-center border border-gray-700 animate-in fade-in duration-500">
              <div className="text-5xl sm:text-6xl mb-3 sm:mb-4">🔮</div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-1">{nama}</h2>
              <div className="text-2xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-violet-400">
                {hasil.karakter}
              </div>
              <p className="text-sm sm:text-lg text-gray-300 mt-3 sm:mt-4">{hasil.desc}</p>
              <div className="mt-3 sm:mt-4 bg-purple-500/10 border border-purple-500/20 p-3 sm:p-4 rounded-xl">
                <p className="text-xs sm:text-sm text-purple-300">✨ {hasil.tambahan}</p>
              </div>
              <div className="mt-4 sm:mt-6 flex flex-wrap gap-2 sm:gap-3 justify-center">
                <button
                  onClick={reset}
                  className="px-4 sm:px-6 py-1.5 sm:py-2 text-sm sm:text-base bg-gray-700 hover:bg-gray-600 text-white rounded-xl transition-colors"
                >
                  Coba Lagi
                </button>
                <Link
                  href="/"
                  className="px-4 sm:px-6 py-1.5 sm:py-2 text-sm sm:text-base bg-gradient-to-r from-purple-500 to-violet-500 hover:shadow-lg hover:shadow-purple-500/25 text-white rounded-xl transition-all"
                >
                  Ke Beranda
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}