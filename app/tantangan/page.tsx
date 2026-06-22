"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles, RefreshCw, Copy, Check } from "lucide-react";
import PageTransition from "@/components/PageTransition";

const tantanganList = [
  "Telepon orang tua dan bilang sayang",
  "Bantu orang asing tanpa diminta",
  "Tulis 3 hal yang disyukuri hari ini",
  "Berikan pujian tulus ke teman/keluarga",
  "Coba makanan baru yang belum pernah dicoba",
  "Jalan kaki 30 menit tanpa gadget",
  "Kirim pesan ke teman lama",
  "Tersenyum pada 5 orang hari ini",
  "Matikan HP 1 jam sebelum tidur",
  "Baca 10 halaman buku",
  "Bersihkan area kerja/kamar",
  "Hubungi orang yang sudah lama tak dihubungi",
  "Tulis surat untuk dirimu 5 tahun ke depan",
  "Lakukan stretching 10 menit",
  "Meditasi 5 menit",
  "Tawarkan bantuan tanpa diminta",
  "Habiskan 30 menit di alam",
  "Pelajari satu skill baru dalam 15 menit",
  "Ubah satu kebiasaan buruk hari ini",
  "Rencanakan liburan kecil",
  "Beli sesuatu untuk diri sendiri yang bermanfaat",
  "Rawat tanaman atau hewan peliharaan",
  "Jangan mengeluh seharian",
  "Habiskan waktu quality time dengan keluarga",
  "De-clutter satu area rumah",
  "Tonton film/serial inspiratif",
  "Tulis diary singkat",
  "Coba resep baru",
  "Lari atau olahraga ringan",
  "Kenali satu hal baru tentang pasangan/sahabat",
  "Berhenti membandingkan diri dengan orang lain",
  "Fokus pada satu pekerjaan tanpa distraksi",
  "Maafkan seseorang yang menyakitimu",
  "Bersyukur pada hal kecil hari ini",
  "Nonton matahari terbit/terbenam",
  "Dengarkan podcast/musik baru",
  "Buat daftar target 1 bulan ke depan",
  "Bersikap baik pada dirimu sendiri",
  "Sapa tetangga dengan ramah",
  "Coba posisi duduk yang berbeda (ergonomis)",
  "Matikan notifikasi saat bekerja",
  "Bersihkan ponsel dari file/file tak berguna",
  "Donasi barang tak terpakai",
  "Tulis tujuan hidup singkat",
  "Habiskan waktu tanpa rencana (spontan)",
  "Coba puasa gadget 1 jam",
  "Hubungi mentor/panutan",
  "Kerjakan satu tugas yang ditunda",
  "Bersantai tanpa rasa bersalah",
  "Ucapkan terima kasih pada seseorang",
  "Visualisasikan kesuksesan 5 menit",
  "Tulis 3 ide kreatif hari ini",
  "Minum air lebih banyak hari ini",
  "Coba jalan baru saat pulang kerja",
  "Dengarkan curhatan teman tanpa menghakimi",
  "Coba bahasa asing baru hari ini",
  "Balas pesan yang terlewat",
  "Tidur 30 menit lebih awal",
  "Coba puasa dari gula/hari ini",
  "Review target tahun ini",
  "Tarik napas dalam 10 kali",
  "Rapikan kasur sebelum beraktivitas",
  "Baca berita positif",
];

export default function TantanganPage() {
  const [tantangan, setTantangan] = useState("");
  const [sudah, setSudah] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const ambilTantangan = () => {
    setLoading(true);
    setCopied(false);
    setTimeout(() => {
      const random = tantanganList[Math.floor(Math.random() * tantanganList.length)];
      setTantangan(random);
      setSudah(true);
      setLoading(false);
    }, 800);
  };

  const copyTantangan = () => {
    navigator.clipboard.writeText(`🎯 Tantangan hari ini: ${tantangan}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-gray-900 p-6">
        <div className="max-w-lg mx-auto">
          <Link href="/" className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-6 group">
            <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
            <span>Kembali</span>
          </Link>

          <h1 className="text-3xl font-bold text-center text-white mb-2">🎯 Tantangan Hari Ini</h1>
          <p className="text-gray-400 text-center mb-6">Dapatkan tantangan seru untuk membuat harimu lebih berarti!</p>

          <div className="bg-gray-800 p-8 rounded-2xl text-center border border-gray-700">
            {loading ? (
              <div className="py-8">
                <div className="w-12 h-12 border-4 border-gray-700 border-t-orange-500 rounded-full animate-spin mx-auto"></div>
                <p className="text-gray-400 mt-4 animate-pulse">Mencari tantangan...</p>
              </div>
            ) : sudah ? (
              <>
                <div className="text-5xl mb-4 animate-bounce">🎯</div>
                <p className="text-white text-xl font-medium">{tantangan}</p>
                <div className="mt-6 flex flex-wrap gap-3 justify-center">
                  <button
                    onClick={ambilTantangan}
                    className="px-6 py-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:shadow-lg hover:shadow-orange-500/25 text-white rounded-xl transition-all hover:scale-[1.02] font-semibold flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Tantangan Lain
                  </button>
                  <button
                    onClick={copyTantangan}
                    className={`px-6 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-xl transition-all flex items-center justify-center gap-2 ${
                      copied ? "bg-green-600 hover:bg-green-600" : ""
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        Tersalin!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Salin
                      </>
                    )}
                  </button>
                </div>
              </>
            ) : (
              <button
                onClick={ambilTantangan}
                className="px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 hover:shadow-lg hover:shadow-orange-500/25 text-white rounded-xl transition-all hover:scale-[1.02] font-semibold text-lg"
              >
                <Sparkles className="w-5 h-5 inline mr-2" />
                Ambil Tantangan
              </button>
            )}
          </div>

          <div className="mt-6 text-center">
            <p className="text-gray-500 text-xs">
              {tantanganList.length} tantangan siap untukmu!
            </p>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}