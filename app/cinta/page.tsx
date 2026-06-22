"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles, User } from "lucide-react";
import PageTransition from "@/components/PageTransition";

const cintaData = [
  { min: 0, max: 20, teks: "Hubungan ini butuh banyak perjuangan, jangan menyerah dulu!" },
  { min: 21, max: 40, teks: "Masih ada ruang untuk berkembang, coba lebih terbuka." },
  { min: 41, max: 60, teks: "Cukup harmonis, tapi masih perlu kerja sama." },
  { min: 61, max: 80, teks: "Kalian cocok! Terus jaga komunikasi." },
  { min: 81, max: 100, teks: "Sangat cocok! Seperti belahan jiwa." },
];

export default function CintaPage() {
  const [nama1, setNama1] = useState("");
  const [nama2, setNama2] = useState("");
  const [hasil, setHasil] = useState<null | { persen: number; teks: string }>(null);
  const [loading, setLoading] = useState(false);
  const [counter, setCounter] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const hitungCinta = () => {
    if (!nama1.trim() || !nama2.trim()) {
      alert("Isi kedua nama dulu!");
      return;
    }

    setLoading(true);
    setHasil(null);
    setCounter(0);
    setShowResult(false);

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 15) + 5;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        
        setTimeout(() => {
          const total = nama1.length + nama2.length;
          const base = (total * 7) % 100;
          const persen = Math.min(Math.max(base + Math.floor(Math.random() * 20), 20), 98);
          const deskripsi = cintaData.find((d) => persen >= d.min && persen <= d.max);
          setHasil({ persen, teks: deskripsi?.teks || "..." });
          setLoading(false);
          setShowResult(true);

          let start = 0;
          const counterInterval = setInterval(() => {
            start += Math.ceil(persen / 25);
            if (start >= persen) {
              start = persen;
              clearInterval(counterInterval);
            }
            setCounter(start);
          }, 40);
        }, 1000);
      }
    }, 300);
  };

  const reset = () => {
    setNama1("");
    setNama2("");
    setHasil(null);
    setCounter(0);
    setShowResult(false);
  };

  const getColor = (p: number) => {
    if (p >= 80) return "text-pink-500";
    if (p >= 60) return "text-orange-400";
    if (p >= 40) return "text-yellow-400";
    return "text-gray-400";
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-gray-900 p-4 sm:p-6">
        <div className="max-w-lg mx-auto">
          <Link href="/" className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-4 sm:mb-6 group">
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm sm:text-base">Kembali</span>
          </Link>

          <h1 className="text-2xl sm:text-3xl font-bold text-center text-white mb-1 sm:mb-2">❤️ Kalkulator Cinta</h1>
          <p className="text-sm sm:text-base text-gray-400 text-center mb-4 sm:mb-6">Masukkan nama kamu dan pasangan</p>

          {!hasil ? (
            <div className="bg-gray-800 p-4 sm:p-6 rounded-2xl border border-gray-700">
              <div className="mb-3 sm:mb-4">
                <label className="block text-xs sm:text-sm text-gray-300 mb-1">Nama Kamu</label>
                <div className="relative">
                  <User className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
                  <input
                    type="text"
                    value={nama1}
                    onChange={(e) => setNama1(e.target.value)}
                    placeholder="Masukkan nama..."
                    className="w-full bg-gray-700 text-white pl-9 sm:pl-12 pr-4 py-2.5 sm:py-3 rounded-xl border border-gray-600 focus:border-pink-500 focus:outline-none transition-colors text-sm sm:text-base"
                  />
                </div>
              </div>
              <div className="mb-3 sm:mb-4">
                <label className="block text-xs sm:text-sm text-gray-300 mb-1">Nama Pasangan</label>
                <div className="relative">
                  <User className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
                  <input
                    type="text"
                    value={nama2}
                    onChange={(e) => setNama2(e.target.value)}
                    placeholder="Masukkan nama pasangan..."
                    className="w-full bg-gray-700 text-white pl-9 sm:pl-12 pr-4 py-2.5 sm:py-3 rounded-xl border border-gray-600 focus:border-pink-500 focus:outline-none transition-colors text-sm sm:text-base"
                  />
                </div>
              </div>
              <button
                onClick={hitungCinta}
                disabled={loading}
                className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:shadow-lg hover:shadow-pink-500/25 text-white font-bold py-2.5 sm:py-3 rounded-xl transition-all hover:scale-[1.02] text-sm sm:text-base disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2 sm:gap-3">
                    <span className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span className="text-xs sm:text-sm animate-pulse">Menghitung kecocokan...</span>
                  </span>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 inline mr-1 sm:mr-2" />
                    Ramal Cinta
                  </>
                )}
              </button>

              {loading && (
                <div className="mt-3 sm:mt-4">
                  <div className="w-full bg-gray-700 rounded-full h-1.5 sm:h-2 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-pink-400 to-rose-400 rounded-full transition-all duration-300"
                      style={{ width: "100%" }}
                    >
                      <div className="w-full h-full animate-pulse bg-gradient-to-r from-pink-400 via-rose-400 to-pink-400 bg-[length:200%_100%] animate-shimmer"></div>
                    </div>
                  </div>
                  <p className="text-gray-400 text-[10px] sm:text-xs text-center mt-1 sm:mt-2 animate-pulse">
                    ❤️ Sedang meracik ramalan cinta...
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className={`bg-gray-800 p-6 sm:p-8 rounded-2xl text-center border border-gray-700 transition-all duration-700 ${showResult ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
              <div className="text-5xl sm:text-6xl mb-3 sm:mb-4 animate-bounce">❤️</div>
              <div className={`text-5xl sm:text-7xl font-bold ${getColor(hasil.persen)} transition-all duration-1000`}>
                {counter}%
              </div>
              <p className="text-sm sm:text-lg text-gray-300 mt-3 sm:mt-4 animate-in fade-in duration-700 delay-300">
                {hasil.teks}
              </p>
              <div className="mt-4 sm:mt-6 flex flex-wrap gap-2 sm:gap-3 justify-center">
                <button
                  onClick={reset}
                  className="px-4 sm:px-6 py-1.5 sm:py-2 text-sm sm:text-base bg-gray-700 hover:bg-gray-600 text-white rounded-xl transition-colors"
                >
                  Coba Lagi
                </button>
                <Link
                  href="/"
                  className="px-4 sm:px-6 py-1.5 sm:py-2 text-sm sm:text-base bg-gradient-to-r from-pink-500 to-rose-500 hover:shadow-lg hover:shadow-pink-500/25 text-white rounded-xl transition-all"
                >
                  Ke Beranda
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .animate-shimmer {
          animation: shimmer 1.5s ease-in-out infinite;
        }
      `}</style>
    </PageTransition>
  );
}