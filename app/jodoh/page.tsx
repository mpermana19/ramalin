"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import PageTransition from "@/components/PageTransition";

const jodohData = [
  { z1: "Aries", z2: "Gemini", cocok: 90, desc: "Dinamis dan penuh semangat." },
  { z1: "Taurus", z2: "Virgo", cocok: 85, desc: "Stabil dan nyaman." },
  { z1: "Cancer", z2: "Pisces", cocok: 95, desc: "Emosional dan penuh kasih." },
  { z1: "Leo", z2: "Sagittarius", cocok: 88, desc: "Api ganda, penuh petualangan." },
  { z1: "Libra", z2: "Aquarius", cocok: 92, desc: "Intelektual dan harmonis." },
  { z1: "Scorpio", z2: "Cancer", cocok: 90, desc: "Intens dan setia." },
];

const zodiakList = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];

export default function JodohPage() {
  const [z1, setZ1] = useState("");
  const [z2, setZ2] = useState("");
  const [hasil, setHasil] = useState<null | { cocok: number; desc: string }>(null);

  const cekJodoh = () => {
    if (!z1 || !z2) {
      alert("Pilih kedua zodiak dulu!");
      return;
    }
    const find = jodohData.find((d) => (d.z1 === z1 && d.z2 === z2) || (d.z1 === z2 && d.z2 === z1));
    if (find) {
      setHasil({ cocok: find.cocok, desc: find.desc });
    } else {
      const random = Math.floor(Math.random() * 40) + 60;
      setHasil({ cocok: random, desc: "Hubungan ini cukup harmonis, perlu kerja sama." });
    }
  };

  const reset = () => {
    setZ1("");
    setZ2("");
    setHasil(null);
  };

  const getColor = (p: number) => {
    if (p >= 80) return "text-pink-500";
    if (p >= 60) return "text-orange-400";
    return "text-gray-400";
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-gray-900 p-6">
        <div className="max-w-lg mx-auto">
          <Link href="/" className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-6 group">
            <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
            Kembali
          </Link>

          <h1 className="text-3xl font-bold text-center text-white mb-2">💑 Tes Jodoh</h1>
          <p className="text-gray-400 text-center mb-6">Pilih zodiak kamu dan pasangan!</p>

          {!hasil ? (
            <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700">
              <div className="mb-4">
                <label className="block text-sm text-gray-300 mb-1">Zodiak Kamu</label>
                <select
                  value={z1}
                  onChange={(e) => setZ1(e.target.value)}
                  className="w-full bg-gray-700 text-white px-4 py-3 rounded-xl border border-gray-600 focus:border-red-500 focus:outline-none transition-colors"
                >
                  <option value="">Pilih zodiak...</option>
                  {zodiakList.map((z) => (
                    <option key={z} value={z}>{z}</option>
                  ))}
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-sm text-gray-300 mb-1">Zodiak Pasangan</label>
                <select
                  value={z2}
                  onChange={(e) => setZ2(e.target.value)}
                  className="w-full bg-gray-700 text-white px-4 py-3 rounded-xl border border-gray-600 focus:border-red-500 focus:outline-none transition-colors"
                >
                  <option value="">Pilih zodiak...</option>
                  {zodiakList.map((z) => (
                    <option key={z} value={z}>{z}</option>
                  ))}
                </select>
              </div>
              <button
                onClick={cekJodoh}
                className="w-full bg-gradient-to-r from-red-500 to-pink-500 hover:shadow-lg hover:shadow-red-500/25 text-white font-bold py-3 rounded-xl transition-all hover:scale-[1.02]"
              >
                <Sparkles className="w-5 h-5 inline mr-2" />
                Cek Jodoh
              </button>
            </div>
          ) : (
            <div className="bg-gray-800 p-8 rounded-2xl text-center border border-gray-700 animate-in fade-in duration-500">
              <div className="text-6xl mb-4">💑</div>
              <div className={`text-7xl font-bold ${getColor(hasil.cocok)}`}>{hasil.cocok}%</div>
              <p className="text-gray-300 text-lg mt-4">{hasil.desc}</p>
              <div className="mt-6 flex gap-3 justify-center">
                <button onClick={reset} className="px-6 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-xl transition-colors">
                  Coba Lagi
                </button>
                <Link href="/" className="px-6 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl transition-all">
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