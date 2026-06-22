"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles, Calendar } from "lucide-react";
import PageTransition from "@/components/PageTransition";

const shioData = [
  { nama: "Tikus", emoji: "🐭", tahun: [1924, 1936, 1948, 1960, 1972, 1984, 1996, 2008, 2020], karakter: "Pintar, kreatif, hemat", keberuntungan: "Berkembang di usia 30-an." },
  { nama: "Kerbau", emoji: "🐮", tahun: [1925, 1937, 1949, 1961, 1973, 1985, 1997, 2009, 2021], karakter: "Kuat, sabar, pekerja keras", keberuntungan: "Sukses di bidang pertanian atau bisnis." },
  { nama: "Macan", emoji: "🐯", tahun: [1926, 1938, 1950, 1962, 1974, 1986, 1998, 2010, 2022], karakter: "Berani, percaya diri", keberuntungan: "Cocok sebagai pemimpin." },
  { nama: "Kelinci", emoji: "🐰", tahun: [1927, 1939, 1951, 1963, 1975, 1987, 1999, 2011, 2023], karakter: "Ramah, sopan, bijaksana", keberuntungan: "Sukses di bidang seni atau pendidikan." },
  { nama: "Naga", emoji: "🐲", tahun: [1928, 1940, 1952, 1964, 1976, 1988, 2000, 2012, 2024], karakter: "Karismatik, ambisius", keberuntungan: "Sukses di bidang kreatif." },
  { nama: "Ular", emoji: "🐍", tahun: [1929, 1941, 1953, 1965, 1977, 1989, 2001, 2013, 2025], karakter: "Bijaksana, intuitif", keberuntungan: "Sukses di bidang filsafat." },
  { nama: "Kuda", emoji: "🐴", tahun: [1930, 1942, 1954, 1966, 1978, 1990, 2002, 2014, 2026], karakter: "Bebas, energik", keberuntungan: "Sukses di bidang olahraga." },
  { nama: "Kambing", emoji: "🐏", tahun: [1931, 1943, 1955, 1967, 1979, 1991, 2003, 2015, 2027], karakter: "Kreatif, penyayang", keberuntungan: "Sukses di bidang seni." },
  { nama: "Monyet", emoji: "🐒", tahun: [1932, 1944, 1956, 1968, 1980, 1992, 2004, 2016, 2028], karakter: "Cerdas, lucu, inovatif", keberuntungan: "Sukses di bidang teknologi." },
  { nama: "Ayam", emoji: "🐔", tahun: [1933, 1945, 1957, 1969, 1981, 1993, 2005, 2017, 2029], karakter: "Jujur, pekerja keras", keberuntungan: "Sukses di bidang bisnis." },
  { nama: "Anjing", emoji: "🐶", tahun: [1934, 1946, 1958, 1970, 1982, 1994, 2006, 2018, 2030], karakter: "Setia, jujur, bertanggung jawab", keberuntungan: "Sukses di bidang sosial." },
  { nama: "Babi", emoji: "🐗", tahun: [1935, 1947, 1959, 1971, 1983, 1995, 2007, 2019, 2031], karakter: "Baik hati, dermawan", keberuntungan: "Sukses di bidang properti." },
];

export default function ShioPage() {
  const [tahun, setTahun] = useState("");
  const [hasil, setHasil] = useState<null | typeof shioData[0]>(null);
  const [loading, setLoading] = useState(false);

  const cekShio = () => {
    if (!tahun) {
      alert("Masukkan tahun lahir dulu!");
      return;
    }
    
    setLoading(true);
    setTimeout(() => {
      const thn = parseInt(tahun);
      const data = shioData.find((s) => s.tahun.includes(thn));
      setHasil(data || shioData[0]);
      setLoading(false);
    }, 800);
  };

  const reset = () => {
    setTahun("");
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

          <h1 className="text-2xl sm:text-3xl font-bold text-center text-white mb-1 sm:mb-2">🐉 Ramalan Shio</h1>
          <p className="text-sm sm:text-base text-gray-400 text-center mb-4 sm:mb-6">Masukkan tahun lahir untuk tahu shiomu!</p>

          {!hasil ? (
            <div className="bg-gray-800 p-4 sm:p-6 rounded-2xl border border-gray-700">
              <div className="relative">
                <Calendar className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
                <input
                  type="number"
                  value={tahun}
                  onChange={(e) => setTahun(e.target.value)}
                  placeholder="Contoh: 1995"
                  className="w-full bg-gray-700 text-white pl-9 sm:pl-12 pr-4 py-2.5 sm:py-3 rounded-xl border border-gray-600 focus:border-green-500 focus:outline-none transition-colors text-sm sm:text-base"
                />
              </div>
              <button
                onClick={cekShio}
                disabled={loading}
                className="w-full mt-3 sm:mt-4 bg-gradient-to-r from-green-500 to-emerald-500 hover:shadow-lg hover:shadow-green-500/25 text-white font-bold py-2.5 sm:py-3 rounded-xl transition-all hover:scale-[1.02] text-sm sm:text-base disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Mencocokkan shio...
                  </span>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 inline mr-1 sm:mr-2" />
                    Cek Shio
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="bg-gray-800 p-6 sm:p-8 rounded-2xl text-center border border-gray-700 animate-in fade-in duration-500">
              <div className="text-5xl sm:text-6xl mb-3 sm:mb-4">{hasil.emoji}</div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">{hasil.nama}</h2>
              <p className="text-sm sm:text-lg text-gray-300 mt-3 sm:mt-4">{hasil.karakter}</p>
              <div className="mt-3 sm:mt-4 bg-gray-700/50 p-3 sm:p-4 rounded-xl">
                <p className="text-[10px] sm:text-xs text-gray-400">🍀 Keberuntungan</p>
                <p className="text-white text-sm sm:text-base">{hasil.keberuntungan}</p>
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
                  className="px-4 sm:px-6 py-1.5 sm:py-2 text-sm sm:text-base bg-gradient-to-r from-green-500 to-emerald-500 hover:shadow-lg hover:shadow-green-500/25 text-white rounded-xl transition-all"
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