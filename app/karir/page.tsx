"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles, User } from "lucide-react";
import PageTransition from "@/components/PageTransition";

const karirData = [
  { nama: "Andi", pekerjaan: "Software Engineer", potensi: "Sukses di usia 30." },
  { nama: "Sari", pekerjaan: "Graphic Designer", potensi: "Kreatif dan banyak peluang." },
  { nama: "Budi", pekerjaan: "Financial Analyst", potensi: "Cerdas dan teliti." },
  { nama: "Dewi", pekerjaan: "Teacher", potensi: "Bijak dan menginspirasi." },
  { nama: "Rudi", pekerjaan: "Entrepreneur", potensi: "Berani dan inovatif." },
  { nama: "Rina", pekerjaan: "Content Creator", potensi: "Kreatif dan memiliki pengaruh." },
  { nama: "Agus", pekerjaan: "Data Scientist", potensi: "Analitis dan visioner." },
  { nama: "Maya", pekerjaan: "UX Designer", potensi: "Empati dan kreatif." },
  { nama: "Rahmat", pekerjaan: "Business Analyst", potensi: "Strategis dan komunikatif." },
  { nama: "Nita", pekerjaan: "Project Manager", potensi: "Organisatoris dan tegas." },
  { nama: "Fajar", pekerjaan: "Network Engineer", potensi: "Problem solver andal." },
  { nama: "Lestari", pekerjaan: "Marketing Specialist", potensi: "Kreatif dan persuasif." },
];

export default function KarirPage() {
  const [nama, setNama] = useState("");
  const [hasil, setHasil] = useState<null | { pekerjaan: string; potensi: string }>(null);
  const [loading, setLoading] = useState(false);

  const cekKarir = () => {
    if (!nama.trim()) {
      alert("Masukkan nama dulu!");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const find = karirData.find((d) => d.nama.toLowerCase() === nama.toLowerCase());
      if (find) {
        setHasil({ pekerjaan: find.pekerjaan, potensi: find.potensi });
      } else {
        const index = nama.length % karirData.length;
        const data = karirData[index];
        setHasil({ pekerjaan: data.pekerjaan, potensi: data.potensi });
      }
      setLoading(false);
    }, 1000);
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

          <h1 className="text-2xl sm:text-3xl font-bold text-center text-white mb-1 sm:mb-2">💼 Ramalan Karier</h1>
          <p className="text-sm sm:text-base text-gray-400 text-center mb-4 sm:mb-6">Masukkan nama untuk tahu karier yang cocok!</p>

          {!hasil ? (
            <div className="bg-gray-800 p-4 sm:p-6 rounded-2xl border border-gray-700">
              <div className="relative">
                <User className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
                <input
                  type="text"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Masukkan nama..."
                  className="w-full bg-gray-700 text-white pl-9 sm:pl-12 pr-4 py-2.5 sm:py-3 rounded-xl border border-gray-600 focus:border-teal-500 focus:outline-none transition-colors text-sm sm:text-base"
                />
              </div>
              <button
                onClick={cekKarir}
                disabled={loading}
                className="w-full mt-3 sm:mt-4 bg-gradient-to-r from-teal-500 to-cyan-500 hover:shadow-lg hover:shadow-teal-500/25 text-white font-bold py-2.5 sm:py-3 rounded-xl transition-all hover:scale-[1.02] text-sm sm:text-base disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Menganalisis...
                  </span>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 inline mr-1 sm:mr-2" />
                    Ramal Karier
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="bg-gray-800 p-6 sm:p-8 rounded-2xl text-center border border-gray-700 animate-in fade-in duration-500">
              <div className="text-5xl sm:text-6xl mb-3 sm:mb-4">💼</div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-1">{nama}</h2>
              <div className="text-2xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400">
                {hasil.pekerjaan}
              </div>
              <p className="text-sm sm:text-lg text-gray-300 mt-3 sm:mt-4">{hasil.potensi}</p>
              <div className="mt-4 sm:mt-6 flex flex-wrap gap-2 sm:gap-3 justify-center">
                <button 
                  onClick={reset} 
                  className="px-4 sm:px-6 py-1.5 sm:py-2 text-sm sm:text-base bg-gray-700 hover:bg-gray-600 text-white rounded-xl transition-colors"
                >
                  Coba Lagi
                </button>
                <Link 
                  href="/" 
                  className="px-4 sm:px-6 py-1.5 sm:py-2 text-sm sm:text-base bg-gradient-to-r from-teal-500 to-cyan-500 hover:shadow-lg hover:shadow-teal-500/25 text-white rounded-xl transition-all"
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