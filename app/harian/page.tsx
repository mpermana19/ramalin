"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles, RefreshCw } from "lucide-react";
import PageTransition from "@/components/PageTransition";

const ramalanHarian = [
  "Hari ini energi positif, cocok untuk memulai proyek baru. Jangan takut mengambil risiko!",
  "Hari ini penuh peluang. Coba pendekatan baru dalam pekerjaanmu.",
  "Hari ini cocok untuk berkomunikasi dan menjalin relasi. Bisa jadi hari yang penuh kejutan.",
  "Hari ini introspeksi diri, refleksi, dan perbaikan. Fokus pada pengembangan diri.",
  "Hari ini waktunya bersyukur dan menikmati hasil kerja keras. Berbagi kebahagiaan dengan orang lain.",
  "Hari ini cocok untuk bersantai dan memanjakan diri. Nikmati momen kecil yang berharga.",
  "Hari ini energi kreatif tinggi. Luangkan waktu untuk hobi atau hal yang kamu sukai.",
  "Hari ini keberuntungan berpihak padamu. Percaya pada instingmu!",
  "Hari ini kamu akan mendapat kabar baik dari orang terdekat.",
  "Hari ini jangan terlalu overthinking. Nikmati saja alur kehidupan.",
  "Hari ini adalah hari yang baik untuk memulai sesuatu yang baru.",
  "Hari ini fokus pada hal-hal yang membuatmu bahagia.",
  "Hari ini kamu akan menemukan solusi dari masalah yang selama ini menghantui.",
];

export default function HarianPage() {
  const [ramalan, setRamalan] = useState("");
  const [sudah, setSudah] = useState(false);
  const [loading, setLoading] = useState(false);

  const ambilRamalan = () => {
    setLoading(true);
    setTimeout(() => {
      setRamalan(ramalanHarian[Math.floor(Math.random() * ramalanHarian.length)]);
      setSudah(true);
      setLoading(false);
    }, 600);
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-gray-900 p-4 sm:p-6">
        <div className="max-w-lg mx-auto">
          <Link href="/" className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-4 sm:mb-6 group">
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm sm:text-base">Kembali</span>
          </Link>

          <h1 className="text-2xl sm:text-3xl font-bold text-center text-white mb-1 sm:mb-2">📅 Ramalan Hari Ini</h1>
          <p className="text-sm sm:text-base text-gray-400 text-center mb-4 sm:mb-6">Dapatkan ramalan spesial untuk hari ini!</p>

          <div className="bg-gray-800 p-6 sm:p-8 rounded-2xl text-center border border-gray-700">
            {loading ? (
              <div className="py-6 sm:py-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 border-4 border-gray-700 border-t-cyan-500 rounded-full animate-spin mx-auto"></div>
                <p className="text-gray-400 text-sm sm:text-base mt-3 sm:mt-4 animate-pulse">Membaca ramalan...</p>
              </div>
            ) : sudah ? (
              <>
                <div className="text-4xl sm:text-5xl mb-3 sm:mb-4 animate-bounce">📅</div>
                <p className="text-white text-base sm:text-lg">{ramalan}</p>
                <button
                  onClick={ambilRamalan}
                  className="mt-4 sm:mt-6 px-4 sm:px-6 py-1.5 sm:py-2 text-sm sm:text-base bg-gradient-to-r from-cyan-500 to-sky-500 hover:shadow-lg hover:shadow-cyan-500/25 text-white rounded-xl transition-all hover:scale-[1.02] flex items-center gap-2 mx-auto"
                >
                  <RefreshCw className="w-4 h-4" />
                  Ramalan Lain
                </button>
              </>
            ) : (
              <button
                onClick={ambilRamalan}
                className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-cyan-500 to-sky-500 hover:shadow-lg hover:shadow-cyan-500/25 text-white rounded-xl transition-all hover:scale-[1.02] font-semibold text-sm sm:text-lg"
              >
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 inline mr-1 sm:mr-2" />
                Lihat Ramalan
              </button>
            )}
          </div>

          <div className="mt-4 sm:mt-6 text-center">
            <p className="text-gray-500 text-[10px] sm:text-xs">
              {ramalanHarian.length} ramalan siap untukmu
            </p>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}