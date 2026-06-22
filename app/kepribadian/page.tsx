"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles, Check, Brain, Loader2 } from "lucide-react";
import PageTransition from "@/components/PageTransition";

const questions = [
  {
    q: "Di waktu luang, kamu lebih suka...",
    options: [
      { text: "Nongkrong bareng teman-teman", type: "Ekstrovert" },
      { text: "Me time di rumah", type: "Introvert" },
      { text: "Kadang-kadang dua-duanya", type: "Ambivert" },
      { text: "Mencoba hal baru yang menantang", type: "Spontan" },
    ],
  },
  {
    q: "Saat menghadapi masalah, kamu cenderung...",
    options: [
      { text: "Cerita ke orang terdekat", type: "Ekstrovert" },
      { text: "Pikirkan sendiri dulu", type: "Introvert" },
      { text: "Cari solusi dengan diskusi", type: "Ambivert" },
      { text: "Analisis semua kemungkinan", type: "Analitis" },
    ],
  },
  {
    q: "Dalam bekerja, kamu lebih suka...",
    options: [
      { text: "Kerja tim yang ramai", type: "Ekstrovert" },
      { text: "Kerja sendiri dengan fokus", type: "Introvert" },
      { text: "Kombinasi kerja tim & mandiri", type: "Ambivert" },
      { text: "Sistem dan prosedur yang jelas", type: "Analitis" },
    ],
  },
  {
    q: "Kamu lebih sering disebut...",
    options: [
      { text: "Si ramah dan supel", type: "Ekstrovert" },
      { text: "Si pendiam dan bijak", type: "Introvert" },
      { text: "Si fleksibel dan santai", type: "Ambivert" },
      { text: "Si teliti dan perfeksionis", type: "Analitis" },
    ],
  },
  {
    q: "Pilihan gaya hidupmu lebih condong ke...",
    options: [
      { text: "Aktif dan dinamis", type: "Ekstrovert" },
      { text: "Tenang dan teratur", type: "Introvert" },
      { text: "Seimbang antara kerja & santai", type: "Ambivert" },
      { text: "Terencana dan terstruktur", type: "Analitis" },
    ],
  },
];

const personalities: Record<string, { desc: string; emoji: string; warna: string; karir: string; kelebihan: string; kekurangan: string }> = {
  Ekstrovert: {
    desc: "Kamu adalah orang yang energik, supel, dan mudah bergaul. Kamu mendapatkan energi dari interaksi sosial dan senang menjadi pusat perhatian. Kamu pembicara ulung dan selalu punya ide-ide segar!",
    emoji: "🌟",
    warna: "from-blue-500 to-indigo-500",
    karir: "Marketing, Public Relations, Sales, Guru, Entertainer",
    kelebihan: "Percaya diri, komunikatif, mudah beradaptasi",
    kekurangan: "Kadang kurang fokus, terlalu bergantung pada orang lain",
  },
  Introvert: {
    desc: "Kamu adalah orang yang pendiam, bijaksana, dan suka merenung. Kamu mendapatkan energi dari waktu sendiri dan lebih suka lingkungan yang tenang. Kamu pendengar yang baik dan pemikir yang dalam!",
    emoji: "🌙",
    warna: "from-purple-500 to-violet-500",
    karir: "Peneliti, Programmer, Penulis, Analis, Arsitek",
    kelebihan: "Fokus, analitis, pendengar yang baik",
    kekurangan: "Kadang terlalu tertutup, sulit memulai percakapan",
  },
  Ambivert: {
    desc: "Kamu adalah orang yang fleksibel dan seimbang. Kamu bisa bersosialisasi dengan baik, tapi juga menikmati waktu sendiri. Kamu bisa beradaptasi di berbagai situasi dan menjadi jembatan antar kelompok!",
    emoji: "⚖️",
    warna: "from-teal-500 to-cyan-500",
    karir: "Manajer, Konsultan, Pengusaha, Designer, Psikolog",
    kelebihan: "Fleksibel, mudah beradaptasi, bijaksana",
    kekurangan: "Kadang bingung menentukan pilihan",
  },
  Analitis: {
    desc: "Kamu adalah orang yang logis, teliti, dan suka menganalisis. Kamu selalu mencari pola dan solusi terbaik dalam setiap situasi. Kamu perfeksionis yang detail dan sangat terorganisir!",
    emoji: "🔍",
    warna: "from-emerald-500 to-green-500",
    karir: "Data Scientist, Insinyur, Dokter, Akuntan, Ilmuwan",
    kelebihan: "Teliti, logis, terorganisir",
    kekurangan: "Kadang overthinking, perfeksionis berlebihan",
  },
  Spontan: {
    desc: "Kamu adalah orang yang berani, spontan, dan selalu siap bertindak! Kamu tidak suka terikat dengan rutinitas dan selalu mencari petualangan baru. Kamu pembuat keputusan cepat dan penuh percaya diri!",
    emoji: "⚡",
    warna: "from-orange-500 to-amber-500",
    karir: "Wirausaha, Atlet, Seniman, Travel Blogger, Chef",
    kelebihan: "Berani, kreatif, cepat mengambil keputusan",
    kekurangan: "Kadang impulsif, kurang perencanaan",
  },
};

export default function KepribadianPage() {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<string | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleAnswer = (type: string, idx: number) => {
    setSelected(idx);
    setTimeout(() => {
      const newAnswers = [...answers, type];
      setAnswers(newAnswers);

      if (currentQ + 1 < questions.length) {
        setCurrentQ(currentQ + 1);
        setSelected(null);
      } else {
        setAnalyzing(true);
        setProgress(0);

        const interval = setInterval(() => {
          setProgress((prev) => {
            const next = prev + Math.floor(Math.random() * 8) + 2;
            if (next >= 100) {
              clearInterval(interval);
              setTimeout(() => {
                const counts: Record<string, number> = {};
                newAnswers.forEach((t) => {
                  counts[t] = (counts[t] || 0) + 1;
                });
                let maxCount = 0;
                let resultType = "Ambivert";
                for (const [type, count] of Object.entries(counts)) {
                  if (count > maxCount) {
                    maxCount = count;
                    resultType = type;
                  }
                }
                setResult(resultType);
                setAnalyzing(false);
                setSelected(null);
              }, 500);
              return 100;
            }
            return next;
          });
        }, 80);
      }
    }, 400);
  };

  const reset = () => {
    setCurrentQ(0);
    setAnswers([]);
    setResult(null);
    setSelected(null);
    setAnalyzing(false);
    setProgress(0);
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-gray-900 p-4 sm:p-6">
        <div className="max-w-lg mx-auto">
          <Link href="/" className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-4 sm:mb-6 group">
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm sm:text-base">Kembali</span>
          </Link>

          <h1 className="text-2xl sm:text-3xl font-bold text-center text-white mb-1 sm:mb-2">🧠 Tes Kepribadian</h1>
          <p className="text-sm sm:text-base text-gray-400 text-center mb-4 sm:mb-6">Jawab 5 pertanyaan untuk tahu tipe kepribadianmu!</p>

          {!result && !analyzing ? (
            <div className="bg-gray-800 p-4 sm:p-6 rounded-2xl border border-gray-700">
              <div className="flex justify-between items-center mb-3 sm:mb-4">
                <span className="text-xs sm:text-sm text-gray-400">
                  Pertanyaan {currentQ + 1} dari {questions.length}
                </span>
                <span className="text-xs sm:text-sm text-gray-400">
                  {Math.round(((currentQ) / questions.length) * 100)}%
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-1.5 sm:h-2 mb-4 sm:mb-6">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-500"
                  style={{ width: `${((currentQ) / questions.length) * 100}%` }}
                />
              </div>

              <h3 className="text-base sm:text-xl font-semibold text-white mb-4 sm:mb-6">
                {questions[currentQ].q}
              </h3>

              <div className="space-y-2 sm:space-y-3">
                {questions[currentQ].options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(opt.type, idx)}
                    className={`w-full text-left px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl transition-all duration-300 border text-sm sm:text-base ${
                      selected === idx
                        ? "bg-blue-600 border-blue-400 scale-[1.02]"
                        : "bg-gray-700 border-gray-600 hover:bg-gray-600 hover:border-blue-500"
                    } text-white flex items-center justify-between`}
                  >
                    <span>{opt.text}</span>
                    {selected === idx && <Check className="w-4 h-4 sm:w-5 sm:h-5 text-blue-300" />}
                  </button>
                ))}
              </div>
            </div>
          ) : analyzing ? (
            <div className="bg-gray-800 p-6 sm:p-10 rounded-2xl border border-gray-700 text-center">
              <div className="relative flex justify-center">
                <div className="relative">
                  <Brain className="w-12 h-12 sm:w-16 sm:h-16 text-purple-400 animate-pulse" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Loader2 className="w-8 h-8 sm:w-10 sm:h-10 text-purple-300 animate-spin" />
                  </div>
                </div>
              </div>

              <p className="text-base sm:text-lg font-semibold text-white mt-4 sm:mt-6">
                Menganalisis kepribadianmu...
              </p>

              <div className="mt-4 sm:mt-6 w-full bg-gray-700 rounded-full h-2 sm:h-3 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-gray-400 text-xs sm:text-sm mt-1 sm:mt-2">{progress}%</p>

              <p className="text-gray-500 text-[10px] sm:text-xs mt-3 sm:mt-4">
                {progress < 30 && "🔍 Memeriksa pola jawaban..."}
                {progress >= 30 && progress < 60 && "🧠 Menganalisis tipe kepribadian..."}
                {progress >= 60 && progress < 90 && "📊 Menghitung kecenderungan..."}
                {progress >= 90 && "✨ Hampir selesai..."}
              </p>
            </div>
          ) : (
            <div className="bg-gray-800 p-6 sm:p-8 rounded-2xl text-center border border-gray-700 animate-in fade-in duration-700">
              <div className="text-5xl sm:text-6xl mb-3 sm:mb-4 animate-bounce">
                {result && personalities[result]?.emoji ? personalities[result].emoji : "🧠"}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                Kamu adalah <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">{result}</span>
              </h2>
              <p className="text-sm sm:text-lg text-gray-300 mt-3 sm:mt-4">
                {result && personalities[result]?.desc ? personalities[result].desc : "..."}
              </p>

              <div className="mt-4 sm:mt-6 grid grid-cols-2 gap-2 sm:gap-3">
                <div className="bg-green-500/20 p-2 sm:p-3 rounded-xl border border-green-500/30">
                  <p className="text-[10px] sm:text-xs text-green-400">✅ Kelebihan</p>
                  <p className="text-white text-xs sm:text-sm mt-1">
                    {result && personalities[result]?.kelebihan ? personalities[result].kelebihan : "-"}
                  </p>
                </div>
                <div className="bg-red-500/20 p-2 sm:p-3 rounded-xl border border-red-500/30">
                  <p className="text-[10px] sm:text-xs text-red-400">⚠️ Kekurangan</p>
                  <p className="text-white text-xs sm:text-sm mt-1">
                    {result && personalities[result]?.kekurangan ? personalities[result].kekurangan : "-"}
                  </p>
                </div>
              </div>

              <div className="mt-3 sm:mt-4 bg-gray-700/50 p-3 sm:p-4 rounded-xl">
                <p className="text-[10px] sm:text-xs text-gray-400">💼 Karir yang cocok</p>
                <p className="text-white text-xs sm:text-sm font-medium mt-1">
                  {result && personalities[result]?.karir ? personalities[result].karir : "-"}
                </p>
              </div>

              <div className="mt-4 sm:mt-6 flex flex-wrap gap-2 sm:gap-3 justify-center">
                <button
                  onClick={reset}
                  className="px-4 sm:px-6 py-1.5 sm:py-2 text-sm sm:text-base bg-gray-700 hover:bg-gray-600 text-white rounded-xl transition-colors"
                >
                  Ulangi Tes
                </button>
                <Link
                  href="/"
                  className="px-4 sm:px-6 py-1.5 sm:py-2 text-sm sm:text-base bg-gradient-to-r from-blue-500 to-purple-500 hover:shadow-lg hover:shadow-blue-500/25 text-white rounded-xl transition-all"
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