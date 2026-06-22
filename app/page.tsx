"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Sparkles, Heart, ArrowRight, RefreshCw } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import InstallPWA from "@/components/InstallPWA";

const menus = [
  { title: "Kalkulator Cinta", icon: "❤️", href: "/cinta", color: "from-pink-500 to-rose-500", desc: "Cek kecocokan nama kamu & pasangan" },
  { title: "Tes Kepribadian", icon: "🧠", href: "/kepribadian", color: "from-blue-500 to-indigo-500", desc: "Kenali tipe kepribadianmu" },
  { title: "Ramalan Nama", icon: "🔮", href: "/nama", color: "from-purple-500 to-violet-500", desc: "Karakter & nasib dari namamu" },
  { title: "Ramalan Zodiak", icon: "♈", href: "/zodiak", color: "from-yellow-400 to-orange-500", desc: "Karakter & ramalan zodiak" },
  { title: "Ramalan Shio", icon: "🐉", href: "/shio", color: "from-green-500 to-emerald-500", desc: "Karakter & keberuntungan shio" },
  { title: "Ramalan Hari Ini", icon: "📅", href: "/harian", color: "from-cyan-500 to-sky-500", desc: "Ramalan spesial untuk hari ini" },
  { title: "Ramalan Karier", icon: "💼", href: "/karir", color: "from-teal-500 to-cyan-500", desc: "Pekerjaan yang cocok untukmu" },
  { title: "Tantangan Hari Ini", icon: "🎯", href: "/tantangan", color: "from-orange-500 to-amber-500", desc: "Dapatkan tantangan seru hari ini" },
];

const quotes = [
  "Keberuntungan datang untuk yang berani mencoba ✨",
  "Hari ini adalah awal dari petualangan baru 🚀",
  "Percaya pada dirimu sendiri, semesta mendukungmu 🌟",
  "Tersenyumlah, hari ini penuh kejutan 😊",
  "Jangan takut bermimpi besar, takdir menyambutmu 💫",
  "Cinta dan kebahagiaan ada di sekitarmu ❤️",
  "Setiap langkah kecil membawa perubahan besar 🌱",
  "Kebaikan akan kembali padamu 🍀",
];

const greetings = [
  "Halo, siap ramal hari ini? ✨",
  "Selamat datang di dunia ramalan 🔮",
  "Hari ini mau ramal apa? 😄",
  "Yuk, cari tahu takdirmu! 🌟",
  "Siap-siap, kejutan menantimu! 🎉",
];

const stats = [
  { label: "Cek Cinta", icon: "❤️", value: "1,234" },
  { label: "Ramalan Hari Ini", icon: "📅", value: "567" },
  { label: "Tantangan Diambil", icon: "🎯", value: "890" },
  { label: "Pengunjung", icon: "👀", value: "4,321" },
];

export default function Home() {
  const [greeting, setGreeting] = useState(greetings[0]);
  const [quote, setQuote] = useState(quotes[0]);
  const [kejutanHref, setKejutanHref] = useState("/cinta");
  const [bintang, setBintang] = useState<{ x: number; y: number; size: number; delay: number }[]>([]);

  useEffect(() => {
    setGreeting(greetings[Math.floor(Math.random() * greetings.length)]);
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
    const randomMenu = menus[Math.floor(Math.random() * menus.length)];
    setKejutanHref(randomMenu.href);

    const stars = Array.from({ length: 50 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      delay: Math.random() * 5,
    }));
    setBintang(stars);
  }, []);

  return (
    <PageTransition>
      <div className="min-h-screen bg-gray-900 p-3 sm:p-6 relative overflow-hidden">
        {/* Bintang */}
        {bintang.map((star, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animation: `twinkle ${2 + star.delay}s ease-in-out infinite alternate`,
              opacity: 0.3,
            }}
          />
        ))}

        <div className="max-w-6xl mx-auto relative z-10">
          {/* Header */}
          <div className="text-center mb-4 sm:mb-6 pt-2 sm:pt-6">
            <div className="flex items-center justify-center gap-1 sm:gap-3 mb-1 sm:mb-4">
              <Sparkles className="w-6 h-6 sm:w-10 sm:h-10 text-yellow-400 animate-pulse" />
              <h1 className="text-2xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-yellow-300 to-purple-400 drop-shadow-[0_0_30px_rgba(236,72,153,0.3)]">
                ✨ Ramal.in
              </h1>
              <Heart className="w-6 h-6 sm:w-10 sm:h-10 text-pink-400 animate-pulse" />
            </div>

            <p className="text-white text-base sm:text-xl font-medium mt-1">
              {greeting}
            </p>

            <div className="mt-1 sm:mt-2 inline-block bg-gray-800/50 backdrop-blur-sm px-3 sm:px-6 py-1 sm:py-2 rounded-full border border-gray-700">
              <p className="text-gray-300 text-xs sm:text-sm italic">"{quote}"</p>
            </div>
          </div>

          {/* Tombol Kejutan */}
          <div className="flex justify-center mb-4 sm:mb-8">
            <Link href={kejutanHref}>
              <button className="group px-4 sm:px-8 py-2 sm:py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-purple-500/25 transition-all hover:scale-105 flex items-center gap-2 sm:gap-3 text-white font-bold text-sm sm:text-lg">
                <RefreshCw className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-180 transition-transform duration-500" />
                🎲 Coba Kejutan
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </div>

          {/* Statistik */}
          <div className="grid grid-cols-4 gap-1 sm:gap-4 mb-4 sm:mb-10">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="bg-gray-800/50 backdrop-blur-sm p-1 sm:p-4 rounded-xl sm:rounded-2xl text-center border border-gray-700 hover:border-gray-500 transition-colors"
              >
                <div className="text-base sm:text-2xl">{stat.icon}</div>
                <div className="text-sm sm:text-xl font-bold text-white">{stat.value}</div>
                <div className="text-[8px] sm:text-xs text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Grid Menu */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-6">
            {menus.map((menu, index) => (
              <Link key={index} href={menu.href} className="h-full">
                <div
                  className={`group bg-gradient-to-br ${menu.color} p-3 sm:p-6 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] cursor-pointer relative overflow-hidden h-full min-h-[120px] sm:min-h-[220px] flex flex-col justify-between`}
                >
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative z-10">
                    <div className="text-3xl sm:text-5xl mb-1 sm:mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:rotate-6">{menu.icon}</div>
                    <h3 className="text-sm sm:text-xl font-bold text-white leading-tight">{menu.title}</h3>
                    <p className="text-[10px] sm:text-sm text-white/80 mt-0.5 sm:mt-2 line-clamp-2">{menu.desc}</p>
                  </div>
                  <div className="relative z-10 mt-1 sm:mt-4 flex items-center text-white/90 text-[10px] sm:text-sm font-medium group-hover:gap-2 transition-all">
                    <span>Coba</span>
                    <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Footer */}
          <footer className="text-center mt-8 sm:mt-16 pt-4 sm:pt-6 border-t border-gray-800">
            <p className="text-gray-500 text-[10px] sm:text-sm">© 2026 Ramal.in — Untuk hiburan semata ✨</p>
            <p className="text-gray-600 text-[8px] sm:text-xs mt-0.5 sm:mt-1">Ramalan tidak 100% akurat, yang penting percaya diri!</p>
          </footer>
        </div>

        {/* Install PWA Button */}
        <InstallPWA />

        <style jsx>{`
          @keyframes twinkle {
            0% { opacity: 0.2; transform: scale(0.8); }
            100% { opacity: 1; transform: scale(1.2); }
          }
        `}</style>
      </div>
    </PageTransition>
  );
}