"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import PageTransition from "@/components/PageTransition";

const zodiakData = [
  { nama: "Aries", emoji: "♈", tanggal: "21 Mar - 19 Apr", karakter: "Berani, energik, kompetitif", cinta: "Romantis dan agresif.", karir: "Pemimpin atau pengusaha.", elemen: "Api", warna: "Merah" },
  { nama: "Taurus", emoji: "♉", tanggal: "20 Apr - 20 Mei", karakter: "Sabar, praktis, setia", cinta: "Setia dan romantis.", karir: "Keuangan atau seni.", elemen: "Tanah", warna: "Hijau" },
  { nama: "Gemini", emoji: "♊", tanggal: "21 Mei - 20 Jun", karakter: "Cerdas, komunikatif", cinta: "Flirt dan suka tantangan.", karir: "Komunikasi atau pendidikan.", elemen: "Udara", warna: "Kuning" },
  { nama: "Cancer", emoji: "♋", tanggal: "21 Jun - 22 Jul", karakter: "Emosional, sensitif", cinta: "Romantis dan perhatian.", karir: "Sosial atau kesehatan.", elemen: "Air", warna: "Perak" },
  { nama: "Leo", emoji: "♌", tanggal: "23 Jul - 22 Agu", karakter: "Percaya diri, pemimpin", cinta: "Romantis dan suka perhatian.", karir: "Pemimpin atau entertainer.", elemen: "Api", warna: "Emas" },
  { nama: "Virgo", emoji: "♍", tanggal: "23 Agu - 22 Sep", karakter: "Teliti, analitis", cinta: "Perfeksionis tapi setia.", karir: "Kesehatan atau riset.", elemen: "Tanah", warna: "Biru" },
  { nama: "Libra", emoji: "♎", tanggal: "23 Sep - 22 Okt", karakter: "Diplomatis, romantis", cinta: "Romantis sejati.", karir: "Hukum atau seni.", elemen: "Udara", warna: "Pink" },
  { nama: "Scorpio", emoji: "♏", tanggal: "23 Okt - 21 Nov", karakter: "Intens, misterius", cinta: "Penuh gairah.", karir: "Riset atau psikologi.", elemen: "Air", warna: "Hitam" },
  { nama: "Sagittarius", emoji: "♐", tanggal: "22 Nov - 21 Des", karakter: "Optimis, petualang", cinta: "Bebas tapi setia.", karir: "Perjalanan atau pendidikan.", elemen: "Api", warna: "Ungu" },
  { nama: "Capricorn", emoji: "♑", tanggal: "22 Des - 19 Jan", karakter: "Disiplin, ambisius", cinta: "Setia dan serius.", karir: "Manajemen atau bisnis.", elemen: "Tanah", warna: "Coklat" },
  { nama: "Aquarius", emoji: "♒", tanggal: "20 Jan - 18 Feb", karakter: "Inovatif, humanis", cinta: "Mencari hubungan bermakna.", karir: "Teknologi atau aktivisme.", elemen: "Udara", warna: "Biru" },
  { nama: "Pisces", emoji: "♓", tanggal: "19 Feb - 20 Mar", karakter: "Imajinatif, intuitif", cinta: "Romantis dan sensitif.", karir: "Seni atau terapi.", elemen: "Air", warna: "Hijau" },
];

const monthNames = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

export default function ZodiakPage() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [hasil, setHasil] = useState<null | typeof zodiakData[0]>(null);
  const [loading, setLoading] = useState(false);
  const [showPicker, setShowPicker] = useState(false);

  const getZodiak = (date: Date) => {
    const bulan = date.getMonth() + 1;
    const hari = date.getDate();
    const tgl = bulan * 100 + hari;

    const zodiakBatas = [
      { nama: "Aries", emoji: "♈", batasAwal: 321, batasAkhir: 419, karakter: "Berani, energik, kompetitif", cinta: "Romantis dan agresif.", karir: "Pemimpin atau pengusaha.", elemen: "Api", warna: "Merah", tanggal: "21 Mar - 19 Apr" },
      { nama: "Taurus", emoji: "♉", batasAwal: 420, batasAkhir: 520, karakter: "Sabar, praktis, setia", cinta: "Setia dan romantis.", karir: "Keuangan atau seni.", elemen: "Tanah", warna: "Hijau", tanggal: "20 Apr - 20 Mei" },
      { nama: "Gemini", emoji: "♊", batasAwal: 521, batasAkhir: 620, karakter: "Cerdas, komunikatif", cinta: "Flirt dan suka tantangan.", karir: "Komunikasi atau pendidikan.", elemen: "Udara", warna: "Kuning", tanggal: "21 Mei - 20 Jun" },
      { nama: "Cancer", emoji: "♋", batasAwal: 621, batasAkhir: 722, karakter: "Emosional, sensitif", cinta: "Romantis dan perhatian.", karir: "Sosial atau kesehatan.", elemen: "Air", warna: "Perak", tanggal: "21 Jun - 22 Jul" },
      { nama: "Leo", emoji: "♌", batasAwal: 723, batasAkhir: 822, karakter: "Percaya diri, pemimpin", cinta: "Romantis dan suka perhatian.", karir: "Pemimpin atau entertainer.", elemen: "Api", warna: "Emas", tanggal: "23 Jul - 22 Agu" },
      { nama: "Virgo", emoji: "♍", batasAwal: 823, batasAkhir: 922, karakter: "Teliti, analitis", cinta: "Perfeksionis tapi setia.", karir: "Kesehatan atau riset.", elemen: "Tanah", warna: "Biru", tanggal: "23 Agu - 22 Sep" },
      { nama: "Libra", emoji: "♎", batasAwal: 923, batasAkhir: 1022, karakter: "Diplomatis, romantis", cinta: "Romantis sejati.", karir: "Hukum atau seni.", elemen: "Udara", warna: "Pink", tanggal: "23 Sep - 22 Okt" },
      { nama: "Scorpio", emoji: "♏", batasAwal: 1023, batasAkhir: 1121, karakter: "Intens, misterius", cinta: "Penuh gairah.", karir: "Riset atau psikologi.", elemen: "Air", warna: "Hitam", tanggal: "23 Okt - 21 Nov" },
      { nama: "Sagittarius", emoji: "♐", batasAwal: 1122, batasAkhir: 1221, karakter: "Optimis, petualang", cinta: "Bebas tapi setia.", karir: "Perjalanan atau pendidikan.", elemen: "Api", warna: "Ungu", tanggal: "22 Nov - 21 Des" },
      { nama: "Capricorn", emoji: "♑", batasAwal: 1222, batasAkhir: 119, karakter: "Disiplin, ambisius", cinta: "Setia dan serius.", karir: "Manajemen atau bisnis.", elemen: "Tanah", warna: "Coklat", tanggal: "22 Des - 19 Jan" },
      { nama: "Aquarius", emoji: "♒", batasAwal: 120, batasAkhir: 218, karakter: "Inovatif, humanis", cinta: "Mencari hubungan bermakna.", karir: "Teknologi atau aktivisme.", elemen: "Udara", warna: "Biru", tanggal: "20 Jan - 18 Feb" },
      { nama: "Pisces", emoji: "♓", batasAwal: 219, batasAkhir: 320, karakter: "Imajinatif, intuitif", cinta: "Romantis dan sensitif.", karir: "Seni atau terapi.", elemen: "Air", warna: "Hijau", tanggal: "19 Feb - 20 Mar" },
    ];

    for (const z of zodiakBatas) {
      if (z.batasAwal <= z.batasAkhir) {
        if (tgl >= z.batasAwal && tgl <= z.batasAkhir) {
          return z;
        }
      } else {
        if (tgl >= z.batasAwal || tgl <= z.batasAkhir) {
          return z;
        }
      }
    }
    return zodiakBatas[0];
  };

  const cekZodiak = () => {
    if (!selectedDate) {
      alert("Pilih tanggal lahir dulu!");
      return;
    }

    setLoading(true);
    setShowPicker(false);
    setTimeout(() => {
      const zodiak = getZodiak(selectedDate);
      setHasil(zodiak);
      setLoading(false);
    }, 1200);
  };

  const reset = () => {
    setSelectedDate(null);
    setHasil(null);
    setLoading(false);
  };

  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month: number, year: number) => {
    return new Date(year, month, 1).getDay();
  };

  const handleDateSelect = (day: number) => {
    const date = new Date(currentYear, currentMonth, day);
    setSelectedDate(date);
    setShowPicker(false);
  };

  const isSelected = (day: number) => {
    if (!selectedDate) return false;
    return selectedDate.getDate() === day && 
           selectedDate.getMonth() === currentMonth && 
           selectedDate.getFullYear() === currentYear;
  };

  const isToday = (day: number) => {
    const today = new Date();
    return today.getDate() === day && 
           today.getMonth() === currentMonth && 
           today.getFullYear() === currentYear;
  };

  const goToPreviousMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const goToNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const handleMonthChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCurrentMonth(parseInt(e.target.value));
  };

  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCurrentYear(parseInt(e.target.value));
  };

  const daysInMonth = getDaysInMonth(currentMonth, currentYear);
  const firstDay = getFirstDayOfMonth(currentMonth, currentYear);
  const years = Array.from({ length: 100 }, (_, i) => new Date().getFullYear() - 50 + i);

  return (
    <PageTransition>
      <div className="min-h-screen bg-gray-900 p-4 sm:p-6">
        <div className="max-w-lg mx-auto">
          <Link href="/" className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-4 sm:mb-6 group">
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm sm:text-base">Kembali</span>
          </Link>

          <h1 className="text-2xl sm:text-3xl font-bold text-center text-white mb-1 sm:mb-2">♈ Ramalan Zodiak</h1>
          <p className="text-sm sm:text-base text-gray-400 text-center mb-4 sm:mb-6">Pilih tanggal lahir untuk tahu zodiakmu!</p>

          {!hasil ? (
            <div className="bg-gray-800 p-4 sm:p-6 rounded-2xl border border-gray-700">
              <div className="relative">
                <div
                  onClick={() => setShowPicker(!showPicker)}
                  className="w-full bg-gray-700 text-white px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl border border-gray-600 hover:border-yellow-500 transition-colors cursor-pointer flex items-center justify-between text-sm sm:text-base"
                >
                  <span>
                    {selectedDate ? (
                      selectedDate.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })
                    ) : (
                      <span className="text-gray-400">Pilih tanggal lahir...</span>
                    )}
                  </span>
                  <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                </div>

                {showPicker && (
                  <div className="absolute z-20 mt-2 w-full bg-gray-800 rounded-2xl border border-gray-700 shadow-2xl p-3 sm:p-4 animate-in fade-in duration-200">
                    <div className="flex items-center justify-between mb-3 sm:mb-4 gap-1 sm:gap-2">
                      <button
                        onClick={goToPreviousMonth}
                        className="p-1 hover:bg-gray-700 rounded-full transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                      </button>

                      <div className="flex gap-1 sm:gap-2">
                        <select
                          value={currentMonth}
                          onChange={handleMonthChange}
                          className="bg-gray-700 text-white px-2 sm:px-3 py-1 rounded-lg border border-gray-600 focus:border-yellow-500 focus:outline-none text-xs sm:text-sm cursor-pointer"
                        >
                          {monthNames.map((name, idx) => (
                            <option key={idx} value={idx}>{name}</option>
                          ))}
                        </select>

                        <select
                          value={currentYear}
                          onChange={handleYearChange}
                          className="bg-gray-700 text-white px-2 sm:px-3 py-1 rounded-lg border border-gray-600 focus:border-yellow-500 focus:outline-none text-xs sm:text-sm cursor-pointer"
                        >
                          {years.map((year) => (
                            <option key={year} value={year}>{year}</option>
                          ))}
                        </select>
                      </div>

                      <button
                        onClick={goToNextMonth}
                        className="p-1 hover:bg-gray-700 rounded-full transition-colors"
                      >
                        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                      </button>
                    </div>

                    <div className="grid grid-cols-7 gap-0.5 sm:gap-1 mb-2">
                      {["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"].map((day) => (
                        <div key={day} className="text-center text-[10px] sm:text-xs text-gray-500 py-1">
                          {day}
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-7 gap-0.5 sm:gap-1">
                      {Array.from({ length: firstDay }).map((_, i) => (
                        <div key={`empty-${i}`} className="h-8 sm:h-10" />
                      ))}
                      {Array.from({ length: daysInMonth }).map((_, i) => {
                        const day = i + 1;
                        const selected = isSelected(day);
                        const today = isToday(day);
                        return (
                          <button
                            key={day}
                            onClick={() => handleDateSelect(day)}
                            className={`h-8 sm:h-10 rounded-lg sm:rounded-xl text-xs sm:text-sm font-medium transition-all hover:scale-105 ${
                              selected
                                ? "bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-lg shadow-yellow-500/25"
                                : today
                                ? "bg-gray-700 text-white border border-yellow-500/50"
                                : "text-gray-300 hover:bg-gray-700"
                            }`}
                          >
                            {day}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      onClick={() => setShowPicker(false)}
                      className="w-full mt-3 sm:mt-4 text-center text-[10px] sm:text-sm text-gray-500 hover:text-gray-300 transition-colors"
                    >
                      Tutup
                    </button>
                  </div>
                )}
              </div>

              {selectedDate && (
                <div className="text-center text-gray-400 text-xs sm:text-sm mt-3 sm:mt-4">
                  📅 {selectedDate.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
                </div>
              )}

              <button
                onClick={cekZodiak}
                disabled={loading || !selectedDate}
                className="w-full mt-3 sm:mt-4 bg-gradient-to-r from-yellow-400 to-orange-500 hover:shadow-lg hover:shadow-yellow-500/25 text-white font-bold py-2.5 sm:py-3 rounded-xl transition-all hover:scale-[1.02] text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Menentukan zodiak...
                  </span>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 inline mr-1 sm:mr-2" />
                    Cek Zodiak
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="bg-gray-800 p-6 sm:p-8 rounded-2xl text-center border border-gray-700 animate-in fade-in duration-500">
              <div className="text-4xl sm:text-5xl mb-2 animate-bounce">{hasil.emoji}</div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-1">{hasil.nama}</h2>
              <p className="text-gray-400 text-xs sm:text-sm">{hasil.tanggal}</p>

              <div className="mt-3 sm:mt-4 flex justify-center gap-2 sm:gap-4">
                <span className="px-2 sm:px-3 py-1 bg-gray-700 rounded-full text-[10px] sm:text-xs text-gray-300">🔥 {hasil.elemen}</span>
                <span className="px-2 sm:px-3 py-1 bg-gray-700 rounded-full text-[10px] sm:text-xs text-gray-300">🎨 {hasil.warna}</span>
              </div>

              <p className="text-sm sm:text-lg text-gray-300 mt-3 sm:mt-4">{hasil.karakter}</p>

              <div className="mt-3 sm:mt-4 grid grid-cols-2 gap-2 sm:gap-3">
                <div className="bg-pink-500/10 p-2 sm:p-3 rounded-xl border border-pink-500/20">
                  <p className="text-[10px] sm:text-xs text-pink-400">❤️ Cinta</p>
                  <p className="text-white text-xs sm:text-sm mt-1">{hasil.cinta}</p>
                </div>
                <div className="bg-blue-500/10 p-2 sm:p-3 rounded-xl border border-blue-500/20">
                  <p className="text-[10px] sm:text-xs text-blue-400">💼 Karir</p>
                  <p className="text-white text-xs sm:text-sm mt-1">{hasil.karir}</p>
                </div>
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
                  className="px-4 sm:px-6 py-1.5 sm:py-2 text-sm sm:text-base bg-gradient-to-r from-yellow-400 to-orange-500 hover:shadow-lg hover:shadow-yellow-500/25 text-white rounded-xl transition-all"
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